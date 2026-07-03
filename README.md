<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

**全球顶尖大模型统一API网关 · 一站式接入所有主流AI模型**

<p align="center">
  <a href="https://ahg.codes"><img src="https://img.shields.io/badge/官方网站-ahg.codes-blue?style=flat-square&logo=globe" alt="官网"></a>
  <a href="#"><img src="https://img.shields.io/badge/消耗倍率-0.09x-ff6b6b?style=flat-square" alt="消耗倍率"></a>
  <a href="#"><img src="https://img.shields.io/badge/充值比例-1:1-51cf66?style=flat-square" alt="充值比例"></a>
  <a href="#"><img src="https://img.shields.io/badge/原生号池-100%25官方-ffd43b?style=flat-square" alt="原生号池"></a>
  <a href="#"><img src="https://img.shields.io/badge/接口兼容-OpenAI-339af0?style=flat-square&logo=openai" alt="OpenAI兼容"></a>
</p>

**[English](#english-version) | [中文](#中文版)**

</div>

---

## 中文版

### 🎯 项目简介

蓝鹰AI网关（BlueEagle AI Gateway）是全球领先的AI大模型统一API中转平台。我们致力于打破AI模型的接入壁垒，让开发者和企业能够以**极致性价比**快速接入全球顶尖大模型，无需为每个模型单独申请API Key、处理不同的接口规范。

- 🌐 **官方网站**: [https://ahg.codes](https://ahg.codes)
- 💰 **充值比例**: 1元人民币 = 1美元官方额度
- ⚡ **消耗倍率**: 仅为官方定价的 **9%**（0.09x）
- 🔒 **100%原生官方号池**，无掺假、无共享、无二次中转

---

### ✨ 核心优势

| 特性 | 蓝鹰AI网关 | 行业常见方案 |
|------|-----------|-------------|
| **消耗倍率** | **0.09x**（9%） | 1.0x - 2.0x |
| **充值比例** | **1:1**（1元=1美元额度） | 1:0.5 - 1:0.8 |
| **号池来源** | **100%原生官方** | 掺假/共享/二次中转 |
| **接口兼容** | **完全兼容OpenAI规范** | 需适配改造 |
| **故障切换** | **毫秒级自动切换** | 手动/分钟级 |
| **负载均衡** | **多账号智能调度** | 单账号/无调度 |
| **额度有效期** | **永久有效，不清零** | 限时/按月清零 |
| **免费测试** | **注册即送额度** | 无/需付费 |

> 💡 **节省计算**：使用蓝鹰AI网关，您的AI调用成本可降低 **91%**！

---

### 📋 支持模型列表

| 厂商 | 模型系列 | 状态 |
|------|---------|------|
| OpenAI | GPT-4o / GPT-4o-mini / GPT-4 / GPT-3.5-Turbo 全系列 | ✅ 已支持 |
| Anthropic | Claude 3.5 / Claude 3 / Claude 2 全系列 | ✅ 已支持 |
| Google | Gemini 1.5 / Gemini 1.0 / Gemini Pro 全系列 | ✅ 已支持 |
| Antigravity | 全系列模型 | ✅ 已支持 |
| DeepSeek | DeepSeek-V3 / DeepSeek-Coder | 🚀 即将上线 |
| 阿里云 | 通义千问 Qwen 全系列 | 🚀 即将上线 |
| Meta | Llama 3 全系列 | 🚀 即将上线 |

> 所有模型均通过 **100%原生官方号池** 调用，确保最高质量和稳定性。

---

### 🚀 快速开始

#### 1. 获取API Key

访问 [https://ahg.codes](https://ahg.codes) 注册账号，免费获取测试额度。

#### 2. 修改 base_url

将您原有代码中的 OpenAI base_url 替换为：

```
https://ahg.codes/v1
```

#### 3. 调用示例

**curl 示例:**

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "你好，请介绍一下自己"}]
  }'
```

**Python 示例:**

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": "你好，请介绍一下自己"}
    ]
)

print(response.choices[0].message.content)
```

**Node.js 示例:**

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseUrl: 'https://ahg.codes/v1',
});

async function main() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: '你好，请介绍一下自己' }],
  });
  console.log(response.choices[0].message.content);
}

