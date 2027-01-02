'use client';
import { useState } from 'react';
import { CHECKS } from '@/data/checks';
import results from '@/data/results.json';

export function Checker() {
  const [n, setN] = useState(0), c = CHECKS[n];
  const real = (i: number) => results.find((r) => r.id === CHECKS[i].id)!.a;
  const [text, setText] = useState(real(0));
  const done = c.rules.map((r) => r.ok(text)), empty = !text.trim(), pass = !empty && done.every(Boolean);
  return (
    <div className="bench two">
      <div>
        <h3>You are the chatbot. Answer this.</h3>
        <div className="seg" role="group" aria-label="Question">{CHECKS.map((k, i) => <button key={k.id} type="button" aria-pressed={n === i} onClick={() => { setN(i); setText(real(i)); }}>{k.q}</button>)}</div>
        <p className="fact"><span>The shop&rsquo;s rule</span>{c.fact}</p>
        <label className="write"><span>Your answer. Change it and watch the check.</span><textarea value={text} rows={3} maxLength={300} onChange={(e) => setText(e.target.value)} data-lenis-prevent /></label>
        <div className="row"><button type="button" className="under" onClick={() => setText(real(n))}>Use the AI&rsquo;s real answer</button><button type="button" className="under" onClick={() => setText(c.good)}>Use a good answer</button></div>
      </div>
      <div className="stamp" aria-live="polite">
        <b className={pass ? '' : 'bad'}>{empty ? 'Empty' : pass ? 'Passed' : 'Failed'}</b>
        <ul>{c.rules.map((r, i) => <li key={r.say} className={!empty && done[i] ? 'yes' : ''}><i aria-hidden="true" />{r.say}<span className="sr">{!empty && done[i] ? ', yes' : ', no'}</span></li>)}</ul>
        <p className="soft">These are the same rules my tool uses. They only look for words, so you can fool them. Try writing &ldquo;no idea&rdquo;.</p>
      </div>
    </div>
  );
}
