# 大模型部署卡数计算器 — 版本说明

## 2026-12-16 FP8 估算

四款 SKU 的精度栏均可选择 FP8。曦云 C600-U 显示「FP8」，其余三款显示「FP8（理论估算）」。理论估算结果会提醒使用者核对实际硬件和推理框架。FP8 权重显存按每参数 1 字节计算。

## 2026-12-15 模型目录精简

模型下拉列表按最新版飞书导出的「通用语言与多模态模型」排列。保留表内 35 款型号，移除表外 39 款，标签采用表单中的厂商和型号，格式为「公司-模型型号」。例如 `DeepSeek-DeepSeek-V4.1-Flash-1214`。

其中 32 款可估算，10 款有已核验的 FP4 权重文件。选择 Qwen4-Max、GLM-5.4 和 MiniMax-M4 时，页面会说明无法给出卡数的原因。

## 2026-12-15 首次版本更新（归档）

模型库以飞书导出的「通用语言与多模态模型」为基础，并补入后续发布的 DeepSeek-V4.1-Flash-1214。目录含 74 个型号，69 个可估算卡数。Qwen4-Max、GLM-5.4 和 MiniMax-M4 缺少公开可部署权重或完整规格，Edge0-145B 和 Edge0-120B 使用 SSD 专家流式加载，当前单纯按显存估算的公式不适用。这 5 个型号在下拉列表保留，并显示原因。

[模型配置](../calculator/constants/model-data.js)逐项记录发布方模型卡、配置及使用的 FP4 权重来源。参数量采用发布检查点的逻辑参数数目或厂商披露规模，口径记录在参数字段旁。检查点可能包含多模态组件及推测解码权重，容量口径可与型号中的标称规模不同。MoE 默认按全量权重驻留预估，激活参数量供参考。

- FP4 使用已核验的发布权重文件时，保留混合精度权重及量化缩放数据。当前有 20 个型号符合这个口径。其他 FP4 估算按每参数 0.5 字节。各 GPU SKU 的 FP4 原生支持尚未确认，界面显示「FP4（理论估算）」。
- FP4 估算中的 KV Cache 默认 BF16。官方资料指定缓存精度时采用对应配置。按注意力分组计算全局、滑窗、压缩缓存和索引。循环层按每次访问缓存，权重只计一次。线性注意力或 Mamba 的固定状态在可计算时计入其他显存。
- SLA 上下文超过模型已核验上限时显示上限。多模态卡数按文本 SLA 估算，图像、音频及视频输入的额外开销取决于实际输入。
- 本次发布目标为 Vercel 国际站。国内 COS 发布另行安排。

### 型号变化

**沿用型号（9）**

Qwen3.6-27B、Qwen3.6-35B-A3B、Qwen3.5-9B、Qwen3.5-4B、DeepSeek-V3.2、Kimi-K3、MiniMax-M3、MiniMax-M2.5、Hy3。

**从旧目录移除（20）**

Qwen3.5-0.8B、Qwen3.5-2B、Qwen3.5-122B-A10B、Qwen3.5-397B-A17B、Qwen3-235B-A22B、DeepSeek-R1-Distill-Llama-8B、DeepSeek-R1-Distill-Qwen-14B、DeepSeek-R1-Distill-Qwen-14B-Dense、DeepSeek-R1-Distill-Qwen-32B、DeepSeek-R1-Distill-Llama-70B、DeepSeek-V4-Flash、DeepSeek-V4-Pro、GLM-4.5、GLM-4.5-Air、GLM-5.1、GLM-5.2、MiniMax-M1、MiniMax-M2.7、Kimi-K2.6、Hunyuan-A13B。

**新增或替换（65）**

DeepSeek-V4-Flash、DeepSeek-V4-Pro 和 Hunyuan-A13B 改用表单指定的版本名，参数和公式按对应版本重新核对。

