import { db } from '../../config/db';
import { tables } from '../../config/tables';

export const getSubjectProgress = async (subjectId: string, userId: string) => {
  const sections = await db(tables.sections).where({ subject_id: subjectId });
  const videos = await db(tables.videos).whereIn('section_id', sections.map(s => s.id));
  const progress = await db(tables.videoProgress).where({ user_id: userId }).whereIn('video_id', videos.map(v => v.id));

  const total_videos = videos.length;
  const completed_videos = progress.filter(p => p.is_completed).length;
  const percent_complete = total_videos > 0 ? Math.round((completed_videos / total_videos) * 100) : 0;

  const last_progress = progress.sort((a, b) => b.updated_at - a.updated_at)[0];

  return {
    total_videos,
    completed_videos,
    percent_complete,
    last_video_id: last_progress?.video_id || null,
    last_position_seconds: last_progress?.last_position_seconds || 0,
  };
};

export const getVideoProgress = async (videoId: string, userId: string) => {
  const progress = await db(tables.videoProgress).where({ user_id: userId, video_id: videoId }).first();
  return progress || { last_position_seconds: 0, is_completed: false };
};

export const updateVideoProgress = async (videoId: string, userId: string, data: any) => {
  const { last_position_seconds, is_completed } = data;
  const existing = await db(tables.videoProgress).where({ user_id: userId, video_id: videoId }).first();

  if (existing) {
    await db(tables.videoProgress)
      .where({ id: existing.id })
      .update({
        last_position_seconds,
        is_completed: is_completed || existing.is_completed,
        completed_at: is_completed && !existing.is_completed ? new Date() : existing.completed_at,
        updated_at: new Date(),
      });
  } else {
    await db(tables.videoProgress).insert({
      user_id: userId,
      video_id: videoId,
      last_position_seconds,
      is_completed: is_completed || false,
      completed_at: is_completed ? new Date() : null,
    });
  }

  return await getVideoProgress(videoId, userId);
};
