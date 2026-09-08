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
    <div className="flex gap-4 items-stretch">
      {/* 左卡片：理论卡数 + 实测配置（纵向排列） */}
      <div className="
        flex-[3]
        bg-white/25 backdrop-blur
        border border-white/30
        rounded-2xl p-5 space-y-4
      ">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider">理论卡数</p>
          <p className="text-5xl font-bold text-slate-800 tabular-nums tracking-tight">
            {cards}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider">实测配置</p>
          <p className="text-5xl font-bold text-slate-800 tabular-nums tracking-tight">
            {actualCards}
          </p>
        </div>
        <p className="text-xs text-slate-400 pt-3 border-t border-white/30">
          模型实测时，卡数取 2 的指数
        </p>
      </div>

      {/* 右卡片：服务器售卖 */}
      <div className="
        flex-[2]
        bg-white/25 backdrop-blur
        border border-white/30
        rounded-2xl p-5 space-y-3
      ">
        <p className="text-xs text-slate-500 uppercase tracking-wider pb-2 border-b border-white/30">
          服务器售卖
        </p>
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider">服务器</p>
          <p className="text-xl font-semibold tabular-nums text-slate-700">
            {servers} <span className="text-xs font-normal text-slate-400">台</span>
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider">每台卡数</p>
          <p className="text-xl font-semibold tabular-nums text-slate-700">
            {cardsPerServer}
          </p>
        </div>
      </div>
    </div>
  );
}