| 厂商（表单原文） | 新增或替换的型号 |
| --- | --- |
| 阿里巴巴 | Qwen4-Max、Qwen3.8-2.4T-A95B、Qwen3.8-Flash-Next、Qwen3.8-27B、Qwen3-Coder-Next、Qwen3-VL-8B-Instruct |
| DeepSeek | DeepSeek-V4.1-Flash-1214、DeepSeek-V4.1-Flash-1017、DeepSeek-V4-Pro-0813、DeepSeek-V4-Flash-0731、DeepSeek-R1-0528 |
| 智谱 | GLM-5.4、GLM-5.3、GLM-5.3-Flash、GLM-4.7-Flash |
| 月之暗面 | Kimi-K3.1-Pro、Kimi-Linear-48B-A3B-Instruct |
| MiniMax | MiniMax-M4、MiniMax-M3.1-Flash |
| 腾讯 | Hy4、Hy4-base、Hy4-flash、Hy4-flash-base、WeMM-Video-35B-A3B、WeMM-Video-9B、WeMM-Ecom-35B-A3B、Hunyuan-A13B-Instruct |
| 阶跃星辰 | Step-5-Preview、Step-3.7-Flash |
| 百度 | ERNIE-5.5-Flash-Preview、ERNIE-5.5-Flash-Base、ERNIE-4.5-VL-28B-A3B-PT |
| Google | gemma-4-31B-it、gemma-4-26B-A4B-it、gemma-4-12B-it、gemma-4-E4B-it |
| Meta | Llama-4-Scout-17B-16E-Instruct、Llama-4-Maverick-17B-128E-Instruct、Llama-3.3-70B-Instruct |
| Mistral AI | Mistral-Large-4-1T-A52B、Mistral-Small-4-119B-2603、Devstral-Small-2-24B-Instruct-2512 |
| OpenAI | gpt-oss-20b、gpt-oss-120b |
| 微软 | Phi-4-multimodal-instruct |
| NVIDIA | NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16、NVIDIA-Nemotron-3-Super-120B-A12B-BF16、NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16 |
| 小米 | MiMo-V2.6-Flash-RL、MiMo-V2.6-Pro-RL |
| 上海人工智能实验室 | InternVL3_5-8B-HF |
| Cohere | command-a-plus-05-2026-bf16 |
| 蚂蚁集团 | Ling-3.2-air、ZoomGain-9B、Ling-3.1-flash-1019 |
| 面壁智能 / OpenBMB | MiniCPM-V-4.7-35B-A3B |
| 美团 | LongCat-2.5、LongCat-2.0 |
| Qwen | Qwen3-Omni-30B-A3B-Instruct |
| openbmb | MiniCPM-o-2_6 |
| Thinking Machines Lab | Inkling 2 Small、Inkling 2 Mini |
| 无界方舟 | Edge0-145B、Edge0-120B |
| Ricursive Intelligence | Ripple-65B-Preview |

# v1.3.0 归档

> 版本：v1.3.0  
> 日期：2026-09-08  
> 状态：生产就绪（腾讯云 COS + 自定义域名已部署，ICP/公安备案完成）

---

## 一、项目概述

大模型部署卡数计算器是一个轻量级 Web 工具，面向销售人员快速估算"跑某个 AI 模型需要多少张 GPU 卡"。纯前端 SPA，无后端/登录/数据库/分享。

**核心公式**：`卡数 = ceil(模型所需显存 / 单卡可用显存)`

