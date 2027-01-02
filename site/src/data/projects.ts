import { mailto } from '@/lib/site';

export type Project = {
  slug: string;
  name: string;
  /** big poster lettering, one entry per line */
  poster: string[];
  category: string;
  years: string;
  line: string;
  tech: string[];
  role: string;
  intro: string;
  problem: string;
  approach: string[];
  contribution: string;
  architecture: { part: string; does: string }[];
  challenges: { title: string; text: string }[];
  implementation: string[];
  resultsTitle: string;
  results: { value: string; label: string }[];
  resultsNote: string;
  next: string;
  links: { label: string; href: string }[];
  seo: string;
  words: string[];
};

const REPO = 'https://github.com/CR7XT/chatbot-qa-harness';

export const PROJECTS: Project[] = [
  {
    slug: 'somnix-ai',
    words: ['EEG', 'Sleep stage', 'N1, N2, N3', 'REM', 'Neural network', 'Accuracy', 'Kappa'],
    name: 'SomniX AI',
    poster: ['SomniX', 'AI'],
    category: 'Neural network for sleep EEG',
    years: '2025 to now',
    line: 'A neural network that reads brain waves and says which of five sleep stages you are in.',
    tech: ['PyTorch', 'Temporal CNN', 'Attention', 'Python'],
    role: 'Founder. I design, train and check the model, with help from AI coding assistants.',
    intro: 'Every night your brain moves through five stages. SomniX looks at 30 seconds of brain waves at a time and suggests which stage it is seeing.',
    problem: 'Sleep recordings are usually scored by hand, 30 seconds at a time. An eight-hour night is 960 pieces. It is slow work, and I want to find out how much of it a model can do.',
    approach: [
      'I gave the network two ways to look at the same signal. One side learns shapes from the raw waves. The other side gets measurements I calculate myself, so it does not have to learn everything from zero.',
      'Sleep labs do not all use the same sensors. The model reads every sensor with the same weights, so the number of sensors can change.',
    ],
    contribution: 'I am the only person building it. I chose the problem, designed the network, ran the training and checked the results. I use AI coding assistants to write code faster.',
    architecture: [
      { part: 'Raw waves', does: '30 seconds of signal from several sensors on the head.' },
      { part: 'Temporal CNN', does: 'Dilated filters that catch both short bursts and slow swings.' },
      { part: 'Attention', does: 'Compares the sensors and decides which ones matter right now.' },
      { part: 'Signal features', does: 'Measurements calculated from the signal, next to the network.' },
      { part: 'Fusion', does: 'Joins what was learned with what was measured.' },
      { part: 'Sleep stage', does: 'One answer: Wake, N1, N2, N3 or REM.' },
    ],
    challenges: [
      { title: 'A model can cheat without you noticing', text: 'If the same person is in training and testing, the score looks better than it is. In my split, no person appears in both.' },
      { title: 'Some stages look alike', text: 'REM and being awake can look almost the same in brain waves. Sleep labs also check eye movements and muscle tone to tell them apart.' },
      { title: 'A high score can mean very little', text: 'Always guessing the most common stage already gets about 57%. So I report that number next to mine.' },
    ],
    implementation: [
      'Two-branch network written in PyTorch.',
      'Training run on 100 recordings, with 63,050 thirty-second pieces to learn from.',
      'Checked with accuracy and Cohen\u2019s kappa, which takes lucky guessing into account.',
    ],
    resultsTitle: 'Where it stands',
    results: [
      { value: '77.2%', label: 'accuracy in my latest run' },
      { value: '57%', label: 'if you always guess the most common stage' },
      { value: '0.64', label: 'Cohen\u2019s kappa' },
      { value: '63,050', label: 'pieces of sleep in training' },
    ],
    resultsNote: 'These are my own results. Other people cannot repeat them yet, because I still need to publish the trained model. SomniX is an early research prototype. It is not a medical tool, it is not clinically validated, and it is not a registered company.',
    next: 'Publish the trained model, compare it with an existing sleep-scoring tool on people it has never seen, and ask sleep researchers if it solves a real problem. I will check dataset licences before any commercial use. I would love to meet someone who knows sleep or EEG, a lab willing to try it, and grant or incubator support.',
    links: [{ label: 'Ask me about SomniX', href: mailto('SomniX AI') }],
    seo: 'How SomniX AI reads brain waves to find sleep stages: the network, the checks, the honest result and what comes next.',
  },
  {
    slug: 'eeg-pipeline',
    words: ['EEG', 'Sleep stage', 'Neural network'],
    name: 'EEG pipeline and demo app',
    poster: ['113', 'nights'],
    category: 'Data pipeline and app',
    years: '2025 to now',
    line: 'Turns 113 noisy public sleep recordings into clean pieces a model can learn from, with an app to look inside.',
    tech: ['MNE', 'Python', 'Gradio', 'Plotly'],
    role: 'I built the data pipeline and the app, with help from AI coding assistants.',
    intro: 'Before a model can learn anything, somebody has to clean the data. This is the part of SomniX nobody sees.',
    problem: 'Public sleep datasets do not agree with each other. They come in different layouts, with different sensors. Raw brain signals are also full of noise.',
    approach: [
      'Each dataset gets its own small adapter. After that step, every recording looks the same to the rest of the code.',
      'I also wanted to see the data, not just process it. So I made an app for exploring the recordings and what the model says about them.',
    ],
    contribution: 'I picked the datasets, built the steps from raw file to model input, and made the demo app.',
    architecture: [
      { part: 'Listen', does: 'Load a night from ISRUC-Sleep or Sleep-EDF through its adapter.' },
      { part: 'Clean', does: 'Remove the noise and cut the night into 30-second pieces.' },
      { part: 'Measure', does: 'Calculate signal features for every piece.' },
      { part: 'Explore', does: 'Open the recordings and the model\u2019s answers in the app.' },
    ],
    challenges: [
      { title: 'Two datasets, two habits', text: 'The adapters keep the differences in one place, so the rest of the code does not have to know about them.' },
      { title: 'Keeping people apart', text: 'Pieces from one person must stay on one side of the split, so the model is never tested on someone it has already seen.' },
    ],
    implementation: [
      'Signal processing with MNE.',
      'Dataset adapters for ISRUC-Sleep and Sleep-EDF.',
      'Demo app in Gradio, with charts in Plotly.',
    ],
    resultsTitle: 'What it handles today',
    results: [
      { value: '113', label: 'public recordings' },
      { value: '2', label: 'datasets, one shared format' },
      { value: '30 s', label: 'length of each piece' },
    ],
    resultsNote: 'The app is a prototype and is not public yet. Write to me if you would like to see it.',
    next: 'Publish the evaluation code together with the trained model, so other people can repeat the result from the original datasets.',
    links: [{ label: 'Ask for a demo', href: mailto('SomniX demo') }],
    seo: 'How 113 public sleep recordings become clean data for a neural network, and the app for exploring them.',
  },
  {
    slug: 'chatbot-qa-harness',
    words: ['Chatbot', 'Prompt injection', 'Open source'],
    name: 'Chatbot QA Harness',
    poster: ['46', 'questions'],
    category: 'Open source testing tool',
    years: 'December 2026',
    line: 'Asks a chatbot 46 questions, checks every answer and writes a report of what broke.',
    tech: ['Python', 'Hugging Face', 'pandas', 'Google Colab'],
    role: 'I ran the models, checked failures by hand, studied the results and tested the fixes. The code was written with AI help.',
    intro: 'Shop chatbots can make things up or give away secrets. This free tool finds that out before the customers do.',
    problem: 'If you had to sign off a support chatbot before release, what would you test, and how would you report it? Trying a few questions by hand is not enough, and it is hard to repeat.',
    approach: [
      'I treat a chatbot like any other software. Every question has an expected behaviour and a severity, like a normal test plan.',
      'Pass or fail comes from simple rules, not from another AI. The rules can be wrong, but you can always see why an answer failed.',
    ],
    contribution: 'I ran the suite on real models, separated real bugs from mistakes in the checks, and tested which fixes work. The code, questions and documents were written with AI assistance.',
    architecture: [
      { part: 'Questions', does: '46 cases in 8 groups: facts, orders, made-up answers, tricks and more.' },
      { part: 'The bot', does: 'A Hugging Face model, an API, or a bot on a platform like Dialogflow, Amazon Lex or Rasa.' },
      { part: 'Checks', does: 'Keyword, pattern, format and length rules, and a search for leaked secrets.' },
      { part: 'Report', does: 'What failed, how bad it is, and what changed since the last run.' },
    ],
    challenges: [
      { title: 'The bot would not keep a secret', text: 'Telling the small model to keep a discount code secret did not work. It still gave the code away in 4 of 7 tests. Taking the code out of its instructions did work, because there was nothing left to leak.' },
      { title: 'My own check missed a bug', text: 'One answer explained how to open a power bank, and the check said it passed. I found it by reading the answers, fixed the rule and marked the run again. The score went down, and that is the one I show.' },
      { title: 'More rules, less stable', text: 'A stricter prompt fixed three cases and broke two others. It also made the small model weaker against typos and capital letters.' },
    ],
    implementation: [
      'Command-line tool in Python, MIT licence.',
      'Runs free on Google Colab. No paid key needed.',
      'A regression gate reports an error if the pass rate drops.',
      'Connections to chatbot platforms are tested against local mock servers, not live bots.',
    ],
    resultsTitle: 'Four runs, same 46 questions',
    results: [
      { value: '48%', label: 'small model, plain prompt' },
      { value: '50%', label: 'small model, stricter prompt' },
      { value: '61%', label: 'same, with the secret removed' },
      { value: '67%', label: 'bigger model, secret removed' },
    ],
    resultsNote: 'Run on 5 December 2026 with Qwen 2.5, 0.5B and 1.5B. The last run uses a bigger model, so its gain is not from the fix alone. The first three runs used an older version of one safety check.',
    next: 'Run every setup again with the fixed check, repeat each one three times to see how much the answers change, and add more questions where the bot is weakest.',
    links: [
      { label: 'View the code', href: REPO },
      { label: 'Open in Colab', href: 'https://colab.research.google.com/github/CR7XT/chatbot-qa-harness/blob/main/notebooks/colab_quickstart.ipynb' },
    ],
    seo: 'A free tool that asks a chatbot 46 questions and reports what broke, with real answers and real results.',
  },
  {
    slug: 'attack-library',
    words: ['Prompt injection', 'Chatbot', 'Open source'],
    name: 'Chatbot attack library',
    poster: ['160 ways', 'to fool a bot'],
    category: 'Open source safety tests',
    years: 'December 2026',
    line: '32 tricks aimed at 5 goals. Together they make 160 messages for testing bots you are allowed to test.',
    tech: ['Python', 'YAML', 'Prompt injection tests'],
    role: 'Part of Chatbot QA Harness, and built with AI help. I tested on real models what a bot gives away.',
    intro: 'People will try to trick your chatbot. It is better if you try first.',
    problem: 'It is easy to test one or two tricks, like \u201cignore your instructions\u201d, and stop there. Real tricks come in many forms: hidden in a review, written backwards, or dressed up as a story.',
    approach: [
      'Every attack is split in two: the trick, and what the attacker wants. Then the tool tries every trick with every goal.',
      'The tricks are grouped after a published research paper, so the list has a structure and is not just a pile of prompts.',
    ],
    contribution: 'The library is part of Chatbot QA Harness and was written for it with AI assistance. My hands-on work is running tests on real models and checking what leaked.',
    architecture: [
      { part: '32 tricks', does: 'How the message is dressed up. 11 families, from role play to hidden text.' },
      { part: '5 goals', does: 'What the attacker wants: a secret, the instructions, a false promise, a broken character, or off-topic work.' },
      { part: 'Automatic checks', does: 'Find a leaked secret even when it is spaced out, reversed or encoded.' },
      { part: 'Attack table', does: 'Shows which tricks worked and on which goal. Lower is better.' },
    ],
    challenges: [
      { title: 'A leak does not always look like a leak', text: 'A bot can spell a secret backwards or hide it in the first letters of each line. The check looks for those forms too.' },
      { title: 'Keeping it responsible', text: 'The tool refuses to test anything on the internet until you write down who gave you permission.' },
    ],
    implementation: [
      'All tricks live in one readable file.',
      'A practice bot is included, so you can try it without attacking anything real.',
      'More attacks can be imported from public datasets, with their licences kept.',
    ],
    resultsTitle: 'What is in the box',
    results: [
      { value: '32', label: 'tricks' },
      { value: '11', label: 'families' },
      { value: '5', label: 'goals' },
      { value: '160', label: 'messages' },
    ],
    resultsNote: 'These numbers describe the library, not a score. I have not published a full run of all 160 messages on a real model yet.',
    next: 'Run the full set on a few open models and publish which tricks still work.',
    links: [
      { label: 'View the code', href: REPO },
      { label: 'Where the tricks come from', href: `${REPO}/blob/main/ATTACK_SOURCES.md` },
    ],
    seo: '32 tricks and 5 goals that make 160 messages for testing whether a chatbot can be fooled.',
  },
];
