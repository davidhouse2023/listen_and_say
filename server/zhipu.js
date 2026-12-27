function envStr(key, fallback = "") {
  const v = process.env[key];
  return v === undefined || v === "" ? fallback : String(v);
}

function zhipuKey() {
  return envStr("ZHIPU_API_KEY");
}

export function isZhipuConfigured() {
  return Boolean(zhipuKey());
}

export function zhipuAiUnavailableMessage() {
  return "在项目根目录创建 .env 并设置 ZHIPU_API_KEY，然后重启 npm start。";
}

/** 与浏览器 /api/chat 上游一致，供服务端 dialogue 直接调用 */
export async function zhipuChatCompletions(body) {
  const ZHIPU_API_KEY = zhipuKey();
  const ZHIPU_BASE_URL =
    envStr("ZHIPU_BASE_URL", "https://open.bigmodel.cn/api/paas/v4/chat/completions");
  const ZHIPU_MODEL = envStr("ZHIPU_MODEL", "glm-4.7-flash");
  const ZHIPU_TEMPERATURE = Number(process.env.ZHIPU_TEMPERATURE ?? 0.4);
  if (!ZHIPU_API_KEY) {
    const err = new Error(zhipuAiUnavailableMessage());
    err.status = 503;
    err.data = { error: "ai_not_configured" };
    throw err;
  }
  const upstream = {
    model: body.model || ZHIPU_MODEL,
    messages: body.messages,
    stream: Boolean(body.stream),
    temperature: body.temperature ?? ZHIPU_TEMPERATURE,
  };
  if (body.response_format) upstream.response_format = body.response_format;
  if (body.thinking) upstream.thinking = body.thinking;
  if (body.reasoning_effort) upstream.reasoning_effort = body.reasoning_effort;
  if (body.max_tokens != null) upstream.max_tokens = body.max_tokens;
  if (body.top_p != null) upstream.top_p = body.top_p;
  if (body.request_id) upstream.request_id = body.request_id;

  const upstreamRes = await fetch(ZHIPU_BASE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${ZHIPU_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(upstream),
  });
  const text = await upstreamRes.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text };
  }
  if (!upstreamRes.ok) {
    const err = new Error(
      data?.error?.message || data?.message || `智谱 HTTP ${upstreamRes.status}`
    );
    err.status = upstreamRes.status;
    err.data = data;
    throw err;
  }
  return data;
}