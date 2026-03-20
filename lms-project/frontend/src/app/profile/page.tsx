import React, { useEffect, useState } from 'react';
import { User, Mail, Shield, BookOpen, Clock, Award } from 'lucide-react';
import { useAuthStore } from '@/lms-project/frontend/src/store/authStore';
import { Spinner } from '@/lms-project/frontend/src/components/common/Spinner';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timeout);
  }, []);

  if (loading) return <div className="flex justify-center p-12"><Spinner size="lg" /></div>;
  if (!user) return <div className="p-6 text-zinc-400">User not found.</div>;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      {/* Profile Header */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center">
          <User className="w-12 h-12 text-emerald-500" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-2">
          <h1 className="text-3xl font-bold text-zinc-100">{user.name}</h1>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4" />
              <span className="capitalize">{user.role}</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
          <div className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700 text-center">
            <p className="text-2xl font-bold text-emerald-500">3</p>
            <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Free Courses</p>
          </div>
          <div className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700 text-center">
            <p className="text-2xl font-bold text-emerald-500">8</p>
            <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Starter Lessons</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl space-y-4">
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-100">Active Courses</h3>
            <p className="text-sm text-zinc-500">You can start Java, Python, and Machine Learning right away.</p>
          </div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl space-y-4">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
            <Clock className="w-5 h-5 text-purple-500" />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-100">Learning Time</h3>
            <p className="text-sm text-zinc-500">Progress starts tracking automatically once you watch a lesson.</p>
          </div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl space-y-4">
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
            <Award className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-100">Achievements</h3>
            <p className="text-sm text-zinc-500">Complete lessons in order to unlock more content and build momentum.</p>
          </div>
        </div>
      </div>

      {/* Next Step */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-zinc-100">How To Start</h2>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-zinc-400 leading-7">
          Open the home page, choose any free course, and start with the first unlocked lesson. The LMS will save your
          lesson progress automatically while you watch.
        </div>
      </div>
    </div>
  );
}
