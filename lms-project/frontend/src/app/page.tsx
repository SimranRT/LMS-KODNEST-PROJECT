import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, BookOpen, Clock, Star, Search, Filter } from 'lucide-react';
import { apiClient } from '@/lms-project/frontend/src/lib/apiClient';
import { Spinner } from '@/lms-project/frontend/src/components/common/Spinner';
import { Alert } from '@/lms-project/frontend/src/components/common/Alert';
import { Button } from '@/lms-project/frontend/src/components/common/Button';

interface Subject {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
}

export default function HomePage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get('/subjects');
        setSubjects(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load subjects');
      } finally {
        setLoading(false);
      }
    };

    fetchSubjects();
  }, []);

  const filteredSubjects = subjects.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="flex justify-center p-12"><Spinner size="lg" /></div>;
  if (error) return <div className="p-6"><Alert variant="error" message={error} /></div>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-12">
      {/* Hero Section */}
      <div className="relative h-96 rounded-3xl overflow-hidden group">
        <img 
          src="https://picsum.photos/seed/learning/1920/1080?blur=4"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent flex items-center p-12">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold uppercase tracking-wider">
              <Star className="w-3 h-3" />
              New Release
            </div>
            <h1 className="text-5xl font-bold text-white leading-tight">Master Modern Web Development</h1>
            <p className="text-zinc-300 text-lg leading-relaxed">
              Learn the latest technologies from industry experts. Build real-world projects and advance your career.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="primary" size="lg">Start Learning</Button>
              <Button variant="outline" size="lg">Browse Courses</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="relative flex-1 max-w-xl w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search courses, topics, skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all"
          />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Button variant="outline" className="flex-1 md:flex-none">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <select className="flex-1 md:flex-none bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50">
            <option>Most Popular</option>
            <option>Newest</option>
            <option>Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-zinc-100">Explore Courses</h2>
          <p className="text-zinc-500 text-sm">{filteredSubjects.length} courses found</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSubjects.map((subject) => (
            <Link 
              key={subject.id}
              to={`/subjects/${subject.id}`}
              className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all hover:shadow-2xl hover:shadow-emerald-500/5"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={subject.thumbnail || `https://picsum.photos/seed/${subject.title}/600/400`}
                  alt={subject.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-xl shadow-emerald-500/20">
                    <Play className="w-6 h-6 text-zinc-950 ml-1" />
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                    {subject.title}
                  </h3>
                  <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                    {subject.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                  <div className="flex items-center gap-4 text-xs text-zinc-500">
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" />
                      <span>12 Lessons</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>4.5 Hours</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500 font-bold">
                    <Star className="w-4 h-4 fill-emerald-500" />
                    <span className="text-sm">4.9</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredSubjects.length === 0 && (
          <div className="p-12 text-center bg-zinc-900/30 border border-zinc-800 rounded-3xl space-y-4">
            <Search className="w-12 h-12 text-zinc-700 mx-auto" />
            <div className="space-y-2">
              <p className="text-xl font-bold text-zinc-300">No courses found</p>
              <p className="text-zinc-500">Try adjusting your search or filters to find what you're looking for.</p>
            </div>
            <Button variant="outline" onClick={() => setSearchQuery('')}>Clear Search</Button>
          </div>
        )}
      </div>
    </div>
  );
}
