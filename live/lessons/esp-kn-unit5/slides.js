/* Unit 5 (КН) · APIs: Contracts Between Systems · «Порушена обіцянка»
   ПУБЛІЧНА частина (бачать студенти). Нотатки й ключі — у teacher.js (не публікується). */
window.LESSON = {
 "id": "esp-kn-unit5",
 "title": "Unit 5 · APIs: Contracts Between Systems",
 "audience": "КН · 2nd year · B1+/B2 · Computer Science (web technologies) · group, students on phones",
 "concept": "Порушена обіцянка. Наскрізна лінія — два листи про ту саму новину (грубий і ввічливий), історія Apollo й Reddit (2023) на часовій шкалі, червнева сварка (хто що сказав, хто помилився) і Stripe як компанія, що дотримується обіцянки. Блоки: два листи (голосування й чому) → історія (API як офіціант, текст 1–5, a чи an перед абревіатурами, найточніше речення, шкала з чотирьох дат) → Правило 1 на шкалі (be due to / set to / about to) → гроші й час (fee, free of charge, a price hike, on short notice, a 30-day notice / a month’s notice, реакція на твердження) → хто що сказав (справжні репліки 7–16 червня; Правило 2: непряма мова й дієслова мовлення; переказ червня) → хто помилився (Правило 3: should / could have, didn’t have to, must / might / can’t have; «адвокат диявола») → інший шлях (Stripe, текст 6–10, словотвір un- / in- / im- / ir-, -able, -ity, deprecated, sunset date, changelog, прийменники) → звід правил (Правило 4: as long as / provided that / unless / or / otherwise; повтор дзвінка 31 травня з умовами) → наголос іменник / дієслово → Правило 5 (will be + -ing / will have + V3, by ≠ until) → сказати як слід (фрази оголошення, регістр, порядок слів, відмова, скарга, «правильно чи хибно», виправити лист A) → між двома мовами (хибні друзі, машинний переклад, лист B українською з аркуша) → трансформації з ключовим словом → переказ → передати оголошення по колу. Техніка — на рівні користувача; мова — предмет кожного блоку.",
 "known": [
  "app",
  "apps",
  "server",
  "servers",
  "code",
  "data",
  "user",
  "users",
  "website",
  "bug",
  "update",
  "phone",
  "posts",
  "comments",
  "pictures",
  "developer",
  "developers",
  "company",
  "price",
  "prices",
  "money",
  "business",
  "text",
  "number",
  "plan",
  "guide",
  "free",
  "pay",
  "paid",
  "month",
  "year",
  "version",
  "email",
  "login",
  "access",
  "webinar",
  "train",
  "bus",
  "gym",
  "schedule",
  "launch",
  "to launch",
  "request",
  "requests"
 ],
 "wordlistExtra": [
  {
   "after": "e1",
   "term": "to switch off",
   "ipa": "/ˌswɪtʃ ˈɔːf/",
   "uk": "вимкнути"
  },
  {
   "after": "p1",
   "term": "a request",
   "ipa": "/rɪˈkwest/",
   "uk": "запит"
  },
  {
   "after": "p4",
   "term": "to charge for",
   "ipa": "/tʃɑːrdʒ/",
   "uk": "брати плату за"
  },
  {
   "after": "p5",
   "term": "to object (to)",
   "ipa": "/əbˈdʒekt/",
   "uk": "заперечувати (проти)"
  },
  {
   "after": "g1b",
   "term": "be due to · be set to · be about to",
   "noIpa": true,
   "uk": "мати (за планом) · збиратися · от-от"
  },
  {
   "after": "p8b",
   "term": "to release",
   "ipa": "/rɪˈliːs/",
   "uk": "випустити"
  },
  {
   "after": "o7",
   "term": "a notification",
   "ipa": "/ˌnoʊtɪfɪˈkeɪʃn/",
   "uk": "сповіщення"
  },
  {
   "after": "g2b",
   "term": "by · until",
   "ipa": "/baɪ/ · /ənˈtɪl/",
   "uk": "не пізніше ніж · аж до"
  },
  {
   "after": "n1",
   "term": "Please note that …",
   "noIpa": true,
   "uk": "Зверніть увагу, що …"
  },
  {
   "after": "n1",
   "term": "Thank you for your patience.",
   "noIpa": true,
   "uk": "Дякуємо за терпіння."
  },
  {
   "after": "cn1",
   "term": "a 30-day notice",
   "ipa": "/ə ˈθɜːrdi deɪ ˈnoʊtɪs/",
   "uk": "попередження за 30 днів",
   "note": "also: 30 days’ notice · a month’s notice"
  },
  {
   "after": "w2b",
   "term": "a CEO",
   "ipa": "/ˌsiː iː ˈoʊ/",
   "uk": "генеральний директор",
   "note": "chief executive officer"
  },
  {
   "after": "w2b",
   "term": "a moderator",
   "ipa": "/ˈmɑːdəreɪtər/",
   "uk": "модератор (спільноти)"
  },
  {
   "after": "w2b",
   "term": "self-sustaining",
   "ipa": "/ˌself səˈsteɪnɪŋ/",
   "uk": "самоокупний"
  },
  {
   "after": "w4",
   "term": "to promise to",
   "ipa": "/ˈprɑːmɪs/",
   "uk": "пообіцяти"
  },
  {
   "after": "w4",
   "term": "to refuse to",
   "ipa": "/rɪˈfjuːz/",
   "uk": "відмовитися"
  },
  {
   "after": "w4",
   "term": "to agree to",
   "ipa": "/əˈɡriː/",
   "uk": "погодитися"
  },
  {
   "after": "w4",
   "term": "to deny + -ing",
   "ipa": "/dɪˈnaɪ/",
   "uk": "заперечувати"
  },
  {
   "after": "w4",
   "term": "to admit + -ing",
   "ipa": "/ədˈmɪt/",
   "uk": "визнавати"
  },
  {
   "after": "w4",
   "term": "to accuse sb of + -ing",
   "ipa": "/əˈkjuːz/",
   "uk": "звинувачувати когось у"
  },
  {
   "after": "w4",
   "term": "to apologize for + -ing",
   "ipa": "/əˈpɑːlədʒaɪz/",
   "uk": "вибачатися за",
   "note": "BrE also apologise"
  },
  {
   "after": "w4",
   "term": "to insist that",
   "ipa": "/ɪnˈsɪst/",
   "uk": "наполягати, що"
  },
  {
   "after": "w5",
   "term": "a landlord",
   "ipa": "/ˈlændlɔːrd/",
   "uk": "орендодавець"
  },
  {
   "after": "w5",
   "term": "a roommate",
   "ipa": "/ˈruːmmeɪt/",
   "uk": "сусід по кімнаті",
   "note": "AmE; BrE also flatmate"
  },
  {
   "after": "w5",
   "term": "a charger",
   "ipa": "/ˈtʃɑːrdʒər/",
   "uk": "зарядний пристрій"
  },
  {
   "after": "v2",
   "term": "should have + V3",
   "ipa": "/ˈʃʊd əv/",
   "uk": "мав би (критика минулого)"
  },
  {
   "after": "v2",
   "term": "could have + V3",
   "ipa": "/ˈkʊd əv/",
   "uk": "міг би (але не зробив)"
  },
  {
   "after": "v2",
   "term": "didn’t have to",
   "noIpa": true,
   "uk": "не мусив"
  },
  {
   "after": "v2",
   "term": "must have + V3",
   "ipa": "/ˈmʌst əv/",
   "uk": "мабуть, напевно (здогадка)",
   "note": "≠ had to — мусив"
  },
  {
   "after": "v2",
   "term": "might have + V3",
   "ipa": "/ˈmaɪt əv/",
   "uk": "можливо"
  },
  {
   "after": "v2",
   "term": "can’t have + V3",
   "ipa": "/ˈkænt əv/",
   "uk": "навряд чи, точно ні"
  },
  {
   "after": "v10",
   "term": "a devil’s advocate",
   "ipa": "/ˌdevlz ˈædvəkət/",
   "uk": "адвокат диявола"
  },
  {
   "after": "b1",
   "term": "unavailable",
   "ipa": "/ˌʌnəˈveɪləbl/",
   "uk": "недоступний"
  },
  {
   "after": "b1",
   "term": "incompatible",
   "ipa": "/ˌɪnkəmˈpætəbl/",
   "uk": "несумісний"
  },
  {
   "after": "b1",
   "term": "invalid",
   "ipa": "/ɪnˈvælɪd/",
   "uk": "недійсний",
   "note": "adj.; stress inVALid"
  },
  {
   "after": "b1",
   "term": "impossible",
   "ipa": "/ɪmˈpɑːsəbl/",
   "uk": "неможливий"
  },
  {
   "after": "b1",
   "term": "impolite",
   "ipa": "/ˌɪmpəˈlaɪt/",
   "uk": "неввічливий"
  },
  {
   "after": "b1",
   "term": "irresponsible",
   "ipa": "/ˌɪrɪˈspɑːnsəbl/",
   "uk": "безвідповідальний"
  },
  {
   "after": "b1",
   "term": "illegal",
   "ipa": "/ɪˈliːɡl/",
   "uk": "незаконний"
  },
  {
   "after": "b2",
   "term": "affordable · unaffordable",
   "ipa": "/əˈfɔːrdəbl/ · /ˌʌnəˈfɔːrdəbl/",
   "uk": "доступний за ціною · непосильний"
  },
  {
   "after": "b2",
   "term": "compatibility",
   "ipa": "/kəmˌpætəˈbɪləti/",
   "uk": "сумісність"
  },
  {
   "after": "b2",
   "term": "reliable · unreliable · reliability",
   "ipa": "/rɪˈlaɪəbl/ · /ˌʌnrɪˈlaɪəbl/ · /rɪˌlaɪəˈbɪləti/",
   "uk": "надійний · ненадійний · надійність"
  },
  {
   "after": "b2",
   "term": "availability",
   "ipa": "/əˌveɪləˈbɪləti/",
   "uk": "доступність"
  },
  {
   "after": "l1",
   "term": "compatible with",
   "ipa": "/kəmˈpætəbl/",
   "uk": "сумісний з"
  },
  {
   "after": "l1",
   "term": "to depend on · to rely on",
   "ipa": "/dɪˈpend/ · /rɪˈlaɪ/",
   "uk": "залежати від · покладатися на",
   "note": "not: depend from"
  },
  {
   "after": "l1",
   "term": "pinned to",
   "ipa": "/pɪnd/",
   "uk": "прив’язаний до"
  },
  {
   "after": "c2",
   "term": "as long as",
   "ipa": "/əz ˈlɔːŋ əz/",
   "uk": "за умови, що; якщо"
  },
  {
   "after": "c2",
   "term": "provided (that)",
   "ipa": "/prəˈvaɪdɪd/",
   "uk": "за умови, що (формально)"
  },
  {
   "after": "c2",
   "term": "unless",
   "ipa": "/ənˈles/",
   "uk": "якщо не"
  },
  {
   "after": "c2",
   "term": "otherwise",
   "ipa": "/ˈʌðərwaɪz/",
   "uk": "інакше"
  },
  {
   "after": "c2",
   "term": "or (else)",
   "noIpa": true,
   "uk": "а то"
  },
  {
   "after": "st1",
   "term": "a contract · to contract",
   "ipa": "/ˈkɑːntrækt/ · /kənˈtrækt/",
   "uk": "договір · скорочуватися"
  },
  {
   "after": "st1",
   "term": "an object · to object",
   "ipa": "/ˈɑːbdʒekt/ · /əbˈdʒekt/",
   "uk": "об’єкт · заперечувати"
  },
  {
   "after": "st1",
   "term": "a record · to record",
   "ipa": "/ˈrekərd/ · /rɪˈkɔːrd/",
   "uk": "запис · записувати"
  },
  {
   "after": "st1",
   "term": "an increase · to increase",
   "ipa": "/ˈɪnkriːs/ · /ɪnˈkriːs/",
   "uk": "зростання · збільшувати(ся)"
  },
  {
   "after": "tr1",
   "term": "actual",
   "ipa": "/ˈæktʃuəl/",
   "uk": "справжній, фактичний",
   "note": "≠ актуальний → current"
  },
  {
   "after": "tr1",
   "term": "current",
   "ipa": "/ˈkɜːrənt/",
   "uk": "чинний, актуальний"
  },
  {
   "after": "tr1",
   "term": "eventually",
   "ipa": "/ɪˈventʃuəli/",
   "uk": "зрештою, згодом",
   "note": "≠ евентуально"
  },
  {
   "after": "tr1",
   "term": "accurate",
   "ipa": "/ˈækjərət/",
   "uk": "точний",
   "note": "≠ акуратний → neat"
  }
 ],
 "slides": [
  {
   "id": "title",
   "type": "title",
   "kicker": "Unit 5 · English for Computer Science",
   "title": "APIs: Contracts Between Systems",
   "subtitle": "A broken promise"
  },
  {
   "id": "e1",
   "type": "content",
   "reveal": true,
   "kicker": "Two emails · Same news",
   "title": "Which one would you trust?",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Email A · from a big website</span>Starting July 1, access to our data is paid. Apps that don’t pay will be switched off.</span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Email B · from another big website</span>We’re writing to let you know about a change. Starting January 1 — six months from today — large apps will need a paid plan. We understand this may be difficult, so free access will continue until then. Thank you for your patience.</span>"
   ]
  },
  {
   "id": "e2",
   "type": "mcq",
   "poll": true,
   "kicker": "Two emails · Vote",
   "needs": [],
   "prompt": "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:5px 9px;margin-bottom:6px;font-size:.62em;line-height:1.38;font-weight:400;color:var(--ink);text-align:left\"><b style=\"color:var(--ink-2)\">Email A:</b> Starting July 1, access to our data is paid. Apps that don’t pay will be switched off.</span><span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:5px 9px;margin-bottom:6px;font-size:.62em;line-height:1.38;font-weight:400;color:var(--ink);text-align:left\"><b style=\"color:var(--ink-2)\">Email B:</b> We’re writing to let you know about a change. Starting January 1 — six months from today — large apps will need a paid plan. We understand this may be difficult, so free access will continue until then. Thank you for your patience.</span><span style=\"display:block;font-size:.82em;line-height:1.3\">Your app uses this website’s data. Which company would you trust?</span>",
   "options": [
    "the company behind email A",
    "the company behind email B",
    "neither of them"
   ]
  },
  {
   "id": "e3",
   "type": "mcq",
   "family": "genre",
   "kicker": "Two emails · Why?",
   "needs": [],
   "prompt": "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:5px 9px;margin-bottom:6px;font-size:.62em;line-height:1.38;font-weight:400;color:var(--ink);text-align:left\"><b style=\"color:var(--ink-2)\">Email B:</b> We’re writing to let you know about a change. Starting January 1 — six months from today — large apps will need a paid plan. We understand this may be difficult, so free access will continue until then. Thank you for your patience.</span><span style=\"display:block;font-size:.76em;line-height:1.3\">Which part shows that the company <b>cares</b> about the reader?</span>",
   "options": [
    "We understand this may be difficult",
    "large apps will need a paid plan",
    "Starting January 1",
    "about a change"
   ]
  },
  {
   "id": "s0",
   "type": "end",
   "kicker": "The story",
   "title": "An app that closed",
   "text": "Something like email A happened — to Apollo, in 2023. REST, JSON, GET, webhooks are just names: you don’t need to know how they work."
  },
  {
   "id": "s1",
   "type": "content",
   "reveal": true,
   "kicker": "The story · Before you read",
   "title": "An API is a waiter",
   "teaches": [
    "concept: API"
   ],
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>an API</b> <span class=\"muted\">/ˌeɪ piː ˈaɪ/</span><br>API, інтерфейс програмування застосунків</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>the way one program asks another program for data</i></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">🍽️ Your app <b>orders</b>; the waiter (the API) brings it from the kitchen (the big website).</span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a provider · a client</b> <span class=\"muted\">/prəˈvaɪdər/ · /ˈklaɪənt/</span><br>постачальник · клієнт (програма)</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>the provider runs the API; the client app uses it. Client ≠ customer (a person who pays).</i></span>"
   ]
  },
  {
   "id": "p1",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 1/10 · 1/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Open Apollo, a popular app for reading Reddit on the iPhone, and you see posts, pictures and comments. None of them live on your phone, and none of them live on Apollo’s own servers. Every time you scroll, the app sends a request to Reddit through its API, and Reddit sends the posts back.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Reddit — a huge forum website · a request — запит · to scroll — гортати · third-party — сторонній</span>"
   ]
  },
  {
   "id": "p1b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 1/10 · 2/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Apollo is a third-party app: Reddit is the provider. Many of Apollo’s users paid for its premium version. Every API is a promise about how such a conversation will go: what you may ask for, how to ask, and what you will get.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> Apollo shows Reddit’s posts, but it gets them from Reddit every time. The API is a promise about how they talk.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Apollo щоразу бере дописи в Reddit через API; API — це обіцянка про те, як вони спілкуються.</span>"
   ]
  },
  {
   "id": "s2",
   "type": "match",
   "family": "label",
   "kicker": "The story · Who is who?",
   "needs": [
    "a provider",
    "a client"
   ],
   "prompt": "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:7px 10px;margin-bottom:9px;font-size:.85em;line-height:1.45;font-weight:400;color:var(--ink);text-align:left\">Apollo, an iPhone app, gets Reddit’s posts through Reddit’s API. Many of Apollo’s users paid for its premium version.</span>Who is who? Match each name (1–3). One option (a–d) is extra.",
   "left": [
    "Reddit",
    "Apollo",
    "Apollo’s users"
   ],
   "right": [
    "the customers",
    "the provider",
    "the waiter",
    "the client"
   ]
  },
  {
   "id": "r1q",
   "type": "gap",
   "family": "detail",
   "kicker": "Breaking the Contract · Check 1/10",
   "needs": [],
   "instruction": "One word from the text.",
   "prompt": "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:7px 10px;margin-bottom:9px;font-size:.67em;line-height:1.45;font-weight:400;color:var(--ink);text-align:left\"><span style=\"display:block;font-size:.82em;color:var(--ink-2);margin-bottom:2px\">From the text · 1/10</span>Every API is a promise about how such a conversation will go: what you may ask for, how to ask, and what you will get.</span>In other words, an API tells both sides what to expect. It is a ___.",
   "placeholder": "one word"
  },
  {
   "id": "p2",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 2/10 · 1/3",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">A typical REST API has a set of endpoints (addresses), such as /r/pics/hot.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">REST, GET, POST, DELETE are just names · endpoint — адреса · response — відповідь · an API key — секретний код застосунку</span>"
   ]
  },
  {
   "id": "p2b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 2/10 · 2/3",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">The client sends a request — GET to read data, POST to create it, DELETE to remove it — and the server returns a response with a short status code and the data.</span>"
   ]
  },
  {
   "id": "p2c",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 2/10 · 3/3",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Every request carries the app’s API key, so Reddit always knows which app is calling.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> Apps ask for data in fixed ways, like ordering from a menu. The answer comes with a short code and the data. Every request shows which app is asking.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Застосунки просять дані за сталими правилами, як із меню; кожен запит показує, хто питає.</span>"
   ]
  },
  {
   "id": "p2q",
   "type": "mcq",
   "family": "define",
   "kicker": "Breaking the Contract · Check 2/10",
   "needs": [],
   "prompt": "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:7px 10px;margin-bottom:9px;font-size:.68em;line-height:1.45;font-weight:400;color:var(--ink);text-align:left\"><span style=\"display:block;font-size:.82em;color:var(--ink-2);margin-bottom:2px\">From the text · 2/10</span>The client sends a request — GET to read data, POST to create it, DELETE to remove it — and the server returns a response with a short status code and the data.</span><span style=\"display:block;font-size:.82em;line-height:1.3\">Which word in the text means “the answer that comes back”?</span>",
   "options": [
    "request",
    "response",
    "endpoint",
    "method"
   ]
  },
  {
   "id": "a1",
   "type": "content",
   "reveal": true,
   "kicker": "The story · a or an?",
   "title": "Listen, don’t look",
   "teaches": [
    "rule: a or an before abbreviations"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">an</span>before a vowel <b>sound</b> (голосний звук)<br><i>an API /eɪ/ · an HTTP request /eɪtʃ/ · an SDK /es/</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">a</span>before a consonant <b>sound</b> (приголосний звук)<br><i>a URL /juː/ · a JSON file /dʒeɪ/ · a REST API /r/</i></span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\"><b>an</b> + the letters A, E, I, O and F, H, L, M, N, R, S, X (ef, aitch, el…) · but <i>a URL</i>, <i>a user</i>: U = /juː/. Everyday: <i>an hour</i> · <i>a university</i>.<br><span class=\"muted\" style=\"font-size:15px\">URL — адреса сторінки · SDK — набір для розробки</span></span>"
   ]
  },
  {
   "id": "a2",
   "type": "gap",
   "family": "abbr",
   "kicker": "The story · a or an? · 1/3",
   "needs": [
    "rule: a or an before abbreviations"
   ],
   "instruction": "Example: ___ HTTP request → an (aitch). Type a or an.",
   "prompt": "Every request carries ___ API key.",
   "placeholder": "a / an"
  },
  {
   "id": "a3",
   "type": "mcq",
   "family": "abbr",
   "kicker": "The story · a or an? · 2/3",
   "needs": [
    "rule: a or an before abbreviations"
   ],
   "prompt": "Which one takes <b>an</b>?",
   "options": [
    "___ URL",
    "___ user",
    "___ MP3 file",
    "___ JSON file"
   ]
  },
  {
   "id": "a4",
   "type": "gap",
   "family": "abbr",
   "kicker": "The story · a or an? · 3/3 · Everyday English",
   "needs": [
    "rule: a or an before abbreviations"
   ],
   "instruction": "Type a or an. HR = human resources (відділ кадрів).",
   "prompt": "Before the interview, she talked to ___ HR manager.",
   "placeholder": "a / an"
  },
  {
   "id": "p3",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 3/10 · 1/3",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Rules work in both directions. Since July 2023, Reddit’s free plan lets a small app send about 100 requests a minute: that is the rate limit. A big app like Apollo needs far more — and has to pay.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">a free plan — безкоштовний тариф · a rate limit — ліміт запитів</span>"
   ]
  },
  {
   "id": "p3b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 3/10 · 2/3",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">If a client sends more, the server slows it down and returns an error; a well-written client waits and retries later. A good client also saves the posts it has already loaded and never asks for the whole site at once.</span>"
   ]
  },
  {
   "id": "p3c",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 3/10 · 3/3",
   "items": [
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> Both sides have rules. A small app may ask about 100 times a minute; a big app must pay. A polite app waits, saves what it has, and never asks for everything at once.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Правила діють для обох: мала програма — близько 100 запитів на хвилину, велика — платить, ввічлива — чекає й не просить усе одразу.</span>"
   ]
  },
  {
   "id": "p3q",
   "type": "gap",
   "family": "wordform",
   "kicker": "Breaking the Contract · Check 3/10",
   "needs": [],
   "instruction": "One word that means “tries again”.",
   "prompt": "A well-written client waits and ___ later.",
   "placeholder": "one word"
  },
  {
   "id": "p4",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 4/10 · 1/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">In April 2023, Reddit announced that it would start charging for its API, which had been free for years. At the end of May, Christian Selig, the developer of Apollo, learned what that meant: 12,000 dollars per 50 million requests. Apollo made about seven billion requests a month — a bill of about 20 million dollars a year.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">to charge for — брати плату за · a bill — рахунок</span>"
   ]
  },
  {
   "id": "p4b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 4/10 · 2/2",
   "items": [
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> Reddit started to ask for money. For Apollo, the bill was about 20 million dollars a year.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Reddit почав брати гроші; для Apollo рахунок становив близько 20 млн доларів на рік.</span>"
   ]
  },
  {
   "id": "r2q",
   "type": "gap",
   "family": "numbers",
   "kicker": "Breaking the Contract · Check 4/10",
   "needs": [],
   "instruction": "One word. Then say the whole number aloud.",
   "prompt": "Apollo made about 7,000,000,000 requests a month = seven ___ requests.",
   "placeholder": "one word"
  },
  {
   "id": "p5",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 5/10 · 1/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">The new prices started on July 1, about a month later. Selig did not have to close the app — in theory, he could have paid — but he could not afford it, and Apollo shut down on June 30. Reddit had every right to change its prices; what developers objected to most was the speed.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">to shut down — закритися · to object (to) — заперечувати (проти)</span>"
   ]
  },
  {
   "id": "p5b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 5/10 · 2/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">A month is not enough to rebuild a business.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> Apollo closed because the price was too high. People were angry mostly about the speed: only one month.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Apollo закрився через зависоку ціну; найбільше обурила швидкість — лише місяць.</span>"
   ]
  },
  {
   "id": "rq1",
   "type": "gap",
   "family": "colloc",
   "kicker": "Breaking the Contract · Which little word?",
   "needs": [],
   "instruction": "One word: a preposition.",
   "prompt": "What developers objected ___ most was the speed.",
   "placeholder": "one word"
  },
  {
   "id": "rq2",
   "type": "mcq",
   "family": "precision",
   "kicker": "Breaking the Contract · The most precise",
   "needs": [],
   "prompt": "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Example: “big” → “$20 million a year”<br></span>Which sentence is the <b>most precise</b>?",
   "options": [
    "Reddit made its API more expensive.",
    "Reddit changed some prices in 2023.",
    "Reddit’s API was not free anymore.",
    "Reddit charged $12,000 per 50 million requests."
   ]
  },
  {
   "id": "tl",
   "type": "content",
   "reveal": true,
   "kicker": "The story · On a timeline",
   "title": "Four dates",
   "items": [
    "<svg viewBox=\"0 0 270 210\" width=\"100%\" style=\"max-width:340px;display:block\" role=\"img\" aria-label=\"The Apollo story: four dates\"><line x1=\"12\" y1=\"10\" x2=\"12\" y2=\"200\" stroke=\"var(--line)\" stroke-width=\"3\"/><circle cx=\"12\" cy=\"24\" r=\"7\" fill=\"var(--accent)\"/><text x=\"28\" y=\"20\" font-size=\"14\" fill=\"var(--ink-2)\">April 2023</text><text x=\"28\" y=\"40\" font-size=\"16\" fill=\"var(--ink)\">Reddit announces paid access</text><circle cx=\"12\" cy=\"74\" r=\"7\" fill=\"var(--accent)\"/><text x=\"28\" y=\"70\" font-size=\"14\" fill=\"var(--ink-2)\">end of May</text><text x=\"28\" y=\"90\" font-size=\"16\" fill=\"var(--ink)\">Selig learns the price</text><circle cx=\"12\" cy=\"124\" r=\"7\" fill=\"var(--accent)\"/><text x=\"28\" y=\"120\" font-size=\"14\" fill=\"var(--ink-2)\">June 30</text><text x=\"28\" y=\"140\" font-size=\"16\" fill=\"var(--ink)\">Apollo shuts down</text><circle cx=\"12\" cy=\"174\" r=\"7\" fill=\"var(--accent)\"/><text x=\"28\" y=\"170\" font-size=\"14\" fill=\"var(--ink-2)\">July 1</text><text x=\"28\" y=\"190\" font-size=\"16\" fill=\"var(--ink)\">the new prices start</text></svg>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">On <b>June 29</b>, Apollo is one day from the end. How do we say that in English? → next slide.</span>"
   ]
  },
  {
   "id": "g1a",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 1 · 1/2",
   "title": "It’s on the calendar",
   "teaches": [
    "rule: be due to · be set to · be about to"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>be</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>due to</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>verb</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">due to</span>planned for a fixed time (schedules, prices, trains)<br><i>The new prices are due to start on July 1.</i></span>",
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>be</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>set to</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>verb</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">set to</span>ready and very likely to happen (news style)<br><i>Reddit is set to charge for its API.</i></span>"
   ]
  },
  {
   "id": "g1b",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 1 · 2/2",
   "title": "Very soon",
   "teaches": [
    "rule: be due to · be set to · be about to"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>be</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>about to</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>verb</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">about to</span>in a moment, very soon (+ base verb, never -ing)<br><i>On June 29, Apollo was about to shut down.</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">now</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">in the past</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">due to</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">is due to start</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">was due to start</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">set to</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">is set to charge</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">was set to charge</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">about to</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">is about to close</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">was about to close</td></tr></table>"
   ]
  },
  {
   "id": "g1c",
   "type": "match",
   "family": "sequence",
   "kicker": "Rule 1 · On the timeline",
   "needs": [
    "rule: be due to · be set to · be about to"
   ],
   "prompt": "April: Reddit announces paid access · June 30: Apollo closes · July 1: new prices.<br>Which ending (a–e) fits each line? Two are extra.",
   "left": [
    "April 2023: Reddit …",
    "June 29, evening: Apollo …",
    "June 30: tomorrow, new prices …"
   ],
   "right": [
    "is due to open",
    "is about to close",
    "are due to start",
    "is set to charge",
    "are about to close"
   ]
  },
  {
   "id": "g1d",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 1 · Form",
   "needs": [
    "rule: be due to · be set to · be about to"
   ],
   "instruction": "Example: The train ___ (due / leave) at 9:15. → is due to leave",
   "prompt": "Hurry up! The webinar ___ (about / start)!",
   "placeholder": "four words"
  },
  {
   "id": "g1d2",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 1 · Form · In the past",
   "needs": [
    "rule: be due to · be set to · be about to"
   ],
   "instruction": "Use the past form.",
   "prompt": "The new prices ___ (due / start) on July 1, so Apollo closed on June 30.",
   "placeholder": "four words"
  },
  {
   "id": "g1e",
   "type": "mcq",
   "family": "error",
   "kicker": "Rule 1 · Find the mistake",
   "needs": [
    "rule: be due to · be set to · be about to"
   ],
   "prompt": "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Example: The bus is due to <s>arriving</s> at 8. → is due to <b>arrive</b><br></span><b>Our university’s new app is set to launching in February.</b><br>Tap the wrong part.",
   "options": [
    "Our university’s",
    "new app",
    "is set",
    "to launching in February."
   ]
  },
  {
   "id": "m0",
   "type": "end",
   "kicker": "Money and time",
   "title": "Who pays, and when?",
   "text": "The words of the story"
  },
  {
   "id": "m1",
   "type": "content",
   "reveal": true,
   "kicker": "Money and time · Words 1/2",
   "title": "Money",
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a fee</b> <span class=\"muted\">/fiː/</span><br>плата, збір (за послугу)</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>a bank fee · a course fee</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>free of charge</b> <span class=\"muted\">/ˌfriː əv ˈtʃɑːrdʒ/</span><br>безкоштовно</span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a price hike</b> <span class=\"muted\">/ˈpraɪs haɪk/</span><br>різке підвищення цін</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>informal, news style; neutral: a price increase</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>to raise prices</b> <span class=\"muted\">/reɪz/</span><br>підвищити ціни</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>BrE also: to put up prices</i></span>"
   ]
  },
  {
   "id": "m2",
   "type": "content",
   "reveal": true,
   "kicker": "Money and time · Words 2/2",
   "title": "Early or last minute?",
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>in advance · ahead of time</b> <span class=\"muted\">/ɪn ədˈvæns/</span><br>заздалегідь</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>Good companies announce changes months in advance.</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>on short notice</b> <span class=\"muted\">/ˌʃɔːrt ˈnoʊtɪs/</span><br>майже без попередження, в останню хвилину</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>AmE; BrE at short notice</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>overnight</b> <span class=\"muted\">/ˌoʊvərˈnaɪt/</span><br>за одну ніч, раптово</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>One small change can break old apps overnight.</i></span>"
   ]
  },
  {
   "id": "m3",
   "type": "gap",
   "family": "nuance",
   "kicker": "Money and time · Complete · 1/3",
   "needs": [
    "a price hike",
    "to raise prices"
   ],
   "instruction": "Use: fee · free · hike · notice · raise",
   "prompt": "Students are angry about the ___ in the gym’s monthly price.",
   "placeholder": "one word"
  },
  {
   "id": "m4",
   "type": "gap",
   "family": "nuance",
   "kicker": "Money and time · Complete · 2/3",
   "needs": [
    "a fee"
   ],
   "instruction": "Use: fee · free · hike · notice · raise",
   "prompt": "The bank takes a two percent ___ for every card payment abroad.",
   "placeholder": "one word"
  },
  {
   "id": "m5",
   "type": "gap",
   "family": "nuance",
   "kicker": "Money and time · Complete · 3/3",
   "needs": [
    "on short notice"
   ],
   "instruction": "Use: fee · free · hike · notice · raise",
   "prompt": "Reddit changed its prices on short ___: developers had only a month.",
   "placeholder": "one word"
  },
  {
   "id": "m7",
   "type": "match",
   "family": "colloc",
   "kicker": "Money and time · Word partners",
   "needs": [
    "to raise prices",
    "free of charge",
    "on short notice",
    "ahead of time"
   ],
   "prompt": "Which word (a–e) completes each phrase (1–4)? One is extra.",
   "left": [
    "to raise …",
    "free of …",
    "on short …",
    "ahead of …"
   ],
   "right": [
    "notice",
    "charge",
    "prices",
    "time",
    "advance"
   ]
  },
  {
   "id": "cn1",
   "type": "content",
   "reveal": true,
   "kicker": "Money and time · Numbers as adjectives",
   "title": "A 30-day notice",
   "teaches": [
    "rule: number + noun before a noun"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>a</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>30-day</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>notice</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">no -s</span>number + noun before a noun: singular, with a hyphen<br><i>a 30-day notice · a six-month plan · a $20-million bill</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">’s · s’</span>or: time + ’s (one) · s’ (more than one)<br><i>a month’s notice · 30 days’ notice</i></span>",
    "<span style=\"display:block;font-size:17px;line-height:1.5\">✅ a two-year plan<br>❌ <s>a two-years plan</s></span>"
   ]
  },
  {
   "id": "cn2",
   "type": "mcq",
   "family": "error",
   "kicker": "Numbers as adjectives · Find the mistake",
   "needs": [
    "rule: number + noun before a noun"
   ],
   "prompt": "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Example: a 20-minutes talk → a 20-<b>minute</b> talk<br></span><b>Reddit gave developers a 30-days notice.</b><br>Tap the wrong part.",
   "options": [
    "Reddit gave",
    "developers",
    "a 30-days",
    "notice."
   ]
  },
  {
   "id": "cn3",
   "type": "gap",
   "family": "form",
   "kicker": "Numbers as adjectives · Complete · 1/2",
   "needs": [
    "rule: number + noun before a noun"
   ],
   "instruction": "Use the words in brackets. Example: a ___ (five / minute) break → five-minute",
   "prompt": "We signed a ___ (two / year) contract with the gym.",
   "placeholder": "one word with a hyphen"
  },
  {
   "id": "cn4",
   "type": "gap",
   "family": "form",
   "kicker": "Numbers as adjectives · Complete · 2/2",
   "needs": [
    "rule: number + noun before a noun",
    "on short notice"
   ],
   "instruction": "One word: time + ’s.",
   "prompt": "Reddit gave developers only a ___ notice: thirty days.",
   "placeholder": "one word"
  },
  {
   "id": "m6",
   "type": "content",
   "reveal": true,
   "kicker": "Money and time · React · One student per claim",
   "title": "Fair or not?",
   "format": "react",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\"><b>That’s a fair point, because …</b><br><b>I see the point, but …</b><br><b>I don’t agree at all: …</b></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">1. “Reddit had every right to change its prices.”<br>2. “A month is enough to change an app.”<br>3. “Free things can’t stay free forever.”<br>4. “Apollo’s users did nothing wrong, but they lost their app.”</span>",
    "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Use: in advance · on short notice · a price hike · free of charge</span>"
   ]
  },
  {
   "id": "w0",
   "type": "end",
   "kicker": "Who said what",
   "title": "June 2023: the fight",
   "text": "What Reddit and Apollo said — and how we report it"
  },
  {
   "id": "w1",
   "type": "content",
   "reveal": true,
   "glossOnly": true,
   "kicker": "Who said what · Words",
   "title": "Words of a fight",
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>to threaten</b> <span class=\"muted\">/ˈθretn/</span><br>погрожувати</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>a threat /θret/ — погроза</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>to negotiate</b> <span class=\"muted\">/nɪˈɡoʊʃieɪt/</span><br>вести переговори, домовлятися</span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a recording</b> <span class=\"muted\">/rɪˈkɔːrdɪŋ/</span><br>запис (розмови)</span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>to go dark</b> <span class=\"muted\">/ˌɡoʊ ˈdɑːrk/</span><br>закритися на знак протесту</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>a subreddit (a Reddit community) goes dark = becomes private</i></span>"
   ]
  },
  {
   "id": "w2a",
   "type": "content",
   "reveal": true,
   "authentic": true,
   "kicker": "Who said what · What they said · 1/2",
   "title": "June 7–8",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">June 7 · Huffman, Reddit’s CEO, on a call with moderators (their notes)</span>“Apollo threatened us.”<br><span style=\"font-size:14px;color:var(--ink-2)\">CEO — генеральний директор · moderators — модератори спільнот</span></span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">June 8 · Christian Selig, on Twitter</span>“Apollo will close down on June 30th.”</span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">June 8 · Selig shares a recording of his call with Reddit</span>On it, a Reddit manager says sorry: he took a joke as a threat.</span>"
   ]
  },
  {
   "id": "w2b",
   "type": "content",
   "reveal": true,
   "authentic": true,
   "kicker": "Who said what · What they said · 2/2",
   "title": "June 9–16",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">June 9 · Huffman, in an AMA (Ask Me Anything) on Reddit</span>“Reddit needs to be a self-sustaining business.”<br><span style=\"font-size:14px;color:var(--ink-2)\">self-sustaining = able to pay for itself</span></span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">June 12 · the protest</span>Nearly 9,000 subreddits go dark.</span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">June 16 · Huffman, to the AP news agency</span>“…a business decision that we’re not negotiating on.”</span>"
   ]
  },
  {
   "id": "wq",
   "type": "mcq",
   "family": "detail",
   "kicker": "Who said what · What did he mean?",
   "needs": [
    "to negotiate"
   ],
   "prompt": "Huffman: “…a business decision that we’re not negotiating on.”<br>What did he mean?",
   "options": [
    "Reddit wants to talk about the prices.",
    "Reddit will delay the new prices.",
    "Reddit will not change the prices."
   ]
  },
  {
   "id": "w3",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 2 · 1/3",
   "title": "Reporting",
   "teaches": [
    "rule: reported speech"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>said</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>that</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>one tense back</b></span></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">they said</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">we report · непряма мова</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“…<b>needs</b>…”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">…<b>needed</b>…</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“…<b>will</b> close…”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">…<b>would</b> close…</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“…<b>threatened</b>…”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">…<b>had threatened</b>…</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“…<b>can’t</b>…”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">…<b>couldn’t</b>…</td></tr></table>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\"><i>Selig announced (that) Apollo <b>would</b> close.</i><br><i>Huffman said (that) Apollo <b>had threatened</b> Reddit.</i></span>"
   ]
  },
  {
   "id": "w4",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 2 · 2/3",
   "title": "Verbs with their own pattern",
   "teaches": [
    "rule: reporting verbs"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">+ to</span>promise · refuse · agree — обіцяти · відмовлятися · погоджуватися<br><i>Huffman refused to negotiate.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">+ -ing</span>deny · admit — заперечувати · визнавати<br><i>Selig denied threatening Reddit.</i></span>"
   ]
  },
  {
   "id": "w4b",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 2 · 3/3",
   "title": "Two more patterns",
   "teaches": [
    "rule: reporting verbs"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">of · for + -ing</span>accuse sb of · apologize for — звинувачувати в · вибачатися за<br><i>Huffman accused Selig of threatening Reddit.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">+ that</span>insist · explain · warn sb · promise — наполягати · пояснювати · попереджати · обіцяти<br><i>Huffman insisted that Reddit needed to pay for itself.</i></span>"
   ]
  },
  {
   "id": "w5",
   "type": "match",
   "family": "form",
   "kicker": "Rule 2 · Report it",
   "needs": [
    "rule: reporting verbs"
   ],
   "prompt": "How do we report each line (1–4)? Match a report (a–f). Two are extra.",
   "left": [
    "Landlord: “I’ll fix the heating.”",
    "Bank: “No, we won’t return the fee.”",
    "Friend: “Sorry I took your charger.”",
    "Roommate: “I didn’t eat your pizza!”"
   ],
   "right": [
    "denied eating it",
    "agreed to return it",
    "promised to fix it",
    "admitted eating it",
    "apologized for taking it",
    "refused to return it"
   ]
  },
  {
   "id": "w6",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 2 · Form · 1/2",
   "needs": [
    "rule: reported speech"
   ],
   "instruction": "One word. Example: Selig: “Apollo will close.” → Selig announced that Apollo ___ close. → would",
   "prompt": "Huffman: “Reddit needs to be a self-sustaining business.”<br>→ Huffman insisted that Reddit ___ to be a self-sustaining business.",
   "placeholder": "one word"
  },
  {
   "id": "w8",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 2 · Form · 2/2",
   "needs": [
    "rule: reporting verbs",
    "to threaten",
    "a recording"
   ],
   "instruction": "to + verb or -ing? Change the form.",
   "prompt": "Selig denied ___ (threaten) Reddit, and he shared the recording.",
   "placeholder": "one word"
  },
  {
   "id": "w9",
   "type": "gap",
   "family": "colloc",
   "kicker": "Rule 2 · Which little word?",
   "needs": [
    "rule: reporting verbs"
   ],
   "instruction": "One word.",
   "prompt": "Huffman accused Selig ___ threatening the company.",
   "placeholder": "one word"
  },
  {
   "id": "wc",
   "type": "content",
   "reveal": true,
   "kicker": "Who said what · Report the chat · One student per line",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">#dev-team · Friday</span>Max: “Pushing code on Friday is risky.”<br>Lena: “OK, I broke the build.”<br>Oleh: “I’ll fix it tonight.”<br>Ira: “Tests must pass first!”<br><span style=\"font-size:14px;color:var(--ink-2)\">push code — відправити код · the build — збірка</span></span>",
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">Use: admitted -ing · insisted that · promised to · warned the team that</span>",
    "<span style=\"display:block;font-size:15.5px;line-height:1.45\">→ <i>Max warned the team that pushing code on Friday was risky.</i><br>→ <i>Lena admitted breaking the build.</i><br>→ <i>Oleh promised to fix it that night.</i><br>→ <i>Ira insisted that tests had to pass first.</i></span>"
   ]
  },
  {
   "id": "w11",
   "type": "content",
   "reveal": true,
   "authentic": true,
   "format": "retell",
   "kicker": "Who said what · Tell the story · One student per line",
   "items": [
    "<span style=\"display:block;font-size:15.5px;line-height:1.4\">1. June 7 · Huffman: “Apollo threatened us.” → <b>accuse … of</b><br>2. June 8 · Selig: “Apollo will close down on June 30th.” → <b>announce that</b><br>3. June 8 · the recording: no threat → <b>deny</b><br>4. June 9 · Huffman: “Reddit needs to be a self-sustaining business.” → <b>insist that</b><br>5. June 16 · Huffman: no talks about the prices → <b>refuse to</b></span>",
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">On June 7, … · The next day, … · Then … · After that, … · Finally, …</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\"><span style=\"font-size:14px;color:var(--ink-2)\">First words: 1 Huffman accused … 2 Selig announced … 3 He denied … 4 Huffman insisted … 5 He refused …</span></span>"
   ]
  },
  {
   "id": "v0",
   "type": "end",
   "kicker": "Who was wrong?",
   "title": "Looking back at Apollo",
   "text": "What should have happened — and what probably happened"
  },
  {
   "id": "v1",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 3 · 1/3",
   "title": "Should have, could have",
   "teaches": [
    "rule: should have · could have · didn’t have to"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>should · could</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>have</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>V3</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">should have</span>right, but it didn’t happen (criticism)<br><i>Developers’ view: Reddit should have given them more time.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">could have</span>possible, but it didn’t happen<br><i>In theory, Selig could have paid.</i></span>"
   ]
  },
  {
   "id": "v1b",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 3 · 2/3",
   "title": "Not necessary · not right",
   "teaches": [
    "rule: should have · could have · didn’t have to"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">didn’t have to</span>it wasn’t necessary<br><i>Selig didn’t have to close Apollo, but he couldn’t afford the bill.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">shouldn’t have</span>it happened, but it was wrong<br><i>I shouldn’t have clicked that link.</i></span>",
    "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Fast speech: should have → “shoulda” /ˈʃʊdə/ · never write “should of”</span>"
   ]
  },
  {
   "id": "v2",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 3 · 3/3",
   "title": "Guessing about the past",
   "teaches": [
    "rule: must have · might have · can’t have"
   ],
   "items": [
    "<svg viewBox=\"0 0 300 58\" width=\"100%\" style=\"max-width:340px;display:block\" role=\"img\" aria-label=\"A scale from can’t have to must have\"><line x1=\"14\" y1=\"26\" x2=\"286\" y2=\"26\" stroke=\"var(--line)\" stroke-width=\"4\"/><circle cx=\"14\" cy=\"26\" r=\"6\" fill=\"var(--no)\"/><circle cx=\"150\" cy=\"26\" r=\"6\" fill=\"var(--accent)\"/><circle cx=\"286\" cy=\"26\" r=\"6\" fill=\"var(--ok)\"/><text x=\"6\" y=\"12\" font-size=\"13\" fill=\"var(--ink-2)\">sure: no</text><text x=\"150\" y=\"12\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink-2)\">maybe</text><text x=\"294\" y=\"12\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink-2)\">sure: yes</text><text x=\"6\" y=\"50\" font-size=\"15\" fill=\"var(--ink)\">can’t have</text><text x=\"150\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\">might have</text><text x=\"294\" y=\"50\" font-size=\"15\" text-anchor=\"end\" fill=\"var(--ink)\">must have</text></svg>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">must have</span>I’m almost sure it happened<br><i>7 billion requests a month: Apollo must have had many users.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">might have</span>maybe it happened<br><i>Some users might have moved to the official app.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">can’t have</span>I’m almost sure it didn’t happen<br><i>Reddit can’t have been happy about the protest.</i></span>"
   ]
  },
  {
   "id": "v3",
   "type": "match",
   "family": "nuance",
   "kicker": "Rule 3 · Which one fits?",
   "needs": [
    "rule: should have · could have · didn’t have to",
    "rule: must have · might have · can’t have"
   ],
   "prompt": "Which ending (a–f) fits each situation (1–4)? Two are extra.",
   "left": [
    "Selig could pay, but didn’t. He …",
    "Developers got only 30 days. Reddit …",
    "Nobody forced users to leave. They …",
    "7 billion requests a month! Apollo …"
   ],
   "right": [
    "didn’t have to leave",
    "had to pay",
    "must have been popular",
    "could have paid",
    "can’t have been popular",
    "should have waited"
   ]
  },
  {
   "id": "v4",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 3 · Form",
   "needs": [
    "rule: should have · could have · didn’t have to",
    "to go dark"
   ],
   "instruction": "should / could + have + V3. Example: We ___ (could / take) a taxi. → could have taken",
   "prompt": "When thousands of subreddits decided to go dark, users said that Reddit ___ (should / listen) to them.",
   "placeholder": "three words"
  },
  {
   "id": "v5",
   "type": "mcq",
   "family": "trap",
   "kicker": "Rule 3 · мабуть or мусив?",
   "needs": [
    "rule: must have · might have · can’t have"
   ],
   "prompt": "«Він, мабуть, бачив цей лист.»<br>Which translation is right?",
   "options": [
    "He must have seen the email.",
    "He had to see the email.",
    "He should have seen the email."
   ]
  },
  {
   "id": "v6",
   "type": "match",
   "family": "nuance",
   "kicker": "Rule 3 · How sure are you?",
   "needs": [
    "rule: must have · might have · can’t have"
   ],
   "prompt": "Which ending (a–e) fits each clue (1–3)? Two are extra.",
   "left": [
    "The office is dark and locked. Everyone …",
    "Ivan’s coat and bag are still here. He …",
    "Olena isn’t at her desk — maybe lunch? She …"
   ],
   "right": [
    "had to leave",
    "might have left",
    "must have left",
    "should have left",
    "can’t have left"
   ]
  },
  {
   "id": "v9",
   "type": "content",
   "reveal": true,
   "family": "translate",
   "kicker": "Rule 3 · Say it in English · One student per line",
   "title": "Reddit мав би попередити розробників заздалегідь.",
   "items": [
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>Reddit should have warned developers in advance.</i></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">💬 Треба було взяти парасольку.</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>I should have taken an umbrella.</i></span>"
   ]
  },
  {
   "id": "v10",
   "type": "content",
   "reveal": true,
   "format": "devils-advocate",
   "kicker": "Who was wrong? · Devil’s advocate · One student per claim",
   "items": [
    "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Devil’s advocate (адвокат диявола): the teacher argues for the other side.</span>",
    "<span style=\"display:block;font-size:15.5px;line-height:1.4\">1. “Selig could have paid. It’s his own fault.”<br>2. “Thirty days was enough time.”<br>3. “Users should have switched to the official app.”<br>4. “Reddit can’t have known people would be angry.”</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">Maybe, but Reddit should have … · In theory, he could have …, but … · They didn’t have to … · Reddit must have known: …<br><span style=\"font-size:14px;color:var(--ink-2)\">Facts: May 31 — Selig tells Reddit the bill is $20 million a year · 30 days · the official app lacked some moderator tools</span></span>"
   ]
  },
  {
   "id": "o0",
   "type": "end",
   "kicker": "The other way",
   "title": "A company that keeps its promise",
   "text": "Stripe changes, and nobody breaks"
  },
  {
   "id": "o1",
   "type": "content",
   "reveal": true,
   "kicker": "The other way · Words 1/2",
   "title": "Changes that break things",
   "teaches": [
    "concept: breaking change"
   ],
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a breaking change</b> <span class=\"muted\">/ˌbreɪkɪŋ ˈtʃeɪndʒ/</span><br>зміна, що ламає сумісність</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>a change that makes old apps stop working</i></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">🚌 Your bus stop closes overnight: a breaking change. A good company keeps the old stop for a while and warns you in advance.</span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>to roll out · to phase out</b> <span class=\"muted\">/ˌroʊl ˈaʊt/ · /ˌfeɪz ˈaʊt/</span><br>запроваджувати · виводити з ужитку (поступово)</span>"
   ]
  },
  {
   "id": "p6",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 6/10 · 1/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">The documentation sets the rules. Every request must include an API key. A client must not send more than 100 requests a minute. With pagination, a client may ask for up to 100 posts at a time, but it does not have to: the default is 25.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">documentation — документація · the default — типове значення</span>"
   ]
  },
  {
   "id": "p6b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 6/10 · 2/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Many API documents use these words with exact meanings: MUST (a rule), MUST NOT (forbidden), MAY (your choice).</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> The documentation is the rulebook: what you must do, must not do and may do.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Документація — це звід правил: що треба, чого не можна і що можна робити.</span>"
   ]
  },
  {
   "id": "p6q",
   "type": "gap",
   "family": "detail",
   "kicker": "Breaking the Contract · Check 6/10",
   "needs": [],
   "instruction": "One word.",
   "prompt": "A client may ask for up to 100 posts at a time, but it does not ___ to.",
   "placeholder": "one word"
  },
  {
   "id": "p6t",
   "type": "mcq",
   "family": "trap",
   "kicker": "Breaking the Contract · не можна or не мусить?",
   "needs": [],
   "prompt": "«Клієнт не мусить просити 100 дописів за раз.»<br>A client ___ ask for 100 posts at a time.",
   "options": [
    "does not have to",
    "must not",
    "may not"
   ]
  },
  {
   "id": "p7",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 7/10 · 1/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">The provider has obligations too. Thousands of developers have written code that expects a field called “price” to be a number. If the provider renames that field or turns it into text, all that code breaks overnight. Such a change is called a breaking change, and good API teams take it almost as seriously as a security flaw.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">obligations — обов’язки · a field — поле (у даних)</span>"
   ]
  },
  {
   "id": "p7b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 7/10 · 2/2",
   "items": [
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> The provider has rules too. If it changes even one name, thousands of apps can stop working at once.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Постачальник теж має обов’язки: зміниш одну назву — і тисячі застосунків перестануть працювати.</span>"
   ]
  },
  {
   "id": "p7q",
   "type": "gap",
   "family": "detail",
   "kicker": "Breaking the Contract · Check 7/10",
   "needs": [],
   "instruction": "One word.",
   "prompt": "A provider renames the field “price”, and thousands of old apps stop working overnight. Such a change is called a ___ change.",
   "placeholder": "one word"
  },
  {
   "id": "p8",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 8/10 · 1/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Compare Reddit with Stripe, the payment company. In a 2017 blog post, Stripe’s engineers wrote that every version of their API had kept working since 2011. Each account is pinned to the version that is current when it makes its first request, and versions are named by date.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">pinned to — прив’язаний до · current — чинний · to upgrade — перейти на нову версію</span>"
   ]
  },
  {
   "id": "p8b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 8/10 · 2/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">When Stripe makes a breaking change, it releases a new version, and old clients do not have to upgrade until they are ready.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> Stripe keeps old versions working, so old apps can change when they are ready.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Stripe не вимикає старі версії, тож старі застосунки переходять тоді, коли готові.</span>"
   ]
  },
  {
   "id": "o1b",
   "type": "gap",
   "family": "colloc",
   "kicker": "The other way · Complete · 1/2",
   "needs": [
    "to roll out"
   ],
   "instruction": "One word.",
   "prompt": "This week, we are rolling ___ the new version of the app.",
   "placeholder": "one word"
  },
  {
   "id": "o1c",
   "type": "gap",
   "family": "define",
   "kicker": "The other way · Complete · 2/2",
   "needs": [
    "overnight",
    "a breaking change"
   ],
   "instruction": "One word (за одну ніч).",
   "prompt": "A breaking change can stop thousands of old apps ___.",
   "placeholder": "one word"
  },
  {
   "id": "o3",
   "type": "mcq",
   "family": "tfng",
   "kicker": "Stripe · True, false or not given?",
   "needs": [
    "a breaking change"
   ],
   "prompt": "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Example: “Stripe is a payments company.” → True.<br></span>Text: “…old clients do not have to upgrade until they are ready.”<br><b>Old apps must move to the new version at once.</b>",
   "options": [
    "True",
    "False",
    "Not given"
   ]
  },
  {
   "id": "p9",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 9/10 · 1/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Adding a new endpoint or field is allowed at any time, because such changes are backward compatible: existing code keeps working. Stripe also sends webhooks when a payment succeeds, so clients do not need to keep asking. Since 2024, Stripe has made breaking changes only twice a year.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">backward compatible — сумісний зі старим · webhooks — just a name: Stripe messages your app</span>"
   ]
  },
  {
   "id": "p9b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 9/10 · 2/2",
   "items": [
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> Adding new things is safe. Stripe also tells apps when a payment succeeds, so they don’t have to keep asking. Big changes come only twice a year.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Додавати нове безпечно; Stripe сам повідомляє про оплату, а великі зміни — лише двічі на рік.</span>"
   ]
  },
  {
   "id": "b1",
   "type": "content",
   "reveal": true,
   "kicker": "The other way · Word building · 1/2",
   "title": "un- or in-?",
   "teaches": [
    "rule: negative prefixes"
   ],
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">prefix</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">spelling</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">examples</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>un-</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">never changes</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">unpaid · unavailable</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>in-</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">im- before p, m</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">impossible · impolite</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">ir- before r · il- before l</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">irresponsible · illegal</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in- before the rest</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">incompatible · invalid</td></tr></table>",
    "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">From Unit 4: un-, in- = not (unsafe · insecure). New: the spelling of in-. The first letter doesn’t choose un- or in- (unpaid · impossible): learn the word.</span>"
   ]
  },
  {
   "id": "b3",
   "type": "match",
   "family": "wordform",
   "kicker": "Word building · Which prefix?",
   "needs": [
    "rule: negative prefixes"
   ],
   "prompt": "Which prefix (a–f) makes each word (1–4) negative? Two are extra.",
   "left": [
    "patient",
    "regular",
    "logical",
    "friendly"
   ],
   "right": [
    "un-",
    "il-",
    "im-",
    "dis-",
    "in-",
    "ir-"
   ]
  },
  {
   "id": "b2",
   "type": "content",
   "reveal": true,
   "kicker": "The other way · Word building · 2/2",
   "title": "One word, a whole family",
   "teaches": [
    "rule: word families -able · -ity"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>compatible</b></span><span style=\"color:var(--ink-2)\">→</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>incompatible</b></span><span style=\"color:var(--ink-2)\">→</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>compatibility</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">-able</span>afford → affordable (доступний за ціною) → unaffordable<br><i>$20 million a year was unaffordable for Apollo.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">stress</span>before -ity the stress moves: comPATible → compatiBILity · reLIable → reliaBILity<br><i>Stripe takes backward compatibility seriously.</i></span>"
   ]
  },
  {
   "id": "b4",
   "type": "gap",
   "family": "wordform",
   "kicker": "Word building · Word forms · 1/3",
   "needs": [
    "rule: word families -able · -ity"
   ],
   "instruction": "Change the form. Example: The site was ___ (available) all night. → unavailable",
   "prompt": "For Apollo, a bill of $20 million a year was ___ (afford).",
   "placeholder": "one word"
  },
  {
   "id": "b5",
   "type": "gap",
   "family": "wordform",
   "kicker": "Word building · Word forms · 2/3",
   "needs": [
    "rule: word families -able · -ity"
   ],
   "instruction": "Change the form: a noun.",
   "prompt": "Stripe takes backward ___ (compatible) almost as seriously as security.",
   "placeholder": "one word"
  },
  {
   "id": "b6",
   "type": "gap",
   "family": "wordform",
   "kicker": "Word building · Word forms · 3/3 · Everyday English",
   "needs": [
    "rule: negative prefixes"
   ],
   "instruction": "Change the form.",
   "prompt": "Don’t trust the bus app: it’s ___ (reliable) and often shows the wrong times.",
   "placeholder": "one word"
  },
  {
   "id": "o4",
   "type": "content",
   "reveal": true,
   "kicker": "The other way · Words 2/2",
   "title": "Saying goodbye to an old version",
   "teaches": [
    "concept: deprecation and sunset date"
   ],
   "items": [
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>deprecated</b> <span class=\"muted\">/ˈdeprəkeɪtɪd/</span><br>застарілий, оголошений до вилучення</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>still works, but will stop — like a bus stop that will close in June 🚏</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a sunset date</b> <span class=\"muted\">/ˈsʌnset deɪt/</span><br>дата припинення роботи</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>the day the old version is switched off</i></span>",
    "<span style=\"display:block;font-size:19px;line-height:1.35\"><b>a changelog</b> <span class=\"muted\">/ˈtʃeɪndʒlɔːɡ/</span><br>журнал змін</span><span style=\"display:block;font-size:16px;line-height:1.4;border-left:3px solid var(--line);padding-left:9px;margin-top:5px\"><i>a dated list of every change</i></span>"
   ]
  },
  {
   "id": "o4b",
   "type": "gap",
   "family": "define",
   "kicker": "The other way · Check the word",
   "needs": [
    "a changelog"
   ],
   "instruction": "One word.",
   "prompt": "Before you upgrade, read the ___: it lists every change with its date.",
   "placeholder": "one word"
  },
  {
   "id": "o5",
   "type": "mcq",
   "family": "nuance",
   "kicker": "The other way · In what order?",
   "needs": [
    "deprecated",
    "a sunset date"
   ],
   "prompt": "An old version says goodbye. Which order is right?",
   "options": [
    "switched off → deprecated → in use",
    "in use → deprecated → switched off (sunset)",
    "deprecated → in use → switched off",
    "in use → switched off → deprecated"
   ]
  },
  {
   "id": "o6",
   "type": "gap",
   "family": "wordform",
   "kicker": "The other way · Word forms · 1/2",
   "needs": [
    "deprecated"
   ],
   "instruction": "Example: (create) → creation · -ion makes a noun.",
   "prompt": "The ___ (deprecate) of the old version was announced six months in advance.",
   "placeholder": "one word"
  },
  {
   "id": "o7",
   "type": "gap",
   "family": "wordform",
   "kicker": "The other way · Word forms · 2/2",
   "needs": [],
   "instruction": "Change the form: a noun.",
   "prompt": "Turn on ___ (notify) so you know about every change.",
   "placeholder": "one word"
  },
  {
   "id": "l1",
   "type": "content",
   "reveal": true,
   "kicker": "The other way · Little words",
   "title": "Words with their preposition",
   "teaches": [
    "rule: word + preposition"
   ],
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">word</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">+</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">example</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">pinned</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>to</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">pinned to a version</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">compatible</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>with</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">compatible with old apps</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">charge</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>for</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">charge for the API</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">depend · rely</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>on</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">depend on an API <span style=\"color:var(--no)\">(not: from)</span></td></tr></table>",
    "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">прив’язаний до · сумісний з · брати плату за · залежати від, покладатися на</span>"
   ]
  },
  {
   "id": "l2",
   "type": "gap",
   "family": "colloc",
   "kicker": "Little words · 1/3",
   "needs": [
    "rule: word + preposition"
   ],
   "instruction": "Use: for · from · on · to · with",
   "prompt": "Version 2 is not compatible ___ the old app.",
   "placeholder": "one word"
  },
  {
   "id": "l3",
   "type": "gap",
   "family": "colloc",
   "kicker": "Little words · 2/3",
   "needs": [
    "rule: word + preposition"
   ],
   "instruction": "Use: for · from · on · to · with",
   "prompt": "Thousands of apps depend ___ our API every day.",
   "placeholder": "one word"
  },
  {
   "id": "l4",
   "type": "gap",
   "family": "colloc",
   "kicker": "Little words · 3/3",
   "needs": [
    "rule: word + preposition"
   ],
   "instruction": "Use: for · from · on · to · with",
   "prompt": "Starting March 1, we will charge ___ every extra request.",
   "placeholder": "one word"
  },
  {
   "id": "p10",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 10/10 · 1/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">The basic rules for API teams are simple. You must never remove or rename a field without a new version. When you deprecate an endpoint, you should announce it months in advance and give a clear sunset date. You had better keep a changelog, or clients will discover your changes the hard way.</span><span class=\"muted\" style=\"font-size:15px;line-height:1.35\">had better — краще (а то …) · to discover — виявити · the hard way — на гіркому досвіді</span>"
   ]
  },
  {
   "id": "p10b",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · 10/10 · 2/2",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">And remember that an API is not just code: it is a contract with people who have built their work on top of yours.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;border-left:4px solid var(--ok);padding-left:9px\"><b>In plain words:</b> Don’t remove things without a new version, warn early, keep a list of changes. An API is a promise to people.</span>",
    "<span style=\"display:block;font-size:16px;line-height:1.4;color:var(--ink-2)\">🇺🇦 <b>Коротко:</b> Не прибирай без нової версії, попереджай заздалегідь, веди журнал змін: API — обіцянка людям.</span>"
   ]
  },
  {
   "id": "p10q",
   "type": "gap",
   "family": "detail",
   "kicker": "Breaking the Contract · Check 10/10",
   "needs": [],
   "instruction": "One word from the text.",
   "prompt": "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:7px 10px;margin-bottom:9px;font-size:.67em;line-height:1.45;font-weight:400;color:var(--ink);text-align:left\"><span style=\"display:block;font-size:.82em;color:var(--ink-2);margin-bottom:2px\">From the text · 10/10</span>And remember that an API is not just code: it is a contract with people who have built their work on top of yours.</span>People build their apps on your API, so your API is like a signed agreement with them: a ___.",
   "placeholder": "one word"
  },
  {
   "id": "c0",
   "type": "end",
   "kicker": "The rulebook",
   "title": "Only if, unless, or else",
   "text": "The conditions of a contract — and of a call with Reddit"
  },
  {
   "id": "c1",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 4 · 1/3",
   "title": "Only if",
   "teaches": [
    "rule: as long as · provided that · unless"
   ],
   "items": [
    "<span class=\"fx\" style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:17px\"><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>result</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>as long as · unless</b></span><span style=\"color:var(--ink-2)\">+</span><span style=\"background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:3px 9px\"><b>present</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">as long as</span>= only if (за умови, що)<br><i>You can use the API free of charge as long as you send fewer than 100 requests a minute.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">provided (that)</span>the same, more formal: contracts<br><i>You may use the data provided that you show where it comes from.</i></span>"
   ]
  },
  {
   "id": "c1b",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 4 · 2/3",
   "title": "If not",
   "teaches": [
    "rule: as long as · provided that · unless"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">unless</span>= if … not (якщо не)<br><i>Your account keeps its version unless you choose to upgrade.</i></span>",
    "<span style=\"display:block;font-size:17px;line-height:1.5\">✅ unless you upgrade<br>❌ <s>unless you will upgrade</s></span>",
    "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">After as long as, provided and unless: present, not will.</span>"
   ]
  },
  {
   "id": "c2",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 4 · 3/3",
   "title": "Or else",
   "teaches": [
    "rule: or · otherwise"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">or (else)</span>do it — if not, this will happen: <b>…, or …</b><br><i>You had better keep a changelog, or clients will discover your changes the hard way.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">otherwise</span>the same, a new clause: <b>…; otherwise, …</b><br><i>Upgrade before March 31; otherwise, your app will stop working.</i></span>",
    "<span style=\"display:block;font-size:17px;line-height:1.5\">✅ Unless you upgrade, …<br>❌ <s>Unless you don’t upgrade, …</s></span>"
   ]
  },
  {
   "id": "c3",
   "type": "gap",
   "family": "genre",
   "kicker": "Rule 4 · Terms of Service · 1/3",
   "needs": [
    "rule: as long as · provided that · unless"
   ],
   "instruction": "Use: as long as · or · otherwise · unless",
   "prompt": "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">API Terms of Service (умови використання) · §2</span>We will not change your API version ___ you choose to upgrade.</span>",
   "placeholder": "from the list"
  },
  {
   "id": "c4",
   "type": "gap",
   "family": "genre",
   "kicker": "Rule 4 · Terms of Service · 2/3",
   "needs": [
    "rule: as long as · provided that · unless"
   ],
   "instruction": "Use: as long as · or · otherwise · unless",
   "prompt": "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">API Terms of Service (simplified) · §3</span>You may use the API free of charge ___ your app is free for its users.</span>",
   "placeholder": "from the list"
  },
  {
   "id": "c5",
   "type": "gap",
   "family": "genre",
   "kicker": "Rule 4 · Terms of Service · 3/3",
   "needs": [
    "rule: or · otherwise"
   ],
   "instruction": "Use: as long as · or · otherwise · unless",
   "prompt": "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">API Terms of Service (simplified) · §4</span>Keep your API key secret; ___, anyone can use the API in your name.</span>",
   "placeholder": "from the list"
  },
  {
   "id": "c7",
   "type": "mcq",
   "family": "transform",
   "kicker": "Rule 4 · Same meaning",
   "needs": [
    "rule: as long as · provided that · unless",
    "rule: or · otherwise"
   ],
   "prompt": "<b>“Pay for a plan. If you don’t, your app will be switched off.”</b><br>Which sentence means the same?",
   "options": [
    "Pay, unless your app will be switched off.",
    "As long as you pay, your app will be switched off.",
    "Pay for a plan, or your app will be switched off."
   ]
  },
  {
   "id": "c9",
   "type": "content",
   "reveal": true,
   "format": "negotiate",
   "kicker": "Replay the call · One student per line",
   "title": "May 31: Selig calls Reddit — with conditions",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Reddit’s offer (the teacher)</span>$12,000 per 50 million requests · starting July 1</span>",
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Selig’s conditions</span>six months to change the app · a lower price for small apps · free access for moderator tools</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">We can pay, provided that … · We’ll agree, as long as … · We can’t …, unless … · Otherwise, …</span>"
   ]
  },
  {
   "id": "st1",
   "type": "content",
   "reveal": true,
   "kicker": "Breaking the Contract · Noun or verb?",
   "title": "CONtract or conTRACT?",
   "teaches": [
    "rule: noun / verb stress"
   ],
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">noun: 1st syllable</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">verb: 2nd syllable</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>CON</b>tract</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">to con<b>TRACT</b> (get smaller)</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an <b>OB</b>ject</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">to ob<b>JECT</b> (say no)</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>RE</b>cord</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">to re<b>CORD</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an <b>IN</b>crease</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">to in<b>CREASE</b></td></tr></table>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\"><i>An API is a CONtract. · Developers obJECTed. · Selig reCORDed the call.</i></span>"
   ]
  },
  {
   "id": "st2",
   "type": "mcq",
   "family": "stress",
   "kicker": "Noun or verb? · 1/2",
   "needs": [
    "rule: noun / verb stress"
   ],
   "prompt": "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Example: a PROgress → to proGRESS<br></span>“What developers ___ to most was the speed.”<br>Where is the stress?",
   "options": [
    "OBjected",
    "obJECTed"
   ]
  },
  {
   "id": "st3",
   "type": "mcq",
   "family": "stress",
   "kicker": "Noun or verb? · 2/2",
   "needs": [
    "rule: noun / verb stress"
   ],
   "prompt": "“Selig kept a ___ of every call with Reddit.”<br>Where is the stress?",
   "options": [
    "REcord",
    "reCORD"
   ]
  },
  {
   "id": "g2a",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 5 · 1/2",
   "title": "On that day · By that day",
   "teaches": [
    "rule: will be + -ing · will have + V3"
   ],
   "items": [
    "<svg viewBox=\"0 0 270 160\" width=\"100%\" style=\"max-width:340px;display:block\" role=\"img\" aria-label=\"Rule 2 on a timeline\"><line x1=\"12\" y1=\"10\" x2=\"12\" y2=\"150\" stroke=\"var(--line)\" stroke-width=\"3\"/><circle cx=\"12\" cy=\"24\" r=\"7\" fill=\"var(--accent)\"/><text x=\"28\" y=\"20\" font-size=\"14\" fill=\"var(--ink-2)\">today</text><text x=\"28\" y=\"40\" font-size=\"16\" fill=\"var(--ink)\">we announce the change</text><circle cx=\"12\" cy=\"74\" r=\"7\" fill=\"var(--accent)\"/><text x=\"28\" y=\"70\" font-size=\"14\" fill=\"var(--ink-2)\">March 31 (sunset date)</text><text x=\"28\" y=\"90\" font-size=\"16\" fill=\"var(--ink)\">we will be switching off v1</text><circle cx=\"12\" cy=\"124\" r=\"7\" fill=\"var(--accent)\"/><text x=\"28\" y=\"120\" font-size=\"14\" fill=\"var(--ink-2)\">by April 1</text><text x=\"28\" y=\"140\" font-size=\"16\" fill=\"var(--ink)\">most apps will have moved to v2</text></svg>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">will be + -ing</span>in progress at a future time; also a polite, neutral plan<br><i>On March 31, we will be switching off version 1.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">will have + V3</span>finished before a future time (often with by)<br><i>By April 1, most apps will have moved to version 2.</i></span>"
   ]
  },
  {
   "id": "g2b",
   "type": "content",
   "reveal": true,
   "kicker": "Grammar · Rule 5 · 2/2",
   "title": "Watch the little words",
   "teaches": [
    "rule: will be + -ing · will have + V3"
   ],
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.35\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">meaning</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">form</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">example</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in progress at that time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">will be + -ing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">At 9 p.m., we’ll be updating the app (8–10 p.m.).</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">finished before that time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">will have + V3</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">By May, we’ll have fixed it. (= We’ll fix it by May.)</td></tr></table>",
    "<span style=\"display:block;font-size:17px;line-height:1.5\">✅ By May, we <b>will have fixed</b> it.<br>❌ <s>By May, we <b>have fixed</b> it.</s></span>",
    "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">by = not later than (не пізніше ніж) · until = all the time up to (аж до)</span>"
   ]
  },
  {
   "id": "g2c",
   "type": "match",
   "family": "schedule",
   "kicker": "Rule 5 · Schedule → announcement",
   "needs": [
    "rule: will be + -ing · will have + V3"
   ],
   "prompt": "Turn the schedule into an announcement. Which ending (a–d) fits each line (1–3)? One is wrong English.",
   "left": [
    "8–10 p.m. tomorrow: server work. At 9 p.m., we …",
    "Friday: the bug fix is done. By Friday, we …",
    "Until May 1: the old app works. Until May 1, it …"
   ],
   "right": [
    "will keep working.",
    "will be updating the servers.",
    "will fixed the bug.",
    "will have fixed the bug."
   ]
  },
  {
   "id": "g2d",
   "type": "gap",
   "family": "form",
   "kicker": "Rule 5 · Form",
   "needs": [
    "rule: will be + -ing · will have + V3"
   ],
   "instruction": "will have + V3.",
   "prompt": "By the end of the year, Stripe ___ (release) two big updates.",
   "placeholder": "three words"
  },
  {
   "id": "g2e",
   "type": "gap",
   "family": "trap",
   "kicker": "Rule 5 · by or until?",
   "needs": [
    "rule: will be + -ing · will have + V3"
   ],
   "instruction": "by or until?",
   "prompt": "«Стара версія працюватиме до 31 березня.»<br>The old version will work ___ March 31.",
   "placeholder": "one word"
  },
  {
   "id": "g2f",
   "type": "mcq",
   "family": "error",
   "kicker": "Rule 5 · Find the mistake",
   "needs": [
    "rule: will be + -ing · will have + V3"
   ],
   "prompt": "<b>By June 30, Selig will had closed Apollo.</b><br>Tap the wrong part.",
   "options": [
    "By June 30, Selig",
    "will had closed",
    "Apollo."
   ]
  },
  {
   "id": "g2g",
   "type": "content",
   "reveal": true,
   "family": "translate",
   "kicker": "Rules 1 and 5 · Say it in English · One student per line",
   "title": "A mixed round",
   "items": [
    "<span style=\"display:block;font-size:18px;line-height:1.45\">💬 Потяг має прибути о 18:40.</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>The train is due to arrive at 6:40 p.m.</i></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">💬 До п’ятниці я вже все прочитаю.</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>By Friday, I’ll have read everything.</i></span>"
   ]
  },
  {
   "id": "n0",
   "type": "end",
   "kicker": "Saying it well",
   "title": "How a polite announcement sounds",
   "text": "Back to email B"
  },
  {
   "id": "n1",
   "type": "content",
   "reveal": true,
   "kicker": "Saying it well · The phrases",
   "title": "Five polite phrases",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:7px 10px;font-size:15px;line-height:1.42\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:2px\">Email B</span><b>We’re writing to let you know</b> about a change. <b>Starting</b> January 1 — six months from today — large apps will need a paid plan. <b>We understand this may</b> be difficult, so free access will continue until then. <b>Thank you for your patience.</b></span>",
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\"><b>We’re writing to let you know that …</b><br><b>Starting</b> + date, …<br><b>Please note that …</b><br><b>We understand this may …</b><br><b>Thank you for your patience.</b></span><span class=\"muted\" style=\"display:block;font-size:14px;line-height:1.35;margin-top:6px\">Four are in email B; <b>Please note that …</b> is one more · patience — терпіння · Please note — зверніть увагу</span>"
   ]
  },
  {
   "id": "n2",
   "type": "mcq",
   "family": "register",
   "kicker": "Saying it well · Which one fits?",
   "needs": [],
   "prompt": "Which sentence fits a <b>polite</b> email to all users?",
   "options": [
    "Hey guys, v1 is gone soon.",
    "You must leave v1 now.",
    "We kindly order you to leave v1.",
    "Please note that version 1 will be switched off on March 31."
   ]
  },
  {
   "id": "n3",
   "type": "mcq",
   "family": "wordorder",
   "kicker": "Saying it well · Word order",
   "needs": [],
   "prompt": "Which word order is correct?",
   "options": [
    "We’re writing you to let know about a change.",
    "We’re writing to let know you about a change.",
    "We’re writing to let you know about a change."
   ]
  },
  {
   "id": "n4",
   "type": "gap",
   "family": "genre",
   "kicker": "Saying it well · Complete",
   "needs": [],
   "instruction": "One word: a modal.",
   "prompt": "We understand this ___ be difficult for some of you.",
   "placeholder": "one word"
  },
  {
   "id": "n4b",
   "type": "gap",
   "family": "genre",
   "kicker": "Saying it well · The last line",
   "needs": [],
   "instruction": "One word.",
   "prompt": "We know this change is not easy. Thank you for your ___.",
   "placeholder": "one word"
  },
  {
   "id": "n5",
   "type": "content",
   "reveal": true,
   "kicker": "Saying it well · Say no politely · One student per request",
   "title": "“Just do it for us!”",
   "format": "decline",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\"><b>I’m afraid we can’t …, because …</b><br><b>If we did that, every other app would …</b><br><b>Instead, we can …</b></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">🤝 1. “Keep the old version forever.”<br>→ sunset date: March 31 · a guide is ready<br>🤝 2. “Give us free access. We are a small team.”<br>→ free plan: 100 requests a minute</span>"
   ]
  },
  {
   "id": "n6",
   "type": "content",
   "reveal": true,
   "kicker": "Saying it well · An Apollo user complains · One student per line",
   "title": "“That’s not fair!”",
   "format": "complain",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\"><b>I’ve been using … for … years, and now …</b><br><b>It isn’t fair that …</b><br><b>If only Reddit had …</b><br><b>What I’d like is …</b></span>",
    "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Facts: used Apollo for 6 years · a month’s notice · no other good app · a free plan for small apps</span>"
   ]
  },
  {
   "id": "q0",
   "type": "content",
   "kicker": "Saying it well · Right or wrong?",
   "title": "Vote fast",
   "items": [
    "<span style=\"display:block;font-size:18px;line-height:1.45\">Two sentences. One may be wrong. Vote on your phone; then one student who voted correctly fixes the wrong ones aloud.</span>"
   ]
  },
  {
   "id": "q1",
   "type": "mcq",
   "family": "rightwrong",
   "kicker": "Right or wrong? · 1/2",
   "needs": [
    "rule: will be + -ing · will have + V3"
   ],
   "prompt": "“The old version will work by March 31.”",
   "options": [
    "✅ right",
    "❌ wrong"
   ]
  },
  {
   "id": "q2",
   "type": "mcq",
   "family": "rightwrong",
   "kicker": "Right or wrong? · 2/2",
   "needs": [
    "rule: be due to · be set to · be about to"
   ],
   "prompt": "“The new prices are due to start on July 1.”",
   "options": [
    "✅ right",
    "❌ wrong"
   ]
  },
  {
   "id": "n7",
   "type": "content",
   "reveal": true,
   "kicker": "Saying it well · Fix email A · One student per line",
   "title": "Make it polite",
   "format": "paraphrase",
   "items": [
    "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Email A in full. One student per line: say it again politely.</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">❌ 1. “Starting July 1, access to our data is paid.”<br>❌ 2. “You have one month.”<br>❌ 3. “Apps that don’t pay will be switched off.”<br>❌ 4. “Questions? Read the website.”</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\">We’re writing to let you know that … · Please note that … · We understand this may … · If you have questions, … · Thank you for your patience.</span>"
   ]
  },
  {
   "id": "tr0",
   "type": "end",
   "kicker": "Between two languages",
   "title": "Ukrainian ↔ English",
   "text": "False friends, a bad machine translation and email B in Ukrainian"
  },
  {
   "id": "tr1",
   "type": "content",
   "reveal": true,
   "kicker": "Between two languages · False friends",
   "title": "They look the same. They aren’t.",
   "teaches": [
    "rule: false friends"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">actual</span>= справжній, фактичний<br><i>«актуальна версія» → the <b>current</b> version</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">eventually</span>= зрештою, згодом<br><i>«евентуально» → possibly, if needed</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">accurate</span>= точний<br><i>«акуратний» → neat, careful</i></span>"
   ]
  },
  {
   "id": "tr2",
   "type": "mcq",
   "family": "trap",
   "kicker": "False friends · 1/3",
   "needs": [
    "rule: false friends"
   ],
   "prompt": "«Ця версія API вже неактуальна.»<br>This API version is no longer ___ .",
   "options": [
    "current",
    "actual",
    "accurate"
   ]
  },
  {
   "id": "tr3",
   "type": "mcq",
   "family": "trap",
   "kicker": "False friends · 2/3",
   "needs": [
    "rule: false friends"
   ],
   "prompt": "«Зрештою Apollo закрився.»<br>___, Apollo shut down.",
   "options": [
    "Actually",
    "Possibly",
    "Eventually"
   ]
  },
  {
   "id": "tr3b",
   "type": "gap",
   "family": "trap",
   "kicker": "False friends · 3/3",
   "needs": [
    "rule: false friends"
   ],
   "instruction": "One word.",
   "prompt": "«Він дуже акуратний: його код завжди чистий.»<br>He is very ___: his code is always clean.",
   "placeholder": "one word"
  },
  {
   "id": "tr5",
   "type": "mcq",
   "family": "post-edit",
   "kicker": "A bad machine translation · 1/3",
   "needs": [
    "deprecated"
   ],
   "prompt": "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">A machine translated an email from an API provider. Tap the wrong part of the Ukrainian.<br></span><b>Version 1 is deprecated and will be removed in June.</b><br>«Версію 1 знецінено, і її вилучать у червні.»",
   "options": [
    "Версію 1",
    "знецінено,",
    "і її вилучать у червні."
   ]
  },
  {
   "id": "tr6",
   "type": "mcq",
   "family": "post-edit",
   "kicker": "A bad machine translation · 2/3",
   "needs": [
    "a sunset date"
   ],
   "prompt": "<span class=\"muted\" style=\"font-size:15px;line-height:1.35\">Tap the wrong part of the Ukrainian.<br></span><b>The sunset date for v1 is March 31, so please upgrade.</b><br>«Дата заходу сонця для v1 — 31 березня, тож, будь ласка, оновіться.»",
   "options": [
    "Дата заходу сонця",
    "для v1 — 31 березня,",
    "тож, будь ласка, оновіться."
   ]
  },
  {
   "id": "tr7",
   "type": "mcq",
   "family": "post-edit",
   "kicker": "A bad machine translation · 3/3",
   "needs": [
    "a breaking change"
   ],
   "prompt": "<b>This is a breaking change.</b><br>Which Ukrainian translation is right?",
   "options": [
    "«Це переломна зміна.»",
    "«Це зміна, що ламається.»",
    "«Ця зміна порушує сумісність.»"
   ]
  },
  {
   "id": "tr8",
   "type": "content",
   "reveal": true,
   "kicker": "A bad machine translation · Fix it · One student per line",
   "title": "Say it in good Ukrainian",
   "items": [
    "<span style=\"display:block;font-size:18px;line-height:1.45\">1. Version 1 is deprecated and will be removed in June.</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>Версію 1 оголошено застарілою, і її вилучать у червні.</i></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">2. The sunset date for v1 is March 31, so please upgrade.</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>Дата припинення роботи v1 — 31 березня, тож, будь ласка, перейдіть на нову версію.</i></span>"
   ]
  },
  {
   "id": "tr9",
   "type": "content",
   "reveal": true,
   "family": "sight",
   "kicker": "Between two languages · Email B in Ukrainian · 1/2 · One student per line",
   "title": "Translate it aloud",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">1. We’re writing to let you know about a change.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">→ <i>Пишемо, щоб повідомити вам про зміну.</i></span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">2. Starting January 1 — six months from today — large apps will need a paid plan.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">→ <i>З 1 січня, тобто через шість місяців, великим застосункам знадобиться платний тариф.</i></span>"
   ]
  },
  {
   "id": "tr9b",
   "type": "content",
   "reveal": true,
   "family": "sight",
   "kicker": "Between two languages · Email B in Ukrainian · 2/2 · One student per line",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">3. We understand this may be difficult, so free access will continue until then.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">→ <i>Розуміємо, що це може бути складно, тож безкоштовний доступ діятиме до того часу.</i></span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">4. Thank you for your patience.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\">→ <i>Дякуємо за терпіння.</i></span>"
   ]
  },
  {
   "id": "kt1",
   "type": "gap",
   "family": "transform",
   "kicker": "Same meaning, new words · 1/5",
   "needs": [
    "rule: should have · could have · didn’t have to"
   ],
   "instruction": "Use the word in CAPITALS. Write 2–4 words. Example: “Maybe he paid.” MIGHT → He ___ paid. → might have",
   "prompt": "“It was a mistake not to back up my photos.” <b>SHOULD</b><br>I ___ up my photos.",
   "placeholder": "2–4 words"
  },
  {
   "id": "kt2",
   "type": "gap",
   "family": "transform",
   "kicker": "Same meaning, new words · 2/5",
   "needs": [
    "rule: reported speech"
   ],
   "instruction": "Use the word in CAPITALS. Write 2–4 words. Example: “Maybe he paid.” MIGHT → He ___ paid. → might have",
   "prompt": "Reddit said: “We will charge for the API.” <b>ANNOUNCED</b><br>Reddit ___ charge for the API.",
   "placeholder": "2–4 words"
  },
  {
   "id": "kt3",
   "type": "gap",
   "family": "transform",
   "kicker": "Same meaning, new words · 3/5",
   "needs": [
    "rule: as long as · provided that · unless"
   ],
   "instruction": "Use the word in CAPITALS. Write 2–4 words. Example: “Maybe he paid.” MIGHT → He ___ paid. → might have",
   "prompt": "“If you don’t upgrade, your app keeps version 1.” <b>UNLESS</b><br>Your app keeps version 1 ___ upgrade.",
   "placeholder": "2–4 words"
  },
  {
   "id": "ktm2",
   "type": "mcq",
   "family": "rightwrong",
   "kicker": "Same meaning · Right or wrong?",
   "needs": [
    "to phase out",
    "rule: will be + -ing · will have + V3"
   ],
   "prompt": "“We will phase out version 1 until March 31.”",
   "options": [
    "✅ right",
    "❌ wrong"
   ]
  },
  {
   "id": "kt4",
   "type": "gap",
   "family": "transform",
   "kicker": "Same meaning, new words · 4/5",
   "needs": [
    "rule: number + noun before a noun"
   ],
   "instruction": "Use the word in CAPITALS. Write 2–4 words. Example: “Maybe he paid.” MIGHT → He ___ paid. → might have",
   "prompt": "“Developers got only thirty days to prepare.” <b>NOTICE</b><br>Developers got only ___ .",
   "placeholder": "2–4 words"
  },
  {
   "id": "kt5",
   "type": "gap",
   "family": "transform",
   "kicker": "Same meaning, new words · 5/5",
   "needs": [
    "rule: must have · might have · can’t have"
   ],
   "instruction": "Use the word in CAPITALS. Write 2–4 words. Example: “Maybe he paid.” MIGHT → He ___ paid. → might have",
   "prompt": "“I’m almost sure the gym raised its prices.” <b>MUST</b><br>The gym ___ its prices.",
   "placeholder": "2–4 words"
  },
  {
   "id": "k0",
   "type": "end",
   "kicker": "Retell the text",
   "title": "The short version",
   "text": "Read it once, then retell it from key words"
  },
  {
   "id": "k1",
   "type": "content",
   "kicker": "Retell the text · The short version",
   "items": [
    "<span style=\"display:block;font-size:17px;line-height:1.48\">Apps like Apollo get their data from other companies through an API. An API is a promise: what you may ask for and what you will get. In April 2023, Reddit said it would charge for its API. With a bill of 20 million dollars a year, on June 29 Apollo was about to shut down. When Stripe makes a breaking change, it releases a new version, and old apps don’t have to move. Good API teams announce changes in advance and keep a changelog.</span>"
   ]
  },
  {
   "id": "k2",
   "type": "content",
   "reveal": true,
   "family": "retell-cue",
   "kicker": "Retell the text · 1/3 · One student per line",
   "title": "Lines 1–2",
   "items": [
    "<span style=\"display:block;font-size:18px;line-height:1.45\"><b>1.</b> apps / Apollo / get / data / other companies / API</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>Apps like Apollo get their data from other companies through an API.</i></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\"><b>2.</b> API / promise / what / ask for / what / get</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>An API is a promise: what you may ask for and what you will get.</i></span>"
   ]
  },
  {
   "id": "k3",
   "type": "content",
   "reveal": true,
   "family": "retell-cue",
   "kicker": "Retell the text · 2/3 · One student per line",
   "title": "Lines 3–4",
   "items": [
    "<span style=\"display:block;font-size:18px;line-height:1.45\"><b>3.</b> April 2023 / Reddit / say / charge / API</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>In April 2023, Reddit said it would charge for its API.</i></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\"><b>4.</b> bill / 20 million / June 29 / Apollo / about / shut down</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>With a bill of 20 million dollars a year, on June 29 Apollo was about to shut down.</i></span>"
   ]
  },
  {
   "id": "k4",
   "type": "content",
   "reveal": true,
   "family": "retell-cue",
   "kicker": "Retell the text · 3/3 · One student per line",
   "title": "Lines 5–6",
   "items": [
    "<span style=\"display:block;font-size:18px;line-height:1.45\"><b>5.</b> Stripe / breaking change / new version / old apps / not have to / move</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>When Stripe makes a breaking change, it releases a new version, and old apps don’t have to move.</i></span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\"><b>6.</b> good teams / announce / in advance / changelog</span>",
    "<span style=\"display:block;font-size:18px;line-height:1.45\">→ <i>Good API teams announce changes in advance and keep a changelog.</i></span>"
   ]
  },
  {
   "id": "x0",
   "type": "end",
   "kicker": "Final task",
   "title": "Pass the announcement",
   "text": "One announcement, six students, one sentence each"
  },
  {
   "id": "x1",
   "type": "content",
   "reveal": true,
   "kicker": "Final task · How it works",
   "title": "Six sentences, six students",
   "format": "brief",
   "items": [
    "<span style=\"display:block;font-size:18px;line-height:1.45\">Read the card. Student 1 says sentence 1, student 2 adds sentence 2, and so on.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\"><b>1.</b> We’re writing to let you know that …<br><b>2.</b> … is due to / is set to …<br><b>3.</b> Starting …, we will be + -ing …</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.45;background:var(--accent-soft);border-radius:10px;padding:5px 10px\"><b>4.</b> By …, … will have + V3 …<br><b>5.</b> Please note that … (as long as / unless …) / We understand this may …<br><b>6.</b> Thank you for your patience.</span>"
   ]
  },
  {
   "id": "x2",
   "type": "content",
   "reveal": true,
   "kicker": "Final task · Example",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Example · A music app</span>new version: May 1 · offline listening: paid plan only · old version: sunset May 31 · playlists stay free</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\"><b>1.</b> We’re writing to let you know about our new app. <b>2.</b> Version 2 is due to launch on May 1. <b>3.</b> Starting May 1, we will be offering offline listening on the paid plan only.</span>",
    "<span style=\"display:block;font-size:17px;line-height:1.48\"><b>4.</b> By June 1, we will have switched off the old version. <b>5.</b> Please note that your playlists stay free. <b>6.</b> Thank you for your patience.</span>"
   ]
  },
  {
   "id": "x3",
   "type": "content",
   "kicker": "Final task · Card A",
   "title": "🎓 The university schedule app",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Card A</span>new app: February 1 · log in only with your university email · old app: sunset February 28 · the schedule stays free · turn on notifications for room changes</span>"
   ]
  },
  {
   "id": "x4",
   "type": "content",
   "kicker": "Final task · Card B",
   "title": "🏋️ The gym",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Card B</span>a price hike: March 1, 500 → 600 hryvnias a month · current members pay the old price until June · new booking app: March 1 · old paper cards: sunset April 30</span>"
   ]
  },
  {
   "id": "x5",
   "type": "content",
   "kicker": "Final task · Card C",
   "title": "🚌 The city bus app",
   "items": [
    "<span style=\"display:block;border:1px solid var(--line);background:var(--surface-2);border-radius:12px;padding:8px 11px;font-size:16px;line-height:1.45\"><span style=\"display:block;font-size:13px;color:var(--ink-2);margin-bottom:3px\">Card C</span>new route map: Monday · the stop “Market” closes: June 1 · a new stop “Park”, 200 m away · tickets in the app: the same price · paper tickets: phased out by July 1</span>"
   ]
  },
  {
   "id": "end",
   "type": "end",
   "kicker": "Unit 5 · APIs: Contracts Between Systems",
   "title": "An API is a promise.",
   "text": "Keep it, and announce changes well."
  }
 ]
};
