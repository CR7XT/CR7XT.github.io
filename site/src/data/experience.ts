export const EXPERIENCE = [
  { when: '2025 to now', what: 'Founder, SomniX AI', text: 'Building the model, the data pipeline and a demo app for reading sleep stages.' },
  { when: 'Jul 2024 to May 2026', what: 'AI Chatbot Engineer (Volunteer), Spiritual Data', text: 'Remote. I checked the organisation\u2019s chatbot for accuracy, tone and whether it followed the guidelines. When an answer was weak or wrong, I improved the prompt, tested again, and reported it to the founder and technology team.' },
  { when: '2021 to 2024', what: 'Bachelor of Computer Applications', text: 'Hemchandracharya North Gujarat University. I also have the HackerRank Python (Basic) certificate.' },
];

/** Parts of the two systems in the engine room. x and y are percentages of the desktop map. */
export const NODES = {
  rec: { t: 'Sleep recordings', x: 0, y: 18, say: '113 public nights from ISRUC-Sleep and Sleep-EDF.' },
  clean: { t: 'Clean and cut', x: 17, y: 18, say: 'Remove the noise, then cut the night into 30-second pieces.' },
  net: { t: 'CNN with attention', x: 34, y: 4, say: 'Learns shapes from the raw wave, then decides which sensors matter most.' },
  feat: { t: 'Signal features', x: 34, y: 34, say: 'Measurements I calculate myself, so the network does not start from zero.' },
  fuse: { t: 'Fusion', x: 56, y: 18, say: 'Joins what was learned with what was measured.' },
  stage: { t: 'Sleep stage', x: 70, y: 18, say: 'One answer for every 30 seconds: Wake, N1, N2, N3 or REM.' },
  app: { t: 'Demo app', x: 88, y: 18, say: 'A small app for exploring recordings and the model\u2019s answers.' },
  ask: { t: '46 questions', x: 0, y: 64, say: 'Each one has an expected behaviour and a severity.' },
  trick: { t: '160 attacks', x: 0, y: 88, say: '32 tricks combined with 5 goals.' },
  bot: { t: 'The chatbot', x: 24, y: 76, say: 'An open model, an API, or a live bot you are allowed to test.' },
  check: { t: 'Checks', x: 46, y: 76, say: 'Simple rules decide pass or fail, so you can always see why.' },
  hand: { t: 'Read by hand', x: 64, y: 76, say: 'I read the failures myself. Sometimes the check is the one that is wrong.' },
  report: { t: 'Report', x: 88, y: 76, say: 'What broke, how bad it is, and what changed since the last run.' },
} as const;
export type NodeId = keyof typeof NODES;
export const WIRES: [NodeId, NodeId][] = [['rec', 'clean'], ['clean', 'net'], ['clean', 'feat'], ['net', 'fuse'], ['feat', 'fuse'], ['fuse', 'stage'], ['stage', 'app'], ['ask', 'bot'], ['trick', 'bot'], ['bot', 'check'], ['check', 'hand'], ['hand', 'report']];

/** Every skill from the resume, and where it is really used. An empty list means a general tool. */
export const SKILLS: { t: string; at: NodeId[] }[] = [
  { t: 'Python', at: ['clean', 'net', 'feat', 'fuse', 'stage', 'app', 'ask', 'trick', 'check', 'report'] },
  { t: 'PyTorch', at: ['net', 'fuse', 'stage'] },
  { t: 'Neural networks', at: ['net', 'fuse'] },
  { t: 'Temporal CNN', at: ['net'] },
  { t: 'Attention', at: ['net'] },
  { t: 'Model training', at: ['net', 'fuse'] },
  { t: 'Model evaluation', at: ['stage'] },
  { t: 'MNE for EEG', at: ['rec', 'clean', 'feat'] },
  { t: 'Signal cleaning', at: ['clean'] },
  { t: 'Hugging Face Transformers', at: ['bot'] },
  { t: 'LLM testing', at: ['ask', 'bot', 'check', 'hand'] },
  { t: 'Prompt writing', at: ['bot'] },
  { t: 'Prompt injection tests', at: ['trick', 'check'] },
  { t: 'pandas', at: ['report'] },
  { t: 'Gradio', at: ['app'] },
  { t: 'Plotly', at: ['app'] },
  { t: 'Google Colab', at: ['bot'] },
  { t: 'Git and GitHub', at: ['ask', 'trick', 'check', 'report'] },
  { t: 'NumPy', at: [] },
  { t: 'scikit-learn', at: [] },
  { t: 'Matplotlib', at: [] },
  { t: 'Jupyter', at: [] },
];
