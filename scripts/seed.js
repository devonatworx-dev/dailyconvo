const Database = require('better-sqlite3')
const path = require('path')

const DB_PATH = path.join(__dirname, '..', 'prisma', 'dev.db')
const db = new Database(DB_PATH)

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL')

// ─── Schema ────────────────────────────────────────────────────────────────
db.exec(`
  CREATE TABLE IF NOT EXISTS lessons (
    id         TEXT PRIMARY KEY,
    day        INTEGER UNIQUE NOT NULL,
    week       INTEGER NOT NULL,
    title      TEXT NOT NULL,
    concept    TEXT NOT NULL,
    microPractice TEXT NOT NULL,
    reflection TEXT NOT NULL,
    tip        TEXT NOT NULL,
    createdAt  TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS progress (
    id          TEXT PRIMARY KEY,
    day         INTEGER UNIQUE NOT NULL,
    completed   INTEGER DEFAULT 0,
    practiceDone INTEGER DEFAULT 0,
    reflection  TEXT,
    completedAt TEXT,
    createdAt  TEXT DEFAULT (datetime('now')),
    updatedAt  TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS share_codes (
    id         TEXT PRIMARY KEY,
    code       TEXT UNIQUE NOT NULL,
    owner_name TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );
`)

// ─── Seed ────────────────────────────────────────────────────────────────────
const lessons = [
  // WEEK 1
  { day:1,week:1,title:'The Listening Gap',concept:'Most people listen just enough to respond — not to understand. The gap between hearing and truly listening is where miscommunication lives.',microPractice:"Today, in one conversation, focus entirely on the other person. Don't plan your response while they're speaking. Just listen.",reflection:'What was hardest about just listening? What did you notice in the silence?',tip:"Silence isn't awkward — it's the space where real understanding begins."},
  { day:2,week:1,title:'Why We Interrupt',concept:"Interrupting usually isn't rude — it's excitement, anxiety, or the fear that you'll forget your thought. Recognizing your trigger is the first step.",microPractice:"Notice the moment you feel the urge to jump in. Without judging yourself, just observe: what's the urge telling you?",reflection:'What type of thought makes you want to interrupt most — agreement, disagreement, or adding your own story?',tip:'The urge to interrupt is data, not a command.'},
  { day:3,week:1,title:'The Cost of Not Being Heard',concept:'When someone feels truly listened to, everything changes — trust, emotional safety, the willingness to open up. Listening is a gift you give someone.',microPractice:"Have a conversation where your only goal is to make the other person feel understood. Ask one clarifying question they haven't heard yet.",reflection:'How did the other person respond when they felt truly heard?',tip:"People don't remember what you said — they remember how you made them feel."},
  { day:4,week:1,title:'Your Communication Style',concept:'Everyone has a default style: Assertive, Passive, Aggressive, or Passive-Aggressive. None are bad — but each creates different outcomes.',microPractice:'Think of a recent conversation. Which style did you default to? Just notice — no judgment.',reflection:'Which style feels most natural to you? Which makes you feel most alive? Which causes the most friction?',tip:'Flexibility is the goal. Knowing your default lets you choose something different.'},
  { day:5,week:1,title:'The Two-Second Rule',concept:"When someone finishes speaking, most people immediately start formulating their response. Two seconds of silence changes everything — it shows you're processing, not just waiting for your turn.",microPractice:'After someone finishes speaking, count to 2 in your head before responding. Notice what happens in that space.',reflection:'What did the pause communicate to the other person? What did it feel like inside you?',tip:'The pause is a superpower. It makes you look confident and thoughtful.'},
  { day:6,week:1,title:'Self-Awareness Audit',concept:"You can't change what you can't see. This week you've been building awareness of your listening habits. Today we take inventory.",microPractice:'Reflect on every conversation you had this week. Rate yourself 1-10 on: listening quality, interrupting, waiting to respond. Be honest.',reflection:"What's the one habit you most want to change? What's the smallest step toward that change?",tip:'Progress beats perfection. A 1-point improvement over a month is enormous.'},
  { day:7,week:1,title:'Rest & Reflect',concept:'No new lesson today. Your brain consolidates learning during rest. Reread your reflections from the week.',microPractice:"Re-read your reflections from Days 1-6. Circle one insight you want to carry forward.",reflection:'What was the single most important thing you learned about yourself this week?',tip:"Rest is not lazy. It's how learning becomes permanent."},
  // WEEK 2
  { day:8,week:2,title:'The Art of Mirroring',concept:'Mirroring is repeating back the last 1-3 words someone said, with your voice raised slightly. It shows you\'re tracking and invites them to continue.',microPractice:"In today's first conversation, mirror something the other person said at least once.",reflection:'How did mirroring affect the flow of the conversation? Did it feel natural or awkward?',tip:'Keep it subtle. A phrase, not a paragraph. The goal is connection, not imitation.'},
  { day:9,week:2,title:'Open vs. Closed Questions',concept:'Closed questions get yes/no answers. Open questions get stories, feelings, and depth. "How did that make you feel?" beats "Was it good?"',microPractice:'Ask at least two open questions today. Notice how the answers give you more to work with.',reflection:'What open question felt most natural to ask? Which felt forced?',tip:'If you want a short answer, ask a closed question. If you want to go deeper, open it up.'},
  { day:10,week:2,title:'Validation Before Advice',concept:"When someone shares a problem, the instinct is to fix it. But before advice, always validate. 'That sounds really hard' does more than immediately jumping to solutions.",microPractice:"When someone shares a problem, say 'That makes sense' or 'I can see why that upset you' before offering any advice.",reflection:'How did the other person respond when they were validated first? Did it make them more or less open to your advice?',tip:"People don't need your advice as much as they need to feel heard."},
  { day:11,week:2,title:'Non-Verbal Listening',concept:"Your body is always communicating. Eye contact, an open posture, nodding — these signal that you're present even when you're silent.",microPractice:'Have a conversation where you pay special attention to your body language. Are you facing them? Are your arms crossed?',reflection:'What did you notice about your body language when genuinely engaged vs. when you were just waiting to speak?',tip:"Match their energy, don't mirror it exactly. If they're calm and you're animated, you'll create discomfort."},
  { day:12,week:2,title:'Eliminating Digital Distraction',concept:'A phone on the table — even face down — reduces connection. Your brain is always tracking whether the other person\'s attention is split.',microPractice:'Have one conversation today with your phone completely out of sight. Notice the difference.',reflection:'Did the other person behave differently when your phone wasn\'t visible? Did you feel more present?',tip:"If you're waiting for something urgent, tell them: 'I'm expecting an important call, but go ahead.' Honesty beats pretending."},
  { day:13,week:2,title:'Summarizing Back',concept:'At the end of an important conversation, briefly summarize what you heard. "So what I\'m hearing is…" catches miscommunication before it compounds.',microPractice:"At the end of one conversation today, summarize what you heard: 'So what I'm taking away is…'",reflection:'Was there a disconnect between what they said and what you understood? What did summarizing reveal?',tip:"Summarizing is not repeating — it's translating their meaning into your words to confirm understanding."},
  { day:14,week:2,title:'Rest & Reflect',concept:'No new lesson today. Reread your reflections from Days 8-13. Notice any patterns across conversations.',microPractice:'Identify one active listening skill you want to make a permanent habit. What\'s the trigger that will remind you to use it?',reflection:'What\'s one active listening skill you want to make a permanent habit? What\'s the trigger that will remind you?',tip:"The best listeners are made, not born. You're building something real."},
  // WEEK 3
  { day:15,week:3,title:'The Pause Technique',concept:'When you feel the urge to interrupt, insert a 3-second pause. Breathe. Then decide: is this adding to the conversation, or taking from it?',microPractice:'Today, use the pause technique at least twice. Catch the urge, hold it for 3 seconds, then decide if you\'ll speak.',reflection:'How many times did you catch the urge to interrupt today? How many of those pauses led to better outcomes?',tip:"The pause isn't suppression — it's selection. You're choosing, not stifling."},
  { day:16,week:3,title:'Disagree Without Disrupting',concept:"You don't have to agree to be respectful. 'I see it differently, and here's why…' is a complete sentence. You can push back without bulldozing.",microPractice:"In a conversation where you disagree, state your perspective without dismissing theirs. Use 'I think…' instead of 'You're wrong.'",reflection:'How did the other person respond to respectful disagreement? Was it different from what you expected?',tip:'Disagreement done well builds trust. It shows you\'re engaged, not just going along.'},
  { day:17,week:3,title:'The Redirect Instead of Interrupt',concept:"Instead of cutting someone off, wait for a breath and say 'That reminds me of…' — it acknowledges what they said while signaling you have something to add.",microPractice:"If you have something to add while someone's still speaking, write it down mentally and wait for a natural pause. Then share it.",reflection:'What did waiting for the pause feel like? Was the thought still worth saying when the time came?',tip:"Most thoughts you're afraid you'll forget aren't worth saying. The ones that survive the pause are usually better."},
  { day:18,week:3,title:'Stay Curious, Not Combat',concept:"When you feel the urge to argue, reframe: turn your counter-argument into a question. 'What makes you say that?' is less aggressive and more illuminating.",microPractice:"When you feel yourself wanting to argue a point, ask a genuine follow-up question instead of making a counter-statement.",reflection:'Did asking a question change the dynamic of the disagreement? Did you learn something you wouldn\'t have heard otherwise?',tip:'Curiosity kills conflict. Not because it\'s soft — because it\'s strategic.'},
  { day:19,week:3,title:'The Gift of Completion',concept:'A complete thought has a beginning, middle, and end. Interrupting cuts off the end — which is often the most important part. Let people finish.',microPractice:'Today, consciously let every person finish at least three complete thoughts before you respond.',reflection:'How often did the end of their thought change or deepen what they were saying?',tip:"The last thing someone says is usually the point. You can't hear it if you've already started talking."},
  { day:20,week:3,title:'Handling Being Interrupted',concept:"Being interrupted is frustrating. How you respond — recovering vs. shutting down — defines the conversation's future. You can always signal you weren't done.",microPractice:"If someone interrupts you today, try saying: 'I'm not finished yet.' Say it calmly. Notice how it feels to reclaim your space.",reflection:'What made it easy or hard to reclaim your turn? Did the other person respect it?',tip:"Reclaiming your turn isn't aggressive — it's modeling the respect you want in return."},
  { day:21,week:3,title:'Rest & Reflect',concept:'No new lesson today. Reread your reflections from Days 15-20.',microPractice:'Identify the conversation from this week where you most successfully managed an interruption urge. What specifically did you do differently?',reflection:'Which technique from this week felt most powerful? Which do you want to keep practicing?',tip:"Self-control is a muscle. You're literally getting better at this with every rep."},
  // WEEK 4
  { day:22,week:4,title:'Breathing as a Foundation',concept:'Nerves tighten your breathing. Shallow, fast breathing feeds anxiety. Intentional diaphragmatic breathing signals safety to your brain and calms everything down.',microPractice:'Before your next conversation or meeting, take 4 slow breaths: inhale for 4 counts, hold for 4, exhale for 6.',reflection:'How did intentional breathing change how you felt going into the conversation?',tip:"You can't think clearly when you're not breathing clearly. Breath first, words second."},
  { day:23,week:4,title:'The One-Point Lesson',concept:'Great presenters have one core idea. Everything else — stories, data, examples — exists to support that one point. More than one idea confuses the audience.',microPractice:'Think of something you need to communicate this week. Write one sentence that captures the single most important thing they should remember.',reflection:'Was it hard to narrow to one point? What wanted to be in there that you had to leave out?',tip:"If you can't say your point in one sentence, you don't know it well enough yet."},
  { day:24,week:4,title:'Structure Before Style',concept:'Audiences forgive boring delivery. They don\'t forgive confusing structure. Three clear parts — what you\'re going to say, what you said, what it means — gives listeners a map.',microPractice:'Have a 1-minute update to share. Use three parts: context, the thing, the implication. Keep it under 60 seconds.',reflection:'Did having a structure make it easier or harder to speak? Did the listener seem more engaged?',tip:"Say it like a story: Once upon a time… Then one day… Now here's what it means…"},
  { day:25,week:4,title:'Managing Tough Questions',concept:"When you don't know the answer, the instinct is to bluff or deflect. Better: acknowledge the gap, set a timeline, follow through. Credibility is built on honesty.",microPractice:"If someone asks you something you don't know, say: 'That's a good question and I don't have a full answer yet. Let me get back to you by [day].' Then do it.",reflection:"How did it feel to say 'I don't know'? Did the other person lose respect for you?",tip:'The only thing worse than not knowing is not admitting it.'},
  { day:26,week:4,title:'Handling Nerves',concept:"Stage fright is just your body over-preparing. It's the same chemistry as excitement. Reframe: 'I'm excited' not 'I'm nervous.' Same feeling, different story.",microPractice:"Before your next speaking moment, say out loud: 'I'm excited.' Notice if your body responds differently than to 'I'm nervous.'",reflection:'Did reframing the feeling change anything about how you showed up?',tip:"You're always performing. The question is whether you're performing from fear or from energy."},
  { day:27,week:4,title:'Eye Contact as Connection',concept:'For groups: one person, one sentence, then move on. Don\'t scan the room. Make it feel like a private conversation with each person in turn.',microPractice:'In your next group conversation, make deliberate eye contact with one person per sentence. See how it changes the energy.',reflection:"What happened to the room's energy when you made direct eye contact? What happened when you looked away?",tip:'Confident speakers connect with individuals. Nervous speakers speak to the room.'},
  { day:28,week:4,title:'Clarity Over Cleverness',concept:'The best communicators are the ones you understand immediately. If someone has to work to get your meaning, you\'ve already lost them.',microPractice:'Take something you said recently that was a bit confusing. Say it again in one simpler sentence. Notice the difference.',reflection:'What did you sacrifice for simplicity? What did you gain?',tip:"If your grandmother would need an explanation, simplify."},
  { day:29,week:4,title:'Practicing Out Loud',concept:"Reading in your head is not practice. Your mouth and your brain are separate systems. You have to rehearse the way you'll perform — out loud, with timing.",microPractice:"Practice saying something you need to communicate this week out loud, at least twice, exactly as you'll say it. Time yourself.",reflection:'What surprised you about how it sounded out loud? What will you change?',tip:'The first time out loud is always rough. That\'s why you do it multiple times.'},
  { day:30,week:4,title:'Your Communication Journey',concept:'30 days ago you were unaware of many of these habits. Today you have language for them, practice in them, and evidence that you can change them. This is how it works.',microPractice:"Re-read your very first reflection from Day 1. Then write a one-paragraph summary of what's changed. You've earned this.",reflection:"What's the most meaningful change you've noticed? What will you keep practicing after today? What will you let go?",tip:'The people who get better are the ones who pay attention and care enough to practice. You\'re doing both.'},
]

const insertLesson = db.prepare(`
  INSERT OR REPLACE INTO lessons (id, day, week, title, concept, microPractice, reflection, tip, createdAt)
  VALUES (@id, @day, @week, @title, @concept, @microPractice, @reflection, @tip, datetime('now'))
`)

const seedAll = db.transaction(() => {
  for (const l of lessons) {
    insertLesson.run({ id: `lesson-${l.day}`, ...l })
  }
})

seedAll()
console.log(`✅ Seeded ${lessons.length} lessons`)

// ─── Export for API use ───────────────────────────────────────────────────────
module.exports = { db }
