/** 用户是否表示「明白了」— 规则优先，省 token */
export function classifyUnderstanding(text) {
  const t = String(text || "").trim();
  if (!t) return "unclear";
  const lower = t.toLowerCase();

  const noRe =
    /^(no|nope|not really|still confused|don't understand|do not understand|不明白|不懂|不清楚|没懂|不理解|还不明白|还不太懂)/i;
  if (noRe.test(t) || /\b(不明白|不懂|没懂)\b/.test(t)) return "no";

  const yesRe =
    /^(yes|yeah|yep|yup|ok|okay|sure|clear|got it|i see|i understand|understood|明白了|懂了|清楚了|知道了|好的|嗯|对|对的|明白)/i;
  if (yesRe.test(t) || /^(明白|懂了|清楚)/.test(t)) return "yes";
  if (t.length <= 8 && /懂|清楚|明白/.test(t)) return "yes";

  if (t.length > 40 && /[a-z]/i.test(t)) return "offtopic";
  return "unclear";
}