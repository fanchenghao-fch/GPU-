import { useCalculator } from '../hooks/useCalculator';
import Selector from './Selector';
import ResultCard from './ResultCard';
import MemoryBreakdown from './MemoryBreakdown';
import FormulaSteps from './FormulaSteps';

export default function Calculator() {
  const {
    options,
    modelId, setModelId,
    gpuId, handleGpuChange,
    presetId, setPresetId,
    precision, setPrecision,
    precisionOptions,
    result,
  } = useCalculator();

  return (
    <div className="
      w-full max-w-lg
      backdrop-blur-[40px] bg-white/40
      border border-white/30
      rounded-3xl shadow-xl
      p-6 sm:p-8
      space-y-6
    ">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-800 text-center">
        大模型部署卡数计算器
      </h1>

      <div className="space-y-4">
        <Selector
          label="模型"
          value={modelId}
          onChange={setModelId}
          items={options.models.map((model) => ({
            ...model,
            label: model.unavailableReason
              ? `${model.displayName}（暂无卡数）`
              : `${model.displayName}（${Number(model.paramsB.toFixed(2))}B）`,
          }))}
          displayKey="label"
        />
        <Selector
          label="SKU"
          value={gpuId}
          onChange={handleGpuChange}
          items={options.gpus}
        />
        <Selector
          label="SLA 预设"
          value={presetId}
          onChange={setPresetId}
          items={options.presets}
          subtitleKey="description"
        />
        <Selector
          label="精度"
          value={precision}
          onChange={setPrecision}
          items={precisionOptions}
        />
      </div>

      {result && !result.error && (
        <>
          <ResultCard result={result} />
          <MemoryBreakdown memory={result.modelMemoryGB} />
          <FormulaSteps formula={result.formula} />
          {result.notes.length > 0 && (
            <ul className="space-y-1 text-xs leading-relaxed text-slate-600">
              {result.notes.map((note) => <li key={note}>{note}</li>)}
            </ul>
          )}
        </>
      )}

      {result?.error && (
        <div role="status" className="text-slate-700 text-sm text-center">
          {result.error}
        </div>
      )}
    </div>
  );
}
