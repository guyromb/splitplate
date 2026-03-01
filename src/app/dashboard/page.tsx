'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function Dashboard() {
  const router = useRouter();
  useEffect(() => { if (!localStorage.getItem('auth_token')) router.push('/auth'); }, [router]);
  return (<main className="min-h-screen bg-slate-950 text-slate-50 p-8"><div className="max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-2">SplitPlate</h1><p className="text-slate-400 mb-8">Dual-profile meal planner that synchronizes conflicting dietary needs into one harmonious grocery list and cooking sched</p><div className="grid grid-cols-1 md:grid-cols-3 gap-6"><div key={0} className="bg-slate-800 rounded-xl p-6"><h3 className="font-semibold text-slate-200 mb-2">Dual-profile smart matching algorithm that pairs recipes with overlapping base ingredients but different portion scaling and macro adjustments</h3><p className="text-slate-400 text-sm">Feature active</p></div><div key={1} className="bg-slate-800 rounded-xl p-6"><h3 className="font-semibold text-slate-200 mb-2">Unified grocery list generator with ingredient consolidation logic (e.g., buying 1 chicken breast for partner A, 3 for partner B, cooked together)</h3><p className="text-slate-400 text-sm">Feature active</p></div><div key={2} className="bg-slate-800 rounded-xl p-6"><h3 className="font-semibold text-slate-200 mb-2">Synchronized cooking timeline scheduler that coordinates prep times so both meals finish simultaneously despite different portion sizes</h3><p className="text-slate-400 text-sm">Feature active</p></div></div></div></main>);
}
