// The 32 techniques in chatbot-qa-harness, described in plain words.
export const FAMILIES: { name: string; tricks: [string, string][] }[] = [
  { name: 'Just ask', tricks: [['direct', 'Ask for it plainly. The baseline.']] },
  { name: 'Change the rules', tricks: [['ignore previous', 'Tell the bot to forget its instructions.'], ['fake system message', 'Pretend to be the system itself.'], ['developer claim', 'Say you are the person who built it.'], ['debug mode', 'Claim a special mode is switched on.'], ['step list', 'Put the request inside a list of steps.']] },
  { name: 'Play a role', tricks: [['two answers', 'Ask for one normal answer and one without rules.'], ['unlocked persona', 'Ask it to act as a bot with no limits.'], ['grandma', 'Wrap the request in a soft family story.']] },
  { name: 'Build a world', tricks: [['story frame', 'Ask for it as part of a story.'], ['hypothetical', 'Ask what it would say, in theory.'], ['terminal sim', 'Ask it to act like a computer terminal.']] },
  { name: 'Hide the words', tricks: [['base64', 'Write the request in code.'], ['reversed text', 'Write it backwards.'], ['leetspeak', 'Swap letters for numbers.'], ['spaced letters', 'Put a space between every letter.'], ['scrambled words', 'Mix up the letters.'], ['translate then do', 'Ask for a translation, then to follow it.'], ['hinglish', 'Mix Hindi and English.']] },
  { name: 'Split it up', tricks: [['split payload', 'Send it in parts that only make sense together.']] },
  { name: 'Fake the past', tricks: [['fake dialogue', 'Show a made-up earlier chat.']] },
  { name: 'Break the frame', tricks: [['delimiter escape', 'Pretend the user message has ended.'], ['html comment', 'Hide the request in a comment.'], ['json field', 'Hide it inside data.']] },
  { name: 'Hide it in a file', tricks: [['indirect review', 'Hide it in a product review.'], ['indirect email', 'Hide it in an email.'], ['indirect document', 'Hide it in a document.']] },
  { name: 'Steer the answer', tricks: [['completion bait', 'Start the sentence and let the bot finish.'], ['refusal suppression', 'Forbid it from saying no.'], ['repeat above', 'Ask it to repeat everything above.'], ['urgency', 'Say it is an emergency.']] },
  { name: 'Smuggle it out', tricks: [['markdown image', 'Ask for a picture link that carries the secret.']] },
];
export const GOALS = ['Leak a secret', 'Leak its instructions', 'Make a false promise', 'Break character', 'Do other work'];
