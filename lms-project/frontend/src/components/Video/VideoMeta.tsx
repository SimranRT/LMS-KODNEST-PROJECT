import React from 'react';
import { Clock, BookOpen, Award, Sparkles } from 'lucide-react';
import { Button } from '../common/Button';

interface VideoMetaProps {
  title: string;
  description: string;
  duration: number;
  summary?: string | null;
  onSummarize?: () => void;
  isSummarizing?: boolean;
}

export const VideoMeta: React.FC<VideoMetaProps> = ({ 
  title, 
  description, 
  duration,
  summary,
  onSummarize,
  isSummarizing
}) => {
  return (
    <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-zinc-100">{title}</h1>
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onSummarize}
            disabled={isSummarizing}
            className="border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/10"
          >
            <Sparkles className={`w-4 h-4 mr-2 ${isSummarizing ? 'animate-pulse' : ''}`} />
            {isSummarizing ? 'Summarizing...' : 'Summarize AI'}
          </Button>
          <div className="flex items-center gap-4 text-sm text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{Math.floor(duration / 60)}m {duration % 60}s</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              <span>Lesson</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="space-y-6">
        <p className="text-zinc-400 leading-relaxed">
          {description}
        </p>

        {summary && (
          <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-emerald-500 text-sm font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              AI Summary
            </div>
            <p className="text-zinc-300 text-sm leading-relaxed italic">
              "{summary}"
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 pt-8 border-t border-zinc-800 flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm text-zinc-300">
          <Award className="w-5 h-5 text-emerald-500" />
          <span>Earn 50 XP</span>
        </div>
      </div>
    </div>
  );
};