- 国内部署：[https://gpu-calculator.online](https://gpu-calculator.online)（腾讯云 COS，已完成 ICP + 公安备案）
- 国际部署：[https://gpu-card-calculator.vercel.app](https://gpu-card-calculator.vercel.app)
- 仓库地址：[https://github.com/fanchenghao-fch/GPU-](https://github.com/fanchenghao-fch/GPU-)

---

## 二、技术栈

| 层 | 选型 | 版本 |
|----|------|------|
| 运行时 | Node.js (ESM) | 20+ |
| 构建 | Vite | 5.4+ |
| UI 框架 | React | 18.3 |
| CSS | Tailwind CSS | 3.4 |
| 测试 | Node.js 原生 test runner | — |
| 部署 | 腾讯云 COS（国内）/ Vercel（国际） | — |

---

## 三、文件清单（31 个文件）

```
项目根目录/
├── calculator/                         # 计算引擎（纯 JS，零运行时依赖）
│   ├── index.js                        # 主入口 calculate() / getSelectOptions()
│   ├── index.test.js                   # 103 项自动化测试
│   ├── constants/
│   │   ├── gpu-data.js                 # SKU 常量（4 款：曦思N300-A / 曦云C600-A / 曦云C600-PL / 曦云C600-U）
│   │   ├── model-data.js               # 模型常量（29 个，覆盖 6 种注意力架构）
│   │   └── precision.js                # 精度常量（7 种：FP32→INT4）
│   ├── formulas/
│   │   ├── model-memory.js             # 模型显存计算（权重 + KV Cache + 其他）
│   │   └── gpu-memory.js               # GPU 显存计算（标称 → 驱动可见 → 可用）
│   └── presets/
│       └── sla-presets.js              # SLA 预设（5 推理 + 2 训练）
├── src/                                # UI 层（React + Tailwind）
│   ├── main.jsx                        # ReactDOM 入口
│   ├── index.css                       # Tailwind directives
│   ├── App.jsx                         # 根组件：居中布局 + 备案号页脚
│   ├── hooks/
│   │   └── useCalculator.js            # 状态管理 hook（useState + useMemo）
│   └── components/
│       ├── Calculator.jsx              # 主毛玻璃卡片容器
│       ├── Selector.jsx                # 定制 <select> 下拉控件
│       ├── ResultCard.jsx              # 结果面板（卡数/服务器/利用率）
│       ├── MemoryBreakdown.jsx         # 显存明细柱状图
│       └── FormulaSteps.jsx            # 计算步骤编号列表
├── scripts/                            # 部署脚本
│   ├── deploy-cos.mjs                  # 构建 + 上传到腾讯云 COS（npm run deploy:cos）
│   └── cos.env.example                 # COS 配置模板（cos.env 已被 .gitignore 忽略）
├── markdown/                           # 文档
│   ├── VERSION.md                      # 本文件（版本说明）
│   ├── ui-design.md                    # UI 层设计文档（参考）
│   ├── 国内部署-COS.md                 # 腾讯云 COS 国内部署手册
│   └── 本地部署大模型SLA.md            # 本地部署大模型服务等级（SLA）参考
├── index.html                          # Vite 入口 HTML
├── vite.config.js                      # Vite 配置（@calculator 别名）
├── tailwind.config.js                  # Tailwind 配置
├── postcss.config.js                   # PostCSS 配置
├── vercel.json                         # Vercel 部署配置
├── package.json                        # 项目元信息与脚本
├── package-lock.json                   # 依赖锁定文件
└── .gitignore                          # Git 忽略规则
```

---

## 四、计算引擎能力

### 4.1 计算公式

来源：`calculator/formulas/gpu-memory.js` + `calculator/formulas/model-memory.js`

核心链路：

```
标称显存 → 驱动可见 → GPU 可用显存
                              ↓
模型参数 × 精度 → 权重显存 ──→ 模型总显存 → 卡数
                    KV Cache ──→
                    其他显存 ──→
```

---

#### 4.1.1 GPU 显存计算链（gpu-memory.js）

**第一层 — 驱动可见显存：**

`driverVisible = nominalGB × driverEfficiency`

- 标称显存扣除 ECC 预留、GPU 固件、显存位宽损耗（约 3%）
- driverEfficiency 典型值 = 0.97

**第二层 — 模型可用显存：**

`usable = driverVisible × inferenceRatio`

- 扣除 CUDA Context / 驱动运行时开销（kernel launch、cuDNN/cuBLAS 内部缓存）
- 推理场景 inferenceRatio 典型值 = 0.85–0.90

**第三层 — 一步计算（calcGPUUsableMemory）：**

`usable = nominalGB × driverEfficiency × inferenceRatio`

- 合并系数 = driverEfficiency × inferenceRatio（典型值 0.97 × 0.90 = 0.873）
- 曦思N300-A (n300): `48 × 0.873 = 41.90 GB`
- 曦云C600-A (c600): `144 × 0.873 = 125.71 GB`

> ⚠️ GPU 侧开销（此处 10–15%）与模型侧"其他显存"是**独立的两块**：
> - GPU 侧 → CUDA context / 驱动运行时（固定开销，不随模型变化）
> - 模型侧 → 激活值 / 临时缓冲区（随模型和 batch 变化，见 4.1.4）

---

#### 4.1.2 模型权重显存（calcWeightMemory）

`weightGB = paramsB × 10^9 × bytesPerParam / 1024^3`

- paramsB = 模型总参数量（B = 十亿），**MoE 按全量专家计算**
- bytesPerParam 由精度决定（详见 4.4 精度表）
- 例：DeepSeek-R1-Distill-Llama-70B（70.6B）@ FP16
  → `70.6 × 10^9 × 2 / 1024^3 ≈ 131.5 GB`

---

#### 4.1.3 KV Cache 显存（calcKVCache）

统一换算：

`kvCacheGB = elements × bytesPerKV / 1024^3`

- bytesPerKV 默认与权重精度一致（当前版本不分离指定 KV 精度）
- elements 按 `attnArch` 分支计算：

| 架构 | elements 公式 | 说明 |
|------|-------------|------|
| **standard** | `2 × numLayers × numKVHeads × headDim × ctx × batch` | ×2 覆盖 K 和 V；GQA 模型 kvDim < hiddenDim |
| **mla** | `numLayers × (kvLoraRank + qkRopeHeadDim) × ctx × batch` | 无 ×2，K/V 压缩为联合隐向量 |
| **cla** | `2 × (numLayers / claShareFactor) × numKVHeads × headDim × ctx × batch` | 每 claShareFactor 层共享一份 KV Cache |
| **linear_hybrid** | `2 × fullAttnLayers × numKVHeads × headDim × ctx × batch` | 仅全注意力层产生 KV Cache；M2.5 全 Lightning 层(fullAttnLayers=0)，KV Cache=0 |
| **kda_mla** | `fullAttnLayers × (kvLoraRank + qkRopeHeadDim) × ctx × batch` | KDA 层无 KV Cache |
| **hca_mla** | `effectiveKVDim × ctx × batch` | 逐层不等压缩比，使用预计算等效 KV 维度 |

计算示例：

- **standard** — R1-Distill-Llama-70B @ FP16, ctx=8192, batch=1  
  kvDim = 8 × 128 = 1024  
  elements = `2 × 80 × 1024 × 8192 × 1 = 1,342,177,280`  
  kvCache = `1,342,177,280 × 2 / 1024^3 ≈ 2.50 GB`

- **mla** — DeepSeek-V3.2 @ FP16, ctx=8192, batch=1  
  mlaDim = 512 + 64 = 576  
  elements = `61 × 576 × 8192 × 1 = 287,670,272`  
  kvCache = `287,670,272 × 2 / 1024^3 ≈ 0.54 GB`

- **hca_mla** — DeepSeek V4 Flash @ FP16, ctx=8192, batch=1  
  elements = `4176 × 8192 × 1 = 34,209,792`  
  kvCache = `34,209,792 × 2 / 1024^3 ≈ 0.064 GB`

---

#### 4.1.4 其他显存（calcOtherMemory）

`otherGB = (weightGB + kvCacheGB) × overheadRatio`

- 包含：激活值临时缓存 + 算子缓冲区 + 内存分配器碎片
- 推理场景默认 overheadRatio = 0.10（vLLM/TensorRT-LLM 实测 5–15%）
- 各 SLA 预设使用不同 overheadRatio（见 4.5）

---

#### 4.1.5 模型总显存（calcModelMemory）

`totalGB = round2(weightGB) + round2(kvCacheGB) + round2(otherGB)`

- 先各自 round2（保留 2 位小数），再求和 — 确保前端展示明细可加得上
- 例：R1-Distill-Llama-70B @ FP16, ctx=8192, batch=1, overhead=0.10  
  weight = 131.50 GB  
  kvCache = 2.50 GB  
  other = (131.50 + 2.50) × 0.10 = 13.40 GB  
  total = 131.50 + 2.50 + 13.40 = **147.40 GB**

---

#### 4.1.6 最终卡数（calculate）

```
cards       = ceil(totalGB / singleGPUUsableGB)
servers     = ceil(cards / cardsPerServer)
utilization = totalGB / (cards × singleGPUUsableGB)
```

- singleGPUUsableGB 来自 4.1.1 GPU 显存计算链
- cardsPerServer 来自 SKU 产品配置（曦思N300-A=16, 曦云C600-A=8）
- 例：147.40 GB ÷ 41.90 GB = 3.52 → ceil = **4 张曦思N300-A**，1 台服务器，利用率 88.0%

---

### 4.2 SKU 产品（4 款）

| ID | 名称 | 标称显存 | 单台卡数 | 驱动效率 | 推理可用率 | 支持精度 | 单卡可用 |
|----|------|----------|----------|----------|------------|----------|----------|
| n300 | 曦思N300-A | 48 GB | 16 | 0.97 | 0.90 | FP16/BF16/INT8 | 41.90 GB |
| c600 | 曦云C600-A | 144 GB | 8 | 0.97 | 0.90 | FP16/BF16/INT8 | 125.71 GB |
| c600-pl | 曦云C600-PL | 144 GB | 8 | 0.97 | 0.90 | FP16/BF16/INT8 | 125.71 GB |
| c600-u | 曦云C600-U | 144 GB | 8 | 0.97 | 0.90 | FP16/BF16/FP8/INT8 | 125.71 GB |

### 4.3 模型库（29 个）

按注意力架构分类：

| 架构类型 | 数量 | 代表模型 |
|----------|------|----------|
| standard (标准 GQA) | 10 | R1-Distill 系列, Qwen3-235B, GLM-4.5/4.5-Air, Hunyuan-A13B, Hy3 |
| mla (Multi-head Latent Attention) | 4 | DeepSeek-V3.2, Kimi-K2.6, GLM-5.1/5.2 |
| linear_hybrid (混合线性注意力) | 12 | MiniMax-M1/M2.5/M2.7/M3, Qwen3.5 系列, Qwen3.6 系列 |
| kda_mla (KDA + Gated MLA) | 1 | Kimi K3 |
| hca_mla (HCA + MLA) | 2 | DeepSeek V4 Flash, V4 Pro |

覆盖参数量范围：0.8B（Qwen3.5-0.8B）→ 2.8T（Kimi K3），含 Dense 和 MoE 两种参数架构。

### 4.4 精度（7 种）

| 精度 | 字节/参数 | 典型场景 |
|------|-----------|----------|
| FP32 | 4 | 传统训练 |
| TF32 | 2 | NVIDIA Ampere+ 训练 |
| BF16 | 2 | 现代大模型训练 |
| FP16 | 2 | 推理常用 |
| FP8 | 1 | H100+ 推理 |
| INT8 | 1 | 量化推理 |
| INT4 | 0.5 | 极端压缩推理 |

> 说明：公式层保留全部 7 种精度定义；UI 下拉按 SKU 联动开放其「支持精度」子集（见 4.2），FP32 / TF32 / INT4 暂不开放选择，FP8 仅曦云C600-U 支持。

### 4.5 SLA 预设（7 个）

依据《本地部署大模型服务等级（SLA）》定义，5 档推理 + 2 档训练。

**推理类（5 个，均 20 路并发）：**

| ID | 名称 | 上下文 | 并发 | 开销 | 典型场景 |
|----|------|--------|------|------|----------|
| sla-1 | SLA-1 实时交互型 | 8K | 20 | 15% | 产品问答、销售话术生成、简单知识查询 |
| sla-2 | SLA-2 标准业务型 | 16K | 20 | 15% | 多轮对话、客户画像分析、CRM 记录分析 |
| sla-3 | SLA-3 深度业务型 | 32K | 20 | 15% | 客户全景分析、复杂方案生成、多资料联合问答 |
| sla-4 | SLA-4 长文档分析型 | 64K | 20 | 15% | 会议纪要、合同、销售方案及标书分析 |
| sla-5 | SLA-5 超长文档分析型 | 128K | 20 | 15% | 整份标书、合同集、长录音转写及多文档联合分析 |

**训练类（2 个）：**

| ID | 名称 | 上下文 | 并发 | 开销 | 备注 |
|----|------|--------|------|------|------|
| training-lora | LoRA 微调 | 4K | 1 | 20% | ⚠️ 粗略估算 |
| training-full | 全量微调 | 4K | 1 | 30% | ⚠️ 偏保守 |

---

## 五、UI 设计

### 5.1 视觉风格

Apple 毛玻璃风格（Frosted Glass），三层透明度：

| 层级 | 元素 | 背景 | 模糊 |
|------|------|------|------|
| 页面背景 | `<body>` | `gradient: slate-100 → sky-50 → indigo-100` | — |
| 主卡片 | Calculator | `bg-white/40` | `backdrop-blur-[40px]` |
| 子面板 | ResultCard / MemoryBreakdown / FormulaSteps | `bg-white/25` | `backdrop-blur` |
| 下拉 | `<select>` | `bg-white/25` | `backdrop-blur` |

统一边框：`border border-white/30 shadow-xl`

### 5.2 组件结构

```
App (min-h-screen, items-start, justify-center)
└── Calculator (max-w-lg, 主毛玻璃卡片)
    ├── Selector ×4 (模型 / SKU / SLA 预设 / 精度)
    ├── ResultCard (理论卡数 + 推荐配置 | 服务器售卖)
    ├── MemoryBreakdown (权重/KV Cache/其他 柱状图)
    └── FormulaSteps (计算步骤编号列表)
```

### 5.3 交互设计

- **默认值**：四个下拉均默认选中第一项 → 页面加载即有计算结果，无空白态
- **实时更新**：任一选择变化即时重算（`useMemo` 响应式）
- **错误处理**：`try/catch` 包裹计算，异常展示为红色提示文本
- **响应式**：375px+ 视口适配，移动端 `px-4` 边距 + 触控友好的 44px+ 交互区域

---

## 六、测试覆盖（103 项）

| 测试分组 | 数量 | 覆盖内容 |
|----------|------|----------|
| 精度常量 | 7 | 所有精度 + 未知精度异常 |
| 权重显存 | 5 | Dense/MoE @ FP16/INT8/INT4 |
| KV Cache (standard) | 5 | 上下文/批次的线性缩放 |
| KV Cache (MLA) | 7 | DeepSeek-V2/V3 + 辅助函数 |
| KV Cache (CLA) | 2 | Hunyuan-Large 跨层共享 |
| KV Cache (linear_hybrid) | 4 | MiniMax-M1 / Qwen3.6 |
| KV Cache (kda_mla) | 4 | Kimi K3 KDA+MLA |
| KV Cache (hca_mla) | 4 | DeepSeek V4 Flash + V4 Pro HCA |
| GPU 显存 | 4 | 曦思N300-A / 曦云C600-A 可用显存 |
| 模型总显存 | 2 | 组合计算校验 |
| 端到端 calculate() | 16 | 覆盖所有 6 种架构 + 4 款 SKU |
| SLA 预设 | 13 | 7 预设校验 + 排序 + 批次 |
| 新预设端到端 | 6 | 128K/256K + 各架构长上下文 |
| 边界条件与回归 | 9 | 利用率/服务器/显存一致性/29 模型全量 |
| 一致性检查 | 8 | 线性缩放 + 字段完整性 |
| **合计** | **103** | |

---

## 七、部署信息

| 项目 | 详情 |
|------|------|
| 国内平台 | 腾讯云 COS 静态网站托管 |
| 国内地址 | [https://gpu-calculator.online](https://gpu-calculator.online)（自定义域名） |
| 国际平台 | Vercel |
| 国际地址 | [https://gpu-card-calculator.vercel.app](https://gpu-card-calculator.vercel.app) |
| 部署命令 | `npm run deploy:cos`（构建 + 上传，可选 `--delete` 清理远端） |
| 构建命令 | `npm run build` |
| 输出目录 | `dist` |
| 框架 | 无（静态 SPA） |
| ICP 备案号 | 沪ICP备2026042468号-1 |
| 公安备案号 | 沪公网安备31012102000212号 |

---

## 八、版本历史

| 提交 | 日期 | 说明 |
|------|------|------|
| `c80aef4` | 2026-08-09 | 初始化 — 公式模块 v1.0（6 种 KV Cache 架构 + 24 模型 + 2 GPU + 7 精度 + 7 SLA 预设 + 104 测试） |
| `040c18c` | 2026-08-09 | 文档 — UI 层设计方案（ui-design.md） |
| `dab9a3c` | 2026-08-09 | 实现 — React + Vite + Tailwind 毛玻璃风格 UI（5 组件 + 1 hook） |
| `477804c` | 2026-08-09 | 维护 — 添加 .vercel 到 .gitignore |
| `d8d395d` | 2026-08-10 | 文档 — 添加 VERSION.md 全量版本说明 |
| `3eb7e53` | 2026-08-10 | 数据 — 置换为 6 家国产厂商 30 款模型 + 型号（参数量）显示格式 |
| `e165bac` | 2026-08-10 | 修复 — 依 HF config.json 全量核验，修正 12 款模型参数 |
| `d6fe6b4` | 2026-08-10 | 文档 — 更新 VERSION.md 至 v1.1.0 |
| `4364531` | 2026-08-10 | 文档 — VERSION.md 新增 4.1 计算公式章节 |
| `d21302a` | 2026-08-11 | 维护 — 文档迁移至 markdown/ 目录 |
| `b03631a` | 2026-08-11 | 维护 — .gitignore 添加 *.xlsx |
| `4f50735` | 2026-08-12 | 功能 — SLA 预设按《本地部署大模型服务等级》重构 |
| `22b2130` | 2026-08-12 | 文档 — 添加本地部署大模型服务等级（SLA）参考文档 |
| `01e4f94` | 2026-08-13 | 功能 — 新增腾讯云 COS 国内部署（静态托管 + 部署脚本） |
| `60d990d` | 2026-08-31 | 功能 — 删除模型列表中的 deepseek-v4.1 选项（模型总数 30→29） |
| `e0d699d` | 2026-08-31 | 功能 — 网站底部悬挂 ICP 备案号 |
| `b21f5c2` | 2026-09-04 | 功能 — 网站底部悬挂公安备案号 |
| `67e8e75` | 2026-09-04 | 文档 — 添加 CLAUDE.md 项目指引（新会话自动加载） |
| `0a8072f` | 2026-09-08 | 功能 — 取消显存利用率显示，精度下拉精简为 BF16/FP16/INT8 |
| `19a3864` | 2026-09-08 | 功能 — 卡数显示改为双列（理论卡数 + 实测配置，实测向上取整到 2 的指数） |
| `3c5f190` | 2026-09-08 | 功能 — 结果区改为左右双卡片（左理论卡数/实测配置，右服务器售卖） |
| `2652eff` | 2026-09-08 | 功能 — 精度下拉增加 FP8 选项 |
| `cda7ff3` | 2026-09-08 | 功能 — 实测配置改为推荐配置，按整台服务器向上取整 |
| `f8bf742` | 2026-09-08 | 功能 — GPU 板块改为 SKU，扩充为 4 款型号并关联支持精度 |
| `c04bec2` | 2026-09-08 | 功能 — 工具更名为「大模型部署卡数计算器」并优化公式显示 |

---

## 九、已知限制

1. **训练显存估算较粗略**：仅包含权重+梯度+优化器状态，不含完整激活值反传，建议实测。LoRA 微调与全量微调预设已标注 ⚠️ 警告。
2. **KV Cache 为理论下限**：不计 attention mask 零头、padding 对齐、内存分配器碎片等实现细节（通常 ≤5% 误差）。
3. **KV Cache 使用权重精度**：实际部署中可分离指定 KV 精度（如权重 INT4 + KV FP16），当前版本统一使用选择的精度。可保守地手动选择较高精度覆盖此场景。
4. **不计分布式策略**：不建模 tensor/pipeline/expert parallelism 或序列并行的通信开销。大规模部署请参考 vLLM/TensorRT-LLM 实际基准，本工具提供初筛而非精确值。
5. **MoE 全量加载**：权重显存按总参数量（非激活参数量）计算，所有专家权重均计入。不计 expert offloading 等优化。
6. **无持久化/分享功能**：纯前端工具，无登录、无数据库、无分享链接。用户需截图保存结果。
7. **MiniMax-M2.5 KV Cache 为零**：M2.5 全部 62 层使用 Lightning 线性注意力（HF config `attn_type_list` 全为 1），无标准 full-attention 层，因此 `fullAttnLayers=0`，KV Cache=0 GB。线性注意力使用固定大小循环状态（不随 context 增长），其显存开销已包含在"其他显存"的 overhead 中。
