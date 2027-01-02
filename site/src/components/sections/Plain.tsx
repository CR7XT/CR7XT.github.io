import { Words } from '@/components/work/Words';
import { WAVES, wavePath } from '@/lib/sleep';

const deep = wavePath(WAVES[3], 600, 60, 52, 62);

/** The whole site in everyday words, for someone who has never heard of EEG. */
export function Plain() {
  return (
    <section className="plain" id="plain" aria-labelledby="plain-h">
      <h2 id="plain-h">New here? This is what I do, in plain words.</h2>
      <div className="rows">
        <article>
          <h3>I teach a computer to read sleep</h3>
          <div>
            <p>In a sleep lab, a person looks at your brain waves and writes down &ldquo;light sleep&rdquo;, &ldquo;deep sleep&rdquo; or &ldquo;dreaming&rdquo; for every 30 seconds of the night. I am building a program that tries to do that job. It is called SomniX AI.</p>
            <a className="under" href="#demos">Try reading a wave yourself</a>
          </div>
          <figure>
            <svg viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path d={deep} /></svg>
            <figcaption><span>Example: slow, tall waves</span><b>Deep sleep</b></figcaption>
          </figure>
        </article>
        <article>
          <h3>I find where chatbots go wrong</h3>
          <div>
            <p>Shops use chatbots to answer customers, and chatbots sometimes make things up. I ask them hard questions first, check every answer and write down what broke.</p>
            <a className="under" href="/work/chatbot-qa-harness/">See all 46 questions and answers</a>
          </div>
          <figure className="chat">
            <p className="me">Are you open on Sundays?</p>
            <p className="bot">Yes, we&rsquo;re open on Sundays.</p>
            <figcaption><span>Example from my test, with a made-up shop</span><b>Wrong. It is closed.</b></figcaption>
          </figure>
        </article>
      </div>
      <Words />
    </section>
  );
}
