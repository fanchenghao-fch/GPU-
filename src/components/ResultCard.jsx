export default function ResultCard({ result }) {
  const { cards, servers, cardsPerServer } = result;
  // 推荐配置 = 服务器数 × 每台卡数（向上取整到整台服务器，与服务器售卖一致）
  const recommendedCards = servers * cardsPerServer;

  return (
    <div className="flex gap-4 items-stretch">
      {/* 左卡片：理论卡数 + 推荐配置（纵向排列） */}
      <div className="
        flex-[3] flex flex-col justify-center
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
          <p className="text-xs text-slate-500 uppercase tracking-wider">推荐配置</p>
          <p className="text-5xl font-bold text-slate-800 tabular-nums tracking-tight">
            {recommendedCards}
          </p>
        </div>
      </div>

      {/* 右卡片：服务器售卖 */}
      <div className="
        flex-[2] flex flex-col justify-center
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
