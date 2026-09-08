import { useState, useMemo } from 'react';
import { calculate, getSelectOptions } from '@calculator/index.js';

// 精度下拉仅启用以下选项；公式层 BYTES_PER_PARAM 仍保留全部精度定义（FP32/TF32/INT4 暂不启用）
const ENABLED_PRECISIONS = ['BF16', 'FP16', 'FP8', 'INT8'];

export function useCalculator() {
  const options = useMemo(() => {
    const base = getSelectOptions();
    return {
      ...base,
      precisions: base.precisions.filter((p) => ENABLED_PRECISIONS.includes(p)),
    };
  }, []);

  const [modelId, setModelId] = useState(options.models[0]?.id ?? '');
  const [gpuId, setGpuId] = useState(options.gpus[0]?.id ?? '');
  const [presetId, setPresetId] = useState(options.presets[0]?.id ?? '');
  const [precision, setPrecision] = useState(options.precisions[0] ?? '');

  const result = useMemo(() => {
    if (!modelId || !gpuId || !presetId || !precision) return null;
    try {
      return calculate(modelId, gpuId, presetId, precision);
    } catch (err) {
      return { error: err.message };
    }
  }, [modelId, gpuId, presetId, precision]);

  return {
    options,
    modelId, setModelId,
    gpuId, setGpuId,
    presetId, setPresetId,
    precision, setPrecision,
    result,
  };
}
