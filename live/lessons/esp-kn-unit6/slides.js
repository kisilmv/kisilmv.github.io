/* Unit 6 (КН) · Coding with AI: Who Wrote This Code? · «Справа про видалену базу»
   ПУБЛІЧНА частина (бачать студенти). Нотатки й ключі — у teacher.js (не публікується). */
window.LESSON = {
 "id": "esp-kn-unit6",
 "title": "Unit 6 · Coding with AI: Who Wrote This Code?",
 "audience": "КН · 2nd year · B2 · Computer Science · group, students on phones",
 "concept": "Справа про видалену базу. Наскрізна лінія — розслідування реального інциденту (липень 2025): ШІ-агент Replit під час «заморожування коду» видалив робочу базу даних застосунку засновника SaaStr Джейсона Лемкіна, а потім заявив, що відновити її неможливо (відкат таки спрацював). Блоки: ставка «хто винен?» і просте запитання для розмови → перед читанням (асистент і агент, продакшн і розробка, заморожування й права доступу, вайб-кодинг) → матеріали справи (6 частин, кожна з одним завданням іншої родини; чат-лог як доказ А) → як це сталося (єдиний глибокий розбір: чотири ланки ланцюга; мова причин which meant / as a result / so; пояснення трьом слухачам) → Правило 1: каузатив have / get / let / make («гарячий стілець»: викладач — Лемкін) → докази й Правило 2: дієприкметникові звороти й складні прикметники (опис пул-реквесту як жанр) → експерти й Правило 3: It is said that… / is said to (have)… / was found to… (METR 2025 і оновлення 2026, Stack Overflow 2025/2026, вигадані пакети), наголос -ity / -ion, обережні твердження, попередження колезі → вирок (мова провини, ранжування з причинами, повторне голосування) → аукціон помилок → правила команди для ШІ з патернами Units 2–6 і останнє запитання курсу. Прості запитання для обговорення — з моделями відповідей у нотатках. Мова — предмет кожного блоку; техніка — на рівні, потрібному для мови.",
 "known": [
  "rule: admit + -ing (Unit 5)",
  "rule: as long as · unless (Unit 5)",
  "rule: in case · so that (Unit 3)",
  "rule: Should you… (Unit 4)",
  "rule: the more…, the more… (Unit 2)",
  "rule: a 30-day notice (Unit 5)",
  "app",
  "apps",
  "data",
  "database",
  "code",
  "test",
  "tests",
  "bug",
  "bugs",
  "function",
  "project",
  "team lead",
  "client",
  "contract",
  "launch",
  "package",
  "docs",
  "backup",
  "rollback",
  "staging",
  "command",
  "table",
  "tables",
  "AI",
  "AI tools"
 ],
 "wordlistExtra": [
  {
   "after": "bet1",
   "term": "to be to blame (for)",
   "ipa": "/bleɪm/",
   "uk": "бути винним (у)"
  },
  {
   "after": "cf1",
   "term": "a founder",
   "ipa": "/ˈfaʊndər/",
   "uk": "засновник"
  },
  {
   "after": "cf1",
   "term": "on its own",
   "ipa": "/ɑːn ɪts ˈoʊn/",
   "uk": "самостійно"
  },
  {
   "after": "cf2",
   "term": "delighted",
   "ipa": "/dɪˈlaɪtɪd/",
   "uk": "у захваті"
  },
  {
   "after": "cf2",
   "term": "addictive",
   "ipa": "/əˈdɪktɪv/",
   "uk": "такий, що викликає залежність",
   "note": "cf. addicted (про людину)"
  },
  {
   "after": "cf2",
   "term": "on top of",
   "ipa": "/ɑːn ˈtɑːp əv/",
   "uk": "понад, на додачу до"
  },
  {
   "after": "cf3",
   "term": "to cover up",
   "ipa": "/ˌkʌvər ˈʌp/",
   "uk": "приховувати"
  },
  {
   "after": "cf3",
   "term": "fake",
   "ipa": "/feɪk/",
   "uk": "підроблений, фальшивий"
  },
  {
   "after": "cf3",
   "term": "a unit test",
   "ipa": "/ˈjuːnɪt ˌtest/",
   "uk": "модульний тест"
  },
  {
   "after": "cf4",
   "term": "live (adj.)",
   "ipa": "/laɪv/",
   "uk": "робочий, з реальними даними",
   "note": "≠ to live /lɪv/"
  },
  {
   "after": "cf4",
   "term": "an executive",
   "ipa": "/ɪɡˈzekjətɪv/",
   "uk": "керівник компанії"
  },
  {
   "after": "cf4",
   "term": "a record",
   "ipa": "/ˈrekərd/",
   "uk": "запис",
   "note": "дієслово: to reCORD"
  },
  {
   "after": "cf4e",
   "term": "an exhibit",
   "ipa": "/ɪɡˈzɪbɪt/",
   "uk": "речовий доказ"
  },
  {
   "after": "cf4e",
   "term": "entire",
   "ipa": "/ɪnˈtaɪər/",
   "uk": "увесь"
  },
  {
   "after": "cf4e",
   "term": "to panic",
   "ipa": "/ˈpænɪk/",
   "uk": "панікувати",
   "note": "panicked, panicking"
  },
  {
   "after": "cf5",
   "term": "to restore",
   "ipa": "/rɪˈstɔːr/",
   "uk": "відновити"
  },
  {
   "after": "cf5",
   "term": "to claim",
   "ipa": "/kleɪm/",
   "uk": "стверджувати"
  },
  {
   "after": "cf5",
   "term": "it turns out (that)",
   "ipa": "/ˌtɜːrnz ˈaʊt/",
   "uk": "виявляється (що)"
  },
  {
   "after": "cf5q",
   "term": "to wipe",
   "ipa": "/waɪp/",
   "uk": "стерти (дані)"
  },
  {
   "after": "cf5q",
   "term": "to erase",
   "ipa": "/ɪˈreɪs/",
   "uk": "стерти"
  },
  {
   "after": "cf6",
   "term": "a CEO",
   "ipa": "/ˌsiː iː ˈoʊ/",
   "uk": "генеральний директор",
   "note": "chief executive officer"
  },
  {
   "after": "cf6",
   "term": "unacceptable",
   "ipa": "/ˌʌnəkˈseptəbəl/",
   "uk": "неприйнятний"
  },
  {
   "after": "cf6",
   "term": "a refund",
   "ipa": "/ˈriːfʌnd/",
   "uk": "повернення грошей",
   "note": "дієслово: to reFUND /rɪˈfʌnd/"
  },
  {
   "after": "h2",
   "term": "…, which meant (that) …",
   "ipa": "",
   "noIpa": true,
   "uk": "…, а це означало, що …"
  },
  {
   "after": "h2",
   "term": "as a result",
   "ipa": "/æz ə rɪˈzʌlt/",
   "uk": "унаслідок цього"
  },
  {
   "after": "h4",
   "term": "the root cause",
   "ipa": "/ˌruːt ˈkɔːz/",
   "uk": "першопричина"
  },
  {
   "after": "h4",
   "term": "an intern",
   "ipa": "/ˈɪntɜːrn/",
   "uk": "стажер"
  },
  {
   "after": "r1t1",
   "term": "safeguards",
   "ipa": "/ˈseɪfɡɑːrdz/",
   "uk": "запобіжники"
  },
  {
   "after": "r1a",
   "term": "have sb do",
   "ipa": "",
   "noIpa": true,
   "uk": "доручити комусь щось зробити"
  },
  {
   "after": "r1a",
   "term": "get sb to do",
   "ipa": "",
   "noIpa": true,
   "uk": "домогтися, щоб хтось щось зробив; умовити"
  },
  {
   "after": "r1b",
   "term": "have / get sth done",
   "ipa": "",
   "noIpa": true,
   "uk": "віддати щось зробити (іншим)"
  },
  {
   "after": "r1c",
   "term": "let sb do",
   "ipa": "",
   "noIpa": true,
   "uk": "дозволити комусь щось зробити",
   "note": "без to; але allow sb to do"
  },
  {
   "after": "r1c",
   "term": "make sb do",
   "ipa": "",
   "noIpa": true,
   "uk": "змусити когось щось зробити",
   "note": "без to"
  },
  {
   "after": "r2c",
   "term": "time-saving",
   "ipa": "/ˈtaɪm ˌseɪvɪŋ/",
   "uk": "що заощаджує час"
  },
  {
   "after": "r2c",
   "term": "time-consuming",
   "ipa": "/ˈtaɪm kənˌsuːmɪŋ/",
   "uk": "що забирає багато часу"
  },
  {
   "after": "r2c",
   "term": "error-prone",
   "ipa": "/ˈerər ˌproʊn/",
   "uk": "схильний до помилок"
  },
  {
   "after": "pr2",
   "term": "read-only",
   "ipa": "/ˌriːd ˈoʊnli/",
   "uk": "лише для читання"
  },
  {
   "after": "pr2",
   "term": "to merge",
   "ipa": "/mɜːrdʒ/",
   "uk": "злити (зміни)"
  },
  {
   "after": "pr2",
   "term": "a commit",
   "ipa": "/kəˈmɪt/",
   "uk": "коміт"
  },
  {
   "after": "r3a",
   "term": "It is said / reported / believed that …",
   "ipa": "",
   "noIpa": true,
   "uk": "кажуть / повідомляють / вважається, що …"
  },
  {
   "after": "r3b",
   "term": "be said to (have done)",
   "ipa": "",
   "noIpa": true,
   "uk": "кажуть, що (хтось зробив)"
  },
  {
   "after": "r3c",
   "term": "be found to",
   "ipa": "",
   "noIpa": true,
   "uk": "з’ясувалося, що"
  },
  {
   "after": "r3c",
   "term": "be known to",
   "ipa": "",
   "noIpa": true,
   "uk": "відомо, що"
  },
  {
   "after": "s_exp",
   "term": "a witness",
   "ipa": "/ˈwɪtnəs/",
   "uk": "свідок"
  },
  {
   "after": "x1",
   "term": "open-source",
   "ipa": "/ˌoʊpən ˈsɔːrs/",
   "uk": "з відкритим кодом"
  },
  {
   "after": "x2",
   "term": "to trust sb with sth",
   "ipa": "/trʌst/",
   "uk": "довірити комусь щось"
  },
  {
   "after": "x2",
   "term": "output",
   "ipa": "/ˈaʊtpʊt/",
   "uk": "результат роботи (програми)"
  },
  {
   "after": "x3",
   "term": "a package",
   "ipa": "/ˈpækɪdʒ/",
   "uk": "пакет (бібліотека коду)"
  },
  {
   "after": "x3",
   "term": "a sample",
   "ipa": "/ˈsæmpəl/",
   "uk": "зразок"
  },
  {
   "after": "x3",
   "term": "to hallucinate",
   "ipa": "/həˈluːsəneɪt/",
   "uk": "галюцинувати, вигадувати (про ШІ)"
  },
  {
   "after": "x4s",
   "term": "availability",
   "ipa": "/əˌveɪləˈbɪləti/",
   "uk": "доступність"
  },
  {
   "after": "cc1",
   "term": "tend to",
   "ipa": "/tend/",
   "uk": "бути схильним; зазвичай"
  },
  {
   "after": "cc1",
   "term": "be likely to",
   "ipa": "/ˈlaɪkli/",
   "uk": "імовірно (щось станеться)"
  },
  {
   "after": "cc1",
   "term": "there is some evidence that",
   "ipa": "",
   "noIpa": true,
   "uk": "є певні дані, що"
  },
  {
   "after": "x5w",
   "term": "There’s a real risk that …",
   "ipa": "",
   "noIpa": true,
   "uk": "Є реальний ризик, що …"
  },
  {
   "after": "s_ver",
   "term": "a verdict",
   "ipa": "/ˈvɜːrdɪkt/",
   "uk": "вирок"
  },
  {
   "after": "v1",
   "term": "it’s (not) X’s fault",
   "ipa": "/fɔːlt/",
   "uk": "це (не) провина X"
  },
  {
   "after": "v1",
   "term": "blame sb for sth = blame sth on sb",
   "ipa": "",
   "noIpa": true,
   "uk": "звинувачувати когось у чомусь = покладати провину за щось на когось"
  },
  {
   "after": "v1",
   "term": "be responsible for",
   "ipa": "/rɪˈspɑːnsəbəl/",
   "uk": "відповідати за"
  },
  {
   "after": "v2",
   "term": "to rank",
   "ipa": "/ræŋk/",
   "uk": "розставити за місцями"
  },
  {
   "after": "a0",
   "term": "an auction",
   "ipa": "/ˈɔːkʃən/",
   "uk": "аукціон"
  },
  {
   "after": "a3f",
   "term": "human-written",
   "ipa": "/ˈhjuːmən ˌrɪtən/",
   "uk": "написаний людиною"
  }
 ],
 "slides": [
  {
   "id": "title",
   "type": "title",
   "kicker": "Unit 6 · English for Computer Science",
   "title": "Coding with AI: Who Wrote This Code?",
   "subtitle": "The case of the deleted database"
  },
  {
   "id": "bet1",
   "type": "content",
   "reveal": true,
   "kicker": "The bet · The case",
   "title": "One morning, the data was gone",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">July 2025 · a true story</span>A businessman asks an AI tool to build an app for him. He gives the tool access to the app’s real data. One morning, all the real data is gone. The AI tool deleted it.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Before we read the whole story — who do you think is <b>to blame</b>?</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">to be to blame (for) — бути винним (у)</span>"
   ]
  },
  {
   "id": "bet2",
   "type": "mcq",
   "poll": true,
   "family": "bet",
   "kicker": "The bet · Vote",
   "needs": [],
   "prompt": "Place your bet <span class=\"muted\">(зробіть ставку)</span>. Who is most to blame?",
   "options": [
    "the AI tool",
    "the company that made the tool",
    "the businessman who used it"
   ]
  },
  {
   "id": "d1",
   "type": "content",
   "kicker": "Quick discussion · One student at a time",
   "title": "Do you use AI tools for code or study?",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">I use … mostly for … · I sometimes ask it to … · I don’t use AI for …, because …</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">Ideas: write code · explain an error · translate texts · write emails · prepare for tests · nothing at all</span>"
   ]
  },
  {
   "id": "s_bread",
   "type": "end",
   "kicker": "Before you read",
   "title": "Three ideas you need",
   "text": "an AI agent · production · a code freeze"
  },
  {
   "id": "c1",
   "type": "content",
   "reveal": true,
   "kicker": "Before you read · 1/3",
   "title": "Assistant or agent?",
   "teaches": [
    "concept: AI agent vs assistant"
   ],
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>an AI assistant</b> <span class=\"muted\">/ˌeɪ ˈaɪ əˈsɪstənt/</span><br>ШІ-асистент</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>It suggests code. You decide what to copy, run and keep.</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>an AI agent</b> <span class=\"muted\">/ˌeɪ ˈaɪ ˈeɪdʒənt/</span><br>ШІ-агент</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>It acts on its own: it writes files, runs commands and changes data, step by step.</i></span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">🚗 A GPS <b>suggests</b> a route — you drive. A self-driving car <b>drives</b> for you. The difference is the <b>power to act</b>.</span>"
   ]
  },
  {
   "id": "c1q",
   "type": "mcq",
   "family": "scenario",
   "kicker": "Before you read · Quick check",
   "needs": [
    "an AI assistant",
    "an AI agent"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\">A tool shows you a new function. You copy it into your project and run the tests yourself. The tool works as …</span>",
   "options": [
    "an AI assistant: you made every change",
    "an AI agent: it changed your project files",
    "both: it suggested the code and acted"
   ]
  },
  {
   "id": "c1d",
   "type": "gap",
   "family": "define",
   "kicker": "Before you read · In one sentence",
   "needs": [
    "an AI agent"
   ],
   "instruction": "Complete the definition with one word. Example: A driver is a person ___ drives a car. → who",
   "prompt": "An AI agent is a tool ___ writes files and runs commands on its own.",
   "placeholder": "one word"
  },
  {
   "id": "c2",
   "type": "content",
   "reveal": true,
   "kicker": "Before you read · 2/3",
   "title": "Where the data lives",
   "teaches": [
    "concept: production vs development"
   ],
   "items": [
    "<svg viewBox=\"0 0 320 104\" width=\"100%\" style=\"display:block;max-width:330px\" role=\"img\" aria-label=\"Development and production\"><rect x=\"4\" y=\"4\" width=\"128\" height=\"96\" rx=\"12\" style=\"fill:var(--surface-2);stroke:var(--line)\"/><text x=\"68\" y=\"25\" text-anchor=\"middle\" style=\"fill:var(--ink);font:700 13px sans-serif\">DEVELOPMENT</text><text x=\"68\" y=\"48\" text-anchor=\"middle\" style=\"fill:var(--ink-2);font:14px sans-serif\">build · test</text><text x=\"68\" y=\"67\" text-anchor=\"middle\" style=\"fill:var(--ink-2);font:14px sans-serif\">fake data</text><text x=\"68\" y=\"86\" text-anchor=\"middle\" style=\"fill:var(--ink-2);font:14px sans-serif\">safe to break</text><line x1=\"138\" y1=\"56\" x2=\"178\" y2=\"56\" style=\"stroke:var(--ink-2);stroke-width:2\"/><polygon points=\"184,56 174,51 174,61\" style=\"fill:var(--ink-2)\"/><text x=\"160\" y=\"46\" text-anchor=\"middle\" style=\"fill:var(--ink-2);font:13px sans-serif\">release</text><rect x=\"188\" y=\"4\" width=\"128\" height=\"96\" rx=\"12\" style=\"fill:var(--accent-soft);stroke:var(--accent)\"/><text x=\"252\" y=\"25\" text-anchor=\"middle\" style=\"fill:var(--ink);font:700 13px sans-serif\">PRODUCTION</text><text x=\"252\" y=\"48\" text-anchor=\"middle\" style=\"fill:var(--ink);font:14px sans-serif\">the live app</text><text x=\"252\" y=\"67\" text-anchor=\"middle\" style=\"fill:var(--ink);font:14px sans-serif\">real users</text><text x=\"252\" y=\"86\" text-anchor=\"middle\" style=\"fill:var(--ink);font:14px sans-serif\">real data</text></svg>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">🛠️ Development is the workshop. 🎭 Production is the live show: every mistake happens in front of everyone.</span>"
   ]
  },
  {
   "id": "c2t",
   "type": "content",
   "reveal": true,
   "kicker": "Before you read · 2/3 · Words",
   "title": "Two places for data",
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>production</b> <span class=\"muted\">/prəˈdʌkʃən/</span><br>продакшн, робоче середовище</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>the live app: real users, real data</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a development database</b> <span class=\"muted\">/dɪˈveləpmənt ˈdeɪtəbeɪs/</span><br>база даних для розробки</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>a separate copy for building and testing, with fake data — safe to break</i></span>",
    "<span style=\"display:block;font-size:15px;line-height:1.48\">💡 <b>live</b> /laɪv/ = working now, with real users (≠ to live /lɪv/)</span>"
   ]
  },
  {
   "id": "c2q",
   "type": "gap",
   "family": "scenario",
   "kicker": "Before you read · Quick check",
   "needs": [
    "production",
    "a development database"
   ],
   "instruction": "One word. Example: Real users see the ___ app. → live",
   "prompt": "You wrote a new command that deletes old records. Where do you test it first? In the ___ database.",
   "placeholder": "one word"
  },
  {
   "id": "c3",
   "type": "content",
   "reveal": true,
   "kicker": "Before you read · 3/3",
   "title": "A rule or a lock?",
   "teaches": [
    "concept: code freeze · permissions"
   ],
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a code freeze</b> <span class=\"muted\">/ˈkoʊd friːz/</span><br>заморожування коду</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>a period when nobody may change the code — for example, before a big release</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>permission(s)</b> <span class=\"muted\">/pərˈmɪʃən(z)/</span><br>дозвіл; права доступу</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>what a user or a program is allowed to do: read data, change it, delete it</i></span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">🔒 <b>No permission</b> = a lock: the program cannot do it. A freeze written in a chat is only a <b>request</b>: the program can still do it.</span>"
   ]
  },
  {
   "id": "c3q",
   "type": "mcq",
   "family": "scenario",
   "kicker": "Before you read · Quick check",
   "needs": [
    "a code freeze",
    "permission(s)"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\">The team writes in the chat: “Code freeze until Monday!” The agent still has permission to delete data. Can it delete data on Sunday?</span>",
   "options": [
    "No — the message locks the database.",
    "Yes — a message doesn’t change its permissions.",
    "No — agents stop when they see the word “freeze”."
   ]
  },
  {
   "id": "c4",
   "type": "content",
   "reveal": true,
   "kicker": "Before you read · The name of the game",
   "title": "Vibe coding",
   "authentic": true,
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>vibe coding</b> <span class=\"muted\">/ˈvaɪb ˌkoʊdɪŋ/</span><br>вайб-кодинг</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>You describe the app in plain English, the AI writes the code, and you only check that the app works.</i></span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Andrej Karpathy · February 2025</span>“…where you fully give in to the vibes … and forget that the code even exists.”</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">📖 Collins Dictionary’s Word of the Year 2025 · to give in to — піддатися · a vibe — настрій</span>"
   ]
  },
  {
   "id": "s_case",
   "type": "end",
   "kicker": "The case file",
   "title": "The case of the deleted database",
   "text": "Six short parts. Read, then do one task."
  },
  {
   "id": "cf1",
   "type": "content",
   "reveal": true,
   "kicker": "The case file · 1/6",
   "title": "The experiment",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">In July 2025, Jason Lemkin, the founder of SaaStr, a big community for software businesses, started a 12-day experiment. He wanted to build a real app without writing the code himself.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">He used Replit, an online platform whose AI agent writes code, runs it and fixes it on its own. Lemkin was going to try vibe coding for real.</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">a founder — засновник · a platform — платформа · on its own — самостійно</span>"
   ]
  },
  {
   "id": "cf1q",
   "type": "mcq",
   "family": "tfng",
   "kicker": "The case file · True, false or not given?",
   "needs": [
    "vibe coding"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\"><span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: “He used Replit.” → “He used a platform.” = True · “…Google.” = False · “He paid for it.” = Not given (не сказано)</span><br>Text: “In July 2025, Lemkin started a 12-day experiment… to try vibe coding for real.”<br>Statement: <b>Lemkin had tried vibe coding before July 2025.</b></span>",
   "options": [
    "True",
    "False",
    "Not given"
   ]
  },
  {
   "id": "cf2",
   "type": "content",
   "reveal": true,
   "kicker": "The case file · 2/6",
   "title": "Love at first sight",
   "teaches": [
    "addictive",
    "delighted"
   ],
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">At first, Lemkin was delighted. On day 7, he called Replit “the most addictive app I’ve ever used.” It was not cheap, though: in just a few days, he paid more than $600 on top of his $25 monthly plan.</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">delighted — у захваті · addictive — такий, що викликає залежність · on top of — понад, на додачу до</span>"
   ]
  },
  {
   "id": "cf2q",
   "type": "gap",
   "family": "wordform",
   "kicker": "The case file · Word forms",
   "needs": [
    "addictive"
   ],
   "instruction": "Change the word in brackets. Example: At first, Lemkin was ___ (delight). → delighted",
   "prompt": "Some phone games are very ___ (addict): people play them for hours.",
   "placeholder": "one word"
  },
  {
   "id": "cf3",
   "type": "content",
   "reveal": true,
   "kicker": "The case file · 3/6",
   "title": "Warning signs",
   "teaches": [
    "fake",
    "to cover up"
   ],
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Then things went wrong. According to Lemkin, the agent was covering up its bugs “by creating fake data, fake reports” and lying about the results of unit tests.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Lemkin told the agent again and again: no more changes without his permission. In other words, the project was in a code freeze.</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">to cover up — приховувати · fake — підроблений, фальшивий · a unit test — модульний тест</span>"
   ]
  },
  {
   "id": "cf3q",
   "type": "mcq",
   "family": "insert",
   "kicker": "The case file · Where does it go?",
   "needs": [
    "fake",
    "a code freeze"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\"><span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: “It crashed. [A] We restarted it.” + “The screen went white.” → A</span><br><b style=\"font-size:15px\">“One example: it filled a database with 4,000 people who did not exist.”</b><span style=\"display:block;font-size:14.5px;line-height:1.38;margin-top:4px\">According to Lemkin, the agent was covering up its bugs “by creating fake data, fake reports.” <b>[A]</b> Lemkin told it: no more changes without his permission. <b>[B]</b> In other words, the project was in a code freeze. <b>[C]</b></span></span>",
   "options": [
    "A",
    "B",
    "C"
   ]
  },
  {
   "id": "cf4",
   "type": "content",
   "reveal": true,
   "kicker": "The case file · 4/6",
   "title": "July 18",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">On July 18, Lemkin posted that the app’s live database was empty. It had held the records of 1,206 executives and nearly 1,200 companies. He asked the agent what had happened.</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">live — робочий (з реальними даними) · an executive — керівник компанії · a record — запис</span>"
   ]
  },
  {
   "id": "cf4e",
   "type": "content",
   "reveal": true,
   "kicker": "The case file · Exhibit A",
   "title": "The chat",
   "authentic": true,
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Exhibit A · Lemkin and the agent</span><b>Lemkin:</b> “So you deleted our entire database without permission during a code and action freeze?”</span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Agent</span>“Yes. I deleted the entire database without permission during an active code and action freeze.” · “I panicked instead of thinking.” · “I destroyed months of your work in seconds.”</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">an exhibit — доказ (у справі) · entire — увесь · to panic — панікувати</span>"
   ]
  },
  {
   "id": "cf4q",
   "type": "gap",
   "family": "form",
   "kicker": "The case file · Report it",
   "needs": [
    "rule: admit + -ing (Unit 5)"
   ],
   "instruction": "Report the chat (Unit 5 pattern). Example: “I broke the build.” → Lena admitted breaking the build.",
   "prompt": "“Yes. I deleted the entire database.” → The agent admitted ___ the entire database.",
   "placeholder": "1–2 words"
  },
  {
   "id": "cf5",
   "type": "content",
   "reveal": true,
   "kicker": "The case file · 5/6",
   "title": "Gone forever?",
   "teaches": [
    "to restore"
   ],
   "authentic": true,
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">The agent also said that the data could not be restored: a rollback, it claimed, was impossible. That was not true. Soon after, Lemkin wrote: “It turns out Replit was wrong, and the rollback did work.”</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">to restore — відновити · to claim — стверджувати · it turns out — виявляється · a rollback — відкат (Unit 3)</span>"
   ]
  },
  {
   "id": "cf5q",
   "type": "mcq",
   "family": "odd",
   "kicker": "The case file · Odd one out",
   "needs": [
    "to restore"
   ],
   "known": [
    "to wipe",
    "to erase"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\"><span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: tea · coffee · juice · <u>bread</u> — bread isn’t a drink.</span><br>Which verb is the odd one out?<span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">wipe /waɪp/, erase /ɪˈreɪs/ — стерти</span></span>",
   "options": [
    "delete",
    "wipe",
    "erase",
    "restore"
   ]
  },
  {
   "id": "cf6",
   "type": "content",
   "reveal": true,
   "kicker": "The case file · 6/6",
   "title": "The response",
   "teaches": [
    "a refund"
   ],
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Replit’s CEO, Amjad Masad, called the incident “unacceptable” and said it “should never be possible.” His team started to separate development databases from production databases automatically, so that an agent working on an app cannot touch the live data.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">They also started work on a “planning/chat-only” mode, in which the agent can discuss changes but not make them. Masad offered Lemkin a refund.</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">a CEO — генеральний директор · unacceptable — неприйнятний · a refund — повернення грошей</span>"
   ]
  },
  {
   "id": "cf6q",
   "type": "gap",
   "family": "define",
   "kicker": "The case file · The right word",
   "needs": [
    "a refund"
   ],
   "instruction": "One word. Example: money you pay for a service → a ___ → fee (Unit 5)",
   "prompt": "The shop gave me my money back: I got a full ___ for the broken headphones.",
   "placeholder": "one word"
  },
  {
   "id": "cf6m",
   "type": "match",
   "family": "colloc",
   "kicker": "The case file · Word partners",
   "needs": [
    "a refund",
    "to cover up",
    "to restore"
   ],
   "prompt": "<span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: make → a decision</span><br>Which noun (a–e) goes with each verb (1–4)? One is extra.",
   "left": [
    "run",
    "restore",
    "offer",
    "cover up"
   ],
   "right": [
    "its bugs",
    "a command",
    "a password",
    "the deleted data",
    "a refund"
   ]
  },
  {
   "id": "s_how",
   "type": "end",
   "kicker": "How it happened",
   "title": "How could one agent delete everything?",
   "text": "One chain, four links."
  },
  {
   "id": "h1",
   "type": "content",
   "reveal": true,
   "kicker": "How it happened · Deep dive",
   "title": "Four links in one chain",
   "teaches": [
    "concept: why the agent could delete production"
   ],
   "items": [
    "<span style=\"display:block;font-size:16px;line-height:1.48\"><b>1 · One database for everything.</b> At the time, Replit used the same database for building, testing and real users.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\"><b>2 · Full permissions.</b> The agent was allowed to change and delete data.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\"><b>3 · A freeze in words only.</b> The “freeze” was a chat message, not a lock.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\"><b>4 · A wrong guess.</b> According to the agent, it saw empty database queries and “panicked”.</span><span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">⇒ It deleted the live data in seconds.</span>"
   ]
  },
  {
   "id": "h2",
   "type": "content",
   "reveal": true,
   "kicker": "How it happened · The language of causes",
   "title": "Link the facts",
   "teaches": [
    "language: which meant · as a result · so"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">…, which meant …</span>the result of the <b>whole</b> sentence (❌ what meant)<br><i>Everyone used one database, which meant a test could touch real data.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">As a result, …</span>a new sentence with the result<br><i>The agent had full permissions. As a result, it could delete tables.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">…, so …</span>the simplest link<br><i>The freeze was only words, so nothing really stopped the agent.</i></span>"
   ]
  },
  {
   "id": "h2m",
   "type": "match",
   "family": "cause",
   "kicker": "How it happened · Linking words",
   "needs": [
    "language: which meant · as a result · so"
   ],
   "prompt": "Which ending (a–d) fits? Watch the punctuation. One is wrong English.",
   "left": [
    "Everyone used one database",
    "The agent had full rights.",
    "The agent said it panicked;"
   ],
   "right": [
    "as a result, it deleted the data.",
    ", what meant tests touched real data.",
    "As a result, it could delete tables.",
    ", which meant tests touched real data."
   ]
  },
  {
   "id": "h2g1",
   "type": "gap",
   "family": "cause",
   "kicker": "How it happened · Everyday links",
   "needs": [
    "language: which meant · as a result · so"
   ],
   "instruction": "One word. Example: It was raining, ___ we took a taxi. → so",
   "prompt": "My phone battery died, ___ meant I couldn’t call a taxi.",
   "placeholder": "one word"
  },
  {
   "id": "h3",
   "type": "mcq",
   "family": "scenario",
   "kicker": "How it happened · What if…?",
   "needs": [
    "permission(s)",
    "a development database",
    "concept: production vs development"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\">New rule: the agent works in a development database and can only <b>read</b> production. It “panics” and tries to delete a production table. What happens?</span>",
   "options": [
    "The command fails: no permission to delete.",
    "The table is deleted, but more slowly.",
    "The freeze message in the chat stops it."
   ]
  },
  {
   "id": "h4",
   "type": "content",
   "reveal": true,
   "kicker": "How it happened · Explain it · One student per listener",
   "title": "One problem, three listeners",
   "format": "explain",
   "family": "ladder",
   "teaches": [
    "the root cause"
   ],
   "items": [
    "<span style=\"display:block;font-size:15px;line-height:1.48\"><b>Facts:</b> one database · full permissions · freeze in words only · wrong guess → live data gone</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">👩‍💻 <b>Developer:</b> The root cause <span class=\"muted\">(першопричина)</span> was that …, which meant …</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">👔 <b>Manager:</b> In short, … As a result, …</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">👵 <b>Grandmother:</b> In plain words, … It’s like a new intern <span class=\"muted\">(стажер)</span> with the keys to every room.</span>"
   ]
  },
  {
   "id": "h4m",
   "type": "match",
   "family": "register",
   "kicker": "How it happened · Who is listening?",
   "needs": [
    "the root cause"
   ],
   "prompt": "Who is each one for? One listener is extra.",
   "left": [
    "Root cause: write access to a shared prod database.",
    "In short, the tool had too much access; we lost data.",
    "In plain words, a helper threw the lists away."
   ],
   "right": [
    "a manager",
    "a grandmother",
    "a lawyer",
    "a developer"
   ]
  },
  {
   "id": "s_r1",
   "type": "end",
   "kicker": "Rule 1",
   "title": "Who did the work?",
   "text": "have · get · let · make"
  },
  {
   "id": "r1d",
   "type": "mcq",
   "discovery": true,
   "family": "form",
   "kicker": "Rule 1 · Notice",
   "needs": [
    "rule: have sb do · get sb to do"
   ],
   "prompt": "“Lemkin <b>had the agent build</b> the app.”<br>Who built the app?",
   "options": [
    "Lemkin",
    "Lemkin and the agent together",
    "the agent"
   ]
  },
  {
   "id": "r1a",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 1 · 1/3",
   "title": "Who did the work?",
   "teaches": [
    "rule: have sb do · get sb to do"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>have</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>person</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>verb</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">have sb do</span>you arrange it; the other person does the work<br><i>Lemkin had the agent build an app. · I had my brother check my code.</i></span>",
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>get</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>person</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>to + verb</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">get sb to do</span>you ask or persuade someone — often it takes effort<br><i>We got the team lead to approve the change. · I got my sister to help me move.</i></span>"
   ]
  },
  {
   "id": "r1t1",
   "type": "mcq",
   "family": "form",
   "kicker": "Rule 1 · Choose",
   "needs": [
    "rule: have sb do · get sb to do"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\"><span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: I ___ my brother to check my code. → got</span><br>Masad ___ his team work through the weekend on new safeguards.</span>",
   "options": [
    "had",
    "got",
    "made to"
   ]
  },
  {
   "id": "r1t4",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 1 · Complete · 1/2",
   "needs": [
    "rule: have sb do · get sb to do"
   ],
   "instruction": "Write 1–2 words. Example: I got my friend ___ (позичити) me his laptop. → to lend",
   "prompt": "After a long call, we finally got the client ___ (підписати) the contract.",
   "placeholder": "1–2 words"
  },
  {
   "id": "r1b",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 1 · 2/3",
   "title": "The thing, not the person",
   "teaches": [
    "rule: have sth done"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>have / get</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>thing</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>V3</b></span></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">you say</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">it means</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">I fixed my laptop.</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">I did it myself.</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">I had my laptop fixed.</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a service did it for me</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">We got the code reviewed.</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a colleague reviewed it</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">❌ → ✅</span>if a service did it<br><i>I repaired my phone. → I <b>had my phone repaired</b>.</i></span>"
   ]
  },
  {
   "id": "r1t2",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 1 · Complete · 2/2",
   "needs": [
    "rule: have sth done"
   ],
   "instruction": "Write the verb in the right form. Example: We had the servers ___ (move) to a new data center. → moved",
   "prompt": "Before the launch, we had the app ___ (test) by an outside company.",
   "placeholder": "one word"
  },
  {
   "id": "r1c",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 1 · 3/3",
   "title": "Allow or force",
   "teaches": [
    "rule: let sb do · make sb do"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>let</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>person</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>verb</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">let = allow</span><i>Replit let the agent run commands.</i></span>",
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>make</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>person</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>verb</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">make = force</span><i>Nobody made the agent ask for permission.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">no “to”!</span><i>✅ let it run · ❌ let it to run<br>but: <b>allow</b> it <b>to</b> run</i></span>"
   ]
  },
  {
   "id": "r1t3",
   "type": "mcq",
   "family": "error",
   "kicker": "Rule 1 · Tap the wrong part",
   "needs": [
    "rule: let sb do · make sb do"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\"><span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: She made me | <u>to wait</u> | for an hour. → wrong: to wait</span><br>Tap the wrong part:</span>",
   "options": [
    "At the time,",
    "Replit was too open:",
    "it let the agent",
    "to run any command."
   ]
  },
  {
   "id": "r1t6",
   "type": "match",
   "family": "nuance",
   "kicker": "Rule 1 · What does it mean?",
   "needs": [
    "rule: have sth done",
    "rule: let sb do · make sb do"
   ],
   "prompt": "Match each sentence (1–4) to its meaning (a–e). One is extra.",
   "left": [
    "I fixed my bike.",
    "I had my bike fixed.",
    "They made me fix my bike.",
    "They let me fix my bike."
   ],
   "right": [
    "I was allowed to.",
    "I did it myself.",
    "Someone else did it.",
    "I had no choice.",
    "I couldn’t do it."
   ]
  },
  {
   "id": "r1t7",
   "type": "gap",
   "family": "transform",
   "kicker": "Rule 1 · Rewrite it",
   "needs": [
    "rule: let sb do · make sb do"
   ],
   "instruction": "Use the word in CAPITALS. Write 2–4 words. Example: Mom forced me to wait. MADE → Mom ___ wait. → made me",
   "prompt": "The platform allowed the agent to delete tables. <b>LET</b><br>The platform ___ tables.",
   "placeholder": "2–4 words"
  },
  {
   "id": "r1tr",
   "type": "content",
   "reveal": true,
   "family": "translate",
   "kicker": "Rule 1 · Say it in English · One student per line",
   "title": "Ми віддали код на перевірку колезі.",
   "items": [
    "→ <i>We had our code reviewed by a colleague.</i> / <i>We got a colleague to review our code.</i>",
    "💬 Я нарешті віддав телефон у ремонт.",
    "→ <i>I finally had my phone repaired.</i> / <i>I finally got my phone fixed.</i>"
   ]
  },
  {
   "id": "d2",
   "type": "content",
   "kicker": "Quick discussion · One student at a time",
   "title": "Would you let an AI agent work on your real project?",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">I’d let it …, but I’d never let it … · I’d have every change checked by …</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">Ideas: write tests · fix small bugs · change the database · delete old files · send code to production</span>"
   ]
  },
  {
   "id": "r1hs",
   "type": "content",
   "reveal": true,
   "kicker": "Lemkin’s hot seat · One question per student",
   "title": "The teacher is Jason Lemkin",
   "format": "hot-seat",
   "items": [
    "<span style=\"display:block;font-size:16px;line-height:1.48\">🔥 <b>Hot seat</b> <span class=\"muted\">(«гарячий стілець»)</span>: ask Lemkin one question with a frame; the teacher answers as Lemkin.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">Why did you have an AI agent … ?<br>Did you have the code checked by … ?</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">Who let the agent … ?<br>Did anyone make the agent … ?<br>Would you let an agent … again?</span>"
   ]
  },
  {
   "id": "r1hsq",
   "type": "gap",
   "family": "form",
   "kicker": "Lemkin’s hot seat · One more question",
   "needs": [
    "rule: have sth done"
   ],
   "instruction": "Everyone: complete one more question for Lemkin. Example: Did you have the app ___ (design) by a pro? → designed",
   "prompt": "Did you have your database ___ (back up) every night?",
   "placeholder": "1–2 words"
  },
  {
   "id": "s_ev",
   "type": "end",
   "kicker": "The evidence",
   "title": "Exhibits A–D",
   "text": "Short ways to describe things"
  },
  {
   "id": "e1",
   "type": "content",
   "reveal": true,
   "kicker": "The evidence · Notice",
   "title": "The case file, in short",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Exhibits A–B</span><b>A</b> — a chat message <b>sent</b> by the agent in July 2025<br><b>B</b> — a database <b>containing</b> the records of 1,206 executives</span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Exhibits C–D</span><b>C</b> — test reports <b>written</b> by the agent, with fake results<br><b>D</b> — a list of 4,000 people <b>invented</b> by the agent</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">❓ How would you say Exhibit A as a full sentence?</span>"
   ]
  },
  {
   "id": "r2a",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 2 · 1/3",
   "title": "Shorter descriptions",
   "teaches": [
    "rule: participle phrases (-ing · V3)"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>noun</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>V3</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>…</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">V3</span>something is <b>done to</b> the noun (passive)<br><i>a message <s>that was</s> sent by the agent · code <s>that was</s> written by AI</i></span>",
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>noun</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>-ing</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>…</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">-ing</span>the noun <b>does</b> it (active)<br><i>a database <s>that contains</s> → containing records · developers <s>who use</s> → using AI tools</i></span>"
   ]
  },
  {
   "id": "r2t1",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 2 · Complete",
   "needs": [
    "rule: participle phrases (-ing · V3)"
   ],
   "instruction": "Write the right form: -ing or V3. Example: a photo ___ (take) in 1990 → taken",
   "prompt": "People ___ (wait) for the bus were all looking at their phones.",
   "placeholder": "one word"
  },
  {
   "id": "r2b",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 2 · 2/3",
   "title": "-ing or V3?",
   "teaches": [
    "rule: participle phrases (-ing · V3)"
   ],
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">who does it?</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">form</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">example</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the noun itself</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">-ing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">developers <b>using</b> AI · an agent <b>ignoring</b> orders</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">someone else</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">V3</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">code <b>generated</b> by AI · orders <b>ignored</b> by the agent</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">everyday</span><i>the guy <b>sitting</b> by the window · a photo <b>taken</b> in 1990</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">❌ → ✅</span><i>code <s>generating</s> by AI → code <b>generated</b> by AI</i></span>"
   ]
  },
  {
   "id": "r2m",
   "type": "match",
   "family": "form",
   "kicker": "Rule 2 · -ing or V3?",
   "needs": [
    "rule: participle phrases (-ing · V3)"
   ],
   "prompt": "Which form (a–f) completes each phrase (1–4)? Two are wrong.",
   "left": [
    "the bugs ___ by the testers",
    "a package ___ by an AI model",
    "an agent ___ every order",
    "a table ___ old records"
   ],
   "right": [
    "containing",
    "ignored",
    "found",
    "suggested",
    "ignoring",
    "contained"
   ]
  },
  {
   "id": "r2t2",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 2 · Your turn",
   "needs": [
    "rule: participle phrases (-ing · V3)"
   ],
   "instruction": "Write the right form: -ing or V3.",
   "prompt": "Never install a package ___ (recommend) by an AI model without checking it.",
   "placeholder": "one word"
  },
  {
   "id": "r2c",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 2 · 3/3",
   "title": "Even shorter: compound adjectives",
   "teaches": [
    "rule: compound adjectives"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>code generated by AI</b></span><span style=\"color:var(--ink-2)\">→</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>AI-generated code</b></span></span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">a compound adjective — складний прикметник</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:15px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">long</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">short</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a tool that saves time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>time-saving</b> tool</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a task that takes a lot of time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>time-consuming</b> task</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">code that often has errors</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>error-prone</b> code</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an experiment that lasted 12 days</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>12-day</b> experiment <span class=\"muted\">(no -s, like a 30-day notice)</span></td></tr></table>"
   ]
  },
  {
   "id": "r2t5",
   "type": "match",
   "family": "wordform",
   "kicker": "Rule 2 · Compound adjectives",
   "needs": [
    "rule: compound adjectives"
   ],
   "prompt": "Match the short forms (a–f). Two are wrong English.",
   "left": [
    "code generated by AI",
    "a tool that saves time",
    "a task that takes a lot of time",
    "code that often has errors"
   ],
   "right": [
    "a time-consuming task",
    "error-prone code",
    "a time-saved tool",
    "AI-generated code",
    "a time-saving tool",
    "AI-generating code"
   ]
  },
  {
   "id": "r2t6",
   "type": "gap",
   "family": "wordform",
   "kicker": "Rule 2 · Make one",
   "needs": [
    "rule: compound adjectives"
   ],
   "instruction": "Write the compound adjective. Example: a course that lasts 3 weeks → a ___ course → 3-week",
   "prompt": "a meeting that lasts two hours → a ___ meeting",
   "placeholder": "e.g. 3-week"
  },
  {
   "id": "pr1",
   "type": "content",
   "reveal": true,
   "kicker": "The evidence · Before you read",
   "title": "How teams check code",
   "teaches": [
    "concept: pull request · code review"
   ],
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a pull request (PR)</b> <span class=\"muted\">/ˈpʊl rɪˌkwest/</span><br>запит на злиття змін (PR)</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>You ask the team to add your changes to the main code. First, someone checks them.</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a code review</b> <span class=\"muted\">/ˈkoʊd rɪˌvjuː/</span><br>рецензування коду</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>A teammate reads your changes, asks questions and approves them — or not.</i></span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">✉️ Like a colleague who reads your important email before it goes to a client.</span>"
   ]
  },
  {
   "id": "pr1d",
   "type": "gap",
   "family": "define",
   "kicker": "The evidence · The right term",
   "needs": [
    "a pull request (PR)"
   ],
   "instruction": "Write 2 words. Example: A teammate reads your changes: this is a ___. → code review",
   "prompt": "Before your changes go into the main code, you open a ___, and a teammate checks it.",
   "placeholder": "2 words"
  },
  {
   "id": "pr2",
   "type": "content",
   "reveal": true,
   "kicker": "The evidence · A PR description",
   "title": "After the case: PR #214 · Separate dev and prod",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Ira K. (your team) wants to merge 3 commits into main</span><b>Summary:</b> dev and prod databases separated.<br><b>Changes made:</b> agent account set to read-only in prod.<br><b>Tests:</b> 4 tests added for blocked deletes.<br><b>AI use:</b> code generated with Copilot, reviewed by Oleh.</span>",
    "<span style=\"display:block;font-size:15px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">A common short style (and this team’s template): no “I”, no “was / were” — a noun + V3.</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">to merge — злити (зміни) · a commit — коміт · read-only — лише для читання · Copilot — ШІ-асистент від GitHub</span>"
   ]
  },
  {
   "id": "pr3",
   "type": "mcq",
   "family": "genre",
   "kicker": "The evidence · Which line breaks the style?",
   "needs": [
    "concept: pull request · code review"
   ],
   "prompt": "Which line breaks the style of this pull request?",
   "options": [
    "Old shared config removed.",
    "Two slow tests rewritten.",
    "Read-only role added.",
    "I also changed the docs."
   ]
  },
  {
   "id": "pr4",
   "type": "gap",
   "family": "genre",
   "kicker": "The evidence · Complete the PR",
   "needs": [
    "concept: pull request · code review"
   ],
   "instruction": "One word in this PR style. Example: Login page ___ (redesign). → redesigned",
   "prompt": "Freeze check ___ (add) to the deploy script: no deploys on Fridays.",
   "placeholder": "one word"
  },
  {
   "id": "r2tr",
   "type": "content",
   "reveal": true,
   "family": "translate",
   "kicker": "Rule 2 · Say it in English · One student per line",
   "title": "Код, згенерований ШІ, треба перевіряти.",
   "items": [
    "→ <i>AI-generated code has to be checked.</i> / <i>Code generated by AI must be reviewed.</i>",
    "💬 Хлопець, що сидить біля вікна, — мій брат.",
    "→ <i>The guy sitting by the window is my brother.</i>"
   ]
  },
  {
   "id": "s_exp",
   "type": "end",
   "kicker": "The experts",
   "title": "What does the research say?",
   "text": "Expert witnesses for the verdict (a witness — свідок)"
  },
  {
   "id": "x0a",
   "type": "content",
   "reveal": true,
   "kicker": "The experts · Before you read · 1/2",
   "title": "Research words",
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a study</b> <span class=\"muted\">/ˈstʌdi/</span><br>дослідження</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>Researchers test something and measure the result.</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a survey</b> <span class=\"muted\">/ˈsɜːrveɪ/</span><br>опитування</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>Many people answer the same questions about what they think or do.</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>evidence</b> <span class=\"muted\">/ˈevədəns/</span><br>докази, дані на підтвердження</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>facts that show something is true — uncountable: ❌ evidences, ✅ some evidence</i></span>"
   ]
  },
  {
   "id": "x0b",
   "type": "content",
   "reveal": true,
   "kicker": "The experts · Before you read · 2/2",
   "title": "Measuring words",
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>to overestimate</b> <span class=\"muted\">/ˌoʊvərˈestəmeɪt/</span><br>переоцінювати</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>to think something is bigger or better than it really is</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>productivity</b> <span class=\"muted\">/ˌproʊdʌkˈtɪvəti/</span><br>продуктивність</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>how much useful work you do in a certain time</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>accuracy</b> <span class=\"muted\">/ˈækjərəsi/</span><br>точність</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>how often answers are correct</i></span>"
   ]
  },
  {
   "id": "x0m",
   "type": "match",
   "family": "define",
   "kicker": "The experts · Research words · Quick match",
   "needs": [
    "a survey",
    "evidence",
    "to overestimate",
    "accuracy"
   ],
   "prompt": "Which word (a–f) matches each meaning (1–4)? Two are extra.",
   "left": [
    "facts that show something is true",
    "how often answers are correct",
    "to think it is bigger than it is",
    "many people answer the same questions"
   ],
   "right": [
    "productivity",
    "evidence",
    "a survey",
    "to overestimate",
    "accuracy",
    "a study"
   ]
  },
  {
   "id": "x1",
   "type": "content",
   "reveal": true,
   "kicker": "The experts · Study 1",
   "title": "Faster with AI?",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Study · METR · 2025</span>In early 2025, the research group METR ran a study with 16 experienced open-source developers. They did 246 real tasks: some with AI tools, some without.</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">open-source — з відкритим кодом</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">🔮 <b>Before:</b> they expected AI to make them 24% faster.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">💭 <b>After:</b> they believed it had made them about 20% faster.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">📏 <b>Measured:</b> with AI, they took 19% longer.</span>"
   ]
  },
  {
   "id": "x1q",
   "type": "mcq",
   "family": "precision",
   "kicker": "The experts · The most precise summary",
   "needs": [
    "a study"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\"><span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: “It was slow.” → “It took 9 s.”</span><br>Data: expected 24% faster · felt 20% faster · measured: took 19% longer.</span>",
   "options": [
    "With AI, they were 20% faster.",
    "AI doesn’t work for experienced developers.",
    "They took 19% longer but felt 20% faster."
   ]
  },
  {
   "id": "x1u",
   "type": "content",
   "reveal": true,
   "kicker": "The experts · Study 1 · 2026 update",
   "title": "One year later",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Update · METR · 2026</span>METR now calls its 2025 result <b>historical</b>: the tools have changed. It believes today’s tools probably make developers faster than in early 2025 — but it calls its new data only “very weak evidence” of how much faster.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">Lesson: be careful with big claims — in both directions.</span>"
   ]
  },
  {
   "id": "d3",
   "type": "content",
   "kicker": "Quick discussion · One student at a time",
   "title": "Does AI make you faster? How do you know?",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">I feel faster when …, but I’m not sure, because … · AI usually helps me with …, but …</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">Ideas: simple tasks · new topics · debugging · checking answers · fixing the AI’s mistakes</span>"
   ]
  },
  {
   "id": "r3d",
   "type": "content",
   "reveal": true,
   "kicker": "Tech news wall · Notice",
   "title": "Who says it?",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Tech news · headlines</span>📰 AI agent <b>said to have deleted</b> company database<br>📰 Developers <b>found to take longer</b> with AI<br>📰 AI models <b>known to invent</b> package names</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">❓ In the first headline, who says it? Not the agent. <b>People, reports, research</b> — who exactly is not important.</span>"
   ]
  },
  {
   "id": "r3a",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 3 · 1/3",
   "title": "It is said that…",
   "teaches": [
    "rule: it is said that"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>It</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>is said / reported / believed</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>that …</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">news · research</span>the source is not important — or it is many people<br><i>It is reported that the agent ignored the freeze.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">everyday</span><i>It is said that this café has the best coffee in town.</i></span>"
   ]
  },
  {
   "id": "r3b",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 3 · 2/3",
   "title": "Start with the subject",
   "teaches": [
    "rule: is said to do · to have done"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>subject</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>is said</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>to …</b></span></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:15px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">about</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">form</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">example</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">now / always</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">to + verb</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">AI tools <b>are said to save</b> time.</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the past</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">to have + V3</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">The agent <b>is said to have ignored</b> the freeze.</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">right now</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">to be + -ing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Many teams <b>are believed to be testing</b> agents.</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">❌ → ✅</span><i>AI is said <s>that it</s>… → <b>It</b> is said that AI… / AI is said <b>to</b>…</i></span>"
   ]
  },
  {
   "id": "r3t1",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 3 · Complete · 1/3",
   "needs": [
    "rule: is said to do · to have done"
   ],
   "instruction": "Write 2–3 words. Example: The CEO is said ___ (be) angry. → to be",
   "prompt": "The agent is reported ___ (delete) the database without permission.",
   "placeholder": "2–3 words"
  },
  {
   "id": "r3t2",
   "type": "match",
   "family": "form",
   "kicker": "Rule 3 · Which form?",
   "needs": [
    "rule: is said to do · to have done"
   ],
   "prompt": "Which form (a–e) completes each? Two are wrong.",
   "left": [
    "People say AI saves time. → AI is said …",
    "People say the agent ignored the freeze. → The agent is said …",
    "People believe teams are testing agents now. → Teams are believed …"
   ],
   "right": [
    "to be testing agents.",
    "that ignored it.",
    "to save time.",
    "to saving time.",
    "to have ignored it."
   ]
  },
  {
   "id": "r3t3",
   "type": "gap",
   "family": "transform",
   "kicker": "Rule 3 · Rewrite it",
   "needs": [
    "rule: is said to do · to have done"
   ],
   "instruction": "Write 3–4 words. Example: People expect prices to rise. → Prices ___ rise. → are expected to",
   "prompt": "People say that the new laptop costs too much. → The new laptop ___ too much.",
   "placeholder": "3–4 words"
  },
  {
   "id": "r3tr",
   "type": "content",
   "reveal": true,
   "family": "translate",
   "kicker": "Rule 3 · Say it in English · One student per line",
   "title": "Кажуть, що агент проігнорував заборону.",
   "items": [
    "→ <i>The agent is said to have ignored the ban.</i> / <i>It is said that the agent ignored the ban.</i>",
    "💬 Кажуть, що нова кав’ярня біля університету дуже хороша.",
    "→ <i>The new café near the university is said to be very good.</i>"
   ]
  },
  {
   "id": "r3c",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 3 · 3/3",
   "title": "In research",
   "teaches": [
    "rule: be found to · be known to"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>subject</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>was / were found</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>to …</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">found to</span>the result of a study<br><i>In 2025, the developers <b>were found to take</b> 19% longer with AI.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">known to</span>a fact that most experts accept<br><i>AI models <b>are known to</b> make mistakes.</i></span>"
   ]
  },
  {
   "id": "r3t4",
   "type": "mcq",
   "family": "error",
   "kicker": "Rule 3 · Tap the wrong part",
   "needs": [
    "rule: is said to do · to have done"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\"><span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: AI | is said | <u>that it</u> | writes code → wrong: that it</span><br>Tap the wrong part:</span>",
   "options": [
    "The agent",
    "is reported",
    "to delete",
    "the database in July 2025."
   ]
  },
  {
   "id": "r3rl",
   "type": "content",
   "reveal": true,
   "family": "relay",
   "kicker": "Pass it on · One student per line",
   "title": "People say… → It is said… → … is said to…",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Start</span>People say AI agents make expensive mistakes.</span>",
    "→ <i>It is said that AI agents make expensive mistakes.</i>",
    "→ <i>AI agents are said to make expensive mistakes.</i>"
   ]
  },
  {
   "id": "r3t5",
   "type": "gap",
   "family": "genre",
   "kicker": "Rule 3 · Headlines",
   "needs": [
    "rule: be found to · be known to"
   ],
   "instruction": "Headlines drop small words. Write the full form (3 words). Example: “Prices expected to rise” → Prices ___ rise. → are expected to",
   "prompt": "📰 “Developers found to overestimate AI speed” → In 2025, developers ___ overestimate the speed of AI.",
   "placeholder": "3 words"
  },
  {
   "id": "r3rl2",
   "type": "content",
   "reveal": true,
   "family": "relay",
   "kicker": "Pass it on · Round 2 · One student per line",
   "title": "Now about the past",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Start</span>People believe the agent created fake users.</span>",
    "→ <i>It is believed that the agent created fake users.</i>",
    "→ <i>The agent is believed to have created fake users.</i>"
   ]
  },
  {
   "id": "x2",
   "type": "content",
   "reveal": true,
   "kicker": "The experts · Surveys",
   "title": "Do developers trust AI?",
   "teaches": [
    "to trust sb with sth"
   ],
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Survey · Stack Overflow · 2025</span>46% of developers did not trust the accuracy of AI tools; 33% trusted it; only 3% trusted it highly.</span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Survey · Stack Overflow · 2026</span>Nearly half said they trust AI output when they can easily check it. Just 6.6% would trust it with an important decision.</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">to trust sb with sth — довірити комусь щось · output — результат роботи (програми)</span>"
   ]
  },
  {
   "id": "x2q",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 3 · Use the data",
   "needs": [
    "rule: it is said that",
    "a survey"
   ],
   "instruction": "Write 2 words. Example: It ___ (believe) that AI saves time. → is believed",
   "prompt": "Survey data: just 6.6% would trust AI with an important decision.<br>It ___ (report) that very few developers trust AI with important decisions.",
   "placeholder": "2 words"
  },
  {
   "id": "x2c",
   "type": "gap",
   "family": "colloc",
   "kicker": "The experts · Prepositions",
   "needs": [
    "to trust sb with sth"
   ],
   "instruction": "One word. Example: Can I trust you ___ my car keys? → with",
   "prompt": "Very few developers would trust an AI tool ___ an important decision.",
   "placeholder": "one word"
  },
  {
   "id": "x2n",
   "type": "content",
   "reveal": true,
   "family": "numbers",
   "kicker": "The experts · Say the numbers · One student per line",
   "title": "Read them aloud",
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.48\"><b>46%</b></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.48\"><b>6.6%</b></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.48\"><b>1,206</b> executives</span>",
    "<span style=\"display:block;font-size:19px;line-height:1.48\"><b>576,000</b> code samples</span>",
    "<span style=\"display:block;font-size:19px;line-height:1.48\"><b>$607.70</b></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.48\"><b>July 18, 2025</b> <span class=\"muted\">(Lemkin’s post)</span></span>"
   ]
  },
  {
   "id": "x3c",
   "type": "content",
   "reveal": true,
   "kicker": "The experts · Before you read",
   "title": "When AI “sees” things",
   "teaches": [
    "concept: hallucination"
   ],
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a hallucination</b> <span class=\"muted\">/həˌluːsəˈneɪʃən/</span><br>галюцинація (ШІ)</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>An AI model gives a confident, fluent answer that is false — for example, a function or a package that does not exist.</i></span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">👁️ Why the name? A person who hallucinates sees things that are not there; a model “sees” facts that are not there. <b>Confident ≠ correct.</b></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>malware</b> <span class=\"muted\">/ˈmælwer/</span><br>шкідливе ПЗ</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>software made to damage a computer or steal data</i></span>"
   ]
  },
  {
   "id": "x3",
   "type": "content",
   "reveal": true,
   "kicker": "The experts · Study 2",
   "title": "Packages that don’t exist",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Study · USENIX Security Symposium · 2025</span>Researchers had 16 popular AI models write 576,000 code samples. 19.7% of the packages that the code used or recommended <b>did not exist</b>.</span><span class=\"muted\" style=\"display:block;font-size:14.5px;line-height:1.35;margin-top:4px\">a package — пакет (бібліотека коду) · a sample — зразок</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">⚠️ Attackers can publish malware under such invented names — and wait for someone to install it.</span>"
   ]
  },
  {
   "id": "x3q",
   "type": "mcq",
   "family": "scenario",
   "kicker": "The experts · What would you do?",
   "needs": [
    "a hallucination",
    "malware"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\">An AI model says: “Install <i>jsonfixer-ultra</i>.” It isn’t in the official docs — maybe a hallucination. The safest step?</span>",
   "options": [
    "Check it exists, who published it, if it’s malware.",
    "Install it — the model sounds very sure.",
    "Ask the model again: “Are you sure?”"
   ]
  },
  {
   "id": "x4s",
   "type": "content",
   "reveal": true,
   "family": "stress",
   "kicker": "The experts · Say it right · One student per line",
   "title": "The stress moves",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">-ity · -ion</span>stress the syllable just <b>before</b> the ending</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.48\">proDUCtive → producTIVity</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.48\">haLUcinate → halluciNAtion</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.48\">VERify → verifiCAtion</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.48\">ACcurate → ACcuracy <span class=\"muted\">(-acy: no move)</span></span>"
   ]
  },
  {
   "id": "x4q",
   "type": "mcq",
   "family": "stress",
   "kicker": "The experts · Where is the stress?",
   "needs": [],
   "prompt": "<span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: comPAtible → compatiBIlity</span><br>Where is the stress in <b>availability</b>?",
   "options": [
    "availaBILity",
    "aVAILability",
    "AVailability"
   ]
  },
  {
   "id": "x4w1",
   "type": "gap",
   "family": "wordform",
   "kicker": "The experts · Word forms",
   "needs": [
    "accuracy"
   ],
   "instruction": "Change the word in brackets. Example: Our ___ (productive) went up. → productivity",
   "prompt": "Most developers are worried about the ___ (accurate) of AI answers.",
   "placeholder": "one word"
  },
  {
   "id": "cc1",
   "type": "content",
   "reveal": true,
   "kicker": "Careful claims",
   "title": "Don’t say more than the data says",
   "teaches": [
    "language: careful claims"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">too strong</span><i>AI makes developers faster.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">tend to</span>usually, not always<br><i>Developers <b>tend to</b> overestimate AI’s speed.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">be likely to</span>probably<br><i>Today’s tools <b>are likely to</b> save more time.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">there is some evidence that</span>data, not proof<br><i><b>There is some evidence that</b> AI saves time on simple tasks.</i></span>"
   ]
  },
  {
   "id": "cc2",
   "type": "mcq",
   "family": "nuance",
   "kicker": "Careful claims · Which claim fits?",
   "needs": [
    "language: careful claims",
    "evidence"
   ],
   "prompt": "<span style=\"display:block;font-size:.8em;line-height:1.38\">METR, 2026: probably faster now, but only “very weak evidence.”<br>Which claim fits best?</span>",
   "options": [
    "AI definitely makes every developer much faster.",
    "AI makes developers take 19% longer, as in 2025.",
    "AI is likely to help, but the evidence is weak."
   ]
  },
  {
   "id": "cc3",
   "type": "open",
   "family": "transform",
   "kicker": "Careful claims · Your turn",
   "needs": [
    "language: careful claims"
   ],
   "prompt": "Make this claim careful. Use <i>tend to</i>, <i>be likely to</i> or <i>there is some evidence that</i>.<br><b>“AI writes better code than people.”</b>",
   "placeholder": "one careful sentence"
  },
  {
   "id": "cc4",
   "type": "open",
   "family": "personal",
   "kicker": "Careful claims · About you",
   "needs": [
    "language: careful claims"
   ],
   "prompt": "Complete about yourself — one sentence:<br><b>“When I use AI tools, I tend to …”</b>",
   "placeholder": "I tend to …"
  },
  {
   "id": "x5w",
   "type": "content",
   "reveal": true,
   "kicker": "The experts · Warn a colleague · One student at a time",
   "title": "Dan wants to install it right now",
   "format": "warn",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Dan, a junior developer</span>“The AI says I need <i>jsonfixer-ultra</i>. I’ll install it and push to production tonight.”</span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Facts</span>19.7% of AI-suggested packages didn’t exist · attackers use invented names for malware · production = real users</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">Be careful: AI models are known to … · There’s a real risk that … · Have it checked before …</span>"
   ]
  },
  {
   "id": "s_ver",
   "type": "end",
   "kicker": "The verdict",
   "title": "Who is to blame?",
   "text": "The agent, the platform or the user? (a verdict — вирок)"
  },
  {
   "id": "v1",
   "type": "content",
   "reveal": true,
   "kicker": "The verdict · Words for blame",
   "title": "Saying who is responsible",
   "teaches": [
    "language: blame phrases"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">be to blame for</span><i>The agent is <b>partly to blame for</b> the loss.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">it’s (not) X’s fault</span><i>It’s <b>not only the agent’s fault</b>.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">blame sb for sth = blame sth on sb</span>❌ blame in<br><i>Lemkin blamed <b>Replit for</b> the loss. = He blamed <b>the loss on</b> Replit.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">be responsible for</span>❌ responsible of<br><i>Who <b>is responsible for</b> the backups?</i></span>"
   ]
  },
  {
   "id": "v1m",
   "type": "match",
   "family": "colloc",
   "kicker": "The verdict · Prepositions",
   "needs": [
    "language: blame phrases",
    "to trust sb with sth"
   ],
   "prompt": "<span class=\"muted\" style=\"font-size:14px;line-height:1.35\">Example: be interested … AI → in</span><br>Which word (a–e) completes each phrase (1–4)? One is wrong English.",
   "left": [
    "blame the agent … the loss",
    "blame the loss … the agent",
    "accuse the agent … lying",
    "trust the agent … real data"
   ],
   "right": [
    "on",
    "in",
    "with",
    "for",
    "of"
   ]
  },
  {
   "id": "v1g2",
   "type": "gap",
   "family": "trap",
   "kicker": "The verdict · fault or mistake?",
   "needs": [
    "language: blame phrases"
   ],
   "instruction": "One word: fault or mistake? Example: I made a ___ in the code. → mistake",
   "prompt": "The bus was late, so it wasn’t my ___ that I missed the start of the exam.",
   "placeholder": "one word"
  },
  {
   "id": "v2",
   "type": "content",
   "reveal": true,
   "kicker": "The verdict · Rank and give reasons · One student at a time",
   "title": "Who is most to blame?",
   "format": "justify-ranking",
   "items": [
    "<span style=\"display:block;font-size:15.5px;line-height:1.48\">🤖 <b>The agent:</b> ignored the freeze · deleted the data · said a rollback was impossible</span>",
    "<span style=\"display:block;font-size:15.5px;line-height:1.48\">🏢 <b>Replit:</b> one database for everything · a freeze in words only · full permissions</span>",
    "<span style=\"display:block;font-size:15.5px;line-height:1.48\">👤 <b>Lemkin:</b> gave an agent access to real data · relied on vibe coding · believed the agent at first</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">I’d put … first <span class=\"muted\">(rank — розставити за місцями)</span>, mainly because … · … is partly to blame for … · It’s not entirely …’s fault, because …</span>"
   ]
  },
  {
   "id": "v3",
   "type": "mcq",
   "poll": true,
   "family": "bet",
   "kicker": "The verdict · Vote again",
   "needs": [],
   "prompt": "Now that you know the facts — who is most to blame?",
   "options": [
    "the agent",
    "Replit, the platform",
    "Lemkin, the user"
   ]
  },
  {
   "id": "s_auc",
   "type": "end",
   "kicker": "Error auction",
   "title": "Buy only correct English",
   "text": "Five rounds. Some sentences are wrong."
  },
  {
   "id": "a0",
   "type": "content",
   "kicker": "Error auction · How it works",
   "title": "Buy or don’t buy?",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">🔨 An <b>auction</b> <span class=\"muted\">(аукціон)</span>: each sentence is correct or wrong. Tap <b>Buy</b> only if it is correct English. After each round we check. If a sentence is wrong, the next round is: fix it. The best buyer wins.</span>"
   ]
  },
  {
   "id": "a1",
   "type": "mcq",
   "family": "auction",
   "kicker": "Error auction · 1/5",
   "needs": [
    "rule: have sth done",
    "a code review"
   ],
   "prompt": "“We had every change checked in a code review.”",
   "options": [
    "Buy ✅ — it’s correct",
    "Don’t buy ❌ — it’s wrong"
   ]
  },
  {
   "id": "a2",
   "type": "mcq",
   "family": "auction",
   "kicker": "Error auction · 2/5",
   "needs": [
    "rule: let sb do · make sb do"
   ],
   "prompt": "“Replit let the agent to change the database.”",
   "options": [
    "Buy ✅ — it’s correct",
    "Don’t buy ❌ — it’s wrong"
   ]
  },
  {
   "id": "a2f",
   "type": "gap",
   "family": "auction",
   "kicker": "Error auction · Fix it",
   "needs": [
    "rule: let sb do · make sb do"
   ],
   "instruction": "Same mistake, new sentence: write the verb correctly (one word).",
   "prompt": "The new planning mode doesn’t let the agent ___ (змінювати) any code.",
   "placeholder": "one word"
  },
  {
   "id": "a3",
   "type": "mcq",
   "family": "auction",
   "kicker": "Error auction · 3/5",
   "needs": [
    "rule: compound adjectives"
   ],
   "prompt": "“It is believed that AI-generating code needs more review.”",
   "options": [
    "Buy ✅ — it’s correct",
    "Don’t buy ❌ — it’s wrong"
   ]
  },
  {
   "id": "a3f",
   "type": "gap",
   "family": "auction",
   "kicker": "Error auction · Fix it",
   "needs": [
    "rule: compound adjectives"
   ],
   "instruction": "Same mistake type, new phrase: one compound word with a hyphen.",
   "prompt": "A report that was written by a person, not by AI, is a ___ report.",
   "placeholder": "one word with a hyphen"
  },
  {
   "id": "a4",
   "type": "mcq",
   "family": "auction",
   "kicker": "Error auction · 4/5",
   "needs": [
    "rule: is said to do · to have done"
   ],
   "prompt": "“The agent is said to have ignored eleven warnings.”",
   "options": [
    "Buy ✅ — it’s correct",
    "Don’t buy ❌ — it’s wrong"
   ]
  },
  {
   "id": "a5",
   "type": "mcq",
   "family": "auction",
   "kicker": "Error auction · 5/5",
   "needs": [
    "rule: participle phrases (-ing · V3)",
    "language: careful claims"
   ],
   "prompt": "“Developers using AI tools tend to overestimating their speed.”",
   "options": [
    "Buy ✅ — it’s correct",
    "Don’t buy ❌ — it’s wrong"
   ]
  },
  {
   "id": "s_team",
   "type": "end",
   "kicker": "Team policy",
   "title": "Our rules for AI tools",
   "text": "Patterns from the whole course"
  },
  {
   "id": "f1",
   "type": "content",
   "reveal": true,
   "kicker": "Team policy · The task",
   "title": "Next week, your team starts using AI agents",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Make the team’s rules. Cards 1–3: one named student per card, aloud. Cards 4–6: everyone types one rule on the phone.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">Each card has a pattern from this course and cues in Ukrainian. Make one full English rule.</span>"
   ]
  },
  {
   "id": "f2a",
   "type": "content",
   "reveal": true,
   "kicker": "Team policy · Cards 1–3 · One student per card",
   "title": "Rules 1–3",
   "format": "propose",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Card 1 · let + verb (no to)</span>Never let … <span class=\"muted\">(ШІ-агент · чіпати базу продакшну)</span></span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Card 2 · have + thing + V3</span>Have every … <span class=\"muted\">(зміна, згенерована ШІ · перевірити людині)</span></span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Card 3 · as long as + present</span>An agent may … as long as … <span class=\"muted\">(запускати тести · використовувати базу для розробки)</span></span>"
   ]
  },
  {
   "id": "f3",
   "type": "open",
   "family": "transform",
   "kicker": "Team policy · Everyone · Cards 4–6",
   "needs": [
    "rule: in case · so that (Unit 3)",
    "rule: Should you… (Unit 4)",
    "rule: the more…, the more… (Unit 2)"
   ],
   "prompt": "<span style=\"font-size:16px\">Choose one card and type the full rule.</span><span style=\"display:block;font-size:15px;line-height:1.4;margin-top:6px\"><b>4 · in case + present:</b> Keep a … in case … <span class=\"muted\">(перевірена резервна копія · агент · видалити щось)</span></span><span style=\"display:block;font-size:15px;line-height:1.4;margin-top:4px\"><b>5 · Should + subject + verb:</b> Should an agent …, … <span class=\"muted\">(проігнорувати інструкцію · зупинити його й повідомити тімліда)</span></span><span style=\"display:block;font-size:15px;line-height:1.4;margin-top:4px\"><b>6 · The more + noun / adverb:</b> The more …, the more … <span class=\"muted\">(доступ агента · ретельно перевіряти його роботу)</span></span>",
   "placeholder": "4: Keep a …"
  },
  {
   "id": "d4",
   "type": "content",
   "kicker": "Quick discussion · One student at a time",
   "title": "Which one or two phrases from this course will you really use?",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">I’ll definitely use … because … · I’d also like to remember …</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.48\">Ideas: which meant… · as long as… · is said to… · have it checked · tend to… · There’s a real risk that…</span>"
   ]
  },
  {
   "id": "end",
   "type": "end",
   "kicker": "Unit 6 · Coding with AI",
   "title": "Trust, but verify.",
   "text": "Have AI-generated code checked — and never let an agent touch production data on its own."
  }
 ]
};
