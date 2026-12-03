// Generates deterministic dummy messages for a given chat id
const SENDERS = ["Aarav", "Priya", "Meera", "Rohan", "Kabir", "Ananya", "You"];
const SNIPPETS = [
  "Hey, did you check the latest build?",
  "Sounds good to me 👍",
  "Let's sync after lunch.",
  "Updated the spacing on the login card.",
  "OAuth callback is tested and working.",
  "Saturday 6 PM works for everyone?",
  "Sent you the notes on email.",
  "Can you review the PR when you get a chance?",
  "I'll push the fix in a bit.",
  "Meeting moved to 3 PM.",
  "The deploy went through successfully.",
  "Nice work on that refactor!",
  "Can we jump on a quick call?",
  "I left a comment on the ticket.",
  "Let me know if you need anything else.",
  "That bug is now fixed on staging.",
  "Pushing the new branch now.",
  "Docs are updated.",
  "Tests are green ✅",
  "Let's ship it 🚀",
];

// small seeded RNG so messages are stable per chat
function makeRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generateMessages(chatId, count = 250, selfName = "You") {
  const rng = makeRng(chatId * 9973 + 17);
  const messages = [];
  const base = Date.now() - count * 60 * 1000;

  for (let i = 0; i < count; i++) {
    const isSelf = rng() < 0.45;
    const sender = isSelf
      ? selfName
      : SENDERS[Math.floor(rng() * (SENDERS.length - 1))];
    const text = SNIPPETS[Math.floor(rng() * SNIPPETS.length)];
    const ts = new Date(base + i * 60 * 1000 * (1 + Math.floor(rng() * 3)));

    messages.push({
      id: `${chatId}-${i}`,
      sender,
      isSelf,
      text,
      timestamp: ts,
    });
  }
  return messages;
}