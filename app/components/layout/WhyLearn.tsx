'use client';

interface WhyLearnProps {
  problem: string;
  relevance: string;
  application: string;
}

export default function WhyLearn({ problem, relevance, application }: WhyLearnProps) {
  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-6 my-8 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🤔</span>
        <h3 className="text-lg font-bold text-amber-800">为什么要学这个？</h3>
      </div>
      
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
            <span className="text-red-500 text-sm">💢</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-red-700 mb-1">痛点</div>
            <p className="text-sm text-slate-700">{problem}</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-500 text-sm">🎯</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-blue-700 mb-1">和你的关系</div>
            <p className="text-sm text-slate-700">{relevance}</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <span className="text-green-500 text-sm">🌍</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-green-700 mb-1">现实世界应用</div>
            <p className="text-sm text-slate-700">{application}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
