#!/usr/bin/env python3
# ============================================================
# 蓝鹰AI网关 - Python 调用示例
# BlueEagle AI Gateway - Python Example
# 官网: https://ahg.codes
# 依赖: pip install openai
# ============================================================

from openai import OpenAI
import os

# 配置API Key和Base URL
# 方式1: 直接设置
API_KEY = "YOUR_API_KEY"
BASE_URL = "https://ahg.codes/v1"

# 方式2: 从环境变量读取（推荐）
# API_KEY = os.environ.get("BLUEEAGLE_API_KEY", "YOUR_API_KEY")

client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL
)


def chat_with_gpt4o():
    """示例1: 使用 GPT-4o 进行对话"""
    print("=" * 50)
    print("示例1: GPT-4o 对话")
    print("=" * 50)
    
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "你是一个专业的技术顾问。"},
            {"role": "user", "content": "请分析AI API网关的核心技术架构"}
        ],
        temperature=0.7,
        max_tokens=1000
    )
    
    print(f"模型: {response.model}")
    print(f"消耗tokens: {response.usage.total_tokens}")
    print(f"回复内容:\n{response.choices[0].message.content}")
    print()


def chat_with_claude():
    """示例2: 使用 Claude 3.5 Sonnet 进行对话"""
    print("=" * 50)
    print("示例2: Claude 3.5 Sonnet 对话")
    print("=" * 50)
    
    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20240620",
        messages=[
            {"role": "user", "content": "用Python写一个快速排序算法，并解释原理"}
        ],
        max_tokens=1500
    )
    
    print(f"模型: {response.model}")
    print(f"消耗tokens: {response.usage.total_tokens}")
    print(f"回复内容:\n{response.choices[0].message.content}")
    print()


def chat_with_gemini():
    """示例3: 使用 Gemini 1.5 Pro 进行对话"""
    print("=" * 50)
    print("示例3: Gemini 1.5 Pro 对话")
    print("=" * 50)
    
    response = client.chat.completions.create(
        model="gemini-1.5-pro",
        messages=[
            {"role": "user", "content": "总结机器学习的主要应用领域"}
        ],
        max_tokens=800
    )
    
    print(f"模型: {response.model}")
    print(f"消耗tokens: {response.usage.total_tokens}")
    print(f"回复内容:\n{response.choices[0].message.content}")
    print()


def streaming_chat():
    """示例4: 流式输出 (Streaming)"""
    print("=" * 50)
    print("示例4: 流式输出")
    print("=" * 50)
    
    stream = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "user", "content": "创作一首关于蓝鹰的短诗"}
        ],
        stream=True,
        max_tokens=500
    )
    
    print("回复内容: ", end="", flush=True)
    for chunk in stream:
        if chunk.choices[0].delta.content is not None:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print("\n")


def list_models():
    """示例5: 获取支持的模型列表"""
    print("=" * 50)
    print("示例5: 获取模型列表")
    print("=" * 50)
    
    models = client.models.list()
    print("支持的模型:")
    for model in models.data:
        print(f"  - {model.id}")
    print()


def function_calling():
    """示例6: 函数调用 (Function Calling)"""
    print("=" * 50)
    print("示例6: 函数调用")
    print("=" * 50)
    
    tools = [
        {
            "type": "function",
            "function": {
                "name": "get_weather",
                "description": "获取指定城市的天气信息",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "city": {
                            "type": "string",
                            "description": "城市名称"
                        }
                    },
                    "required": ["city"]
                }
            }
        }
    ]
    
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "北京今天天气怎么样？"}
        ],
        tools=tools,
        tool_choice="auto"
    )
    
    print(f"模型: {response.model}")
    message = response.choices[0].message
    
    if message.tool_calls:
        print(f"函数调用请求:")
        for tool_call in message.tool_calls:
            print(f"  函数名: {tool_call.function.name}")
            print(f"  参数: {tool_call.function.arguments}")
    else:
        print(f"回复内容: {message.content}")
    print()


if __name__ == "__main__":
    print("🦅 蓝鹰AI网关 - Python调用示例")
    print("官网: https://ahg.codes\n")
    
    try:
        # 依次运行各示例
        chat_with_gpt4o()
        chat_with_claude()
        chat_with_gemini()
        streaming_chat()
        list_models()
        function_calling()
        
        print("✅ 所有示例执行完毕！")
        
    except Exception as e:
        print(f"❌ 错误: {e}")
        print("请确保: 1) API Key正确 2) 已安装openai库 3) 网络连接正常")
