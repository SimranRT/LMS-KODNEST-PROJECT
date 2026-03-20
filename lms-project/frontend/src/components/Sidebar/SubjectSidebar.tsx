import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, PlayCircle, CheckCircle2, Lock } from 'lucide-react';
import { cn } from '@/lms-project/frontend/src/lib/utils';

interface Video {
  id: number;
  title: string;
  duration: number;
  order_index: number;
  is_completed: boolean;
  locked: boolean;
}

interface Section {
  id: number;
  title: string;
  order_index: number;
  videos: Video[];
}

interface SubjectSidebarProps {
  sections: Section[];
}

export const SubjectSidebar: React.FC<SubjectSidebarProps> = ({ sections }) => {
  const { subjectId, videoId } = useParams();
  const [expandedSections, setExpandedSections] = React.useState<Record<number, boolean>>({});

  const toggleSection = (sectionId: number) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Auto-expand section with current video
  React.useEffect(() => {
    if (sections.length > 0 && videoId) {
      const currentVideoId = parseInt(videoId);
      const sectionToExpand = sections.find(s => s.videos.some(v => v.id === currentVideoId));
      if (sectionToExpand && !expandedSections[sectionToExpand.id]) {
        setExpandedSections(prev => ({ ...prev, [sectionToExpand.id]: true }));
      }
    }
  }, [sections, videoId]);

  return (
    <div className="w-80 border-r border-zinc-800 bg-zinc-900/50 h-[calc(100vh-64px)] overflow-y-auto">
      <div className="p-4 border-b border-zinc-800">
        <h2 className="font-semibold text-zinc-100">Course Content</h2>
      </div>
      <div className="divide-y divide-zinc-800">
        {sections.map((section) => (
          <div key={section.id} className="flex flex-col">
            <button
              onClick={() => toggleSection(section.id)}
              className="flex items-center justify-between p-4 hover:bg-zinc-800/50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                {expandedSections[section.id] ? (
                  <ChevronDown className="w-4 h-4 text-zinc-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-zinc-400" />
                )}
                <span className="font-medium text-sm text-zinc-200">{section.title}</span>
              </div>
            </button>
            {expandedSections[section.id] && (
              <div className="bg-zinc-900/30">
                {section.videos.map((video) => {
                  const isActive = parseInt(videoId as string) === video.id;
                  const isCompleted = video.is_completed;
                  const isLocked = video.locked;

                  return (
                    <div
                      key={video.id}
                      className={cn(
                        "flex items-center gap-3 px-8 py-3 transition-colors group",
                        isActive ? "bg-zinc-800 border-r-2 border-emerald-500" : "hover:bg-zinc-800/50",
                        isLocked && "opacity-50 cursor-not-allowed"
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : isLocked ? (
                        <Lock className="w-4 h-4 text-zinc-500" />
                      ) : (
                        <PlayCircle className={cn(
                          "w-4 h-4 text-zinc-500 group-hover:text-zinc-300",
                          isActive && "text-emerald-500"
                        )} />
                      )}
                      <div className="flex flex-col flex-1 min-w-0">
                        {isLocked ? (
                          <span className="text-sm text-zinc-400 truncate">
                            {video.title}
                          </span>
                        ) : (
                          <Link
                            to={`/subjects/${subjectId}/video/${video.id}`}
                            className={cn(
                              "text-sm text-zinc-400 group-hover:text-zinc-200 truncate",
                              isActive && "text-zinc-100 font-medium"
                            )}
                          >
                            {video.title}
                          </Link>
                        )}
                        <span className="text-xs text-zinc-500">
                          {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
