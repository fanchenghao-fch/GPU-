import { useState, useMemo } from 'react';
import { calculate, getSelectOptions } from '@calculator/index.js';
import { THEORETICAL_PRECISIONS } from '@calculator/constants/precision.js';

export function useCalculator() {
  const options = useMemo(() => getSelectOptions(), []);

  const [modelId, setModelId] = useState(() => (
    options.models.find((model) => !model.unavailableReason)?.id ?? options.models[0]?.id ?? ''
  ));
  const [gpuId, setGpuId] = useState(options.gpus[0]?.id ?? '');
  const [presetId, setPresetId] = useState(options.presets[0]?.id ?? '');

  // 当前 SKU 支持的精度列表（精度下拉按 SKU 联动；公式层 BYTES_PER_PARAM 仍保留全部精度定义）
  const supportedPrecisions = useMemo(() => {
    const gpu = options.gpus.find((g) => g.id === gpuId);
    return gpu?.supportedPrecisions ?? [];
  }, [options.gpus, gpuId]);

  const precisionOptions = supportedPrecisions.map((id) => ({ id, displayName: id }));
  if (gpuId) {
    for (const id of THEORETICAL_PRECISIONS) {
      if (!supportedPrecisions.includes(id)) {
        precisionOptions.push({ id, displayName: `${id}（理论估算）` });
      }
    }
  }

  const [precision, setPrecision] = useState(supportedPrecisions[0] ?? '');

  // 切换 SKU：同步把精度重置为该 SKU 支持的第一项，避免残留上一个 SKU 的非法精度
  const handleGpuChange = (id) => {
    setGpuId(id);
    const next = options.gpus.find((g) => g.id === id);
    if (next) setPrecision(next.supportedPrecisions[0] ?? '');
  };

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
    gpuId, handleGpuChange,
    presetId, setPresetId,
    precision, setPrecision,
    precisionOptions,
    result,
  };
}
