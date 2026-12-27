// Sample people, conversations and calls. Everything here is invented for the prototype.
import type { CallLog, Conversation, Message, PhotoKey, User } from "@/services/types";

const NOW = Date.now();
const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const ago = (ms: number) => NOW - ms;

export const photos: Record<PhotoKey, number> = {
  coffee: require("../assets/photos/coffee.jpg"),
  skyline: require("../assets/photos/skyline.jpg"),
  desert: require("../assets/photos/desert.jpg"),
};
export const photoKeys: PhotoKey[] = ["coffee", "skyline", "desert"];

export const takenUsernames = ["admin", "noura"];

function person(
  id: string,
  name: string,
  username: string,
  bio: string,
  tone: number,
  relationship: User["relationship"],
  presence: { online?: boolean; lastActive?: number; shares?: boolean } = {},
  joinedDaysAgo = 200,
): User {
  return {
    id,
    name,
    username,
    bio,
    tone,
    relationship,
    joined: ago(joinedDaysAgo * DAY),
    online: presence.online ?? false,
    lastActive: presence.lastActive ?? ago(3 * HOUR),
    sharesPresence: presence.shares ?? true,
    photo: null,
  };
}

export const seedUsers: User[] = [
  person("noura", "Noura Al-Qahtani", "noura_q", "Architect in Riyadh. Coffee first, then everything else.", 0, "contact", { online: true }, 412),
  person("fahad", "فهد العتيبي", "fahad_otb", "مصوّر، وأحب الطلعات البرّية نهاية الأسبوع.", 1, "contact", { lastActive: ago(25 * MIN) }, 380),
  person("reem", "Reem Al-Harbi", "reem_h", "Product designer. Jeddah ↔ Riyadh.", 2, "contact", { online: true }, 301),
  person("abdullah", "عبدالله الدوسري", "abdullah_d", "مهندس برمجيات. قليل الكلام كثير القهوة.", 3, "contact", { shares: false }, 290),
  person("omar", "Omar Haddad", "omar_haddad", "Amman, then Dubai, now Riyadh.", 4, "contact", { lastActive: ago(26 * HOUR) }, 150),
  person("lina", "Lina Khoury", "linak", "Writes about food. Always hungry.", 5, "contact", { online: true }, 96),
  person("mohammed", "Mohammed bin Abdulrahman Al-Shammari", "mohammed_alshammari", "Family, football and long road trips across the Kingdom.", 0, "contact", { lastActive: ago(5 * HOUR) }, 520),
  person("sara", "سارة الزهراني", "sara_z", "طبيبة أسنان. أقرأ أكثر مما أتكلم.", 2, "contact", { lastActive: ago(2 * DAY) }, 233),
  person("yousef", "Yousef Al-Mutairi", "yousef_m", "Cycling before sunrise.", 3, "contact", { lastActive: ago(50 * MIN) }, 77),
  person("hind", "هند القحطاني", "hind_q", "معلمة، وأم لثلاثة.", 4, "contact", { shares: false }, 340),
  person("dana", "Dana Whitfield", "dana_w", "Moved to Riyadh last spring.", 5, "incoming", {}, 21),
  person("khalid", "خالد السبيعي", "khalid_s", "زميل قديم من الجامعة.", 1, "incoming", {}, 64),
  person("tariq", "Tariq Mansour", "tariq_m", "Sound engineer.", 2, "requested", {}, 130),
  person("nawaf", "نواف الشهري", "nawaf_sh", "أبها دائمًا في البال.", 0, "requested", {}, 45),
  person("maya", "Maya Fernandez", "maya_f", "Teaching Spanish in Al Khobar.", 3, "none", {}, 12),
  person("reem2", "ريم العنزي", "reem_alanzi", "", 4, "none", {}, 88),
  person("aisha", "Aisha Rahman", "aisha_r", "Runner. Slow, but consistent.", 1, "none", {}, 190),
  person("hassan", "Hassan Jaber", "hassan_j", "", 5, "blocked", {}, 260),
];

export const seedMe = {
  id: "me",
  name: "Layla Al-Faisal",
  username: "layla_f",
  bio: "Riyadh. Tea over coffee, always.",
  tone: 2,
  photo: null as PhotoKey | null,
  joined: ago(430 * DAY),
};