main();
```

> 🔑 **零代码迁移**：只需修改 `base_url`，现有项目无需任何其他改动！

---

### 💰 充值与计费说明

#### 计费公式

```
实际消耗 = 官方定价 × 0.09
```

#### 充值示例

| 充值金额（人民币） | 获得额度（美元） | 相当于官方价值 |
|------------------|----------------|--------------|
| 100元 | $100 | ~$100 |
| 500元 | $500 | ~$500 |
| 1000元 | $1000 | ~$1000 |

#### 使用成本对比

以 GPT-4o 输入为例（官方 $5/1M tokens）：

| 场景 | 官方价格 | 蓝鹰价格 | 节省比例 |
|------|---------|---------|---------|
| 1M tokens 输入 | $5.00 | **$0.45** | **91%** |
| 10M tokens 输入 | $50.00 | **$4.50** | **91%** |
| 100M tokens 输入 | $500.00 | **$45.00** | **91%** |

> ✅ 按量计费，用多少扣多少
> ✅ 额度永久有效，不清零、不过期
> ✅ 注册即送免费测试额度

---

### ⚔️ 竞品对比

| 维度 | 蓝鹰AI网关 | 某云API | 某聚合平台 | 某转售商 |
|------|-----------|---------|-----------|---------|
| 消耗倍率 | **0.09x** | 1.0x | 1.2x | 1.5x |
| 充值比例 | **1:1** | 1:0.6 | 1:0.5 | 1:0.4 |
| 号池质量 | **原生官方** | 掺假 | 共享池 | 二次中转 |
| 接口规范 | **OpenAI标准** | 自定义 | 部分兼容 | 需改造 |
| 故障切换 | **毫秒级自动** | 无 | 手动 | 无 |
| 额度有效期 | **永久** | 1年 | 按月清零 | 3个月 |
| 免费测试 | ✅ 注册即送 | ❌ | ❌ | ❌ |
| 负载均衡 | ✅ 智能调度 | ❌ | ❌ | ❌ |

---

### 📞 联系与支持

- 🌐 **官方网站**: [https://ahg.codes](https://ahg.codes)
- 💬 **在线客服**: 官网右下角实时聊天
- 📧 **商务合作**: 请通过官网联系

---

### ⚠️ 免责声明

1. 本服务仅作为API网关中转平台，不存储、不修改用户传输的数据内容。
2. 用户应遵守各AI模型提供商的使用条款和当地法律法规。
3. 价格可能随官方调整而变化，以官网实时价格为准。
4. 本仓库仅用于项目宣传和文档展示，不包含任何服务端代码。

---

## English Version

### 🎯 Introduction

BlueEagle AI Gateway is a leading unified API gateway for global top-tier AI models. We break down the barriers of AI model integration, enabling developers and enterprises to access world-class AI models with **ultimate cost-effectiveness** — no need to apply for separate API keys or handle different interface specifications for each model.

- 🌐 **Official Website**: [https://ahg.codes](https://ahg.codes)
- 💰 **Recharge Ratio**: 1 RMB = 1 USD official quota
- ⚡ **Consumption Rate**: Only **9%** of official pricing (0.09x)
- 🔒 **100% Native Official Account Pool**, no adulteration, no sharing, no secondary relay

---

### ✨ Core Advantages

| Feature | BlueEagle AI Gateway | Industry Average |
|---------|---------------------|------------------|
| **Consumption Rate** | **0.09x** (9%) | 1.0x - 2.0x |
| **Recharge Ratio** | **1:1** | 1:0.5 - 1:0.8 |
| **Account Source** | **100% Native Official** | Mixed/Shared/Relayed |
| **API Compatibility** | **Full OpenAI Standard** | Requires Adaptation |
| **Failover** | **Millisecond Auto-Switch** | Manual/Minutes |
| **Load Balancing** | **Multi-Account Smart** | Single/None |
| **Quota Validity** | **Permanent, Never Expires** | Time-limited/Monthly Reset |
| **Free Testing** | **Quota on Registration** | None/Paid |

> 💡 **Cost Savings**: Reduce your AI API costs by **91%** with BlueEagle AI Gateway!

---

### 📋 Supported Models

| Provider | Model Series | Status |
|----------|-------------|--------|
| OpenAI | GPT-4o / GPT-4o-mini / GPT-4 / GPT-3.5-Turbo Series | ✅ Supported |
| Anthropic | Claude 3.5 / Claude 3 / Claude 2 Series | ✅ Supported |
| Google | Gemini 1.5 / Gemini 1.0 / Gemini Pro Series | ✅ Supported |
| Antigravity | Full Series | ✅ Supported |
| DeepSeek | DeepSeek-V3 / DeepSeek-Coder | 🚀 Coming Soon |
| Alibaba Cloud | Tongyi Qianwen Qwen Series | 🚀 Coming Soon |
| Meta | Llama 3 Series | 🚀 Coming Soon |

---

### 🚀 Quick Start

#### 1. Get API Key

Visit [https://ahg.codes](https://ahg.codes) to register and get free testing quota.

#### 2. Change base_url

Replace the OpenAI base_url in your existing code with:

```
https://ahg.codes/v1
```

#### 3. Code Examples

**curl:**

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello, introduce yourself"}]
  }'
```

**Python:**

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": "Hello, introduce yourself"}
    ]
)

print(response.choices[0].message.content)
```

**Node.js:**

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseUrl: 'https://ahg.codes/v1',
});

async function main() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: 'Hello, introduce yourself' }],
  });
  console.log(response.choices[0].message.content);
}

main();
```

---

### 💰 Pricing

```
Actual Cost = Official Price × 0.09
```

| Recharge (RMB) | Quota (USD) | Official Equivalent Value |
|----------------|-------------|---------------------------|
| ¥100 | $100 | ~$100 |
| ¥500 | $500 | ~$500 |
| ¥1000 | $1000 | ~$1000 |

> ✅ Pay-as-you-go
> ✅ Permanent quota, never expires
> ✅ Free testing quota on registration

---

### ⚠️ Disclaimer

1. This service acts solely as an API gateway relay platform. We do not store or modify user data.
2. Users must comply with the terms of service of respective AI model providers and local laws.
3. Prices may change according to official adjustments; refer to the website for real-time pricing.
4. This repository is for promotional and documentation purposes only and does not contain any server-side code.

---

<div align="center">

**🦅 BlueEagle AI Gateway — 让AI触手可及，让成本不再成为门槛**

**🦅 BlueEagle AI Gateway — Making AI Accessible, Removing Cost Barriers**

[🌐 https://ahg.codes](https://ahg.codes)

</div>
