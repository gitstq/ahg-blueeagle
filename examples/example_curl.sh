#!/bin/bash
# ============================================================
# 蓝鹰AI网关 - curl 调用示例
# BlueEagle AI Gateway - curl Example
# 官网: https://ahg.codes
# ============================================================

API_KEY="YOUR_API_KEY"
BASE_URL="https://ahg.codes/v1"

# 示例1: Chat Completions - GPT-4o
echo "=== GPT-4o 对话示例 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "你是一个乐于助人的AI助手。"},
      {"role": "user", "content": "请用三句话介绍蓝鹰AI网关的优势"}
    ],
    "temperature": 0.7,
    "max_tokens": 500
  }' | jq .

# 示例2: Chat Completions - Claude 3.5 Sonnet
echo -e "\n=== Claude 3.5 Sonnet 对话示例 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3-5-sonnet-20240620",
    "messages": [
      {"role": "user", "content": "解释什么是AI API网关"}
    ],
    "max_tokens": 1000
  }' | jq .

# 示例3: Chat Completions - Gemini 1.5 Pro
echo -e "\n=== Gemini 1.5 Pro 对话示例 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-1.5-pro",
    "messages": [
      {"role": "user", "content": "分析AI大模型行业的发展趋势"}
    ],
    "max_tokens": 1000
  }' | jq .

# 示例4: 流式输出 (Streaming)
echo -e "\n=== 流式输出示例 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "讲一个关于鹰的短故事"}
    ],
    "stream": true,
    "max_tokens": 500
  }'

# 示例5: 获取模型列表
echo -e "\n\n=== 获取支持的模型列表 ==="
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | jq '.data[] | .id'
