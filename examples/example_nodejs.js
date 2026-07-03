#!/usr/bin/env node
// ============================================================
// 蓝鹰AI网关 - Node.js 调用示例
// BlueEagle AI Gateway - Node.js Example
// 官网: https://ahg.codes
// 依赖: npm install openai
// ============================================================

import OpenAI from 'openai';

// 配置API Key和Base URL
const API_KEY = process.env.BLUEEAGLE_API_KEY || 'YOUR_API_KEY';
const BASE_URL = 'https://ahg.codes/v1';

const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

/**
 * 示例1: 使用 GPT-4o 进行对话
 */
async function chatWithGPT4o() {
  console.log('='.repeat(50));
  console.log('示例1: GPT-4o 对话');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: '你是一个专业的技术顾问。' },
      { role: 'user', content: '请分析AI API网关的核心技术架构' }
    ],
    temperature: 0.7,
    max_tokens: 1000
  });

  console.log(`模型: ${response.model}`);
  console.log(`消耗tokens: ${response.usage.total_tokens}`);
  console.log(`回复内容:\n${response.choices[0].message.content}\n`);
}

/**
 * 示例2: 使用 Claude 3.5 Sonnet 进行对话
 */
async function chatWithClaude() {
  console.log('='.repeat(50));
  console.log('示例2: Claude 3.5 Sonnet 对话');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'claude-3-5-sonnet-20240620',
    messages: [
      { role: 'user', content: '用JavaScript写一个快速排序算法，并解释原理' }
    ],
    max_tokens: 1500
  });

  console.log(`模型: ${response.model}`);
  console.log(`消耗tokens: ${response.usage.total_tokens}`);
  console.log(`回复内容:\n${response.choices[0].message.content}\n`);
}

/**
 * 示例3: 使用 Gemini 1.5 Pro 进行对话
 */
async function chatWithGemini() {
  console.log('='.repeat(50));
  console.log('示例3: Gemini 1.5 Pro 对话');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'gemini-1.5-pro',
    messages: [
      { role: 'user', content: '总结机器学习的主要应用领域' }
    ],
    max_tokens: 800
  });

  console.log(`模型: ${response.model}`);
  console.log(`消耗tokens: ${response.usage.total_tokens}`);
  console.log(`回复内容:\n${response.choices[0].message.content}\n`);
}

/**
 * 示例4: 流式输出 (Streaming)
 */
async function streamingChat() {
  console.log('='.repeat(50));
  console.log('示例4: 流式输出');
  console.log('='.repeat(50));

  const stream = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'user', content: '创作一首关于蓝鹰的短诗' }
    ],
    stream: true,
    max_tokens: 500
  });

  process.stdout.write('回复内容: ');
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      process.stdout.write(content);
    }
  }
  console.log('\n');
}

/**
 * 示例5: 获取支持的模型列表
 */
async function listModels() {
  console.log('='.repeat(50));
  console.log('示例5: 获取模型列表');
  console.log('='.repeat(50));

  const models = await client.models.list();
  console.log('支持的模型:');
  models.data.forEach(model => {
    console.log(`  - ${model.id}`);
  });
  console.log();
}

/**
 * 示例6: 函数调用 (Function Calling)
 */
async function functionCalling() {
  console.log('='.repeat(50));
  console.log('示例6: 函数调用');
  console.log('='.repeat(50));

  const tools = [
    {
      type: 'function',
      function: {
        name: 'get_weather',
        description: '获取指定城市的天气信息',
        parameters: {
          type: 'object',
          properties: {
            city: {
              type: 'string',
              description: '城市名称'
            }
          },
          required: ['city']
        }
      }
    }
  ];

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'user', content: '北京今天天气怎么样？' }
    ],
    tools: tools,
    tool_choice: 'auto'
  });

  console.log(`模型: ${response.model}`);
  const message = response.choices[0].message;

  if (message.tool_calls) {
    console.log('函数调用请求:');
    message.tool_calls.forEach(toolCall => {
      console.log(`  函数名: ${toolCall.function.name}`);
      console.log(`  参数: ${toolCall.function.arguments}`);
    });
  } else {
    console.log(`回复内容: ${message.content}`);
  }
  console.log();
}

// 主函数
async function main() {
  console.log('🦅 蓝鹰AI网关 - Node.js调用示例');
  console.log('官网: https://ahg.codes\n');

  try {
    await chatWithGPT4o();
    await chatWithClaude();
    await chatWithGemini();
    await streamingChat();
    await listModels();
    await functionCalling();

    console.log('✅ 所有示例执行完毕！');
  } catch (error) {
    console.error('❌ 错误:', error.message);
    console.log('请确保: 1) API Key正确 2) 已安装openai包 3) 网络连接正常');
  }
}

main();