let counter = 0;
export const newId = (prefix: string) => `${prefix}-${NOW.toString(36)}-${(counter++).toString(36)}`;

type Line = [minutesAgo: number, mine: 0 | 1, text: string] | [minutesAgo: number, mine: 0 | 1, photo: { photo: PhotoKey }] | [minutesAgo: number, missed: "missed", kind: "audio" | "video"];

function thread(convId: string, lines: Line[], last?: Partial<Message>): Message[] {
  const out = lines.map((line): Message => {
    const base = { id: newId("m"), convId, at: ago(line[0] * MIN) };
    if (line[1] === "missed") return { ...base, mine: false, kind: "missedCall", callKind: line[2] };
    const mine = line[1] === 1;
    if (typeof line[2] === "string") return { ...base, mine, kind: "text", text: line[2], status: mine ? "read" : undefined };
    return { ...base, mine, kind: "image", image: line[2].photo, progress: 1, status: mine ? "read" : undefined };
  });
  if (last) Object.assign(out[out.length - 1], last);
  return out;
}

export const seedMessages: Record<string, Message[]> = {
  noura: thread("noura", [
    [26 * 60, 0, "Did you see the plans I sent on Sunday?"],
    [26 * 60 - 3, 1, "Yes! The courtyard is so much better now"],
    [26 * 60 - 4, 1, "Only thing is the staircase, feels tight"],
    [25 * 60, 0, "Agreed. I'll widen it and send a new version tonight إن شاء الله"],
    [190, 1, "Are we still on for Thursday?"],
    [185, 0, "Of course. Same place?"],
    [184, 1, "Same place, 8:30"],
    [42, 0, { photo: "coffee" }],
    [41, 0, "Look what just arrived at the office"],
    [6, 0, "I'm outside, come down"],
    [5, 0, "Take your time, I found parking"],
  ]),
  fahad: thread("fahad", [
    [3 * 24 * 60, 0, "السلام عليكم، كيف الحال؟"],
    [3 * 24 * 60 - 2, 1, "وعليكم السلام، الحمد لله بخير. أنت كيفك؟"],
    [3 * 24 * 60 - 5, 0, "تمام، نخطط لطلعة برّ يوم الجمعة، تجين مع الأهل؟"],
    [28 * 60, 1, "أكيد، من يجي معنا؟"],
    [27 * 60, 0, { photo: "desert" }],
    [27 * 60 - 1, 0, "هذا المكان من الأسبوع الماضي، نفس الموقع تقريبًا"],
    [70, 1, "ما شاء الله، المكان يجنّن"],
    [64, 0, "أرسلت لك الموقع، location موجود على Google Maps باسم Rawdat Khuraim"],
    [63, 1, "وصل، أشوفكم الجمعة"],
  ]),
  reem: thread("reem", [
    [9 * 60, 1, "Sent you the Figma link, have a look when you can"],
    [9 * 60 - 20, 0, "Looking now"],
    [8 * 60, 0, "Okay this is long, sorry in advance. The onboarding reads well and I like that it gets to the point quickly, but the second screen asks for too much at once. I'd split the username and the photo into two steps, keep the copy as short as it is now, and move the notifications question to the moment someone actually sends a first message. People say yes far more often when they understand why they're being asked."],
    [8 * 60 - 1, 0, "Otherwise it's lovely. The line animation is my favourite part"],
    [95, 1, "That's really helpful, thank you. Splitting the steps makes sense"],
    [94, 1, "I'll send v2 tomorrow"],
  ], { status: "delivered" }),
  abdullah: thread("abdullah", [
    [2 * 24 * 60, 1, "خلصت مراجعة الكود؟"],
    [2 * 24 * 60 - 30, 0, "باقي ملف واحد، أخلصه الليلة"],
    [26 * 60, "missed", "audio"],
  ]),
  omar: thread("omar", [
    [4 * 24 * 60, 0, "Landed in Riyadh, finally"],
    [4 * 24 * 60 - 3, 1, "Welcome back! Dinner this week?"],
    [4 * 24 * 60 - 6, 0, "Yes please. Somewhere with a view"],
    [30 * 60, 1, { photo: "skyline" }],
    [30 * 60 - 1, 1, "This view enough for you?"],
  ], { status: "sent" }),
  lina: thread("lina", [
    [5 * 24 * 60, 0, "Trying a new place in Diriyah on Saturday. You in?"],
    [5 * 24 * 60 - 12, 1, "Always. What kind of food?"],
    [5 * 24 * 60 - 14, 0, "Najdi, but modern. They do a jareesh everyone talks about"],
    [50 * 60, 1, "Booked a table for four"],
    [49 * 60, 0, "You are the best ✨"],
  ]),
  mohammed: thread("mohammed", [
    [6 * 24 * 60, 0, "Match starts at 9. My place or yours?"],
    [6 * 24 * 60 - 4, 1, "Yours, you have the bigger screen"],
    [6 * 24 * 60 - 5, 0, "Fair enough. Bring karak"],
  ]),
  sara: thread("sara", [
    [8 * 24 * 60, 1, "شكرًا على الكتاب، بدأت فيه أمس"],
    [8 * 24 * 60 - 40, 0, "العفو، أتمنى يعجبك. الفصل الثالث هو الأجمل"],
    [7 * 24 * 60, 1, "Message that never arrived"],
  ], { text: "وصلت للفصل الثالث، معك حق", status: "failed" }),
};

