import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle, Lock } from 'lucide-react';
import { apiClient } from '@/lms-project/frontend/src/lib/apiClient';
import { Spinner } from '@/lms-project/frontend/src/components/common/Spinner';
import { Alert } from '@/lms-project/frontend/src/components/common/Alert';
import { Button } from '@/lms-project/frontend/src/components/common/Button';
import { VideoPlayer } from '@/lms-project/frontend/src/components/Video/VideoPlayer';
import { VideoMeta } from '@/lms-project/frontend/src/components/Video/VideoMeta';
import { VideoChat } from '@/lms-project/frontend/src/components/Video/VideoChat';
import { SubjectSidebar } from '@/lms-project/frontend/src/components/Sidebar/SubjectSidebar';

export default function VideoPage() {
  const { subjectId, videoId } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState<any>(null);
  const [sections, setSections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [videoRes, treeRes, progressRes] = await Promise.all([
        apiClient.get(`/videos/${videoId}`),
        apiClient.get(`/subjects/${subjectId}/tree`),
        apiClient.get(`/progress/videos/${videoId}`)
      ]);

      setVideo({
        ...videoRes.data,
        last_position_seconds: progressRes.data.last_position_seconds || 0,
        is_completed: progressRes.data.is_completed || false,
      });
      setSections(treeRes.data.sections);
      setSummary(null); // Reset summary on video change
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load video details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (subjectId && videoId) {
      fetchData();
    }
  }, [subjectId, videoId]);

  const handleSummarize = async () => {
    if (!videoId || isSummarizing) return;
    try {
      setIsSummarizing(true);
      const res = await apiClient.post(`/videos/${videoId}/summarize`);
      setSummary(res.data.summary);
    } catch (err: any) {
      console.error('Failed to summarize', err);
      setError(err.response?.data?.message || 'Failed to generate summary');
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleVideoCompleted = () => {
    // Refresh tree to update locks and completion status
    fetchData();
  };

  if (loading) return <div className="flex justify-center p-12"><Spinner size="lg" /></div>;
  if (error) return <div className="p-6"><Alert variant="error" message={error} /></div>;
  if (!video) return <div className="p-6"><Alert variant="error" message="Video not found" /></div>;

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Sidebar */}
      <SubjectSidebar sections={sections} />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-zinc-950">
        <div className="max-w-4xl mx-auto p-6 space-y-6">
          {video.locked ? (
            <div className="aspect-video w-full rounded-2xl border border-zinc-800 bg-zinc-900 flex flex-col items-center justify-center gap-3 text-zinc-400">
              <Lock className="w-10 h-10 text-amber-400" />
              <p className="text-lg font-semibold text-zinc-200">This lesson is locked</p>
              <p>{video.unlock_reason || 'Complete the previous lesson to continue.'}</p>
            </div>
          ) : (
            <VideoPlayer 
              videoId={video.id.toString()} 
              url={video.youtube_url} 
              initialPosition={video.last_position_seconds}
              onCompleted={handleVideoCompleted}
            />
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => video.previous_video_id && navigate(`/subjects/${subjectId}/video/${video.previous_video_id}`)}
                disabled={!video.previous_video_id}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => video.next_video_id && navigate(`/subjects/${subjectId}/video/${video.next_video_id}`)}
                disabled={!video.next_video_id}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            {video.is_completed && (
              <div className="flex items-center text-emerald-500 text-sm font-medium">
                <CheckCircle className="w-4 h-4 mr-2" />
                Completed
              </div>
            )}
          </div>

          <VideoMeta 
            title={video.title}
            description={video.description}
            duration={video.duration_seconds || 0}
            summary={summary}
            onSummarize={handleSummarize}
            isSummarizing={isSummarizing}
          />

          <VideoChat videoId={video.id.toString()} videoTitle={video.title} />
        </div>
      </div>
    </div>
  );
}
