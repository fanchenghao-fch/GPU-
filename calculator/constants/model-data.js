/**
 * 最新飞书「通用语言与多模态模型」导出中的型号。company 沿用表单厂商列。
 * source 和 configSource
 * 指向发布方资料及架构配置。paramsB 使用十亿参数为单位。
 * parameterBasis 为 checkpoint 时含发布检查点中的权重，published 为厂商披露规模。
 *
 * cacheGroups 按每次请求记录层数、每个缓存位置的元素数，
 * 并可指定窗口 token 数、压缩步长及固定的每元素字节数。
 * recurrentStateBytes 是每次请求的固定循环状态，fp4WeightBytes 是扣除仓库
 * 中其他格式后的 FP4 检查点权重大小。缺少关键资料时保留 unavailableReason。
 */
export const MODEL_DATA = [
  {
    id: "qwen4-max",
    displayName: "Qwen4-Max",
    company: "阿里巴巴",
    architecture: "moe",
    source: "https://help.aliyun.com/zh/model-studio/qwen4-max",
    paramsB: 2400,
    parameterBasis: "published",
    parameterSource: "https://qwen.ai/blog/qwen4-max",
    unavailableReason: "厂商仅提供 API，公开资料未提供可部署权重与完整缓存配置。",
  },
  {
    id: "qwen3.8-2.4t-a95b",
    displayName: "Qwen3.8-2.4T-A95B",
    company: "阿里巴巴",
    architecture: "moe",
    source: "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B",
    paramsB: 2446.1827,
    parameterBasis: "checkpoint",
    activeParamsB: 95,
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/blob/main/config.json",
    maxContext: 262144,
    cacheGroups: [
      { layers: 23, elements: 2048 },
    ],
    recurrentStateBytes: 590118912,
  },
  {
    id: "qwen3.8-flash-next",
    displayName: "Qwen3.8-Flash-Next",
    company: "阿里巴巴",
    architecture: "moe",
    source: "https://huggingface.co/Qwen/Qwen3.8-Flash-Next",
    paramsB: 180.0,
    parameterBasis: "checkpoint",
    activeParamsB: 6,
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/Qwen/Qwen3.8-Flash-Next/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 12, elements: 1024 },
      { layers: 12, elements: 128, stride: 4 },
    ],
    recurrentStateBytes: 116195328,
    estimateNote: "按全量权重驻留估算，N-gram 嵌入卸载可改变实际显存。",
  },
  {
    id: "qwen3.8-27b",
    displayName: "Qwen3.8-27B",
    company: "阿里巴巴",
    architecture: "dense",
    source: "https://huggingface.co/Qwen/Qwen3.8-27B",
    paramsB: 27.7814,
    parameterBasis: "checkpoint",
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/Qwen/Qwen3.8-27B/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 16, elements: 2048 },
    ],
    recurrentStateBytes: 154927104,
  },
  {
    id: "qwen3.6-27b",
    displayName: "Qwen3.6-27B",
    company: "阿里巴巴",
    architecture: "dense",
    source: "https://huggingface.co/Qwen/Qwen3.6-27B",
    paramsB: 27.7814,
    parameterBasis: "checkpoint",
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/Qwen/Qwen3.6-27B/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 16, elements: 2048 },
    ],
    recurrentStateBytes: 154927104,
  },
  {
    id: "qwen3.6-35b-a3b",
    displayName: "Qwen3.6-35B-A3B",
    company: "阿里巴巴",
    architecture: "moe",
    source: "https://huggingface.co/Qwen/Qwen3.6-35B-A3B",
    paramsB: 35.9518,
    parameterBasis: "checkpoint",
    activeParamsB: 3,
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/Qwen/Qwen3.6-35B-A3B/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 10, elements: 1024 },
    ],
    recurrentStateBytes: 64880640,
  },
  {
    id: "qwen3.5-9b",
    displayName: "Qwen3.5-9B",
    company: "阿里巴巴",
    architecture: "dense",
    source: "https://huggingface.co/Qwen/Qwen3.5-9B",
    paramsB: 9.6531,
    parameterBasis: "checkpoint",
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/Qwen/Qwen3.5-9B/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 8, elements: 2048 },
    ],
    recurrentStateBytes: 51904512,
  },
  {
    id: "qwen3.5-4b",
    displayName: "Qwen3.5-4B",
    company: "阿里巴巴",
    architecture: "dense",
    source: "https://huggingface.co/Qwen/Qwen3.5-4B",
    paramsB: 4.6599,
    parameterBasis: "checkpoint",
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/Qwen/Qwen3.5-4B/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 8, elements: 2048 },
    ],
    recurrentStateBytes: 51904512,
  },
  {
    id: "qwen3-coder-next",
    displayName: "Qwen3-Coder-Next",
    company: "阿里巴巴",
    architecture: "moe",
    source: "https://huggingface.co/Qwen/Qwen3-Coder-Next",
    paramsB: 79.6744,
    parameterBasis: "checkpoint",
    activeParamsB: 3,
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/Qwen/Qwen3-Coder-Next/blob/main/config.json",
    maxContext: 262144,
    cacheGroups: [
      { layers: 12, elements: 1024 },
    ],
    recurrentStateBytes: 77856768,
  },
  {
    id: "qwen3-omni-30b-a3b-instruct",
    displayName: "Qwen3-Omni-30B-A3B-Instruct",
    company: "阿里巴巴",
    architecture: "moe",
    source: "https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct",
    paramsB: 35.2598,
    parameterBasis: "checkpoint",
    activeParamsB: 3,
    attnArch: "standard",
    configSource: "https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct/blob/main/config.json",
    multimodal: true,
    maxContext: 65536,
    cacheGroups: [
      { layers: 48, elements: 1024 },
    ],
    estimateNote: "权重包含音视频相关组件；缓存按文本输出的 Thinker 计算。",
  },
  {
    id: "qwen3-vl-8b-instruct",
    displayName: "Qwen3-VL-8B-Instruct",
    company: "阿里巴巴",
    architecture: "dense",
    source: "https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct",
    paramsB: 8.7671,
    parameterBasis: "checkpoint",
    attnArch: "standard",
    configSource: "https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 36, elements: 2048 },
    ],
  },
  {
    id: "deepseek-v4.1-flash-1214",
    displayName: "DeepSeek-V4.1-Flash-1214",
    company: "DeepSeek",
    architecture: "moe",
    source: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214",
    paramsB: 763.2053,
    parameterBasis: "checkpoint",
    activeParamsB: 16,
    attnArch: "hca_mla",
    configSource: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    fp4KVPrecision: "FP4",
    cacheGroups: [
      { layers: 1, elements: 890, bytesPerElement: 1 },
      { layers: 40, elements: 512, window: 128, bytesPerElement: 0.5625 },
    ],
    estimateNote: "模型主干为 552B，常规精度按发布检查点的约 763B 估算，FP4 采用 1214 版权重文件大小。全局缓存按报告的 890 字节/token 估算，另计滑窗状态。",
    fp4WeightBytes: 510296712944,
    fp4Source: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/tree/main",
  },
  {
    id: "deepseek-v4.1-flash-1017",
    displayName: "DeepSeek-V4.1-Flash-1017",
    company: "DeepSeek",
    architecture: "moe",
    source: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017",
    paramsB: 763,
    parameterBasis: "checkpoint",
    activeParamsB: 16,
    attnArch: "hca_mla",
    configSource: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    fp4KVPrecision: "FP4",
    cacheGroups: [
      { layers: 1, elements: 890, bytesPerElement: 1 },
      { layers: 40, elements: 512, window: 128, bytesPerElement: 0.5625 },
    ],
    estimateNote: "模型主干为 552B，常规精度按发布检查点的约 763B 估算，FP4 采用权重文件大小。全局缓存按报告的 890 字节/token 估算，另计滑窗状态。",
    fp4WeightBytes: 510296708312,
    fp4Source: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017",
  },
  {
    id: "deepseek-v4-pro-0813",
    displayName: "DeepSeek-V4-Pro-0813",
    company: "DeepSeek",
    architecture: "moe",
    source: "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813",
    paramsB: 1650.4979,
    parameterBasis: "checkpoint",
    activeParamsB: 49,
    attnArch: "hca_mla",
    configSource: "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/blob/main/config.json",
    maxContext: 1048576,
    fp4KVPrecision: "FP8",
    cacheGroups: [
      { layers: 61, elements: 512, window: 128 },
      { layers: 30, elements: 512, stride: 4 },
      { layers: 30, elements: 128, stride: 4, bytesPerElement: 0.5625 },
      { layers: 31, elements: 512, stride: 128 },
    ],
    estimateNote: "缓存含滑窗、分层压缩和 FP4 索引。未计框架额外的缓存块对齐。",
    fp4WeightBytes: 892744322880,
    fp4Source: "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813",
  },
  {
    id: "deepseek-v4-flash-0731",
    displayName: "DeepSeek-V4-Flash-0731",
    company: "DeepSeek",
    architecture: "moe",
    source: "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731",
    paramsB: 304.1804,
    parameterBasis: "checkpoint",
    activeParamsB: 13,
    attnArch: "hca_mla",
    configSource: "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/blob/main/config.json",
    maxContext: 1048576,
    fp4KVPrecision: "FP8",
    cacheGroups: [
      { layers: 43, elements: 512, window: 128 },
      { layers: 21, elements: 512, stride: 4 },
      { layers: 21, elements: 128, stride: 4, bytesPerElement: 0.5625 },
      { layers: 20, elements: 512, stride: 128 },
    ],
    estimateNote: "缓存含滑窗、分层压缩和 FP4 索引。未计框架额外的缓存块对齐。",
    fp4WeightBytes: 166886535336,
    fp4Source: "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731",
  },
  {
    id: "glm-5.4",
    displayName: "GLM-5.4",
    company: "智谱",
    architecture: "moe",
    source: "https://docs.z.ai/guides/llm/glm-5.4",
    paramsB: 750,
    parameterBasis: "published",
    unavailableReason: "厂商仅提供 API，公开资料未提供可部署权重与完整缓存配置。",
  },
  {
    id: "glm-5.3",
    displayName: "GLM-5.3",
    company: "智谱",
    architecture: "moe",
    source: "https://huggingface.co/zai-org/GLM-5.3",
    paramsB: 753.3299,
    parameterBasis: "checkpoint",
    attnArch: "mla",
    configSource: "https://huggingface.co/zai-org/GLM-5.3/blob/main/config.json",
    maxContext: 1048576,
    cacheGroups: [
      { layers: 78, elements: 576 },
      { layers: 78, elements: 128 },
    ],
    estimateNote: "稀疏注意力仍按历史索引及压缩 KV 驻留估算；索引共享和框架优化可降低显存。",
  },
  {
    id: "glm-5.3-flash",
    displayName: "GLM-5.3-Flash",
    company: "智谱",
    architecture: "moe",
    source: "https://huggingface.co/zai-org/GLM-5.3-Flash",
    paramsB: 321.323,
    parameterBasis: "checkpoint",
    activeParamsB: 18,
    attnArch: "kda_mla",
    configSource: "https://huggingface.co/zai-org/GLM-5.3-Flash/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    cacheGroups: [
      { layers: 11, elements: 512 },
      { layers: 11, elements: 128 },
    ],
    estimateNote: "稀疏层按完整历史索引估算；线性层的运行状态由其他显存比例覆盖。",
  },
  {
    id: "kimi-k3.1-pro",
    displayName: "Kimi-K3.1-Pro",
    company: "月之暗面",
    architecture: "moe",
    source: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro",
    paramsB: 2780.1104,
    parameterBasis: "checkpoint",
    activeParamsB: 104,
    attnArch: "kda_mla",
    configSource: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    cacheGroups: [
      { layers: 24, elements: 576 },
      { layers: 24, elements: 128 },
    ],
    recurrentStateBytes: 454459392,
    estimateNote: "KDA 固定状态单列计入其他显存；Gated DSA 索引按完整历史估算。",
    fp4WeightBytes: 1561293160568,
    fp4Source: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro",
  },
  {
    id: "kimi-k3",
    displayName: "Kimi-K3",
    company: "月之暗面",
    architecture: "moe",
    source: "https://huggingface.co/moonshotai/Kimi-K3",
    paramsB: 2779.9318,
    parameterBasis: "checkpoint",
    activeParamsB: 104,
    attnArch: "kda_mla",
    configSource: "https://huggingface.co/moonshotai/Kimi-K3/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    cacheGroups: [
      { layers: 24, elements: 576 },
    ],
    recurrentStateBytes: 454459392,
    fp4WeightBytes: 1560936091448,
    fp4Source: "https://huggingface.co/moonshotai/Kimi-K3",
  },
  {
    id: "kimi-linear-48b-a3b-instruct",
    displayName: "Kimi-Linear-48B-A3B-Instruct",
    company: "月之暗面",
    architecture: "moe",
    source: "https://huggingface.co/moonshotai/Kimi-Linear-48B-A3B-Instruct",
    paramsB: 49.1227,
    parameterBasis: "checkpoint",
    activeParamsB: 3,
    attnArch: "kda_mla",
    configSource: "https://huggingface.co/moonshotai/Kimi-Linear-48B-A3B-Instruct/blob/main/config.json",
    maxContext: 1048576,
    cacheGroups: [
      { layers: 7, elements: 576 },
    ],
    recurrentStateBytes: 43909120,
  },
  {
    id: "minimax-m4",
    displayName: "MiniMax-M4",
    company: "MiniMax",
    architecture: "moe",
    source: "https://github.com/MiniMax-AI/MiniMax-M4",
    paramsB: 2740,
    activeParamsB: 66,
    parameterBasis: "published",
    unavailableReason: "厂商已发布技术报告，公开仓库尚未提供可部署的 M4 权重。",
  },
  {
    id: "minimax-m3.1-flash",
    displayName: "MiniMax-M3.1-Flash",
    company: "MiniMax",
    architecture: "moe",
    source: "https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash",
    paramsB: 428,
    parameterBasis: "published",
    activeParamsB: 23,
    attnArch: "sparse",
    configSource: "https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    cacheGroups: [
      { layers: 60, elements: 1024 },
      { layers: 60, elements: 128 },
    ],
    estimateNote: "MSA 按完整历史保留主 KV，并为每个稀疏层另计共享的索引 Key。",
    fp4WeightBytes: 250116419880,
    fp4Source: "https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash",
  },
  {
    id: "hy4",
    displayName: "Hy4",
    company: "腾讯",
    architecture: "moe",
    source: "https://huggingface.co/tencent/Hy4",
    paramsB: 774.434,
    parameterBasis: "checkpoint",
    attnArch: "mla",
    configSource: "https://huggingface.co/tencent/Hy4/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    cacheGroups: [
      { layers: 78, elements: 576 },
      { layers: 78, elements: 128 },
    ],
    estimateNote: "稀疏注意力仍按历史索引及压缩 KV 驻留估算；索引共享和框架优化可降低显存。",
  },
  {
    id: "hy4-base",
    displayName: "Hy4-base",
    company: "腾讯",
    architecture: "moe",
    source: "https://huggingface.co/tencent/Hy4-base",
    paramsB: 771.1425,
    parameterBasis: "checkpoint",
    attnArch: "mla",
    configSource: "https://huggingface.co/tencent/Hy4-base/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    cacheGroups: [
      { layers: 78, elements: 576 },
      { layers: 78, elements: 128 },
    ],
    estimateNote: "稀疏注意力仍按历史索引及压缩 KV 驻留估算；索引共享和框架优化可降低显存。",
  },
  {
    id: "hy4-flash",
    displayName: "Hy4-flash",
    company: "腾讯",
    architecture: "moe",
    source: "https://huggingface.co/tencent/Hy4-flash",
    paramsB: 220.2604,
    parameterBasis: "checkpoint",
    activeParamsB: 12,
    attnArch: "hca_mla",
    configSource: "https://huggingface.co/tencent/Hy4-flash/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    cacheGroups: [
      { layers: 12, elements: 576 },
      { layers: 12, elements: 128, stride: 4 },
      { layers: 30, elements: 576, window: 512 },
    ],
    estimateNote: "按原始压缩索引分组和局部窗口估算，未扣除进一步的引擎共享。",
  },
  {
    id: "hy4-flash-base",
    displayName: "Hy4-flash-base",
    company: "腾讯",
    architecture: "moe",
    source: "https://huggingface.co/tencent/Hy4-flash-base",
    paramsB: 219.4055,
    parameterBasis: "checkpoint",
    attnArch: "hca_mla",
    configSource: "https://huggingface.co/tencent/Hy4-flash-base/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    cacheGroups: [
      { layers: 12, elements: 576 },
      { layers: 12, elements: 128, stride: 4 },
      { layers: 30, elements: 576, window: 512 },
    ],
    estimateNote: "按原始压缩索引分组和局部窗口估算，未扣除进一步的引擎共享。",
  },
  {
    id: "wemm-video-35b-a3b",
    displayName: "WeMM-Video-35B-A3B",
    company: "腾讯",
    architecture: "moe",
    source: "https://huggingface.co/tencent/WeMM-Video-35BA3B",
    paramsB: 36.1776,
    parameterBasis: "checkpoint",
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/tencent/WeMM-Video-35BA3B/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 10, elements: 1024 },
    ],
    recurrentStateBytes: 64880640,
    fp4WeightBytes: 25882672232,
    fp4Source: "https://huggingface.co/tencent/WeMM-Video-35BA3B-NVFP4",
  },
  {
    id: "wemm-video-9b",
    displayName: "WeMM-Video-9B",
    company: "腾讯",
    architecture: "dense",
    source: "https://huggingface.co/tencent/WeMM-Video-9B",
    paramsB: 10.4886,
    parameterBasis: "checkpoint",
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/tencent/WeMM-Video-9B/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 8, elements: 2048 },
    ],
    recurrentStateBytes: 51904512,
    fp4WeightBytes: 14031448944,
    fp4Source: "https://huggingface.co/tencent/WeMM-Video-9B-NVFP4",
  },
  {
    id: "wemm-ecom-35b-a3b",
    displayName: "WeMM-Ecom-35B-A3B",
    company: "腾讯",
    architecture: "moe",
    source: "https://huggingface.co/tencent/WeMM-Ecom-35B-A3B",
    paramsB: 35.1072,
    parameterBasis: "checkpoint",
    attnArch: "linear_hybrid",
    configSource: "https://huggingface.co/tencent/WeMM-Ecom-35B-A3B/blob/main/config.json",
    multimodal: true,
    maxContext: 262144,
    cacheGroups: [
      { layers: 10, elements: 1024 },
    ],
    recurrentStateBytes: 64880640,
  },
  {
    id: "hy3",
    displayName: "Hy3",
    company: "腾讯",
    architecture: "moe",
    source: "https://huggingface.co/tencent/Hy3",
    paramsB: 298.7862,
    parameterBasis: "checkpoint",
    attnArch: "standard",
    configSource: "https://huggingface.co/tencent/Hy3/blob/main/config.json",
    maxContext: 262144,
    cacheGroups: [
      { layers: 80, elements: 2048 },
    ],
  },
  {
    id: "hunyuan-a13b-instruct",
    displayName: "Hunyuan-A13B-Instruct",
    company: "腾讯",
    architecture: "moe",
    source: "https://huggingface.co/tencent/Hunyuan-A13B-Instruct",
    paramsB: 80.3932,
    parameterBasis: "checkpoint",
    activeParamsB: 13,
    attnArch: "standard",
    configSource: "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/blob/main/config.json",
    maxContext: 32768,
    cacheGroups: [
      { layers: 32, elements: 2048 },
    ],
  },
  {
    id: "step-5-preview",
    displayName: "Step-5-Preview",
    company: "阶跃星辰",
    architecture: "moe",
    source: "https://huggingface.co/stepfun-ai/Step-5-Preview",
    paramsB: 604.3395,
    parameterBasis: "checkpoint",
    attnArch: "sliding",
    configSource: "https://huggingface.co/stepfun-ai/Step-5-Preview/blob/main/config.json",
    multimodal: true,
    maxContext: 1048576,
    cacheGroups: [
      { layers: 23, elements: 1536 },
      { layers: 69, elements: 1536, window: 512 },
    ],
  },
  {
    id: "ernie-5.5-flash-preview",
    displayName: "ERNIE-5.5-Flash-Preview",
    company: "百度",
    architecture: "moe",
    source: "https://huggingface.co/baidu/ERNIE-5.5-Flash-Preview",
    paramsB: 299.5592,
    parameterBasis: "checkpoint",
    activeParamsB: 14,
    attnArch: "hca_mla",
    configSource: "https://huggingface.co/baidu/ERNIE-5.5-Flash-Preview/blob/main/config.json",
    maxContext: 1048576,
    fp4KVPrecision: "FP8",
    cacheGroups: [
      { layers: 37, elements: 512, stride: 128 },
      { layers: 37, elements: 512, window: 128 },
      { layers: 6, elements: 576 },
      { layers: 6, elements: 128, bytesPerElement: 0.5625 },
    ],
    estimateNote: "HCA 同时计压缩历史与局部窗口；MLA-DSA 层另计索引。",
    fp4WeightBytes: 165901394480,
    fp4Source: "https://huggingface.co/baidu/ERNIE-5.5-Flash-Preview",
  },
  {
    id: "ernie-5.5-flash-base",
    displayName: "ERNIE-5.5-Flash-Base",
    company: "百度",
    architecture: "moe",
    source: "https://huggingface.co/baidu/ERNIE-5.5-Flash-Base",
    paramsB: 280.0,
    parameterBasis: "published",
    activeParamsB: 14,
    attnArch: "hca_mla",
    configSource: "https://huggingface.co/baidu/ERNIE-5.5-Flash-Base/blob/main/config.json",
    maxContext: 1048576,
    cacheGroups: [
      { layers: 37, elements: 512, stride: 128 },
      { layers: 37, elements: 512, window: 128 },
      { layers: 6, elements: 576 },
      { layers: 6, elements: 128 },
    ],
    estimateNote: "HCA 同时计压缩历史与局部窗口；MLA-DSA 层另计索引。",
  },
];

