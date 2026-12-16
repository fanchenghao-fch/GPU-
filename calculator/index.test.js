import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { calculate, getSelectOptions } from './index.js';
import { calcWeightMemory, calcKVCache, calcModelMemory } from './formulas/model-memory.js';
import { calcGPUUsableMemory, calcDriverVisible, calcUsableMemory } from './formulas/gpu-memory.js';
import { getModelById, getAvailableModels } from './constants/model-data.js';
import { getGPUById } from './constants/gpu-data.js';
import { bytesPerParam, THEORETICAL_PRECISIONS } from './constants/precision.js';
import { getPresetById, getInferencePresets, getTrainingPresets } from './presets/sla-presets.js';

const GiB = 1024 ** 3;
const round2 = (value) => Math.round(value * 100) / 100;

describe('precision constants', () => {
  it('FP16 = 2 bytes/param', () => {
    assert.equal(bytesPerParam('FP16'), 2);
  });
  it('INT8 = 1 byte/param', () => {
    assert.equal(bytesPerParam('INT8'), 1);
  });
  it('FP32 = 4 bytes/param', () => {
    assert.equal(bytesPerParam('FP32'), 4);
  });
  it('INT4 = 0.5 bytes/param', () => {
    assert.equal(bytesPerParam('INT4'), 0.5);
  });
  it('FP8 = 1 byte/param', () => {
    assert.equal(bytesPerParam('FP8'), 1);
  });
  it('BF16 = 2 bytes/param', () => {
    assert.equal(bytesPerParam('BF16'), 2);
  });
  it('unknown precision throws', () => {
    assert.throws(() => bytesPerParam('INT2'), /未知精度/);
  });
});

describe('calcWeightMemory', () => {
  it('70B dense @ FP16 = ~131.5 GB', () => {
    const result = calcWeightMemory(70.6, 'FP16');
    assert.ok(result > 131 && result < 132, `expected ~131.5, got ${result}`);
  });

  it('8B dense @ FP16 = ~15.0 GB', () => {
    const result = calcWeightMemory(8.03, 'FP16');
    assert.ok(result > 14.9 && result < 15.1, `expected ~14.96, got ${result}`);
  });

  it('7B dense @ INT8 = ~6.6 GB', () => {
    const result = calcWeightMemory(7.07, 'INT8');
    assert.ok(result > 6.5 && result < 6.7, `expected ~6.58, got ${result}`);
  });

  it('8B dense @ INT4 = ~3.7 GB', () => {
    const result = calcWeightMemory(8.03, 'INT4');
    assert.ok(result > 3.7 && result < 3.8, `expected ~3.74, got ${result}`);
  });

  it('MoE 46.7B @ FP16 = ~87.0 GB (all experts loaded)', () => {
    const result = calcWeightMemory(46.7, 'FP16');
    assert.ok(result > 86 && result < 88, `expected ~86.98, got ${result}`);
  });
});

describe('GPU memory calculation', () => {
  it('calcDriverVisible: 80GB × 0.97 = 77.6 GB', () => {
    assert.equal(calcDriverVisible(80, 0.97), 77.6);
  });

  it('calcUsableMemory: 77.6GB × 0.85 = 65.96 GB', () => {
    assert.equal(calcUsableMemory(77.6, 0.85), 65.96);
  });

  it('N300 usable: 48 × 0.97 × 0.90 = 41.90 GB', () => {
    const gpu = getGPUById('n300');
    const result = calcGPUUsableMemory(gpu.memoryGB, gpu.driverEfficiency, gpu.inferenceRatio);
    assert.ok(result > 41 && result < 43, `expected ~41.9, got ${result}`);
  });

  it('C600 usable: 144 × 0.97 × 0.90 = 125.71 GB', () => {
    const gpu = getGPUById('c600');
    const result = calcGPUUsableMemory(gpu.memoryGB, gpu.driverEfficiency, gpu.inferenceRatio);
    assert.ok(result > 124 && result < 127, `expected ~125.7, got ${result}`);
  });
});

