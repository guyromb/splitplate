import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">SplitPlate</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop buying separate groceries creates waste and fridge clutter</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Cohabiting couples where one partner has dietary restrictions (IBS, low FODMAP, low caloric needs) and the other has standard/high caloric requirements who reduce relationship friction around food</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Cohabiting couples where one partner has dietary restrictions (IBS, low FODMAP, low caloric needs) and the other has standard/high caloric requirements</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Buying separate groceries creates waste and fridge clutter</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Dual-profile smart matching algorithm that pairs recipes with overlapping base ingredients but different portion scaling and macro adjustments</h3><p className="text-slate-400 text-sm">Streamline your workflow with dual-profile smart matching algorithm that pairs recipes with overlapping base ingredients but different portion scaling and macro adjustments.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Unified grocery list generator with ingredient consolidation logic (e.g., buying 1 chicken breast for partner A, 3 for partner B, cooked together)</h3><p className="text-slate-400 text-sm">Streamline your workflow with unified grocery list generator with ingredient consolidation logic (e.g., buying 1 chicken breast for partner a, 3 for partner b, cooked together).</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Synchronized cooking timeline scheduler that coordinates prep times so both meals finish simultaneously despite different portion sizes</h3><p className="text-slate-400 text-sm">Streamline your workflow with synchronized cooking timeline scheduler that coordinates prep times so both meals finish simultaneously despite different portion sizes.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">SplitPlate</h2><p className="text-slate-300 mb-6">Dual-profile meal planner that synchronizes conflicting dietary needs into one harmonious grocery list and cooking sched</p></div></section>
    </main>
  );
}