/**
 * 根据 ID 查找模型配置
 * @param {string} id - 模型 ID
 * @returns {object} 模型配置对象
 */
export function getModelById(id) {
  const model = MODEL_DATA.find((m) => m.id === id);
  if (!model) {
    throw new Error(`未知模型: "${id}"，可选: ${MODEL_DATA.map((m) => m.id).join(', ')}`);
  }
  return model;
}

/**
 * 获取目录中的模型（含已记录无法估算原因的型号）
 * @param {'all'|'dense'|'moe'} architecture - 按架构过滤
 */
export function getAvailableModels(architecture = 'all') {
  const available = MODEL_DATA.filter((m) => m.available !== false);
  if (architecture === 'dense') return available.filter((m) => m.architecture === 'dense');
  if (architecture === 'moe') return available.filter((m) => m.architecture === 'moe');
  return available;
}

/**
 * KV Cache 的 KV 投影维度
 *
 * 对于 standard / cla / linear_hybrid 模型：
 *   kvDim = numKVHeads × headDim
 *   GQA（Grouped Query Attention）下，kvDim < hiddenDim
 *
 * 对于 MLA / kda_mla 模型：
 *   请使用 getMLADim() 获取 MLA 特有的隐向量维度
 *
 * 对于 hca_mla 模型：
 *   请直接使用 model.effectiveKVDim
 */
export function getKVDim(model) {
  return model.numKVHeads * model.headDim;
}

/**
 * MLA（Multi-head Latent Attention）的 KV 联合隐向量维度
 * = kvLoraRank + qkRopeHeadDim
 *
 * 仅在 attnArch === 'mla' 或 'kda_mla' 时有效
 */
export function getMLADim(model) {
  if (model.attnArch !== 'mla' && model.attnArch !== 'kda_mla') {
    throw new Error(`getMLADim 仅适用于 attnArch='mla' 或 'kda_mla' 的模型，当前模型为 '${model.attnArch}'`);
  }
  return model.kvLoraRank + model.qkRopeHeadDim;
}

/**
 * 检查模型是否使用 MLA 或 KDA+MLA 压缩 KV
 */
export function isMLA(model) {
  return model.attnArch === 'mla' || model.attnArch === 'kda_mla';
}