describe('SLA presets', () => {
  it('should have 7 presets total', () => {
    const { presets } = getSelectOptions();
    assert.equal(presets.length, 7);
  });

  it('should have 5 inference presets', () => {
    const inf = getInferencePresets();
    assert.equal(inf.length, 5);
    assert.ok(inf.every((p) => p.scenario === 'inference'));
  });

  it('should have 2 training presets', () => {
    const train = getTrainingPresets();
    assert.equal(train.length, 2);
    assert.ok(train.every((p) => p.scenario === 'training'));
  });

  const presetIds = [
    'sla-1', 'sla-2', 'sla-3', 'sla-4', 'sla-5',
    'training-lora', 'training-full',
  ];
  for (const id of presetIds) {
    it(`getPresetById("${id}") should return valid preset`, () => {
      const p = getPresetById(id);
      assert.equal(p.id, id);
      assert.ok(p.contextLen > 0, `contextLen must be > 0`);
      assert.ok(p.batchSize > 0, `batchSize must be > 0`);
      assert.ok(p.overheadRatio > 0 && p.overheadRatio < 1);
    });
  }

  it('unknown preset throws', () => {
    assert.throws(() => getPresetById('nonexistent'), /未知 SLA 预设/);
  });

  it('context lengths: sla-1(8K) < sla-2(16K) < sla-3(32K) < sla-4(64K) < sla-5(128K)', () => {
    const s1 = getPresetById('sla-1').contextLen;
    const s2 = getPresetById('sla-2').contextLen;
    const s3 = getPresetById('sla-3').contextLen;
    const s4 = getPresetById('sla-4').contextLen;
    const s5 = getPresetById('sla-5').contextLen;
    assert.ok(s1 < s2);
    assert.ok(s2 < s3);
    assert.ok(s3 < s4);
    assert.ok(s4 < s5);
  });

  it('all SLA inference presets have batchSize=20, training presets have batchSize=1', () => {
    for (let i = 1; i <= 5; i++) {
      const p = getPresetById(`sla-${i}`);
      assert.equal(p.batchSize, 20, `sla-${i}: batchSize should be 20, got ${p.batchSize}`);
    }
    assert.equal(getPresetById('training-lora').batchSize, 1);
    assert.equal(getPresetById('training-full').batchSize, 1);
  });
});

