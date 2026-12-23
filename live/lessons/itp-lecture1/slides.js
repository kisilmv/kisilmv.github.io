/* Лекція 1 (ІТ у перекладі) · публічна частина (бачать студенти). Нотатки й ключі — у teacher.js (не публікується). */
window.LESSON = {
 "id": "itp-lecture1",
 "title": "Lecture 1 · Translation Technologies: How a CAT Tool Works",
 "audience": "Філологія (переклад) · 4th year, semester 8 · B2 · Information Technologies in Translation · lecture, group",
 "concept": "Без окремого задуму (рішення Миколи для лекцій): слайди йдуть за текстом Лекції 1 — п’ять питань, підсумок, ключові терміни; між ними швидкі перевірки. Крізь усю лекцію проходить речення про насос.",
 "parts": {
  "gate valve": [
   "valve"
  ],
  "ball valve": [
   "valve"
  ],
  "computer-assisted translation": [],
  "CAT tool": [
   "computer-assisted translation"
  ],
  "machine translation": [],
  "large language model": [],
  "file filter": [],
  "bilingual editor": [],
  "translation memory": [],
  "exact match": [],
  "fuzzy match": [],
  "match statistics": [],
  "concordance search": [],
  "desktop CAT tool": [
   "CAT tool"
  ],
  "cloud CAT tool": [
   "CAT tool"
  ],
  "automatic QA check": [],
  "bilingual review": []
 },
 "noTr": [],
 "slides": [
  {
   "id": "s01",
   "type": "title",
   "kicker": "Lecture 1",
   "title": "Translation Technologies: How a CAT Tool Works",
   "subtitle": "Технології в перекладацькій діяльності. Архітектура CAT-системи"
  },
  {
   "id": "s02",
   "type": "content",
   "kicker": "Introduction",
   "title": "After this lecture you can",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">say where a suggestion on your screen <b>came from</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">follow a document <b>through</b> a CAT tool</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">choose: memory, search or glossary</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">choose: which <b>file</b> to send to a colleague</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">choose <b>where</b> to work, and <b>check</b> before you send</span>"
   ]
  },
  {
   "id": "s03",
   "type": "content",
   "kicker": "Introduction",
   "title": "A new edition",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A client sends a <b>new edition</b> of a safety instruction for a pumping station.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">You translated the old edition last year.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The client asks: “Keep your old words where the English has <b>not</b> changed.”</span>"
   ]
  },
  {
   "id": "s04",
   "type": "content",
   "kicker": "Introduction",
   "title": "How much can you keep?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OLD</span>The pump must be restarted after the inspection.<br><i>Після огляду насос необхідно знову ввімкнути.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NEW</span>The pump must <b>not</b> be restarted after the inspection.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">How much of the old translation can you keep?</span>"
   ]
  },
  {
   "id": "s05",
   "type": "content",
   "kicker": "Introduction",
   "title": "One English word, two Ukrainian words",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Після огляду насос <b>заборонено</b> знову <b>вмикати</b>.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Old</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">New</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">необхідно</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>заборонено</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">ввімкнути</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>вмикати</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Most of the language stays.<br>The instruction is <b>the opposite</b>.</span>"
   ]
  },
  {
   "id": "s06",
   "type": "content",
   "kicker": "Introduction",
   "title": "Documents that keep changing",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Manuals, reports, safety rules: new editions again and again.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>valve</b> <span class=\"muted\">/vælv/</span><br>запірний пристрій (засувка, кран)<br><i>opens and closes a pipe</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>gate valve</b> <span class=\"muted\">/ˈɡeɪt ˌvælv/</span><br>засувка<br><i>a valve with a flat plate, like a small gate</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>засувка</b> today → <b>засувка</b> in every edition.<br>Another word = another valve?</span>"
   ]
  },
  {
   "id": "s07",
   "type": "content",
   "kicker": "Introduction",
   "title": "Why Ukraine needs it",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2011:</b> Ukraine becomes a full member of the <b>Energy Community</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Its members use the energy rules of the European Union.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">So energy texts keep coming, and many are <b>close relatives</b> of texts already translated.</span>"
   ]
  },
  {
   "id": "s08",
   "type": "content",
   "kicker": "Introduction",
   "title": "The real question",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Not only: “How do I translate this sentence?”</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">How do I <b>find, reuse and check</b> what has already been decided, and not miss the <b>one word</b> that changed?</span>"
   ]
  },
  {
   "id": "s09",
   "type": "content",
   "kicker": "Introduction",
   "title": "Five questions",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> A computer that translates, or a computer that remembers?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> What happens to a document inside a CAT tool?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> What can an earlier translation tell me?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> How do two finished documents become a resource?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>5</b> Where may I work, and is the translation ready?</span>"
   ]
  },
  {
   "id": "q1",
   "type": "end",
   "kicker": "Question One",
   "title": "A computer that translates, or a computer that remembers?"
  },
  {
   "id": "s10",
   "type": "content",
   "kicker": "Question One",
   "title": "The machine that translated the weather",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Canada:</b> every forecast must appear in English <b>and</b> French, and fast.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Tomorrow’s forecast is worthless the day after tomorrow.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>METEO</b>, a translation program, did the job from the late 1970s to 2001.</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Your opinion",
   "id": "p1",
   "poll": true,
   "prompt": "METEO worked well for about 20 years. <b>Why?</b>",
   "options": [
    "It understood the weather",
    "The texts were simple and always similar",
    "People corrected every word"
   ],
   "family": "bet"
  },
  {
   "id": "s11",
   "type": "content",
   "kicker": "Question One",
   "title": "The best text for a machine",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><i>Cloudy, a chance of showers, wind from the west at 20 km/h, low minus five.</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Narrow:</b> one small topic.<br><b>Repetitive:</b> the same phrases every day.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">METEO did not understand the weather. The texts were <b>easy to predict</b>.</span>"
   ]
  },
  {
   "id": "s12",
   "type": "content",
   "kicker": "Question One",
   "title": "A forecast and a safety instruction",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Forecast</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Safety instruction</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">fixed phrases</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">fixed terms and phrases</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">lives for <b>a day</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">lives for <b>years</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">no old editions</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">must agree with its <b>old editions</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">For such texts a second idea was even more useful.</span>"
   ]
  },
  {
   "id": "s13",
   "type": "content",
   "kicker": "Question One",
   "title": "1978: a computer that remembers",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Peter Arthern</b>, translator for the European Communities</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The problem: people translate passages that were <b>already translated</b> last year.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">His idea: <b>store</b> the old texts with their translations and let the translator <b>search</b> them.</span>"
   ]
  },
  {
   "id": "s14",
   "type": "content",
   "kicker": "Question One",
   "title": "1980: a helper for the translator",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Martin Kay</b>, computer scientist</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Do not wait for a machine that translates everything. Give the translator <b>a helper</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The machine does the simple work.<br><b>The translator stays in charge.</b></span>"
   ]
  },
  {
   "id": "s15",
   "type": "content",
   "kicker": "Question One",
   "title": "Two big ideas",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>a computer that <b>translates</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>a computer that <b>remembers</b> and helps a person translate</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The second one reached translators first: <b>Trados</b>, early 1990s.</span>"
   ]
  },
  {
   "id": "s16",
   "type": "content",
   "kicker": "Question One",
   "title": "The second idea has a name",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>computer-assisted translation</b> <span class=\"muted\">/kəmˌpjuːtər əˌsɪstɪd trænzˈleɪʃn/</span><br>автоматизований переклад (CAT)<br><i>a person translates, a program helps</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>CAT tool</b> <span class=\"muted\">/ˈkæt tuːl/</span><br>CAT-система<br><i>one program with the document, the editor, the stored translations and the terms</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>OmegaT</b>: a free CAT tool, since 2000</span>"
   ],
   "teaches": [
    "concept: CAT"
   ]
  },
  {
   "id": "s17",
   "type": "content",
   "kicker": "Question One",
   "title": "The first idea has a name too",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>machine translation</b> <span class=\"muted\">/məˌʃiːn trænzˈleɪʃn/</span><br>машинний переклад (MT)<br><i>a computer writes the translation</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RULES</span>Early systems followed rules: <b>this</b> pattern in English → <b>that</b> pattern in the other language.</span>"
   ],
   "teaches": [
    "concept: MT"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t1",
   "needs": [],
   "prompt": "“After the inspection, the pump <b>must not only</b> be restarted <b>but also</b> checked.”<br>Is it forbidden to restart the pump?",
   "options": [
    "Yes: “must not” forbids it",
    "No: restart it and check it",
    "The sentence does not say"
   ],
   "family": "scenario"
  },
  {
   "id": "s18",
   "type": "content",
   "kicker": "Question One",
   "title": "Rules have a limit",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RULE</span>“must not” → заборонено</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">must <b>not only</b> be restarted <b>but also</b> checked → <span style=\"color:var(--no)\">✗ заборонено</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Thousands of cases, and every new rule can break an old one.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">That is one reason why rules worked best in <b>narrow</b> fields.</span>"
   ]
  },
  {
   "id": "s19",
   "type": "content",
   "kicker": "Question One",
   "title": "From phrases to whole sentences",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Year</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What happened</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">2006</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Google Translate</b>: learns from old translations, works in small pieces; clumsy</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">2016</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Google: a <b>neural</b> system, whole sentences at once</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">2017</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>DeepL</b>: its own neural system</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The text became <b>fluent</b>.<br>Good, but dangerous: errors are harder to see.</span>"
   ]
  },
  {
   "id": "s20",
   "type": "content",
   "kicker": "Question One",
   "title": "November 30, 2022: ChatGPT",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>large language model</b> <span class=\"muted\">/ˌlɑːrdʒ ˈlæŋɡwɪdʒ ˌmɑːdl/</span><br>велика мовна модель (LLM)<br><i>learned from a huge amount of text; does what you ask</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Name</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What it is</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">machine translation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>task</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">large language model</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>kind of program</b>: it can do this task and many others</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">DeepL: a translation. ChatGPT: a translation <b>and</b> an explanation, if you ask.</span>"
   ],
   "teaches": [
    "concept: LLM"
   ]
  },
  {
   "id": "m0",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "computer-assisted translation",
    "machine translation",
    "large language model"
   ],
   "prompt": "What is at work here? One is extra.",
   "left": [
    "the forecast goes out, no human touches it",
    "you accept or reject each suggestion",
    "“Explain why you chose this word”"
   ],
   "right": [
    "large language model",
    "computer-assisted translation",
    "online dictionary",
    "machine translation"
   ],
   "family": "scenario"
  },
  {
   "id": "s21",
   "type": "content",
   "kicker": "Question One",
   "title": "Two roads to one screen",
   "items": [
    "<svg viewBox=\"0 0 300 122\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Two roads to one screen: a stored translation is retrieved, a new one is generated\"><defs><marker id=\"i1a\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"2\" y=\"4\" width=\"128\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"66\" y=\"23\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">memory</text><text x=\"66\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">an earlier pair</text><rect x=\"170\" y=\"4\" width=\"128\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"234\" y=\"23\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">machine</text><text x=\"234\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">a new sentence</text><rect x=\"62\" y=\"82\" width=\"176\" height=\"36\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"105\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">your screen</text><path d=\"M66 50 V66 H110 V80\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i1a)\"/><path d=\"M226 50 V66 H190 V80\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i1a)\"/><g font-size=\"13\" fill=\"var(--accent)\" font-weight=\"700\"><text x=\"4\" y=\"66\">retrieved</text><text x=\"299\" y=\"66\" text-anchor=\"end\">generated</text></g></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Retrieved:</b> found in the memory. Someone translated it earlier.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Generated:</b> produced a second ago. No one has seen it before.</span>"
   ],
   "teaches": [
    "concept: retrieved and generated"
   ]
  },
  {
   "id": "s22",
   "type": "content",
   "kicker": "Question One",
   "title": "“Would you use this sentence?”",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FOUND</span>“It is in the edition the client approved last spring.”<br><i>I can open the document and look.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NEW</span>“The machine produced it today.”<br><i>There is no earlier decision behind it.</i></span>"
   ]
  },
  {
   "id": "s23",
   "type": "content",
   "kicker": "Question One",
   "title": "The test",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>Does a <b>stored earlier pair</b> (English + Ukrainian) stand behind the sentence?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Yes</b> → it was <b>retrieved</b>.<br>Can I open the document? Who approved it?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>No</b> → it was <b>generated</b>: a new candidate.</span>"
   ],
   "teaches": [
    "concept: the test"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t2",
   "needs": [
    "large language model",
    "concept: the test",
    "concept: retrieved and generated"
   ],
   "prompt": "Which sentence was <b>retrieved</b>?",
   "options": [
    "DeepL wrote it a second ago",
    "A large language model wrote it with all the client’s terms",
    "It is in last year’s approved edition"
   ],
   "family": "label"
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t3",
   "needs": [],
   "prompt": "The pump <b>must not</b> be restarted after the inspection.<br>Which translation is <b>wrong</b>?",
   "options": [
    "Після огляду насос не можна знову вмикати.",
    "Після огляду насос не обов’язково знову вмикати.",
    "Після огляду насос заборонено знову вмикати."
   ],
   "family": "post-edit"
  },
  {
   "id": "s24",
   "type": "content",
   "kicker": "Question One",
   "title": "Fluent and wrong",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The reader…</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ must not do it</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">заборонено</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ may do it or not</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">не обов’язково</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Both sentences are good Ukrainian.<br>Only <b>today’s English</b> shows which one is right.</span>"
   ]
  },
  {
   "id": "s25",
   "type": "content",
   "kicker": "Question One",
   "title": "When the machine explains",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“The original describes an <b>optional</b> action.”<br>→ Look at the English: <b>must not</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“This is <b>standard</b> industry wording.”<br>→ In which document?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">If you cannot open it and check it, it is only <b>words</b>.</span>"
   ]
  },
  {
   "id": "s26",
   "type": "content",
   "kicker": "Question One · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">A CAT tool brings two ideas together: a computer that <b>remembers</b> and a computer that <b>translates</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Ask how each suggestion reached you: <b>retrieved</b> or <b>generated</b>?</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">And always read <b>today’s source</b>.</span>"
   ]
  },
  {
   "id": "y1q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Автоматизований переклад — не те саме, що машинний: рішення ухвалює людина.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Велика мовна модель може не лише перекласти речення, а й пояснити свій переклад.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Перше речення CAT-система знайшла в пам’яті, а друге щойно згенерувала машина.</span>"
   ],
   "family": "translate",
   "needs": [
    "computer-assisted translation",
    "machine translation",
    "large language model",
    "CAT tool"
   ]
  },
  {
   "id": "y1a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> <b>Computer-assisted translation</b> is not the same as <b>machine translation</b>: a person makes the decisions.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> A <b>large language model</b> can not only translate a sentence but also explain its translation.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> The <b>CAT tool</b> retrieved the first sentence from the memory; the second one has just been generated by a machine.</span>"
   ],
   "family": "translate",
   "needs": [
    "computer-assisted translation",
    "machine translation",
    "large language model",
    "CAT tool"
   ]
  },
  {
   "id": "q2",
   "type": "end",
   "kicker": "Question Two",
   "title": "What happens to a document inside a CAT tool?"
  },
  {
   "id": "s27",
   "type": "content",
   "kicker": "Question Two",
   "title": "A page and its pieces",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>A whole page:</b> a title, headings, a table, a note in <b>bold</b>. You see at once what is important.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>The same words on small pieces of paper:</b> every piece is correct, but the page is lost.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A document is <b>more</b> than its sentences.</span>"
   ]
  },
  {
   "id": "s28",
   "type": "content",
   "kicker": "Question Two",
   "title": "The route of a document",
   "items": [
    "<svg viewBox=\"0 0 300 166\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"The route: file, file filter, segments, editor, QA check, export\"><defs><marker id=\"i1b\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"2\" y=\"6\" width=\"84\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"44\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 file</text><text x=\"44\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">original</text><rect x=\"108\" y=\"6\" width=\"84\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">2 filter</text><text x=\"150\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">text / layout</text><rect x=\"214\" y=\"6\" width=\"84\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"256\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3 segments</text><text x=\"256\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">units</text><rect x=\"214\" y=\"108\" width=\"84\" height=\"46\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"256\" y=\"128\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">4 editor</text><text x=\"256\" y=\"145\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">you translate</text><rect x=\"108\" y=\"108\" width=\"84\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">5 check</text><text x=\"150\" y=\"145\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">problems</text><rect x=\"2\" y=\"108\" width=\"84\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"44\" y=\"128\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">6 export</text><text x=\"44\" y=\"145\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">new file</text><path d=\"M88 29 H105\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i1b)\"/><path d=\"M194 29 H211\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i1b)\"/><path d=\"M256 54 V104\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i1b)\"/><path d=\"M212 131 H195\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i1b)\"/><path d=\"M106 131 H89\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i1b)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A CAT tool cuts a document into pieces and then puts it <b>back together</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">At every stop: what goes in, what happens, what comes out?</span>"
   ],
   "teaches": [
    "concept: the route"
   ]
  },
  {
   "id": "s29",
   "type": "content",
   "kicker": "Question Two · Stops 1–2",
   "title": "The file filter",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>file filter</b> <span class=\"muted\">/ˈfaɪl ˌfɪltər/</span><br>фільтр файлів<br><i>separates the text from the layout</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The <b>text</b> goes to the translator. The <b>layout</b> (tables, fonts, bold) is kept for later.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ It cannot read words inside a <b>photo</b> or a <b>scan</b>.</span></span>"
   ]
  },
  {
   "id": "s30",
   "type": "content",
   "kicker": "Question Two · Stop 3",
   "title": "Segments",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>segmentation</b> <span class=\"muted\">/ˌseɡmenˈteɪʃn/</span><br>сегментація<br><i>the program divides the text into segments</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A <b>segment</b> is one unit: a sentence, a heading, a table cell.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SIMPLE RULE</span>period + space = end of the segment <span class=\"muted\">BrE: full stop</span></span>"
   ],
   "teaches": [
    "concept: segmentation rule"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t4",
   "needs": [
    "concept: segmentation rule"
   ],
   "prompt": "“<b>Max. pressure 6 bar. Do not exceed.</b>”<br>The rule: period + space = the end. How many segments?",
   "options": [
    "One",
    "Two",
    "Three"
   ],
   "family": "numbers"
  },
  {
   "id": "s31",
   "type": "content",
   "kicker": "Question Two · Stop 3",
   "title": "A broken segment",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Max.</span> is alone: hard to translate, useless later.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FIX</span>Add an exception for <b>max., min., approx.</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WHEN</span><b>Before</b> you start: new rules change the segments.</span>"
   ]
  },
  {
   "id": "s32",
   "type": "content",
   "kicker": "Question Two · Stop 3",
   "title": "What is “it”?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The pump was inspected on Monday. | <b>It</b> must remain off.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The second segment does not say what <b>it</b> is. The first one does.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Насос має залишатися вимкненим.</span></span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t5",
   "needs": [],
   "prompt": "The <b>heating system</b> was inspected on Monday. | <b>It must remain off.</b><br>Translate the second sentence.",
   "options": [
    "Має залишатися вимкненим.",
    "Має залишатися вимкненою.",
    "Мають залишатися вимкненими."
   ],
   "family": "form"
  },
  {
   "id": "s33",
   "type": "content",
   "kicker": "Question Two · Stop 3",
   "title": "Read across the border",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Before</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">It must remain off</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">pump</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">вимкнен<b>им</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">heating system</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">вимкнен<b>ою</b></td></tr></table>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Translate in segments, but <b>read across</b> their borders.</span>"
   ]
  },
  {
   "id": "s35",
   "type": "content",
   "kicker": "Question Two · Stop 4",
   "title": "The OmegaT window",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>bilingual editor</b> <span class=\"muted\">/ˌbaɪˌlɪŋɡwəl ˈedɪtər/</span><br>двомовний редактор<br><i>shows a source segment with a field for your translation</i></span>",
    "<svg viewBox=\"0 0 300 172\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"The OmegaT window: Editor on the left, Fuzzy Matches and Glossary on the right\"><rect x=\"1\" y=\"1\" width=\"298\" height=\"170\" rx=\"10\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><g fill=\"var(--surface)\" stroke=\"var(--accent)\"><rect x=\"8\" y=\"8\" width=\"150\" height=\"156\" rx=\"7\"/><rect x=\"164\" y=\"8\" width=\"128\" height=\"86\" rx=\"7\"/><rect x=\"164\" y=\"100\" width=\"128\" height=\"64\" rx=\"7\"/></g><g font-size=\"14\" font-weight=\"700\" fill=\"var(--accent)\"><text x=\"16\" y=\"27\">Editor</text><text x=\"172\" y=\"27\">Fuzzy Matches</text><text x=\"172\" y=\"119\">Glossary</text></g><g font-size=\"13\" fill=\"var(--ink)\"><text x=\"16\" y=\"52\">The pump must not</text><text x=\"16\" y=\"68\">be restarted…</text><text x=\"172\" y=\"50\">The pump must</text><text x=\"172\" y=\"66\">be restarted…</text><text x=\"172\" y=\"84\" fill=\"var(--ink-2)\">90%</text><text x=\"172\" y=\"138\">pump = насос</text><text x=\"172\" y=\"155\">inspection = огляд</text></g><rect x=\"14\" y=\"82\" width=\"138\" height=\"42\" rx=\"5\" fill=\"var(--accent-soft)\"/><g font-size=\"13\" fill=\"var(--ink)\"><text x=\"20\" y=\"100\">Насос заборонено</text><text x=\"20\" y=\"116\">знову вмикати…</text></g><text x=\"16\" y=\"146\" font-size=\"13\" fill=\"var(--ink-2)\">you decide here</text></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>MateCat</b>, in a browser: suggestions appear under the segment.</span>"
   ]
  },
  {
   "id": "s36",
   "type": "content",
   "kicker": "Question Two · Stop 4",
   "title": "Suggestions are not your text",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Suggestions live in <b>their own</b> panes.<br>Your translation lives in the <b>editor</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">It becomes your text when you <b>accept</b> it.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CHECK</span>the settings: some tools put the best suggestion into your text <b>for you</b>.</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "p2",
   "needs": [],
   "prompt": "The <b>cover</b> was removed.<br><span class=\"muted\" style=\"font-size:17px\">cover = кришка (a lid) or кожух (a protective case)</span><br>You: <b>Кришку</b> зняли.<br>The pane: <b>Кожух</b> зняли.<br>Change your word?",
   "options": [
    "Yes: the program knows better",
    "First find out which part it is",
    "No: never change your own word"
   ],
   "family": "scenario"
  },
  {
   "id": "s37",
   "type": "content",
   "kicker": "Question Two · Stop 4",
   "title": "Кришка or кожух?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The editor shows a <b>choice</b>. It does not know the answer.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Where to look: the <b>drawing</b>, the <b>heading</b>, the <b>list of parts</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A guess from the program is still <b>a guess</b>.</span>"
   ]
  },
  {
   "id": "s38",
   "type": "content",
   "kicker": "Question Two · Stop 4",
   "title": "Tags",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>tag</b> <span class=\"muted\">/tæɡ/</span><br>тег<br><i>a marker in the text that stands for formatting</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">In the document: must <b>not</b> be restarted</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">In the editor: must <span style=\"background:var(--accent-soft);border:1px solid var(--accent);border-radius:6px;padding:0 5px;font-size:.85em\">b1</span>not<span style=\"background:var(--accent-soft);border:1px solid var(--accent);border-radius:6px;padding:0 5px;font-size:.85em\">/b1</span> be restarted</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">One tag: “bold <b>starts</b> here”. Its partner: “bold <b>ends</b> here”.</span>"
   ],
   "teaches": [
    "concept: tags"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t6",
   "needs": [
    "tag",
    "concept: tags"
   ],
   "prompt": "The pump must <span style=\"background:var(--accent-soft);border:1px solid var(--accent);border-radius:6px;padding:0 5px;font-size:.85em\">b</span>not<span style=\"background:var(--accent-soft);border:1px solid var(--accent);border-radius:6px;padding:0 5px;font-size:.85em\">/b</span> be restarted.<br>Where do the tags go in Ukrainian?<br><b>Насос заборонено знову вмикати.</b>",
   "options": [
    "around <b>насос</b>",
    "around <b>знову</b>",
    "around <b>заборонено</b>"
   ],
   "family": "transform"
  },
  {
   "id": "s39",
   "type": "content",
   "kicker": "Question Two · Stop 4",
   "title": "Bold on the wrong word",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Насос <b>заборонено</b> знову вмикати.</span><br><span class=\"muted\">what the reader must not do</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ <b>Насос</b> заборонено знову вмикати.</span><br><span class=\"muted\">which machine: the pump, not something else</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">All tags are there, all words are correct, and the <b>stress</b> is wrong.</span>"
   ]
  },
  {
   "id": "s40",
   "type": "content",
   "kicker": "Question Two · Stops 5–6",
   "title": "Two ways out",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A <b>check</b> looks for some problems: for example, a lost tag.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Export:</b> the program builds the finished file.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">For whom</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the bilingual <b>project</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a colleague who edits</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the Ukrainian <b>document</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the engineer who reads</td></tr></table>"
   ]
  },
  {
   "id": "s41",
   "type": "content",
   "kicker": "Question Two · Stop 6",
   "title": "The client calls",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“Does the note under Table 2 still <b>fit on the page</b>?”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ “Every segment is translated.”</span><br>True, but it is not an answer.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Export the document, <b>open it</b> and look.</span></span>"
   ]
  },
  {
   "id": "m1",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "file filter",
    "segmentation",
    "bilingual editor",
    "tag"
   ],
   "prompt": "At which stop does the problem arise? One is extra.",
   "left": [
    "“Max.” stands alone",
    "the scanned page has no text",
    "bold sits on the wrong word",
    "the table no longer fits"
   ],
   "right": [
    "bilingual editor",
    "exported file",
    "segmen­tation",
    "machine translation",
    "file filter"
   ],
   "family": "cause"
  },
  {
   "id": "s42",
   "type": "content",
   "kicker": "Question Two · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">A CAT tool cuts a document into <b>segments</b> and then <b>rebuilds</b> it.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Read across the borders of segments.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Check the <b>exported file</b>, not only the editor.</span>"
   ]
  },
  {
   "id": "y2q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Фільтр файлів відокремлює текст від оформлення.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Якщо сегментація хибна, додайте виняток ще до початку роботи.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Рішення ухвалюють у двомовному редакторі, а не в панелі з підказками.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Тег на місці, але жирним виділено не те слово.</span>"
   ],
   "family": "translate",
   "needs": [
    "file filter",
    "segmentation",
    "bilingual editor",
    "tag"
   ]
  },
  {
   "id": "y2a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> The <b>file filter</b> separates the text from the layout.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> If the <b>segmentation</b> is wrong, add an exception before you start work.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Decisions are made in the <b>bilingual editor</b>, not in the pane with suggestions.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> The <b>tag</b> is there, but the wrong word is in bold.</span>"
   ],
   "family": "translate",
   "needs": [
    "file filter",
    "segmentation",
    "bilingual editor",
    "tag"
   ]
  },
  {
   "id": "q3",
   "type": "end",
   "kicker": "Question Three",
   "title": "What can an earlier translation tell me about this sentence?"
  },
  {
   "type": "mcq",
   "kicker": "Your opinion",
   "id": "p3",
   "poll": true,
   "prompt": "A manual has 400 sentences. The client pays <b>less</b> for some of them. Why?",
   "options": [
    "They are short",
    "They were translated before",
    "They are not important"
   ],
   "family": "bet"
  },
  {
   "id": "s43",
   "type": "content",
   "kicker": "Question Three",
   "title": "How much is already familiar?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">A new edition: 400 sentences</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">not changed</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">most</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a little different</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">some</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">completely new</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a few</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The CAT tool counts this <b>before</b> anyone translates.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The number shapes the <b>deadline</b> and often the <b>price</b>.</span>"
   ]
  },
  {
   "id": "s44",
   "type": "content",
   "kicker": "Question Three",
   "title": "Translation memory",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>translation memory</b> <span class=\"muted\">/trænzˈleɪʃn ˌmeməri/</span><br>пам’ять перекладів (TM)<br><i>a database of old segments with their translations</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">The pump must be restarted…</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">…насос необхідно знову ввімкнути.</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">It <b>keeps</b> the words. It does <b>not approve</b> them.</span>"
   ],
   "teaches": [
    "concept: translation memory"
   ]
  },
  {
   "id": "s45",
   "type": "content",
   "kicker": "Question Three",
   "title": "Exact match",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>exact match</b> <span class=\"muted\">/ɪɡˌzækt ˈmætʃ/</span><br>точний збіг<br><i>the old English = the new English, every word and comma</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Inspection report = Inspection report<br>→ Звіт про огляд</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Probably ready for reuse. Probably, but <b>not certainly</b>.</span>"
   ],
   "teaches": [
    "concept: exact match"
   ]
  },
  {
   "id": "s46",
   "type": "content",
   "kicker": "Question Three",
   "title": "Exact, but wrong",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A gas company program. The word: <b>Open</b></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Where</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">on a <b>button</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Відкрити</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a repair <b>request</b> that is not finished</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Відкрита</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The same English, different Ukrainian. Look at the <b>heading</b>.</span>"
   ]
  },
  {
   "id": "s47",
   "type": "content",
   "kicker": "Question Three",
   "title": "Fuzzy match",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>fuzzy match</b> <span class=\"muted\">/ˌfʌzi ˈmætʃ/</span><br>нечіткий збіг<br><i>the old English is similar to the new one, not the same</i></span>",
    "<svg viewBox=\"0 0 300 112\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"The percentage compares the new English with the old English, not with the Ukrainian\"><defs><marker id=\"i1c\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"4\" y=\"6\" width=\"124\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"66\" y=\"31\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">new English</text><rect x=\"172\" y=\"6\" width=\"124\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"234\" y=\"31\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">old English</text><rect x=\"172\" y=\"68\" width=\"124\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"234\" y=\"93\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">old Ukrainian</text><line x1=\"130\" y1=\"26\" x2=\"170\" y2=\"26\" stroke=\"var(--accent)\" stroke-width=\"3\"/><text x=\"150\" y=\"19\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--accent)\">90%</text><line x1=\"234\" y1=\"48\" x2=\"234\" y2=\"66\" stroke=\"var(--ink-2)\" stroke-width=\"2\"/><path d=\"M84 48 C90 84 130 88 168 88\" fill=\"none\" stroke=\"var(--no)\" stroke-width=\"2.4\" stroke-dasharray=\"4 5\"/><text x=\"68\" y=\"100\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--no)\">not checked!</text></svg>"
   ],
   "teaches": [
    "concept: fuzzy match"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t8",
   "needs": [
    "fuzzy match",
    "concept: fuzzy match"
   ],
   "prompt": "A <b>fuzzy match</b> of 90%. What did the program compare?",
   "options": [
    "New English and old English",
    "English and Ukrainian",
    "Your Ukrainian and old Ukrainian"
   ],
   "family": "define"
  },
  {
   "id": "s48",
   "type": "content",
   "kicker": "Question Three",
   "title": "A big change, a small change",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Change</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Meaning</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">The inspection took place in June.<br>In June, the inspection took place.</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>the same</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">must be restarted<br>must <b>not</b> be restarted</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>the opposite</b></td></tr></table>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\"><b>Read</b> the difference. Do not count it.</span>"
   ]
  },
  {
   "id": "s49",
   "type": "content",
   "kicker": "Question Three",
   "title": "The safe order",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>Read the <b>new English</b>. What does it want?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>Read the <b>old English</b>. What is different?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>Only now look at the <b>old Ukrainian</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Start with number 3, and you will look for reasons to keep it.</span>"
   ]
  },
  {
   "id": "s50",
   "type": "content",
   "kicker": "Question Three",
   "title": "Match statistics",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>match statistics</b> <span class=\"muted\">/ˈmætʃ stəˌtɪstɪks/</span><br>статистика збігів<br><i>counts segments and words of every kind</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Row in OmegaT</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Work</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">repetitions <span class=\"muted\">inside the document</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">little</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">exact matches</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">little</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">fuzzy: 95% … 50%</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">more and more</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">no match</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">full</td></tr></table>"
   ],
   "teaches": [
    "concept: match statistics"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t9",
   "needs": [
    "match statistics",
    "fuzzy match",
    "concept: match statistics"
   ],
   "prompt": "The match statistics of a safety manual.<br>Where does the pump sentence <span class=\"muted\">(must → must not)</span> hide?",
   "options": [
    "No match",
    "High fuzzy matches",
    "Repetitions"
   ],
   "family": "scenario"
  },
  {
   "id": "s51",
   "type": "content",
   "kicker": "Question Three",
   "title": "Cheaper, but not safer",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Most words: exact and high fuzzy matches → <b>faster and cheaper</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">An example from the MateCat guide: a word from an exact match counts as <b>less than ⅓</b> of a new word.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">No match: everyone is careful.<br>High fuzzy match: <b>nobody</b> is.</span>"
   ]
  },
  {
   "id": "s52",
   "type": "content",
   "kicker": "Question Three",
   "title": "One sentence, twelve times",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“Do not open the valve under pressure.” × 12</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>ball valve</b> <span class=\"muted\">/ˈbɔːl ˌvælv/</span><br>кран (кульовий)<br><i>a valve with a ball inside</i></span>",
    "<svg viewBox=\"0 0 300 128\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"A gate valve: a plate goes up and down. A ball valve: a ball with a hole turns\"><g fill=\"var(--surface-2)\" stroke=\"var(--ink-2)\" stroke-width=\"2\"><rect x=\"6\" y=\"56\" width=\"126\" height=\"28\"/><rect x=\"168\" y=\"56\" width=\"126\" height=\"28\"/></g><rect x=\"62\" y=\"30\" width=\"14\" height=\"52\" fill=\"var(--accent)\"/><line x1=\"69\" y1=\"30\" x2=\"69\" y2=\"12\" stroke=\"var(--ink)\" stroke-width=\"4\"/><line x1=\"50\" y1=\"11\" x2=\"88\" y2=\"11\" stroke=\"var(--ink)\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M98 48 V22 M93 28 L98 20 L103 28 M93 42 L98 50 L103 42\" stroke=\"var(--accent)\" stroke-width=\"2.4\" fill=\"none\"/><circle cx=\"231\" cy=\"70\" r=\"20\" fill=\"var(--accent)\"/><rect x=\"211\" y=\"64\" width=\"40\" height=\"12\" fill=\"var(--surface)\"/><line x1=\"231\" y1=\"50\" x2=\"231\" y2=\"28\" stroke=\"var(--ink)\" stroke-width=\"4\"/><line x1=\"231\" y1=\"27\" x2=\"272\" y2=\"27\" stroke=\"var(--ink)\" stroke-width=\"6\" stroke-linecap=\"round\"/><g text-anchor=\"middle\"><g font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\"><text x=\"69\" y=\"104\">gate valve</text><text x=\"231\" y=\"104\">ball valve</text></g><g font-size=\"13\" fill=\"var(--ink-2)\"><text x=\"69\" y=\"122\">засувка</text><text x=\"231\" y=\"122\">кран</text></g></g></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Не відкривайте <b>засувку</b>… or <b>кран</b>…?</span>"
   ]
  },
  {
   "id": "s53",
   "type": "content",
   "kicker": "Question Three",
   "title": "No similar sentence? Search a word",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>concordance search</b> <span class=\"muted\">/kənˈkɔːrdns sɜːrtʃ/</span><br>конкордансний пошук<br><i>you choose a word or phrase, the memory shows every place where it was used</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>inspection:</b> огляд, перевірка or обстеження?</span>"
   ],
   "teaches": [
    "concept: concordance search"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t10",
   "needs": [
    "concordance search"
   ],
   "prompt": "“After the <b>inspection</b> of the compressor…”<br>Three examples from a concordance search. Which one does <b>not</b> support <b>огляд</b>?",
   "options": [
    "visual inspection — візуальний огляд",
    "inspection report — Звіт про огляд",
    "inspection of the documents — перевірка документів"
   ],
   "family": "odd"
  },
  {
   "id": "s54",
   "type": "content",
   "kicker": "Question Three",
   "title": "Three examples",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">visual inspection</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">візуальний <b>огляд</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">inspection of the documents</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>перевірка</b> документів</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">inspection report</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Звіт про <b>огляд</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Too many examples → a <b>longer</b> phrase.<br>No examples → a <b>shorter</b> one.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">In Ukrainian, search other forms too: огляд, огляд<b>у</b>, огляд<b>ом</b>.</span>"
   ]
  },
  {
   "id": "s55",
   "type": "content",
   "kicker": "Question Three",
   "title": "Glossary",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>glossary</b> <span class=\"muted\">/ˈɡlɑːsəri/</span><br>глосарій<br><i>a list of terms with approved translations</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ENTRY</span><b>visual inspection</b> = візуальний огляд<br><i>In this project, this thing has this name.</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Concordance: what someone <b>wrote</b>.<br>Glossary: what someone <b>decided</b>.</span>"
   ],
   "teaches": [
    "concept: glossary"
   ]
  },
  {
   "id": "m2",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "glossary",
    "concordance search",
    "exact match",
    "match statistics"
   ],
   "prompt": "What do you need? Where do you look? One is extra.",
   "left": [
    "the whole approved title",
    "examples of “inspection”",
    "the one correct name"
   ],
   "right": [
    "concordance search",
    "glossary",
    "match statistics",
    "exact match"
   ],
   "family": "scenario"
  },
  {
   "id": "s56",
   "type": "content",
   "kicker": "Question Three",
   "title": "Three questions, three answers",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MATCH</span>Is there a whole sentence I can reuse?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SEARCH</span>How was this word used before?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GLOSSARY</span>What name did the project decide on?</span>"
   ]
  },
  {
   "id": "s57",
   "type": "content",
   "kicker": "Question Three",
   "title": "When they disagree",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Glossary, <b>last week</b>: a new term.<br>Ten <b>older</b> reports: the old term.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CHECK</span>the <b>date</b>, and does it cover <b>this document</b>?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>switch</b> = вимикач <span class=\"muted\">in the glossary</span><br>“The company will <b>switch</b> suppliers.” <span class=\"muted\">змінить постачальників</span><br>Not the same thing!</span>"
   ]
  },
  {
   "id": "s58",
   "type": "content",
   "kicker": "Question Three",
   "title": "A mistake travels",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">You confirm a wrong translation → it goes <b>into the memory</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The next translator thinks it is <b>approved</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REPAIR 1</span>today’s document</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REPAIR 2</span>the entry in the memory</span>"
   ]
  },
  {
   "id": "s59",
   "type": "content",
   "kicker": "Question Three · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Match statistics show how much is <b>familiar</b>, not how much is <b>safe</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Match: a possible sentence.<br>Search: examples.<br>Glossary: a decision.</span>"
   ]
  },
  {
   "id": "y3q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Навіть точний збіг із пам’яті перекладів треба перевіряти, а високий нечіткий — тим паче.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Статистика збігів показує, скільки в документі знайомого, а не скільки безпечного.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> У цьому розділі йдеться про засувку, а не про кран.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Конкордансний пошук показує, як писали раніше, а глосарій — що вирішили.</span>"
   ],
   "family": "translate",
   "needs": [
    "exact match",
    "translation memory",
    "fuzzy match",
    "match statistics",
    "gate valve",
    "ball valve",
    "concordance search",
    "glossary"
   ]
  },
  {
   "id": "y3a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Even an <b>exact match</b> from the <b>translation memory</b> has to be checked, and a high <b>fuzzy match</b> all the more so.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> <b>Match statistics</b> show how much of the document is familiar, not how much is safe.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> This chapter is about a <b>gate valve</b>, not a <b>ball valve</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> A <b>concordance search</b> shows what was written before; the <b>glossary</b> shows what was decided.</span>"
   ],
   "family": "translate",
   "needs": [
    "exact match",
    "translation memory",
    "fuzzy match",
    "match statistics",
    "gate valve",
    "ball valve",
    "concordance search",
    "glossary"
   ]
  },
  {
   "id": "q4",
   "type": "end",
   "kicker": "Question Four",
   "title": "How do two finished documents become a resource?"
  },
  {
   "id": "s60",
   "type": "content",
   "kicker": "Question Four",
   "title": "Two documents on your desk",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">An English report and its <b>published</b> Ukrainian edition</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">No project, no memory, no notes.<br>But inside: decisions that people already <b>made and accepted</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Such pairs are everywhere: EU laws, annual reports of energy companies</span>"
   ]
  },
  {
   "id": "s61",
   "type": "content",
   "kicker": "Question Four",
   "title": "Is it the same edition?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“final English” + “final Ukrainian”: the names prove <b>little</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Compare:</b> the dates, the headings, the tables, a few numbers</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ English: <b>9</b> months. Ukrainian: <b>12</b> months.</span></span>"
   ]
  },
  {
   "id": "s62",
   "type": "content",
   "kicker": "Question Four",
   "title": "Alignment",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>alignment</b> <span class=\"muted\">/əˈlaɪnmənt/</span><br>вирівнювання<br><i>link each piece of the original with its translation</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">It does <b>not translate</b>: a person already did.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">OmegaT <b>offers</b> the links. You <b>check</b> them.</span>"
   ],
   "teaches": [
    "concept: alignment"
   ]
  },
  {
   "id": "s63",
   "type": "content",
   "kicker": "Question Four",
   "title": "Three sentences, two sentences",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> The meter records electricity use.<br><b>2</b> The figures are stored locally.<br><b>3</b> The report is published monthly.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Лічильник реєструє споживання електроенергії, а показники зберігаються локально.<br><b>2</b> Звіт публікують щомісяця.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Which sentences belong together?</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t12",
   "needs": [
    "alignment",
    "concept: alignment"
   ],
   "prompt": "EN <b>1</b> meter <b>2</b> figures <b>3</b> report<br>UA <b>1</b> лічильник, показники <b>2</b> звіт<br>Choose the right alignment.",
   "options": [
    "EN 1 = UA 1, EN 2 = UA 2",
    "EN 1 + 2 = UA 1, EN 3 = UA 2",
    "EN 1 = UA 1, EN 2 + 3 = UA 2"
   ],
   "family": "sequence"
  },
  {
   "id": "s64",
   "type": "content",
   "kicker": "Question Four",
   "title": "Wrong links, right links",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b style=\"color:var(--no)\">✗ The program only counted</b></span><svg viewBox=\"0 0 300 118\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Wrong links: one to one, two to two, three has no partner\"><rect x=\"4\" y=\"2\" width=\"120\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"64\" y=\"23\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 records</text><rect x=\"4\" y=\"42\" width=\"120\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"64\" y=\"63\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">2 stored</text><rect x=\"4\" y=\"82\" width=\"120\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"64\" y=\"103\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3 published</text><rect x=\"176\" y=\"14\" width=\"120\" height=\"42\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"236\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">реєструє,</text><text x=\"236\" y=\"49\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">зберігаються</text><rect x=\"176\" y=\"80\" width=\"120\" height=\"34\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"236\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">публікують</text><line x1=\"126\" y1=\"18\" x2=\"174\" y2=\"32\" stroke=\"var(--no)\" stroke-width=\"3\"/><line x1=\"126\" y1=\"58\" x2=\"174\" y2=\"94\" stroke=\"var(--no)\" stroke-width=\"3\"/><text x=\"134\" y=\"104\" font-size=\"18\" font-weight=\"700\" fill=\"var(--no)\">?</text></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b style=\"color:var(--ok)\">✓ A person read</b></span><svg viewBox=\"0 0 300 118\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Right links: sentences one and two to one, sentence three to two\"><rect x=\"4\" y=\"2\" width=\"120\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"64\" y=\"23\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 records</text><rect x=\"4\" y=\"42\" width=\"120\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"64\" y=\"63\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">2 stored</text><rect x=\"4\" y=\"82\" width=\"120\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"64\" y=\"103\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3 published</text><rect x=\"176\" y=\"14\" width=\"120\" height=\"42\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"236\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">реєструє,</text><text x=\"236\" y=\"49\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">зберігаються</text><rect x=\"176\" y=\"80\" width=\"120\" height=\"34\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"236\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">публікують</text><line x1=\"126\" y1=\"18\" x2=\"174\" y2=\"32\" stroke=\"var(--ok)\" stroke-width=\"3\"/><line x1=\"126\" y1=\"58\" x2=\"174\" y2=\"38\" stroke=\"var(--ok)\" stroke-width=\"3\"/><line x1=\"126\" y1=\"98\" x2=\"174\" y2=\"98\" stroke=\"var(--ok)\" stroke-width=\"3\"/></svg>"
   ]
  },
  {
   "id": "s65",
   "type": "content",
   "kicker": "Question Four",
   "title": "More surprises",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A heading <b>Scope</b> <span class=\"muted\">сфера застосування</span> → in Ukrainian it is <b>inside the first paragraph</b>.<br>Read before you say “not translated”.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">An <b>extra</b> Ukrainian sentence about a local rule → leave it <b>without a pair</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Correct is more important than full.</span>"
   ]
  },
  {
   "id": "s66",
   "type": "content",
   "kicker": "Question Four",
   "title": "Check a long document fast",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Pick a few <b>anchors</b>: places that are easy to find on both sides.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Good anchors: an unusual <b>date</b>, an equipment <b>label</b>, <b>Article 2 = Стаття 2</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Is an anchor one line lower? Look for the mistake <b>just above</b> it.</span>"
   ]
  },
  {
   "id": "s67",
   "type": "content",
   "kicker": "Question Four",
   "title": "What do you get?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Save the checked pairs → put them into a new OmegaT project → last year’s sentences <b>appear by themselves</b>.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Link</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Result</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">nobody checked</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ a confident wrong suggestion</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">you checked</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ evidence with a history</span></td></tr></table>"
   ]
  },
  {
   "id": "s68",
   "type": "content",
   "kicker": "Question Four",
   "title": "TMX: the memory in a file",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>TMX</b> <span class=\"muted\">/ˌtiː em ˈeks/</span><br>формат обміну даними пам’яті перекладів<br><i>Translation Memory eXchange: old pairs for future jobs</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><code style=\"font-size:14px;line-height:1.5\">&lt;tu&gt;<br>&nbsp;EN: Inspection report<br>&nbsp;UK: Звіт про огляд<br>&lt;/tu&gt;</code></span>"
   ],
   "teaches": [
    "concept: TMX"
   ]
  },
  {
   "id": "s69",
   "type": "content",
   "kicker": "Question Four",
   "title": "XLIFF: this job in a file",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>XLIFF</b> <span class=\"muted\">/ˈeks lɪf/</span><br>формат обміну даними локалізації<br><i>carries one job from one tool to another</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">It also remembers <b>which document</b> the text came from and <b>where</b> each piece stands.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">TMX</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">XLIFF</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">old pairs for <b>future</b> jobs</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>this</b> job: carry on</td></tr></table>"
   ],
   "teaches": [
    "concept: XLIFF"
   ]
  },
  {
   "id": "m3",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "TMX",
    "XLIFF",
    "concept: TMX",
    "concept: XLIFF"
   ],
   "prompt": "What will you send? One is extra.",
   "left": [
    "to translate next year’s reports",
    "to edit this job in another tool",
    "to put on the website"
   ],
   "right": [
    "finished document",
    "TMX",
    "scan",
    "XLIFF"
   ],
   "family": "genre"
  },
  {
   "id": "s70",
   "type": "content",
   "kicker": "Question Four",
   "title": "What will the next person do?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">They will…</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Send</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translate <b>future</b> texts</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>TMX</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">edit <b>this</b> job</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>XLIFF</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">just <b>read</b> it</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the <b>document</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Both TMX and XLIFF have two languages. That is <b>not</b> the difference.</span>"
   ]
  },
  {
   "id": "s71",
   "type": "content",
   "kicker": "Question Four",
   "title": "“Please send me the translation”",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Your short answer:</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">“Do you need the <b>document</b> to publish, the <b>bilingual file</b> to review, or the <b>approved pairs</b> to reuse?”</span>"
   ]
  },
  {
   "id": "s72",
   "type": "content",
   "kicker": "Question Four",
   "title": "Before you send",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">TMX and XLIFF have several <b>versions</b>. Not every program reads every version.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ASK</span>Which version does your program read?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>Send a small sample first.</span>"
   ]
  },
  {
   "id": "s73",
   "type": "content",
   "kicker": "Question Four · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Only <b>checked</b> links may become a memory.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\"><b>TMX</b> → future jobs<br><b>XLIFF</b> → this job<br><b>document</b> → the reader</span>"
   ]
  },
  {
   "id": "y4q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Вирівнювання не перекладає, а з’єднує два готові тексти.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Якщо зв’язки ніхто не перевірив, пам’ять упевнено пропонуватиме хибні речення.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> TMX потрібен для майбутніх робіт, а XLIFF — щоб колега продовжив цю.</span>"
   ],
   "family": "translate",
   "needs": [
    "alignment",
    "TMX",
    "XLIFF"
   ]
  },
  {
   "id": "y4a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> <b>Alignment</b> does not translate; it links two finished texts.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> If nobody has checked the links, the memory will confidently suggest wrong sentences.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> <b>TMX</b> is for future jobs; <b>XLIFF</b> lets a colleague carry on with this one.</span>"
   ],
   "family": "translate",
   "needs": [
    "alignment",
    "TMX",
    "XLIFF"
   ]
  },
  {
   "id": "q5",
   "type": "end",
   "kicker": "Question Five",
   "title": "Where may I work, and is the translation ready?"
  },
  {
   "id": "s74",
   "type": "content",
   "kicker": "Question Five",
   "title": "Two clients, one afternoon",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLIENT 1</span>A <b>published</b> report. Three translators work together. Online is OK.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLIENT 2</span>An <b>internal</b> note. Nothing may go to an external server.</span>"
   ]
  },
  {
   "id": "s75",
   "type": "content",
   "kicker": "Question Five",
   "title": "What decides?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ the length of the text</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ the speed of the internet</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ <b>permission</b>: what the client allows</span></span>"
   ]
  },
  {
   "id": "s76",
   "type": "content",
   "kicker": "Question Five",
   "title": "On your computer",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>desktop CAT tool</b> <span class=\"muted\">/ˌdesktɑːp ˈkæt tuːl/</span><br>десктопна CAT-система<br><i>installed on your own computer; for example, OmegaT</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Free. Works <b>without the internet</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A project is a <b>folder</b> on your disk</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">To share it, you must send the files.</span>"
   ],
   "teaches": [
    "concept: desktop"
   ]
  },
  {
   "id": "s77",
   "type": "content",
   "kicker": "Question Five",
   "title": "In the cloud",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>cloud CAT tool</b> <span class=\"muted\">/ˌklaʊd ˈkæt tuːl/</span><br>хмарна CAT-система<br><i>works in a browser; for example, MateCat</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Nothing to install, easy to <b>share</b>, machine translation inside.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The price: your text <b>goes to the service</b>.</span>"
   ],
   "teaches": [
    "concept: cloud"
   ]
  },
  {
   "id": "s78",
   "type": "content",
   "kicker": "Question Five",
   "title": "Five differences",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Desktop</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Cloud</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">install</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">yes</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">no</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">no internet</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ works</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ no</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">share</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">more work</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">easy</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">machine translation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">you connect it</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">inside</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">your files</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>your computer</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>their servers</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Neither is better. Each is better <b>for some jobs</b>.</span>"
   ]
  },
  {
   "id": "s79",
   "type": "content",
   "kicker": "Question Five",
   "title": "“Private” is not “at home”",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>MateCat:</b> a memory can be <b>public</b> or <b>private</b>, with a <b>key</b>: a secret code.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PRIVATE</span>other users cannot see it</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BUT</span>the text is still <b>on the server</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Keep the key secret, like a password.</span>"
   ],
   "teaches": [
    "concept: private key"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t14",
   "needs": [
    "concept: private key",
    "concept: cloud"
   ],
   "prompt": "Client 2: “Nothing may go to an external server.” A colleague: “Use MateCat with a <b>private</b> key.” Is it OK?",
   "options": [
    "Yes: private means safe",
    "Yes, if you delete the company name",
    "No: the text still goes to a server"
   ],
   "family": "scenario"
  },
  {
   "id": "s80",
   "type": "content",
   "kicker": "Question Five",
   "title": "The answer for two clients",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLIENT 1</span>a <b>cloud</b> tool with a private memory</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLIENT 2</span>a <b>desktop</b> tool, local memories, no online machine translation</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Careful: a desktop tool can <b>also</b> send text out if you connect it to an online service.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Ask: <b>where does the sentence go?</b></span>"
   ]
  },
  {
   "id": "s81",
   "type": "content",
   "kicker": "Question Five",
   "title": "And ChatGPT?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">If the text may not go to a translation service, it may not go to a <b>chat assistant</b> either.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Delete the company name and send the rest.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Write <b>your own</b> example, if the rules allow it.</span></span>"
   ]
  },
  {
   "id": "s82",
   "type": "content",
   "kicker": "Question Five",
   "title": "“No warnings.” Is it ready?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>automatic QA check</b> <span class=\"muted\">/ˌɔːtəˈmætɪk ˌkjuː ˈeɪ tʃek/</span><br>автоматична перевірка якості (QA)<br><i>the program looks for one kind of problem</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">For example: a lost tag, a wrong term, a wrong number.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“No warnings”? <b>What</b> did it check?</span>"
   ],
   "teaches": [
    "concept: QA check"
   ]
  },
  {
   "id": "s83",
   "type": "content",
   "kicker": "Question Five",
   "title": "What a check can see",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The installed capacity is <b>15</b> kW.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Встановлена потужність становить <b>50</b> кВт.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A check that compares numbers finds it: 15 ≠ 50.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Do not guess which number is right. <b>Look at the source.</b></span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t15",
   "needs": [
    "automatic QA check",
    "concept: QA check"
   ],
   "prompt": "<span style=\"font-size:18px;line-height:1.35;display:block;margin-bottom:8px\">Pump P1 uses <b>15</b> kW; pump P2 uses <b>50</b> kW.<br>Насос P1 споживає <b>50</b> кВт, а насос P2 — <b>15</b> кВт.</span>The automatic QA check compares only the numbers. What will it say?",
   "options": [
    "Nothing: 15 and 50 are on both sides",
    "Error: the numbers changed places",
    "Error: “P1” is not translated"
   ],
   "family": "cause"
  },
  {
   "id": "s84",
   "type": "content",
   "kicker": "Question Five",
   "title": "What a check cannot see",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">P1</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">15 kW</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ 50 кВт</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">P2</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">50 kW</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ 15 кВт</span></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The same numbers, the <b>wrong pumps</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Know what a check compares, and you know what it <b>misses</b>.</span>"
   ]
  },
  {
   "id": "s85",
   "type": "content",
   "kicker": "Question Five",
   "title": "A warning is not an order",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:24px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">1<b>.</b>5</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">1<b>,</b>5</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The program: “Different!”<br>You: the <b>same number</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Do not change the comma only to make the warning <b>go away</b>.</span>"
   ]
  },
  {
   "id": "s86",
   "type": "content",
   "kicker": "Question Five",
   "title": "One hour is lost",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Unit</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What it is</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>kW</b> · кВт</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">power: how strong</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>kWh</b> · кВт·год</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">energy: how much was used</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">15 kWh → <span style=\"color:var(--no)\">✗ 15 кВт</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The number is correct. The <b>unit</b> is not.</span>"
   ]
  },
  {
   "id": "s87",
   "type": "content",
   "kicker": "Question Five",
   "title": "So a person must read",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>bilingual review</b> <span class=\"muted\">/ˌbaɪˌlɪŋɡwəl rɪˈvjuː/</span><br>двомовна перевірка<br><i>a person compares the translation with the source</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">«не обов’язково»: no numbers, correct terms. Only a <b>person</b> sees this mistake.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ASK</span>After reading, what <b>may</b> the reader do?<br><i>must do it · must not do it · may choose</i></span>"
   ],
   "teaches": [
    "concept: bilingual review"
   ]
  },
  {
   "id": "s88",
   "type": "content",
   "kicker": "Question Five",
   "title": "Then read only the Ukrainian",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Is it clear what <b>він, вона, це</b> mean?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Does the heading match the paragraph?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Is the note near its number?</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">A doubt? Go back to the source.</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "The last report",
   "id": "t16",
   "needs": [
    "bilingual review"
   ],
   "prompt": "<span style=\"font-size:17px;line-height:1.35;display:block\">Electricity use <b>fell</b> from 50 to 15 MWh. The pump was inspected. It must <b>not</b> be restarted after the inspection.</span><span style=\"font-size:17px;line-height:1.35;display:block;margin:8px 0\">Споживання електроенергії зросло з 50 до 15 МВт·год. Насос оглянули. Після огляду насос не обов’язково знову вмикати.</span>What must you change?",
   "options": [
    "50, 15",
    "зросло, не обов’язково",
    "споживання, оглянули"
   ],
   "family": "post-edit"
  },
  {
   "id": "s89",
   "type": "content",
   "kicker": "Question Five",
   "title": "Two small corrections",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ зросло</span> → <span style=\"color:var(--ok)\">✓ зменшилося</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ не обов’язково</span> → <span style=\"color:var(--ok)\">✓ заборонено</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Споживання електроенергії <b>зменшилося</b> з 50 до 15 МВт·год. Насос оглянули. Після огляду насос <b>заборонено</b> знову вмикати.</span>"
   ]
  },
  {
   "id": "s90",
   "type": "content",
   "kicker": "Question Five",
   "title": "What if the source is wrong?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">English: “Electricity use <b>rose</b> from 50 to 15.”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">But 50 → 15 is a <b>decrease</b>. The source contradicts itself.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DO NOT</span>correct the author’s numbers yourself</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DO</span><b>ask</b> the author: which one is right?</span>"
   ]
  },
  {
   "id": "s91",
   "type": "content",
   "kicker": "Question Five",
   "title": "Before you send it",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">☐ the right <b>edition</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">☐ the file <b>opens</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">☐ the text is the <b>approved</b> one</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">☐ the right <b>person</b> gets it</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The memory has the client’s text too: use it only as the client <b>allows</b>.</span>"
   ]
  },
  {
   "id": "s92",
   "type": "content",
   "kicker": "Question Five · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Where does the client’s text <b>go</b>? That decides where you work.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Know what each check <b>can</b> find.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">No warnings ≠ no mistakes.</span>"
   ]
  },
  {
   "id": "m4",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "automatic QA check",
    "bilingual review",
    "desktop CAT tool",
    "cloud CAT tool"
   ],
   "prompt": "What does the situation call for? One is extra.",
   "left": [
    "15 became 50",
    "“must not” became «не обов’язково»",
    "a secret internal note",
    "three translators, one public report"
   ],
   "right": [
    "desktop CAT tool",
    "automatic QA check",
    "cloud CAT tool",
    "alignment",
    "bilingual review"
   ],
   "family": "scenario"
  },
  {
   "id": "y5q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Клієнт заборонив зовнішні сервери, тож хмарна CAT-система не підходить.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Десктопна CAT-система теж надсилає текст назовні, якщо підключити онлайн-переклад.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Автоматична перевірка якості помітить хибне число, але не хибний зміст.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Зміст порівнює лише людина: це двомовна перевірка.</span>"
   ],
   "family": "translate",
   "needs": [
    "cloud CAT tool",
    "desktop CAT tool",
    "automatic QA check",
    "bilingual review"
   ]
  },
  {
   "id": "y5a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> The client does not allow external servers, so a <b>cloud CAT tool</b> is not an option.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> A <b>desktop CAT tool</b> also sends text out if you connect it to online translation.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> An <b>automatic QA check</b> will notice a wrong number but not a wrong meaning.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Only a person can compare the meaning: that is a <b>bilingual review</b>.</span>"
   ],
   "family": "translate",
   "needs": [
    "cloud CAT tool",
    "desktop CAT tool",
    "automatic QA check",
    "bilingual review"
   ]
  },
  {
   "id": "sum",
   "type": "end",
   "kicker": "Lecture 1",
   "title": "Summing Up"
  },
  {
   "id": "s93",
   "type": "content",
   "kicker": "Summing Up",
   "title": "Memory and machine",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">One short word, <b>not</b>, and many questions.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MEMORY</span>Arthern: the computer remembers</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">HELPER</span>Kay: the translator is in charge</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MACHINE</span>METEO: narrow, repetitive texts</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Good Ukrainian does not show which road it took. <b>Ask.</b></span>"
   ]
  },
  {
   "id": "s94",
   "type": "content",
   "kicker": "Summing Up",
   "title": "The route and the resources",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">file → segments → editor → check → <b>export</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Statistics: how much is <b>familiar</b>. Danger: <b>high fuzzy</b> matches.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">match = a sentence · search = examples · glossary = a decision</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">TMX → future jobs · XLIFF → this job</span>"
   ]
  },
  {
   "id": "s95",
   "type": "content",
   "kicker": "Summing Up",
   "title": "Keep this question beside you",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">What will a reader of my Ukrainian now <b>believe</b> or <b>do</b>?</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Where does the <b>English</b> say so?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The tool brought the old translation. The <b>translator</b> saw the word that mattered.</span>"
   ]
  },
  {
   "id": "k1",
   "type": "content",
   "kicker": "Key Terms · 1/3",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">computer-assisted translation (CAT)</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">автоматизований переклад</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">CAT tool</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">CAT-система</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">machine translation (MT)</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">машинний переклад</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">large language model (LLM)</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">велика мовна модель</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">segmentation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">сегментація</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">bilingual editor</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">двомовний редактор</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">tag</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">тег</td></tr></table>"
   ]
  },
  {
   "id": "k2",
   "type": "content",
   "kicker": "Key Terms · 2/3",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translation memory (TM)</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">пам’ять перекладів</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">exact match</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">точний збіг</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">fuzzy match</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">нечіткий збіг</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">match statistics</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">статистика збігів</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">concordance search</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">конкордансний пошук</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">glossary</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">глосарій</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">alignment</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">вирівнювання паралельних текстів</td></tr></table>"
   ]
  },
  {
   "id": "k3",
   "type": "content",
   "kicker": "Key Terms · 3/3",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">TMX</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">формат обміну даними пам’яті перекладів</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">XLIFF</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">формат обміну даними локалізації</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">desktop CAT tool</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">десктопна CAT-система</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">cloud CAT tool</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">хмарна CAT-система</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">automatic QA check</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">автоматична перевірка якості</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">bilingual review</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">двомовна перевірка перекладу за оригіналом</td></tr></table>"
   ]
  },
  {
   "id": "fin",
   "type": "end",
   "kicker": "Lecture 1",
   "title": "Self-check questions",
   "text": "Eleven questions are at the end of Lecture 1 in Moodle."
  }
 ]
};
/* лише для проєктора: більший текст, схеми й фото за висотою екрана */
if (typeof document !== "undefined") { const st = document.createElement("style"); st.textContent = ".slide.mode-screen{padding:3vh 5vw;gap:1.8vh}.mode-screen .s-h{font-size:min(3.4vw,6vh)}.mode-screen .s-items{gap:1.3vh}.mode-screen .s-items li{padding:1.4vh 1.6vw}\r\n.mode-screen .tp-t,.mode-screen .rc{font-size:min(1.9vw,3.4vh)!important}.mode-screen .tp-k{font-size:min(2.2vw,3.9vh)!important}.mode-screen .gt{font-size:min(1.8vw,3.1vh)!important}.mode-screen .rc>span:first-child{font-size:min(1.2vw,2.1vh)!important}\r\n.mode-screen .s-items li svg{width:auto!important;max-width:100%;height:23vh;margin:0 auto}.mode-screen .s-items li img{height:25vh!important;width:auto!important;max-width:100%}\r\n.mode-screen .s-h img,.mode-screen .s-prompt img{height:27vh!important;width:auto!important;max-width:100%}"; document.head.appendChild(st); }
