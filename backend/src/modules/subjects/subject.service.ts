import { db } from '../../config/db';
import { tables } from '../../config/tables';

export const getAll = async (query: any) => {
  const { page = 1, pageSize = 10, q } = query;
  let builder = db(tables.subjects).where({ is_published: true });
  if (q) {
    builder = builder.where('title', 'like', `%${q}%`);
  }
  return await builder.limit(pageSize).offset((page - 1) * pageSize);
};

export const getById = async (id: string) => {
  return await db(tables.subjects).where({ id }).first();
};

export const getTree = async (subjectId: string, userId: string) => {
  const sections = await db(tables.sections).where({ subject_id: subjectId }).orderBy('order_index');
  const videos = await db(tables.videos)
    .whereIn('section_id', sections.map(s => s.id))
    .orderBy('order_index');

  const progress = await db(tables.videoProgress).where({ user_id: userId }).whereIn('video_id', videos.map(v => v.id));
  const progressMap = new Map(progress.map(p => [p.video_id, p]));

  // Flattened sequence for locking logic
  const flattenedVideos = videos.sort((a, b) => {
    const sectionA = sections.find(s => s.id === a.section_id)!;
    const sectionB = sections.find(s => s.id === b.section_id)!;
    if (sectionA.order_index !== sectionB.order_index) {
      return sectionA.order_index - sectionB.order_index;
    }
    return a.order_index - b.order_index;
  });

  const tree = sections.map(section => ({
    ...section,
    videos: videos
      .filter(v => v.section_id === section.id)
      .map(video => {
        const videoIndex = flattenedVideos.findIndex(v => v.id === video.id);
        const prevVideo = videoIndex > 0 ? flattenedVideos[videoIndex - 1] : null;
        const isCompleted = progressMap.get(video.id)?.is_completed || false;
        const prevCompleted = prevVideo ? (progressMap.get(prevVideo.id)?.is_completed || false) : true;
        const locked = !prevCompleted;

        return { ...video, is_completed: isCompleted, locked };
      }),
  }));

  return { id: subjectId, sections: tree };
};

export const getFirstVideo = async (subjectId: string, userId: string) => {
  const tree = await getTree(subjectId, userId);
  for (const section of tree.sections) {
    for (const video of section.videos) {
      if (!video.locked) {
        return { video_id: video.id };
      }
    }
  }
  return null;
};