describe('模型目录', () => {
  const { models, gpus, presets, precisions } = getSelectOptions();

  it('按最新飞书导出保留 35 个唯一型号，每个型号都记录厂商', () => {
    assert.equal(models.length, 35);
    assert.equal(new Set(models.map(({ id }) => id)).size, 35);
    assert.ok(models.every(({ company }) => company && company.trim() === company));
    assert.equal(getModelById('qwen3-omni-30b-a3b-instruct').company, '阿里巴巴');
    assert.equal(getModelById('deepseek-v4.1-flash-1214').company, 'DeepSeek');
    for (const retired of [
      'deepseek-v3.2', 'gpt-oss-20b', 'llama-3.3-70b-instruct', 'minimax-m2.5', 'edge0-145b',
    ]) {
      assert.throws(() => getModelById(retired), /未知模型/);
    }
    assert.ok(precisions.includes('FP4'));
    assert.equal(gpus.length, 4);
  });

  it('保留无法可靠估算的条目，选择这些型号时不给出虚假卡数', () => {
    for (const id of ['qwen4-max', 'glm-5.4', 'minimax-m4']) {
      const model = getModelById(id);
      assert.ok(model.unavailableReason);
      assert.throws(() => calculate(id, 'n300', 'sla-1', 'FP4'), {
        message: model.unavailableReason,
      });
    }
  });

  it('可以按厂商配置中的稠密和专家架构筛选', () => {
    for (const architecture of ['dense', 'moe']) {
      const filtered = getAvailableModels(architecture);
      assert.ok(filtered.length);
      assert.ok(filtered.every((model) => model.architecture === architecture));
    }
  });

  for (const model of models.filter((entry) => !entry.unavailableReason)) {
    it(`${model.displayName} 的公开配置在各 SKU、SLA 和精度下计算一致`, () => {
      assert.ok(Number.isFinite(model.paramsB) && model.paramsB > 0);
      assert.match(model.source, /^https:\/\//);
      assert.match(model.configSource, /^https:\/\//);
      for (const group of model.cacheGroups) {
        assert.ok(Number.isInteger(group.layers) && group.layers > 0);
        assert.ok(group.elements > 0);
        assert.ok((group.stride ?? 1) > 0);
        assert.ok((group.window ?? 1) > 0);
      }
      if (model.fp4WeightBytes !== undefined) {
        assert.ok(model.fp4WeightBytes > 0);
        assert.match(model.fp4Source, /^https:\/\//);
      }

      for (const gpu of gpus) {
        for (const preset of presets) {
          for (const precision of new Set([...gpu.supportedPrecisions, ...THEORETICAL_PRECISIONS])) {
            if (model.maxContext && preset.contextLen > model.maxContext) {
              assert.throws(() => calculate(model.id, gpu.id, preset.id, precision), /超过该模型/);
              continue;
            }
            const { cards, cardsPerServer, servers, modelMemoryGB } = calculate(model.id, gpu.id, preset.id, precision);
            assert.ok(Number.isInteger(cards) && cards >= 1);
            assert.equal(cardsPerServer, gpu.cardsPerServer);
            assert.equal(servers, Math.ceil(cards / cardsPerServer));
            assert.ok(modelMemoryGB.weightGB > 0);
            assert.ok(modelMemoryGB.kvCacheGB >= 0);
            assert.equal(modelMemoryGB.totalGB, round2(
              modelMemoryGB.weightGB + modelMemoryGB.kvCacheGB + modelMemoryGB.otherGB,
            ));
          }
        }
      }
    });
  }
});

describe('模型架构与缓存', () => {
  it('GQA 的 K 和 V 分开保存', () => {
    const model = getModelById('hunyuan-a13b-instruct');
    assert.equal(calcKVCache(model, 8192, 1, 'BF16'), 1);
    assert.equal(calcKVCache(model, 8192, 4, 'BF16'), 4);
  });

  it('滑窗层的缓存随上下文增长到窗口上限，之后只有全局层继续增长', () => {
    const model = getModelById('step-5-preview');
    const perLayer = 2 * 4 * 192 * 2;
    assert.equal(calcKVCache(model, 64, 1, 'BF16'), 92 * 64 * perLayer / GiB);
    assert.equal(calcKVCache(model, 8192, 1, 'BF16'), (23 * 8192 + 69 * 512) * perLayer / GiB);
    assert.equal(calcKVCache(model, 16384, 1, 'BF16'), (23 * 16384 + 69 * 512) * perLayer / GiB);
  });

  it('稀疏 MLA 分别计入共同隐向量、RoPE 分量和索引', () => {
    const model = getModelById('glm-5.3');
    assert.equal(calcKVCache(model, 8192, 1, 'BF16'), 78 * (512 + 64 + 128) * 8192 * 2 / GiB);
  });

  it('线性注意力的固定状态单列计入其他显存', () => {
    const model = getModelById('qwen3.6-27b');
    const kv = 16 * 2 * 4 * 256 * 8192 * 2 / GiB;
    assert.equal(calcKVCache(model, 8192, 1, 'BF16'), kv);
    const result = calcModelMemory(model, 'BF16', 8192, 20, 0);
    const statePerLayer = 48 * 128 * 128 * 4 + (2 * 16 * 128 + 48 * 128) * 4 * 2;
    assert.equal(result.otherGB, round2(48 * statePerLayer * 20 / GiB));
  });

  it('只有固定循环状态的配置没有随上下文增长的 KV Cache', () => {
    const model = { paramsB: 1, cacheGroups: [], recurrentStateBytes: GiB / 8 };
    assert.equal(calcKVCache(model, 8192, 20, 'BF16'), 0);
    assert.equal(calcKVCache(model, 131072, 20, 'BF16'), 0);
    assert.equal(calcModelMemory(model, 'BF16', 8192, 20, 0).otherGB, 2.5);
  });

  it('压缩历史、FP4 索引和滑窗分别计算', () => {
    const model = getModelById('deepseek-v4-flash-0731');
    const count = (stride) => Math.ceil(8193 / stride);
    const bytes = (43 * 128 + 21 * count(4) + 20 * count(128)) * 512 + 21 * count(4) * 128 * 0.5625;
    assert.equal(calcKVCache(model, 8193, 1, 'FP8'), bytes / GiB);
  });

  it('MSA 按实际稀疏层数保留独立的索引 Key', () => {
    const flash = getModelById('minimax-m3.1-flash');
    const bytes = 60 * (1024 + 128) * 8192 * 2;
    assert.equal(calcKVCache(flash, 8192, 1, 'BF16'), bytes / GiB);
  });

  it('仍支持以传统配置对象计算 CLA、MLA 和线性混合架构', () => {
    const cla = { attnArch: 'cla', numLayers: 8, numKVHeads: 2, headDim: 128, claShareFactor: 2 };
    const mla = { attnArch: 'mla', numLayers: 8, kvLoraRank: 512, qkRopeHeadDim: 64 };
    const hybrid = { attnArch: 'linear_hybrid', fullAttnLayers: 2, numKVHeads: 2, headDim: 128 };
    assert.equal(calcKVCache(cla, 512, 1, 'BF16'), 4 * 2 * 2 * 128 * 512 * 2 / GiB);
    assert.equal(calcKVCache(mla, 512, 1, 'BF16'), 8 * 576 * 512 * 2 / GiB);
    assert.equal(calcKVCache(hybrid, 512, 1, 'BF16'), 2 * 2 * 2 * 128 * 512 * 2 / GiB);
  });
});

describe('低精度估算', () => {
  it('四种 SKU 均可计算 FP8，并根据 SKU 区分理论估算提示', () => {
    const model = getModelById('qwen3.5-9b');
    for (const gpu of getSelectOptions().gpus) {
      const result = calculate(model.id, gpu.id, 'sla-1', 'fp8');
      assert.equal(result.precision, 'FP8');
      assert.equal(result.modelMemoryGB.weightGB, round2(model.paramsB * 1e9 / GiB));
      assert.equal(result.modelMemoryGB.kvPrecision, 'FP8');
      assert.equal(result.notes.some((note) => note.includes('FP8 为理论容量估算')), gpu.id !== 'c600-u');
    }
  });

  it('没有实配文件时，FP4 按每参数半字节估算，KV 使用 BF16', () => {
    assert.equal(bytesPerParam('fp4'), 0.5);
    const model = getModelById('qwen3.5-9b');
    const result = calcModelMemory(model, 'fp4', 8192, 1, 0);
    assert.equal(result.weightGB, round2(model.paramsB * 1e9 * 0.5 / GiB));
    assert.equal(result.kvPrecision, 'BF16');
    assert.equal(result.kvCacheGB, round2(calcKVCache(model, 8192, 1, 'BF16')));
    assert.match(result.weightBasis, /标称/);
  });

  it('WeMM 的 FP4 权重保留官方文件中的混合精度与缩放数据', () => {
    const result = calculate('wemm-video-35b-a3b', 'n300', 'sla-1', 'FP4');
    assert.equal(result.modelMemoryGB.weightGB, round2(25_882_672_232 / GiB));
    assert.equal(result.modelMemoryGB.kvPrecision, 'BF16');
    assert.match(result.modelMemoryGB.weightBasis, /官方.*混合精度/);
    assert.ok(result.notes.some((note) => note.includes('理论容量估算')));
  });

  it('DeepSeek 已有明确的 KV 配置时使用已核验精度', () => {
    const result = calculate('deepseek-v4-pro-0813', 'c600-u', 'sla-1', 'FP4');
    assert.equal(result.modelMemoryGB.kvPrecision, 'FP8');
    assert.ok(result.modelMemoryGB.kvCacheGB > 0);
  });

  it('DeepSeek-V4.1-Flash-1214 使用自身的权重文件和与 1017 一致的 KV 配置', () => {
    const current = getModelById('deepseek-v4.1-flash-1214');
    const previous = getModelById('deepseek-v4.1-flash-1017');
    const result = calculate(current.id, 'c600-u', 'sla-1', 'FP4');
    assert.equal(current.fp4WeightBytes, 510_296_712_944);
    assert.notEqual(current.fp4WeightBytes, previous.fp4WeightBytes);
    assert.equal(result.modelMemoryGB.weightGB, round2(current.fp4WeightBytes / GiB));
    assert.equal(result.modelMemoryGB.kvPrecision, 'FP4');
    assert.equal(result.modelMemoryGB.kvCacheGB,
      calculate(previous.id, 'c600-u', 'sla-1', 'FP4').modelMemoryGB.kvCacheGB);
  });

  it('MiniMax-M3.1-Flash 使用厂商披露的逻辑参数量及 NVFP4 检查点实测文件大小', () => {
    const model = getModelById('minimax-m3.1-flash');
    assert.equal(model.paramsB, 428);
    assert.equal(calculate(model.id, 'c600-u', 'sla-1', 'FP4').modelMemoryGB.weightGB,
      round2(250_116_419_880 / GiB));
  });
});
