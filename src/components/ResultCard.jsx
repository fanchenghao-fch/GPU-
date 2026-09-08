// 实测配置 = 不小于理论卡数的最小 2 的指数（1, 2, 4, 8, 16, 32, 64...）
function roundUpToPowerOfTwo(n) {
  if (n <= 1) return 1;
  let p = 1;
  while (p < n) p *= 2;
  return p;
}

export default function ResultCard({ result }) {
  const { cards, servers, cardsPerServer } = result;
  const actualCards = roundUpToPowerOfTwo(cards);

  return (
    <div className="
      bg-white/25 backdrop-blur
      border border-white/30
      rounded-2xl p-5 space-y-4
    ">
      <div className="flex justify-around items-center">
        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase tracking-wider">理论卡数</p>
          <p className="text-6xl font-bold text-slate-800 tabular-nums tracking-tight">
            {cards}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase tracking-wider">实测配置</p>
          <p className="text-6xl font-bold text-slate-800 tabular-nums tracking-tight">
            {actualCards}
          </p>
        </div>
      </div>

      <div className="flex justify-around items-center pt-2 border-t border-white/30">
        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase tracking-wider">服务器</p>
          <p className="text-lg font-semibold tabular-nums text-slate-700">
            {servers} <span className="text-xs font-normal text-slate-400">台</span>
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase tracking-wider">每台卡数</p>
          <p className="text-lg font-semibold tabular-nums text-slate-700">
            {cardsPerServer}
          </p>
        </div>
      </div>
    </div>
  );
}