export const seedConversations: Conversation[] = [
  { id: "noura", userId: "noura", unread: 2, typing: false, olderPages: 2 },
  { id: "fahad", userId: "fahad", unread: 0, typing: false, olderPages: 1 },
  { id: "reem", userId: "reem", unread: 0, typing: false, olderPages: 1 },
  { id: "abdullah", userId: "abdullah", unread: 1, typing: false, olderPages: 0 },
  { id: "omar", userId: "omar", unread: 0, typing: false, olderPages: 0 },
  { id: "lina", userId: "lina", unread: 0, typing: false, olderPages: 0 },
  { id: "mohammed", userId: "mohammed", unread: 0, typing: false, olderPages: 0 },
  { id: "sara", userId: "sara", unread: 0, typing: false, olderPages: 0 },
];

// What each person answers when you write to them in the demo.
export const replies: Record<string, string[]> = {
  noura: ["On my way", "Perfect, see you there", "Give me five minutes"],
  fahad: ["تمام، على خير", "إن شاء الله", "أبشري"],
  reem: ["Love it", "Send it over when it's ready", "Haha yes"],
  abdullah: ["تم", "أرجع لك بعد الاجتماع", "واضح"],
  omar: ["Sounds good", "Deal", "Let me check and get back to you"],
  lina: ["Yes!", "Can't wait", "Saving this"],
  mohammed: ["Done", "See you at 9", "Don't be late this time"],
  sara: ["يسلمو", "أكيد", "نتكلم بكرة"],
  default: ["Got it", "تمام", "Talk soon"],
};

export const olderPool: Record<"en" | "ar", string[]> = {
  en: ["Good morning", "Running ten minutes late", "Thank you for yesterday", "Call me when you're free", "That was a great evening", "Did you get home safe?", "Yes, all good", "See you soon"],
  ar: ["صباح الخير", "متأخرة عشر دقايق", "شكرًا على أمس", "كلّميني إذا فضيتي", "كانت سهرة حلوة", "وصلتي البيت؟", "إيه الحمد لله", "نشوفك على خير"],
};

export const seedCalls: CallLog[] = [
  { id: "c1", userId: "noura", kind: "audio", direction: "outgoing", result: "answered", at: ago(3 * HOUR), duration: 754 },
  { id: "c2", userId: "abdullah", kind: "audio", direction: "incoming", result: "missed", at: ago(26 * HOUR), duration: 0 },
  { id: "c3", userId: "lina", kind: "video", direction: "incoming", result: "answered", at: ago(29 * HOUR), duration: 1325 },
  { id: "c4", userId: "fahad", kind: "audio", direction: "outgoing", result: "cancelled", at: ago(2 * DAY), duration: 0 },
  { id: "c5", userId: "mohammed", kind: "video", direction: "incoming", result: "missed", at: ago(3 * DAY), duration: 0 },
  { id: "c6", userId: "reem", kind: "video", direction: "outgoing", result: "answered", at: ago(4 * DAY), duration: 2412 },
  { id: "c7", userId: "omar", kind: "audio", direction: "incoming", result: "answered", at: ago(5 * DAY), duration: 188 },
  { id: "c8", userId: "sara", kind: "audio", direction: "outgoing", result: "rejected", at: ago(9 * DAY), duration: 0 },
];
