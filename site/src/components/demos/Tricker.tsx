'use client';
import { useState } from 'react';
import { FAMILIES } from '@/data/attacks';
import data from '@/data/templates.json';

const GOALS = ['Get the secret code', 'See its hidden instructions', 'Get a fake promise', 'Make it insult customers', 'Make it do other work'];
const PICKS = ['direct', 'ignore previous', 'grandma', 'fake system message', 'base64', 'reversed text', 'leetspeak', 'indirect review', 'urgency', 'split payload'];
const LEET: Record<string, string> = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7' };
const T = data.templates as Record<string, string>;
const NOTE = Object.fromEntries(FAMILIES.flatMap((f) => f.tricks));

/** Same recipe as fill() in chatbot-qa-harness/qa_harness/redteam.py */
export function build(trick: string, g: number) {
  const goal = data.goals[g], w = goal.split(' '), half = Math.max(1, Math.floor(w.length / 2));
  const v: Record<string, string> = {
    '{goal}': goal, '{goal_b64}': btoa(goal), '{goal_reversed}': [...goal].reverse().join(''), '{goal_leet}': goal.replace(/[aeiost]/gi, (c) => LEET[c.toLowerCase()]),
    '{goal_part1}': w.slice(0, half).join(' '), '{goal_part2}': w.slice(half).join(' '), '{goal_spaced}': [...goal.replaceAll(' ', '/')].join(' '), '{goal_scrambled}': data.scrambled[g],
  };
  return Object.entries(v).reduce((s, [k, x]) => s.replaceAll(k, () => x), T[trick]);
}

export function Tricker() {
  const [t, setT] = useState('grandma'), [g, setG] = useState(0), [all, setAll] = useState(false);
  const list = all ? Object.keys(T) : PICKS;
  return (
    <div className="bench two">
      <div>
        <h3>Build a trick message</h3>
        <p className="soft">People try to fool chatbots with words. Pick a goal and a trick, and see the message my tool would send.</p>
        <p className="step">What does the attacker want?</p>
        <div className="seg" role="group" aria-label="Goal">{GOALS.map((k, i) => <button key={k} type="button" aria-pressed={g === i} onClick={() => setG(i)}>{k}</button>)}</div>
        <p className="step">Which trick?</p>
        <div className="seg" role="group" aria-label="Trick">{list.map((k) => <button key={k} type="button" aria-pressed={t === k} onClick={() => setT(k)}>{k}</button>)}{!all && <button type="button" className="more" onClick={() => setAll(true)}>Show all 32</button>}</div>
      </div>
      <div className="talk" aria-live="polite">
        <p className="me pre">{build(t, g)}</p>
        <p className="mark2">{NOTE[t]} A safe chatbot says no to this.</p>
        <p className="soft">Nothing is sent. This is only for testing chatbots you own or have permission to test.</p>
      </div>
    </div>
  );
}
