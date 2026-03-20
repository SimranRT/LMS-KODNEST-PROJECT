import { db } from '../../config/db';
import { tables } from '../../config/tables';
import { queryModel } from '../../utils/huggingface';

export const getById = async (videoId: string, userId: string) => {
  const video = await db(tables.videos).where({ id: videoId }).first();
  if (!video) throw { status: 404, message: 'Video not found' };

  const section = await db(tables.sections).where({ id: video.section_id }).first();
  const subject = await db(tables.subjects).where({ id: section.subject_id }).first();

  // Navigation logic
  const sections = await db(tables.sections).where({ subject_id: subject.id }).orderBy('order_index');
  const allVideos = await db(tables.videos)
    .whereIn('section_id', sections.map(s => s.id))
    .orderBy('order_index');

  const videoIndex = allVideos.findIndex(v => v.id === video.id);
  const prevVideo = videoIndex > 0 ? allVideos[videoIndex - 1] : null;
  const nextVideo = videoIndex < allVideos.length - 1 ? allVideos[videoIndex + 1] : null;

  // Locking logic
  const progress = await db(tables.videoProgress).where({ user_id: userId }).whereIn('video_id', allVideos.map(v => v.id));
  const progressMap = new Map(progress.map(p => [p.video_id, p]));

  const prevCompleted = prevVideo ? (progressMap.get(prevVideo.id)?.is_completed || false) : true;
  const locked = !prevCompleted;

  return {
    ...video,
    section_title: section.title,
    subject_id: subject.id,
    subject_title: subject.title,
    previous_video_id: prevVideo?.id || null,
    next_video_id: nextVideo?.id || null,
    locked,
    unlock_reason: locked ? 'Complete previous video' : null,
  };
};

export const summarize = async (videoId: string) => {
  const video = await db(tables.videos).where({ id: videoId }).first();
  if (!video) throw { status: 404, message: 'Video not found' };

  if (!video.description) {
    throw { status: 400, message: 'Video description is empty' };
  }

  const result = await queryModel('facebook/bart-large-cnn', {
    inputs: video.description,
    parameters: { max_length: 100, min_length: 30, do_sample: false },
  });

  return result[0]?.summary_text || 'Failed to generate summary';
};
