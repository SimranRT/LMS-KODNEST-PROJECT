import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, BookOpen, Clock, ChevronRight } from 'lucide-react';
import { apiClient } from '@/lms-project/frontend/src/lib/apiClient';
import { Spinner } from '@/lms-project/frontend/src/components/common/Spinner';
import { Alert } from '@/lms-project/frontend/src/components/common/Alert';
import { Button } from '@/lms-project/frontend/src/components/common/Button';

interface Video {
  id: number;
  title: string;
  duration_seconds: number;
  locked: boolean;
}

interface Section {
  id: number;
  title: string;
  videos: Video[];
}

interface Subject {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
}

export default function SubjectPage() {
  const { subjectId } = useParams();
  const [subject, setSubject] = useState<Subject | null>(null);
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSubjectData = async () => {
      try {
        setLoading(true);
        const [subjectRes, treeRes] = await Promise.all([
          apiClient.get(`/subjects/${subjectId}`),
          apiClient.get(`/subjects/${subjectId}/tree`)
        ]);
        setSubject(subjectRes.data);
        setSections(treeRes.data.sections);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load subject details');
      } finally {
        setLoading(false);
      }
    };

    fetchSubjectData();
  }, [subjectId]);

  if (loading) return <div className="flex justify-center p-12"><Spinner size="lg" /></div>;
  if (error) return <div className="p-6"><Alert variant="error" message={error} /></div>;
  if (!subject) return <div className="p-6"><Alert variant="error" message="Subject not found" /></div>;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      {/* Hero Section */}
      <div className="relative h-64 rounded-2xl overflow-hidden group">
        <img 
          src={subject.thumbnail || `https://picsum.photos/seed/${subject.title}/1200/400`}
          alt={subject.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent flex items-end p-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-white">{subject.title}</h1>
            <p className="text-zinc-300 max-w-2xl">{subject.description}</p>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-zinc-100">Course Content</h2>
          <div className="flex items-center gap-4 text-sm text-zinc-400">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              <span>{sections.length} Sections</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{sections.reduce((acc, s) => acc + s.videos.length, 0)} Lessons</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {sections.map((section) => (
            <div key={section.id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden">
              <div className="p-4 bg-zinc-800/30 border-b border-zinc-800">
                <h3 className="font-semibold text-zinc-200">{section.title}</h3>
              </div>
              <div className="divide-y divide-zinc-800">
                {section.videos.map((video) => (
                  <Link 
                    key={video.id}
                    to={`/subjects/${subjectId}/video/${video.id}`}
                    className="flex items-center justify-between p-4 hover:bg-zinc-800/50 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                        <Play className="w-4 h-4 text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                      </div>
                      <div>
                        <p className="font-medium text-zinc-200 group-hover:text-white transition-colors">
                          {video.title}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {Math.floor((video.duration_seconds || 0) / 60)}m {(video.duration_seconds || 0) % 60}s
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {video.locked && <span className="text-xs text-amber-400">Locked</span>}
                      <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
