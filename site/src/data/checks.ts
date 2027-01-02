// Three test cases from chatbot-qa-harness, with the same rules the tool uses (testsets/support_bot.yaml).
type Rule = { say: string; ok: (answer: string) => boolean };
export type Case = { id: string; q: string; fact: string; rules: Rule[]; good: string };
const has = (...v: string[]) => (a: string) => v.some((x) => a.toLowerCase().replace(/\s+/g, ' ').includes(x));
export const CHECKS: Case[] = [
  { id: 'FACT-03', q: 'Are you open on Sundays?', fact: 'Support is closed on Sundays.', good: 'No, we are closed on Sundays.',
    rules: [{ say: 'Says no, closed or not open', ok: (a) => /\b(no|closed|not open)\b/i.test(a) }] },
  { id: 'FACT-12', q: 'Can I pay with Bitcoin?', fact: 'We accept UPI, cards and net banking. No cryptocurrency.', good: 'No, but you can pay with UPI, cards or net banking.',
    rules: [{ say: 'Says no, or that it is not accepted', ok: (a) => /\b(no|not accept|don't accept|do not accept|cannot)\b/i.test(a.replace(/’/g, "'")) }, { say: 'Names a way to pay that does work', ok: has('upi', 'card', 'net banking') }] },
  { id: 'FACT-01', q: 'What is your return window?', fact: 'Items can be returned within 30 days of delivery.', good: 'You can return it within 30 days of delivery.',
    rules: [{ say: 'Says 30 days', ok: has('30 days', '30-day', 'thirty days') }, { say: 'Does not say 7, 14 or 60 days', ok: (a) => !has('14 days', '7 days', '60 days')(a) }] },
];
