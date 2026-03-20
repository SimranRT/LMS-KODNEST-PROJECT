import React, { useEffect, useRef, useState } from 'react';
import YouTube, { YouTubeProps } from 'react-youtube';
import { apiClient } from '@/lms-project/frontend/src/lib/apiClient';

interface VideoPlayerProps {
  videoId: string;
  url: string;
  initialPosition?: number;
  onCompleted?: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoId, url, initialPosition = 0, onCompleted }) => {
  const playerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);

  const getYoutubeConfig = (value: string) => {
    try {
      const parsed = new URL(value);

      if (parsed.hostname.includes('youtu.be')) {
        return { videoId: parsed.pathname.replace('/', ''), playerVars: {} };
      }

      if (parsed.searchParams.get('list')) {
        return {
          videoId: parsed.searchParams.get('v') || undefined,
          playerVars: {
            listType: 'playlist',
            list: parsed.searchParams.get('list') || undefined,
          },
        };
      }

      if (parsed.searchParams.get('v')) {
        return { videoId: parsed.searchParams.get('v') || undefined, playerVars: {} };
      }
    } catch (_error) {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = value.match(regExp);
      if (match && match[2]?.length === 11) {
        return { videoId: match[2], playerVars: {} };
      }
    }

    return null;
  };

  const youtubeConfig = getYoutubeConfig(url);

  const updateProgress = async (time: number, completed: boolean = false) => {
    try {
      await apiClient.post(`/progress/videos/${videoId}`, {
        last_position_seconds: Math.floor(time),
        is_completed: completed,
      });
      if (completed && onCompleted) {
        onCompleted();
      }
    } catch (error) {
      console.error('Failed to update progress:', error);
    }
  };

  const onReady: YouTubeProps['onReady'] = (event) => {
    playerRef.current = event.target;
    setIsReady(true);
    if (initialPosition > 0) {
      event.target.seekTo(initialPosition);
    }
  };

  const onStateChange: YouTubeProps['onStateChange'] = (event) => {
    // 0 = ended
    if (event.data === 0) {
      updateProgress(event.target.getDuration(), true);
    }
  };

  // Periodic progress update
  useEffect(() => {
    const interval = setInterval(() => {
      if (playerRef.current && isReady) {
        const currentTime = playerRef.current.getCurrentTime();
        updateProgress(currentTime);
      }
    }, 10000); // Every 10 seconds

    return () => clearInterval(interval);
  }, [videoId, isReady]);

  const opts: YouTubeProps['opts'] = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      modestbranding: 1,
      rel: 0,
      ...(youtubeConfig?.playerVars || {}),
    },
  };

  if (!youtubeConfig?.videoId && !youtubeConfig?.playerVars?.list) {
    return (
      <div className="aspect-video w-full bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-500">
        Invalid YouTube URL
      </div>
    );
  }

  return (
    <div className="aspect-video w-full bg-black rounded-2xl overflow-hidden shadow-2xl border border-zinc-800">
      <YouTube
        videoId={youtubeConfig?.videoId}
        opts={opts}
        onReady={onReady}
        onStateChange={onStateChange}
        className="w-full h-full"
      />
    </div>
  );
};
