/* Лекція 2 (ІТ у перекладі) · публічна частина (бачать студенти). Нотатки й ключі — у teacher.js (не публікується). */
window.LESSON = {
 "id": "itp-lecture2",
 "title": "Lecture 2 · Terminology Management: From Text to Termbase",
 "audience": "Філологія (переклад) · 4th year, semester 8 · B2 · Information Technologies in Translation · lecture, group",
 "concept": "Без окремого задуму (рішення Миколи для лекцій): слайди йдуть за текстом Лекції 2 — п’ять питань, підсумок, ключові терміни; між ними швидкі перевірки. Крізь усю лекцію проходить smart meter: три українські назви й рішення, яке треба відстояти; те саме голосування на початку й наприкінці.",
 "known": [
  "glossary",
  "CAT tool",
  "large language model",
  "TMX",
  "XLIFF",
  "translation memory",
  "gate valve",
  "valve",
  "segment"
 ],
 "parts": {
  "wellhead equipment": [],
  "Christmas tree": [],
  "tubing head": [
   "wellhead equipment"
  ],
  "term extraction": [
   "term"
  ],
  "candidate term": [
   "term"
  ],
  "frequency list": [],
  "stop word": [],
  "term entry": [
   "term"
  ],
  "term status": [
   "term"
  ],
  "character encoding": [],
  "terminological variation": [],
  "terminology consistency": []
 },
 "noTr": [],
 "slides": [
  {
   "id": "s01",
   "type": "title",
   "kicker": "Lecture 2",
   "title": "Terminology Management: From Text to Termbase",
   "subtitle": "Термінологічний менеджмент: від тексту до термінологічної бази"
  },
  {
   "id": "s02",
   "type": "content",
   "kicker": "Introduction",
   "title": "After this lecture you can",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">tell a <b>term</b> from an ordinary word</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">find candidate terms: by hand, in <b>Voyant</b>, with a language model</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">verify them in <b>IATE</b>, Electropedia and Ukrainian law</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">build a <b>term entry</b> that other tools can read</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">defend <b>one name</b> in front of a client</span>"
   ]
  },
  {
   "id": "s03",
   "type": "content",
   "kicker": "Introduction",
   "title": "Three texts, three names",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LEAFLET</span>«Ми безкоштовно встановимо вам <b>розумний лічильник</b>»</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NEWS</span>«За пів року ми встановили тисячі <b>смарт-лічильників</b>»</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CONTRACT</span>«<b>інтелектуальний лічильник</b>»</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Into English, it is easy: <b>smart meter</b>.</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Your opinion",
   "id": "p1",
   "poll": true,
   "prompt": "Now the other way round. An English technical report says <b>smart meter</b> 40 times. Which name do you write?",
   "options": [
    "розумний лічильник",
    "смарт-лічильник",
    "інтелектуальний лічильник"
   ],
   "family": "bet"
  },
  {
   "id": "s04",
   "type": "content",
   "kicker": "Introduction",
   "title": "The client asks why",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ “It sounds better.”</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ “Most people say it this way.”</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ a <b>source</b>, a <b>definition</b> and a <b>decision</b> that holds for the whole document</span></span>"
   ]
  },
  {
   "id": "s05",
   "type": "content",
   "kicker": "Introduction",
   "title": "A surprise in the same law",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The Law of Ukraine “On Energy Efficiency”:</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>smart</b> meter</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>інтелектуальний</b> лічильник</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>smart</b> grids</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>розумні</b> мережі</td></tr></table>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Something other than the word decides.</span>"
   ]
  },
  {
   "id": "s06",
   "type": "content",
   "kicker": "Introduction",
   "title": "Terminology management",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>find</b> the terms → <b>check</b> the meaning → <b>choose</b> the equivalent → <b>record</b> the decision → make sure it <b>holds</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Every step happens in software.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">In Lecture One the <b>glossary</b> was one of three resources. Now we open it up.</span>"
   ]
  },
  {
   "id": "s07",
   "type": "content",
   "kicker": "Introduction",
   "title": "Five questions",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> What makes a word a term, and what does a program see?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> How do we find the terms in a text?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Where does a Ukrainian equivalent get its authority?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> What goes into a term entry, and how does it travel?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>5</b> When is variation legitimate, and when is it an error?</span>"
   ]
  },
  {
   "id": "q1",
   "type": "end",
   "kicker": "Question One",
   "title": "What makes a word a term, and what does a program see?"
  },
  {
   "id": "s10",
   "type": "content",
   "kicker": "Question One",
   "title": "A strange instruction",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">“Check the Christmas tree before the frost.”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A maintenance plan for a <b>gas field</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Перевірте різдвяну ялинку до морозів.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Every word is translated. The instruction is lost.</span>"
   ]
  },
  {
   "id": "s11",
   "type": "content",
   "kicker": "Question One",
   "title": "One standard, two titles",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Wellhead</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Гирлове устатковання</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">and Christmas tree equipment</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">та фонтанна арматура</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>wellhead equipment</b> <span class=\"muted\">/ˈwelhed ɪˌkwɪpmənt/</span><br>гирлове устатковання<br><i>the lower unit, at the mouth of the well</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>Christmas tree</b> <span class=\"muted\">/ˈkrɪsməs triː/</span><br>фонтанна арматура<br><i>valves on top of the well; they control the flow</i></span>"
   ],
   "teaches": [
    "concept: wellhead and tree"
   ]
  },
  {
   "id": "s12",
   "type": "content",
   "kicker": "Question One",
   "title": "Two ideas behind one object",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ENGLISH</span>named it after its <b>shape</b>: a stack with branches of pipes, like a decorated tree</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">UKRAINIAN</span>named it after its <b>job</b>: oil rises by itself, like a fountain, <b>фонтанним способом</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The words look nothing alike. The object is the same.</span>"
   ]
  },
  {
   "id": "s13",
   "type": "content",
   "kicker": "Question One",
   "title": "Term, concept, definition",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>concept</b> <span class=\"muted\">/ˈkɑːnsept/</span><br>поняття<br><i>what specialists know about an object, a process or a property</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>term</b> <span class=\"muted\">/tɜːrm/</span><br>термін<br><i>a word or phrase that names a concept in one field</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>definition</b> <span class=\"muted\">/ˌdefɪˈnɪʃn/</span><br>дефініція, визначення<br><i>says what the concept includes and excludes</i></span>"
   ],
   "teaches": [
    "concept: term and concept"
   ]
  },
  {
   "id": "s14",
   "type": "content",
   "kicker": "Question One",
   "title": "A working test",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>Does the word have a <b>definition</b> in some field, in <b>this</b> text?</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">“tree”</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Definition?</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in a children’s story</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ no</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">on top of a gas well</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes: an engineer lists its valves</span></td></tr></table>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Translate the <b>concept</b>, not the word.</span>"
   ]
  },
  {
   "id": "s15",
   "type": "content",
   "kicker": "Question One",
   "title": "Where does the tree end?",
   "items": [
    "<svg viewBox=\"0 0 300 196\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"A well: the wellhead below, the tubing head in the middle, the tree on top. English and Ukrainian draw the border in different places\"><g fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" stroke-width=\"2\"><rect x=\"138\" y=\"8\" width=\"24\" height=\"66\"/><rect x=\"118\" y=\"20\" width=\"64\" height=\"12\"/><rect x=\"118\" y=\"46\" width=\"64\" height=\"12\"/></g><rect x=\"108\" y=\"78\" width=\"84\" height=\"30\" rx=\"4\" fill=\"var(--surface-2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><rect x=\"100\" y=\"112\" width=\"100\" height=\"44\" rx=\"4\" fill=\"var(--surface-2)\" stroke=\"var(--ink-2)\" stroke-width=\"2\"/><rect x=\"138\" y=\"158\" width=\"24\" height=\"22\" fill=\"var(--surface-2)\" stroke=\"var(--ink-2)\"/><line x1=\"70\" y1=\"158\" x2=\"230\" y2=\"158\" stroke=\"var(--ink-2)\" stroke-width=\"2\"/><g fill=\"none\" stroke=\"var(--no)\" stroke-width=\"2.4\"><path d=\"M96 10 H90 V73 H96\"/><path d=\"M96 79 H90 V155 H96\"/></g><g fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"2.4\"><path d=\"M204 10 H210 V107 H204\"/><path d=\"M204 113 H210 V155 H204\"/></g><g font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\"><text x=\"150\" y=\"98\">tubing head</text></g><g font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--no)\"><text x=\"85\" y=\"46\">tree</text><text x=\"85\" y=\"121\">wellhead</text></g><g font-size=\"13\" font-weight=\"700\" fill=\"var(--ok)\"><text x=\"215\" y=\"56\">фонтанна</text><text x=\"215\" y=\"72\">арматура</text><text x=\"215\" y=\"131\">гирлове</text><text x=\"215\" y=\"147\">устаткован.</text></g><g font-size=\"13\" fill=\"var(--ink-2)\"><text x=\"2\" y=\"192\">English</text><text x=\"298\" y=\"192\" text-anchor=\"end\">Ukrainian</text></g></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>tubing head</b> <span class=\"muted\">/ˈtuːbɪŋ hed/</span><br>трубна головка<br><i>the inner pipes of the well hang from it</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Only the upper part: <b>фонтанна ялинка</b></span>"
   ],
   "teaches": [
    "concept: tubing head"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t1",
   "needs": [
    "Christmas tree",
    "tubing head",
    "concept: tubing head"
   ],
   "prompt": "A drawing labels two separate parts: <b>tree</b> and, below it, <b>tubing head</b>.<br>What do you write next to <b>tree</b>?",
   "options": [
    "фонтанна арматура",
    "гирлове устатковання",
    "фонтанна ялинка"
   ],
   "family": "precision"
  },
  {
   "id": "s16",
   "type": "content",
   "kicker": "Question One",
   "title": "One English word, three concepts",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>capacity</b> in Ukrainian energy law:</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What it is</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">what a <b>plant</b> can produce</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">встановлена <b>потужність</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">how much <b>electricity</b> can move between trading zones</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">міжзональна <b>пропускна спроможність</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the maximum <b>gas flow</b> under a contract</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>потужність</b></td></tr></table>"
   ],
   "teaches": [
    "concept: capacity"
   ]
  },
  {
   "id": "s17",
   "type": "content",
   "kicker": "Question One",
   "title": "Now both in one sentence",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>interconnector</b> <span class=\"muted\">/ˌɪntərkəˈnektər/</span><br>міждержавна лінія<br><i>links the power systems of two countries</i></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">“The plant could not deliver its full <b>capacity</b> because of the limited <b>capacity</b> of the interconnector.”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">How would you translate it?</span>"
   ]
  },
  {
   "id": "g1",
   "type": "gap",
   "kicker": "Quick check",
   "needs": [
    "interconnector",
    "concept: capacity"
   ],
   "instruction": "Complete the translation with the name the law uses.",
   "prompt": "Станція не могла видавати повну потужність через обмежену ___ міждержавної лінії.",
   "placeholder": "два слова",
   "family": "transform"
  },
  {
   "id": "s18",
   "type": "content",
   "kicker": "Question One",
   "title": "English repeats, Ukrainian must not",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Станція не могла видавати повну <b>потужність</b> через обмежену <b>пропускну спроможність</b> міждержавної лінії.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">With <b>потужність</b> twice, the reader would not see that <b>two different</b> quantities are compared.</span>"
   ]
  },
  {
   "id": "s19",
   "type": "content",
   "kicker": "Question One",
   "title": "And the opposite: one concept, many names",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">IATE lists <b>smart meter</b> and <b>intelligent meter</b>: one device.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Synonyms are rarely equal <b>in every text</b>: one suits a contract, another a leaflet.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Tells you…</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the <b>definition</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">what belongs to the concept</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the <b>context</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">which concept is meant here</td></tr></table>"
   ]
  },
  {
   "id": "s20",
   "type": "content",
   "kicker": "Question One",
   "title": "What does the program see?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>string</b> <span class=\"muted\">/strɪŋ/</span><br>рядок символів<br><i>a sequence of characters, nothing more</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">You see</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The CAT tool sees</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">equipment on a gas well</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">C-h-r-i-s-t-m-a-s t-r-e-e</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a holiday party</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">C-h-r-i-s-t-m-a-s t-r-e-e</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A match in the glossary is a match of <b>letters</b>.</span>"
   ],
   "teaches": [
    "concept: string"
   ]
  },
  {
   "id": "s21",
   "type": "content",
   "kicker": "Question One",
   "title": "Two consequences",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WRONG PLACE</span><b>switch</b> = вимикач lights up in “The company will <b>switch</b> suppliers.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MISSED</span>The glossary has <b>smart meter</b>; the text has <b>smart meters</b> or <b>intelligent meter</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The concept is there. The string is not.</span>"
   ]
  },
  {
   "id": "s22",
   "type": "content",
   "kicker": "Question One",
   "title": "Build the entry around the concept",
   "items": [
    "<svg viewBox=\"0 0 300 150\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"One concept in the middle; two English names, one Ukrainian name and a definition lead to it\"><defs><marker id=\"i2a\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"2\" y=\"4\" width=\"136\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"70\" y=\"25\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">smart meter</text><rect x=\"162\" y=\"4\" width=\"136\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"230\" y=\"25\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">intelligent meter</text><rect x=\"82\" y=\"58\" width=\"136\" height=\"36\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"81\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">one concept</text><rect x=\"2\" y=\"114\" width=\"136\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"70\" y=\"135\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">definition</text><rect x=\"162\" y=\"114\" width=\"136\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"230\" y=\"135\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Ukrainian name</text><path d=\"M70 38 V46 H120 V56\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i2a)\"/><path d=\"M230 38 V46 H180 V56\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i2a)\"/><path d=\"M120 96 V104 H70 V112\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i2a)\"/><path d=\"M180 96 V104 H230 V112\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i2a)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Whichever name stands in the source, it leads to the <b>same decision</b>.</span>"
   ],
   "teaches": [
    "concept: entry around a concept"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t2",
   "needs": [
    "concept: string"
   ],
   "prompt": "Glossary: only <b>meter = лічильник</b>. Three translators share a <b>smart meter</b> report. What will the client probably see?",
   "options": [
    "One name everywhere",
    "лічильник with different adjectives",
    "лічильник without any adjective"
   ],
   "family": "cause"
  },
  {
   "id": "s23",
   "type": "content",
   "kicker": "Question One",
   "title": "The entry is too short",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>meter</b> = лічильник → розумний on page two, смарт on page five</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CURE 1</span>an entry for the <b>full</b> term: smart meter</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CURE 2</span><b>capacity</b>: three concepts → <b>three</b> entries, each with its own definition</span>"
   ]
  },
  {
   "id": "m1",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "string",
    "concept: string"
   ],
   "prompt": "What went wrong? One is extra.",
   "left": [
    "“a potted plant” → електро­станція",
    "“intelligent meter” → nothing",
    "розумний here, смарт there"
   ],
   "right": [
    "the string is absent",
    "the translation is too old",
    "the entry is too short",
    "the concept is absent"
   ],
   "family": "cause"
  },
  {
   "id": "s24",
   "type": "content",
   "kicker": "Question One",
   "title": "Not every technical-sounding word",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Expression</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">In the glossary?</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">meter <b>reading</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ показ лічильника</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">after <b>reading</b> the instructions</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ ordinary word</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">is limited by</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ general language</span></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A glossary full of ordinary words is not more thorough. It is <b>noisier</b>.</span>"
   ]
  },
  {
   "id": "s25",
   "type": "content",
   "kicker": "Question One",
   "title": "A bridge",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The program can only <b>compare letters</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A person decides which letters stand for which <b>concept</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">A glossary entry is a bridge between what the program can <b>see</b> and what the translator must <b>understand</b>.</span>"
   ]
  },
  {
   "id": "s26",
   "type": "content",
   "kicker": "Question One · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">A term names a <b>concept</b>. Translate the concept, not the word.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">A CAT tool sees only <b>strings</b>, so build the glossary around concepts.</span>"
   ]
  },
  {
   "id": "y1q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Те саме поняття може мати кілька назв, а один термін — позначати різні поняття.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Програма знаходить рядок символів, але не читає дефініції.</span>"
   ],
   "family": "translate",
   "needs": [
    "concept",
    "term",
    "string",
    "definition"
   ]
  },
  {
   "id": "y1a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> The same <b>concept</b> can have several names, and one <b>term</b> can stand for different concepts.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> The program finds a <b>string</b>, but it does not read the <b>definition</b>.</span>"
   ],
   "family": "translate",
   "needs": [
    "concept",
    "term",
    "string",
    "definition"
   ]
  },
  {
   "id": "y6q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Фонтанну арматуру встановлюють над гирловим устаткованням, коли буріння завершено.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Перевірте, чи трубну головку підписано окремо.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Міждержавну лінію закрили на ремонт.</span>"
   ],
   "family": "translate",
   "needs": [
    "Christmas tree",
    "wellhead equipment",
    "tubing head",
    "interconnector"
   ]
  },
  {
   "id": "y6a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> The <b>Christmas tree</b> is mounted on top of the <b>wellhead equipment</b> when drilling is finished.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Check whether the <b>tubing head</b> is labeled separately.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> The <b>interconnector</b> was shut down for repairs.</span>"
   ],
   "family": "translate",
   "needs": [
    "Christmas tree",
    "wellhead equipment",
    "tubing head",
    "interconnector"
   ]
  },
  {
   "id": "q2",
   "type": "end",
   "kicker": "Question Two",
   "title": "How do we find the terms in a text?"
  },
  {
   "id": "s30",
   "type": "content",
   "kicker": "Question Two",
   "title": "The most frequent word",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">An annual report of an energy company, counted by a program:</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">the · of · and · to · in</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">These words hold every sentence together and tell you <b>nothing</b> about energy.</span>"
   ]
  },
  {
   "id": "s31",
   "type": "content",
   "kicker": "Question Two",
   "title": "Not terms yet: candidates",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>term extraction</b> <span class=\"muted\">/ˈtɜːrm ɪkˌstrækʃn/</span><br>видобування термінів<br><i>finding the terms in a text</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>candidate term</b> <span class=\"muted\">/ˈkændɪdət ˌtɜːrm/</span><br>термін-кандидат<br><i>may be a term; a person still has to check it</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Every method gives <b>candidates</b>. None gives terms.</span>"
   ],
   "teaches": [
    "concept: candidate"
   ]
  },
  {
   "id": "s32",
   "type": "content",
   "kicker": "Question Two · Way 1",
   "title": "By hand",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ You understand the text: <b>pressure relief valve</b> is one unit, even if it appears once.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ You get tired. On page twelve you start missing things and <b>do not know</b> what you missed.</span></span>"
   ]
  },
  {
   "id": "s33",
   "type": "content",
   "kicker": "Question Two · Way 2",
   "title": "A corpus tool: Voyant",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>corpus</b> <span class=\"muted\">/ˈkɔːrpəs/</span><br>корпус текстів<br><i>texts prepared for analysis by a program</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">View</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What it shows</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Cirrus</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a word cloud</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Terms</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">words and how often they occur</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Phrases</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">repeated sequences</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Collocates</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">words near a chosen word</td></tr></table>"
   ],
   "teaches": [
    "concept: Voyant views"
   ]
  },
  {
   "id": "s34",
   "type": "content",
   "kicker": "Question Two · Way 2",
   "title": "The frequency list",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>frequency list</b> <span class=\"muted\">/ˈfriːkwənsi lɪst/</span><br>частотний список<br><i>words ordered by how often they occur</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>stop word</b> <span class=\"muted\">/ˈstɑːp wɜːrd/</span><br>стоп-слово<br><i>a very common word that the tool leaves out</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Without “the” and “of”:<br><b>energy, meter, consumption, network, tariff</b></span>"
   ],
   "teaches": [
    "concept: frequency list"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t3",
   "needs": [
    "frequency list",
    "concept: frequency list"
   ],
   "prompt": "A frequency list of a Ukrainian report:<br><b>енергія</b> 21 · <b>лічильників</b> 14 · <b>лічильника</b> 12 · <b>лічильник</b> 9 · <b>енергію</b> 7<br>No other forms. Which word does the report use most?",
   "options": [
    "енергія",
    "лічильник",
    "Both equally"
   ],
   "family": "numbers"
  },
  {
   "id": "s35",
   "type": "content",
   "kicker": "Question Two · Way 2",
   "title": "Forms, not words",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">лічильник, лічильник<b>а</b>, лічильник<b>у</b>, лічильник<b>ом</b>, лічильник<b>ів</b>: five entries, one word</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>stem</b> <span class=\"muted\">/stem/</span><br>основа слова<br><i>the part that stays when the ending changes</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SEARCH</span>the stem + an asterisk<br><i>мереж* → мережа, мережі, мережею</i></span>"
   ],
   "teaches": [
    "concept: stem search"
   ]
  },
  {
   "id": "g2",
   "type": "gap",
   "kicker": "Quick check",
   "needs": [
    "stem",
    "concept: stem search"
   ],
   "instruction": "One Voyant search must find every form at once.",
   "prompt": "споживання · споживанню · споживанням<br>Type: ___",
   "placeholder": "основа + *",
   "family": "form"
  },
  {
   "id": "s36",
   "type": "content",
   "kicker": "Question Two · Way 2",
   "title": "Most terms are phrases",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>collocation</b> <span class=\"muted\">/ˌkɑːləˈkeɪʃn/</span><br>колокація<br><i>words that occur together more often than by chance</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Phrases:</b> “smart meter” × 38</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Collocates</b> of “meter”: smart, electricity, readings</span>"
   ],
   "teaches": [
    "concept: collocation"
   ]
  },
  {
   "id": "s37",
   "type": "content",
   "kicker": "Question Two · Way 2",
   "title": "Two blind spots",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RARE</span>A valve that appears <b>once</b> sits at the bottom, beside typing errors.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FREQUENT</span>“<b>last year</b>” × 20 and “<b>natural gas</b>” × 20. Only one is a term.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The program cannot tell them apart. <b>You can.</b></span>"
   ]
  },
  {
   "id": "s38",
   "type": "content",
   "kicker": "Question Two · Way 3",
   "title": "Ask a language model",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“List the specialized energy terms in this text, <b>as they appear in it</b>.”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Seconds later: a tidy list. But it may</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">· change the form<br>· join words that never stood together<br>· add a term that <b>is not in the text</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">It is a <b>generated</b> list.</span>"
   ],
   "teaches": [
    "concept: generated list"
   ]
  },
  {
   "id": "s39",
   "type": "content",
   "kicker": "Question Two · Way 3",
   "title": "Make it easier to check",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ASK</span>for each term, the <b>sentence</b> where it occurs, copied exactly</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THEN</span>search for the sentence: a false quotation is found at once</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BUT FIRST</span>may this text be sent to the model <b>at all</b>?</span>"
   ]
  },
  {
   "id": "s40",
   "type": "content",
   "kicker": "Question Two · Way 3",
   "title": "Zero results",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Every candidate from the model must be <b>found in the text</b>, in exactly that form.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">VOYANT</span><b>Contexts</b> shows each occurrence with the words around it.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Not in the text? Not a candidate.</span>"
   ]
  },
  {
   "id": "s41",
   "type": "content",
   "kicker": "Question Two",
   "title": "Three lists on your desk",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">List</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What it looks like</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">yours</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">short, accurate, with <b>rare</b> terms</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Voyant</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">long, with phrases that are <b>not terms</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the model</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">neat, plus two items <b>not in the text</b></td></tr></table>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Merge them. Then check <b>every</b> item.</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t4",
   "needs": [
    "candidate term",
    "concept: candidate",
    "concept: generated list"
   ],
   "prompt": "<span style=\"font-size:16px;line-height:1.32;display:block;margin-bottom:6px\">“The company installed forty thousand smart meters last year. Each smart meter sends readings to the distribution system operator every hour. Consumers can see their electricity consumption online. Last year, consumption fell by six percent.”</span>Which two candidates do you delete?",
   "options": [
    "readings, last year",
    "last year, smart grid",
    "smart grid, electricity consumption"
   ],
   "family": "post-edit"
  },
  {
   "id": "s42",
   "type": "content",
   "kicker": "Question Two",
   "title": "The final list",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ smart meter<br>readings<br>distribution system operator<br>electricity consumption</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ last year</span>: from Voyant</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ smart grid</span>: from the model</span>"
   ]
  },
  {
   "id": "m2",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "frequency list",
    "candidate term"
   ],
   "prompt": "What do you do with the candidate? One is extra.",
   "left": [
    "only on your list, occurs once",
    "only on the model’s list, 0 results",
    "20 times, no law or standard defines it"
   ],
   "right": [
    "delete: not in the text",
    "delete: not a term",
    "accept without checking",
    "look again: maybe rare"
   ],
   "family": "scenario"
  },
  {
   "id": "s43",
   "type": "content",
   "kicker": "Question Two",
   "title": "Who defines it?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>Does a law, a standard or a specialist dictionary <b>define</b> it?</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Candidate</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Defined?</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">natural gas</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes, Article One</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">last year</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ no</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">consumer</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes, and <b>not</b> as in everyday speech</span></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">In doubt? <b>Keep it</b> and verify.</span>"
   ]
  },
  {
   "id": "s44",
   "type": "content",
   "kicker": "Question Two · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Three methods, three different gaps. <b>Compare</b> the lists.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Every candidate must be <b>in the text</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Only <b>verification</b> turns a candidate into a term.</span>"
   ]
  },
  {
   "id": "y2q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Видобування термінів дає не готові терміни, а терміни-кандидати.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Корпус замалий, тож частотний список мало що доводить.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Voyant відкинув стоп-слова й показав колокації слова «лічильник».</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Шукайте за основою, бо закінчення змінюються.</span>"
   ],
   "family": "translate",
   "needs": [
    "term extraction",
    "candidate term",
    "corpus",
    "frequency list",
    "stop word",
    "collocation",
    "stem"
   ]
  },
  {
   "id": "y2a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> <b>Term extraction</b> gives you <b>candidate terms</b>, not finished terms.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> The <b>corpus</b> is too small, so the <b>frequency list</b> proves little.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Voyant left out the <b>stop words</b> and showed the <b>collocations</b> of the word “meter”.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Search for the <b>stem</b>, because the endings change.</span>"
   ],
   "family": "translate",
   "needs": [
    "term extraction",
    "candidate term",
    "corpus",
    "frequency list",
    "stop word",
    "collocation",
    "stem"
   ]
  },
  {
   "id": "q3",
   "type": "end",
   "kicker": "Question Three",
   "title": "Where does a Ukrainian equivalent get its authority?"
  },
  {
   "id": "s50",
   "type": "content",
   "kicker": "Question Three",
   "title": "Not from numbers",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A search engine: thousands of pages with <b>розумний лічильник</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A thousand news items written in a hurry do not outweigh <b>one definition</b> in a law.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ASK</span><b>Who</b> defined it? For which <b>purpose</b>? Does it match <b>my text</b>?</span>"
   ]
  },
  {
   "id": "s51",
   "type": "content",
   "kicker": "Question Three",
   "title": "Two questions to every source",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">What does it <b>confirm</b>: the concept or the Ukrainian name?</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Where can it <b>mislead</b> us?</span>"
   ]
  },
  {
   "id": "s52",
   "type": "content",
   "kicker": "Question Three · Source 1",
   "title": "IATE",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Interactive Terminology for Europe:</b> the terminology database of the EU institutions</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">24 official languages + Latin</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Ukrainian is <b>not</b> among them.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“smart meter”: <b>one</b> entry. Let us read it field by field.</span>"
   ],
   "teaches": [
    "concept: IATE"
   ]
  },
  {
   "id": "s53",
   "type": "content",
   "kicker": "Question Three · Source 1",
   "title": "Domain, definition, source",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Field</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">smart meter</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Domain</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">environment, energy</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Definition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">measures energy use electronically and can send the data to <b>another device</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Its source</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an article on a website, <b>2008</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Not wrong. But now you know how much <b>weight</b> it can carry.</span>"
   ]
  },
  {
   "id": "s54",
   "type": "content",
   "kicker": "Question Three · Source 1",
   "title": "Stars are not proof",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Term</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Reliability</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">smart meter</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">★★★</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">intelligent meter</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">★★ “less commonly used”</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The scale has four levels.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">When old databases were merged into IATE, many terms became “reliable” <b>automatically</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Evidence, not proof</span>"
   ]
  },
  {
   "id": "s55",
   "type": "content",
   "kicker": "Question Three · Source 1",
   "title": "What did the neighbors choose?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Language</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Name</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Polish</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>inteligentny</b> licznik</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">German</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>intelligenter</b> Zähler</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Latvian</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a word meaning “smart”</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A clue for a Ukrainian translator. Other languages do not <b>decide</b> for Ukrainian.</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t5",
   "needs": [
    "concept: IATE"
   ],
   "prompt": "You have read the whole IATE entry. What may you honestly tell the client?",
   "options": [
    "“The EU recommends інтелектуальний лічильник.”",
    "“The concept is confirmed. The Ukrainian name is not.”",
    "“Three stars: the Ukrainian name is reliable.”"
   ],
   "family": "precision"
  },
  {
   "id": "s56",
   "type": "content",
   "kicker": "Question Three · Source 1",
   "title": "What IATE has confirmed",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ what a smart meter <b>is</b></span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ which <b>field</b> it belongs to</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ its English names and other EU equivalents</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ any <b>Ukrainian</b> word</span></span>"
   ]
  },
  {
   "id": "s57",
   "type": "content",
   "kicker": "Question Three · Source 2",
   "title": "Electropedia",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The dictionary of the International Electrotechnical Commission, written by <b>experts</b></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Search</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Result</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">лічильник, енергія</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ nothing</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">smart meter</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ nothing</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">smart meter<b>ing</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ a <b>technology</b>, not a device</span></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Good for: exact <b>borders</b> between concepts</span>"
   ],
   "teaches": [
    "concept: Electropedia"
   ]
  },
  {
   "id": "s58",
   "type": "content",
   "kicker": "Question Three · Source 3",
   "title": "Ukrainian law",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>zakon.rada.gov.ua</b>, the Law “On Energy Efficiency”, Article One, «Визначення термінів»</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Item</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Term</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">14</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">інтелектуальна <b>система обліку</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">15</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">інтелектуальний <b>лічильник</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The law, too, separates the <b>system</b> from the <b>device</b>.</span>"
   ],
   "teaches": [
    "concept: Ukrainian law"
   ]
  },
  {
   "id": "s59",
   "type": "content",
   "kicker": "Question Three · Source 3",
   "title": "Do the definitions match?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">IATE</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The law</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">measures energy use</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">sends the data</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">mentions</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a display for the customer</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the metering system</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The details differ. The <b>core concept</b> is the same.</span>"
   ]
  },
  {
   "id": "o1",
   "type": "open",
   "kicker": "One sentence",
   "needs": [
    "concept: IATE",
    "concept: Ukrainian law"
   ],
   "prompt": "The reviewer asks: “Why <b>інтелектуальний</b> and not <b>розумний</b>?”<br>Answer in <b>one sentence</b>. Name a source.",
   "placeholder": "Because…",
   "family": "justify"
  },
  {
   "id": "s60",
   "type": "content",
   "kicker": "Question Three · Source 3",
   "title": "Three sentences that win",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>The concept is the device in the <b>IATE</b> entry for smart meter.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>Ukrainian <b>law</b> defines it as інтелектуальний лічильник: Article One, item 15.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>The definitions <b>match</b>, so the legal term is preferred in this report.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Anyone can check it in two minutes.</span>"
   ]
  },
  {
   "id": "s61",
   "type": "content",
   "kicker": "Question Three · Source 3",
   "title": "The portal as a tool",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The button <b>«Терміни»</b>: all defined terms</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Earlier versions</b> of the law, by date</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Sometimes an official <b>English</b> translation</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t6",
   "needs": [
    "concept: Ukrainian law"
   ],
   "prompt": "<span style=\"font-size:17px;line-height:1.38;display:block;margin-bottom:6px\">The Law “On the Electricity Market”, “transmission system operator”:<br>English translation, <b>2021</b>: item <b>55</b><br>Ukrainian text, <b>today</b>: item <b>111</b></span>You write “Article 1, item 55”. What happens?",
   "options": [
    "Nothing: it is the same law",
    "The reader opens item 55 and finds another term",
    "The reader cannot open the law"
   ],
   "family": "scenario"
  },
  {
   "id": "s62",
   "type": "content",
   "kicker": "Question Three · Source 3",
   "title": "Read the date",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RULE</span>Take the item number from the <b>current Ukrainian</b> text.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">An old translation helps with the English <b>words</b>, not with the numbers.</span>"
   ]
  },
  {
   "id": "s63",
   "type": "content",
   "kicker": "Question Three · Source 3",
   "title": "For the purposes of this law",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">«…терміни вживаються в <b>такому значенні</b>»: a law defines a term for <b>itself</b>.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Your text</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The legal term is</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a contract, a report</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the natural choice</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a children’s book</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a source, not a <b>command</b></td></tr></table>"
   ]
  },
  {
   "id": "s64",
   "type": "content",
   "kicker": "Question Three · Source 4",
   "title": "When Ukrainian texts disagree",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>legal certainty</b> has four variants: правова <b>точність</b>, правова <b>визначеність</b>, юридична визначеність, законодавча визначеність</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">METHOD</span>IATE: English → the six <b>Slavic</b> languages of the EU, on one screen</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A neighbor gives a <b>hypothesis</b>. A <b>definition</b> confirms it.</span>"
   ],
   "teaches": [
    "concept: manual"
   ]
  },
  {
   "id": "m3",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "concept: IATE",
    "concept: Electropedia",
    "concept: Ukrainian law",
    "concept: manual"
   ],
   "prompt": "Where will you find the answer? One is extra.",
   "left": [
    "a device or a technology?",
    "its name in Polish and German?",
    "a name for a Ukrainian lawyer?",
    "four variants, no definition?"
   ],
   "right": [
    "the EU translation manual",
    "Ukrainian law",
    "the number of results",
    "IATE",
    "Electro­pedia"
   ],
   "family": "scenario"
  },
  {
   "id": "s65",
   "type": "content",
   "kicker": "Question Three",
   "title": "The chain is complete",
   "items": [
    "<svg viewBox=\"0 0 300 150\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"IATE confirms the concept, Ukrainian law confirms the name, the two definitions must match\"><defs><marker id=\"i2b\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"2\" y=\"4\" width=\"136\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"70\" y=\"24\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">IATE</text><text x=\"70\" y=\"41\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">concept</text><rect x=\"162\" y=\"4\" width=\"136\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"230\" y=\"24\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Ukrainian law</text><text x=\"230\" y=\"41\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">name</text><rect x=\"32\" y=\"98\" width=\"236\" height=\"46\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"118\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the definitions match</text><text x=\"150\" y=\"135\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">preferred term</text><path d=\"M70 52 V74 H110 V96\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i2b)\"/><path d=\"M230 52 V74 H190 V96\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#i2b)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Electropedia</b> sharpens the borders. The <b>manual</b> helps when no definition settles the name.</span>"
   ]
  },
  {
   "id": "s66",
   "type": "content",
   "kicker": "Question Three",
   "title": "What if the chain breaks?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>in-home display:</b> a small screen that shows the family how much electricity it uses</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Two laws and the Commercial Metering Code: <b>no</b> Ukrainian definition</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ENTRY</span>«домашній дисплей енергоспоживання», <b>not verified</b>, + which sources you checked</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">An unmarked guess looks like a <b>verified</b> decision.</span>"
   ],
   "teaches": [
    "concept: not verified"
   ]
  },
  {
   "id": "s67",
   "type": "content",
   "kicker": "Question Three",
   "title": "Look before you announce a gap",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“<b>Meter data hub</b>” sounds just as new.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ The Commercial Metering Code defines <b>Датахаб</b>.</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">You cannot hear the difference. You can only <b>look</b>.</span>"
   ]
  },
  {
   "id": "s68",
   "type": "content",
   "kicker": "Question Three",
   "title": "What is not a source",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ a <b>search engine</b></span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ a <b>language model</b></span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Both can help you <b>find</b> a source.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The model says: “It is the legal term.” You know it only after <b>you</b> open Article One.</span>"
   ]
  },
  {
   "id": "s69",
   "type": "content",
   "kicker": "Question Three · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\"><b>IATE</b> → the concept<br><b>Electropedia</b> → its borders<br><b>Ukrainian law</b> → the name</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Check the date and the source of every entry.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">No source? <b>Not verified</b>.</span>"
   ]
  },
  {
   "id": "y3q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Кількість результатів пошуку нічого не доводить: важливо, хто визначив термін.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Дефініція в законі збігається з дефініцією в IATE, отже, поняття те саме.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Жодне джерело не підтверджує цієї назви, тож ми позначили її як неперевірену.</span>"
   ],
   "family": "translate",
   "needs": [
    "term",
    "definition",
    "concept",
    "concept: not verified"
   ]
  },
  {
   "id": "y3a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> The number of search results proves nothing: what matters is who defined the <b>term</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> The <b>definition</b> in the law matches the one in IATE, so the <b>concept</b> is the same.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> No source confirms this name, so we have marked it as <b>not verified</b>.</span>"
   ],
   "family": "translate",
   "needs": [
    "term",
    "definition",
    "concept",
    "concept: not verified"
   ]
  },
  {
   "id": "q4",
   "type": "end",
   "kicker": "Question Four",
   "title": "What goes into a term entry, and how does it travel?"
  },
  {
   "id": "s70",
   "type": "content",
   "kicker": "Question Four",
   "title": "A broken glossary?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A colleague sends you a glossary. You double-click it:</span>",
    "<code style=\"display:block;font-size:15px;line-height:1.5;overflow-wrap:anywhere\">smart meter ; С–РЅС‚РµР»РµРєС‚СѓР°Р»СЊРЅРёР№ Р»С–С‡РёР»СЊРЅРёРє</code>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“The file is fine,” says the colleague. “It opens perfectly in <b>OmegaT</b>.”</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Your opinion",
   "id": "p2",
   "poll": true,
   "prompt": "Your screen shows <b>С–РЅС‚РµР»…</b> The colleague’s OmegaT shows <b>інтел…</b><br>Who is right?",
   "options": [
    "Me: the file is damaged",
    "The colleague: the file is fine",
    "Both of us"
   ],
   "family": "bet"
  },
  {
   "id": "s71",
   "type": "content",
   "kicker": "Question Four",
   "title": "Glossary or termbase?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Both are right: the letters are in the file, but the program read them with the <b>wrong key</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>termbase</b> <span class=\"muted\">/ˈtɜːrmbeɪs/</span><br>термінологічна база<br><i>a structured database: one entry = one concept</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Glossary</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Termbase</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a list, often two columns</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">definitions, sources, several names</td></tr></table>"
   ],
   "teaches": [
    "concept: termbase"
   ]
  },
  {
   "id": "s72",
   "type": "content",
   "kicker": "Question Four",
   "title": "One entry for our meter",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>term entry</b> <span class=\"muted\">/ˈtɜːrm ˌentri/</span><br>термінологічна стаття<br><i>the record for one concept</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Field</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Value</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">subject</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">energy</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">definition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">text + its source</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">EN</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">smart meter; intelligent meter</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">UK</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">інтелектуальний лічильник</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">source</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the Law, Art. One, item 15</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>status</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>?</b></td></tr></table>"
   ],
   "teaches": [
    "concept: term entry"
   ]
  },
  {
   "id": "s73",
   "type": "content",
   "kicker": "Question Four",
   "title": "The status of a name",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>term status</b> <span class=\"muted\">/ˈtɜːrm ˌsteɪtəs/</span><br>статус терміна<br><i>tells the user what to do with the name</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Status</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What to do</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>preferred</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">use it</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>admitted</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">acceptable, second choice</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>deprecated</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">avoid it, even if it is common</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>obsolete</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">no longer in use</td></tr></table>"
   ],
   "teaches": [
    "concept: term status"
   ]
  },
  {
   "id": "m4",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "term status",
    "concept: term status"
   ],
   "prompt": "A termbase for a <b>technical report</b>. Which status? One is extra.",
   "left": [
    "інтелекту­альний: in the law",
    "розумний: the client allows it in leaflets",
    "смарт-: common in news, not wanted here"
   ],
   "right": [
    "deprecated",
    "obsolete",
    "preferred",
    "admitted"
   ],
   "family": "label"
  },
  {
   "id": "s74",
   "type": "content",
   "kicker": "Question Four",
   "title": "Decisions, not laws of nature",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PREFERRED</span>інтелектуальний лічильник: the law defines it</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADMITTED</span>розумний лічильник: only the household leaflet</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DEPRECATED</span>смарт-лічильник: common in news</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The <b>note</b> says who decided and why.</span>"
   ]
  },
  {
   "id": "s75",
   "type": "content",
   "kicker": "Question Four",
   "title": "Four questions, one entry",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Which concept?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> What is it called in each language?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> How do we know?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Which name do we use here?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>smart meter = інтелектуальний лічильник</b> answers only number 2.</span>"
   ]
  },
  {
   "id": "s76",
   "type": "content",
   "kicker": "Question Four",
   "title": "The entry at work",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“Every <b>intelligent meter</b> must be replaced within ten years.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PANE</span>інтелектуальний лічильник · preferred · the Law, item 15</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">You do not have to know that “intelligent meter” is a rare synonym. <b>The entry knows it.</b></span>"
   ]
  },
  {
   "id": "s77",
   "type": "content",
   "kicker": "Question Four",
   "title": "The simplest file",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>CSV</b> <span class=\"muted\">/ˌsiː es ˈviː/</span><br>текстова таблиця<br><i>comma-separated values: a line = a row, a comma = a new column</i></span>",
    "<code style=\"display:block;font-size:15px;line-height:1.5;overflow-wrap:anywhere\">smart meter,інтелектуальний лічильник<br>intelligent meter,інтелектуальний лічильник</code>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Almost any program reads it. But it is <b>flat</b>: nothing says that the two lines are one concept.</span>"
   ],
   "teaches": [
    "concept: CSV"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t7",
   "needs": [
    "CSV",
    "concept: CSV"
   ],
   "prompt": "Columns: <b>EN, UK, source, status</b>. The line:<br><code style=\"font-size:15px\">smart meter,інтелектуальний лічильник,Article 1, item 15,preferred</code><br>What does the program put into <b>status</b>?",
   "options": [
    "preferred",
    "item 15",
    "Article 1, item 15"
   ],
   "family": "cause"
  },
  {
   "id": "s78",
   "type": "content",
   "kicker": "Question Four",
   "title": "A comma in the wrong place",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">source</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">status</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">?</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Article 1</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ item 15</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">preferred</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FIX 1</span>quotation marks: \"Article 1, item 15\"</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FIX 2</span>a <b>tab</b> between the columns</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Open the file once in a plain <b>text editor</b> and look.</span>"
   ]
  },
  {
   "id": "s79",
   "type": "content",
   "kicker": "Question Four",
   "title": "Right numbers, wrong letters",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>character encoding</b> <span class=\"muted\">/ˈkærəktər ɪnˌkoʊdɪŋ/</span><br>кодування символів<br><i>the rule that links each character to a number</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>UTF-8:</b> a number for every letter of every writing system</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The wrong rule → right numbers, <b>wrong letters</b>.<br>The data is intact.</span>"
   ],
   "teaches": [
    "concept: encoding"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t8",
   "needs": [
    "character encoding",
    "concept: encoding"
   ],
   "prompt": "The glossary opens as <b>С–РЅС‚РµР»…</b> in your spreadsheet. What do you do first?",
   "options": [
    "Save it, close it and open it again",
    "Close it <b>without saving</b> and import it as UTF-8",
    "Ask the colleague to type it again"
   ],
   "family": "scenario"
  },
  {
   "id": "s80",
   "type": "content",
   "kicker": "Question Four",
   "title": "Why Р and С?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">UTF-8 stores a Ukrainian letter as <b>two</b> numbers. The first is nearly always one of the same two.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The old Cyrillic encoding shows them as <b>Р</b> and <b>С</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FIX</span>spreadsheet → <b>import data</b> → UTF-8</span>"
   ]
  },
  {
   "id": "s81",
   "type": "content",
   "kicker": "Question Four",
   "title": "OmegaT and MateCat",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">OmegaT</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">MateCat</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">file</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">text, tabs between columns</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">spreadsheet</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">columns</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">source, target, comment</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">one for each language</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">extra</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Ctrl+Shift+G</b> adds a term</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a mark for a <b>forbidden</b> term</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>stemming</b> <span class=\"muted\">/ˈstemɪŋ/</span><br>стемінг, пошук за основою<br><i>the entry “meter” also finds “meters”</i></span>"
   ],
   "teaches": [
    "concept: stemming"
   ]
  },
  {
   "id": "s82",
   "type": "content",
   "kicker": "Question Four",
   "title": "When everything must travel",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>TBX</b> <span class=\"muted\">/ˌtiː biː ˈeks/</span><br>формат обміну термінологічними даними<br><i>TermBase eXchange, ISO 30042</i></span>",
    "<code style=\"display:block;font-size:15px;line-height:1.5;overflow-wrap:anywhere\">concept 1<br>&nbsp;EN smart meter · preferred<br>&nbsp;EN intelligent meter · admitted<br>&nbsp;UK інтелектуальний лічильник · preferred</code>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">In CSV, the link between synonyms depends on <b>luck</b>.</span>"
   ],
   "teaches": [
    "concept: TBX"
   ]
  },
  {
   "id": "s83",
   "type": "content",
   "kicker": "Question Four",
   "title": "Who owns the termbase?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A client changed a term. Ten older reports still use the old one.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RECORD</span>the new term: <b>preferred</b><br>the old one: <b>deprecated</b><br>the <b>date</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">No date → which entry is current?<br>No owner → a decision or a suggestion?</span>"
   ]
  },
  {
   "id": "m5",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "TBX",
    "CSV",
    "concept: TBX",
    "concept: CSV"
   ],
   "prompt": "What do you send? One is extra.",
   "left": [
    "a quick list for OmegaT",
    "synonyms, definitions and statuses",
    "something for a manager to read",
    "a term list for MateCat"
   ],
   "right": [
    "TBX",
    "a spread­sheet",
    "a formatted document",
    "TMX",
    "tab-separated text, UTF-8"
   ],
   "family": "genre"
  },
  {
   "id": "s84",
   "type": "content",
   "kicker": "Question Four",
   "title": "The same logic as in Lecture One",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">What does the next person need to <b>do</b>?</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">They…</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Send</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">load a list into a CAT tool</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a table in <b>its</b> format</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">import full entries</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>TBX</b>, after you check the version</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">read</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a document</td></tr></table>"
   ]
  },
  {
   "id": "s85",
   "type": "content",
   "kicker": "Question Four · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">One entry = one concept: names, sources, <b>status</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Store in <b>UTF-8</b>. Import with the right encoding.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\"><b>CSV</b> → a simple list<br><b>TBX</b> → the full entries</span>"
   ]
  },
  {
   "id": "y4q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> У термінологічній базі кожна термінологічна стаття описує одне поняття.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Без статусу терміна незрозуміло, яку з двох назв обрати.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Літери зникли не через CSV, а через хибне кодування символів.</span>"
   ],
   "family": "translate",
   "needs": [
    "termbase",
    "term entry",
    "term status",
    "CSV",
    "character encoding"
   ]
  },
  {
   "id": "y4a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> In a <b>termbase</b>, each <b>term entry</b> describes one concept.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Without the <b>term status</b>, it is not clear which of the two names to choose.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> The letters disappeared not because of the <b>CSV</b> file but because of the wrong <b>character encoding</b>.</span>"
   ],
   "family": "translate",
   "needs": [
    "termbase",
    "term entry",
    "term status",
    "CSV",
    "character encoding"
   ]
  },
  {
   "id": "y7q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> TBX зберігає зв’язок між синонімами.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Стемінг знаходить форму множини, але не синонім.</span>"
   ],
   "family": "translate",
   "needs": [
    "TBX",
    "stemming"
   ]
  },
  {
   "id": "y7a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> <b>TBX</b> keeps the link between synonyms.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> <b>Stemming</b> finds the plural form, but not a synonym.</span>"
   ],
   "family": "translate",
   "needs": [
    "TBX",
    "stemming"
   ]
  },
  {
   "id": "q5",
   "type": "end",
   "kicker": "Question Five",
   "title": "When is variation legitimate, and when is it an error?"
  },
  {
   "id": "s90",
   "type": "content",
   "kicker": "Question Five",
   "title": "Two documents, one well",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Document</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The mouth of the well</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">national standard</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>гирло</b> → гирлове устатковання</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">safety rules</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>устя</b> свердловини</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">And elsewhere: <b>обладнання</b> instead of устатковання.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Has someone made a mistake?</span>"
   ]
  },
  {
   "id": "s91",
   "type": "content",
   "kicker": "Question Five",
   "title": "Not necessarily",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>terminological variation</b> <span class=\"muted\">/ˌtɜːrmɪnəˌlɑːdʒɪkl ˌveriˈeɪʃn/</span><br>термінологічна варіативність<br><i>two names for one concept, or one name for two concepts</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Different <b>concepts</b>: capacity</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Different <b>rules</b>: гирло, устя</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Different <b>readers</b>: a leaflet is not a court</span>"
   ],
   "teaches": [
    "concept: variation"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t9",
   "needs": [
    "terminological variation",
    "concept: variation"
   ],
   "prompt": "Which case is a translator’s <b>error</b>?",
   "options": [
    "The leaflet says розумний, the report інтелектуальний",
    "The standard says гирло, the safety rules устя",
    "The contract says інтелектуальний in one clause and розумний in another"
   ],
   "family": "odd"
  },
  {
   "id": "s92",
   "type": "content",
   "kicker": "Question Five",
   "title": "The criterion",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Variation in the <b>language</b> is a fact.<br>Variation in <b>your translation</b> is a decision, usually a wrong one.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LEGITIMATE</span>different concepts, or different documents for different rules or readers</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ERROR</span>two names for one concept inside <b>one document</b></span>"
   ],
   "teaches": [
    "concept: criterion"
   ]
  },
  {
   "id": "s93",
   "type": "content",
   "kicker": "Question Five",
   "title": "The author does it too",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">An English report: <b>smart meter</b> × 38, <b>intelligent meter</b> × 2</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The same device, or an older model and a newer one?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Read the sentences around the two rare cases. They do not make it clear. <b>What now?</b></span>"
   ]
  },
  {
   "id": "o2",
   "type": "open",
   "kicker": "One sentence",
   "needs": [
    "concept: criterion"
   ],
   "prompt": "Write the client a <b>one-sentence query</b> about the two <b>intelligent meters</b>. It must be possible to answer it with “yes” or “no”.",
   "placeholder": "Is…",
   "family": "genre"
  },
  {
   "id": "s94",
   "type": "content",
   "kicker": "Question Five",
   "title": "A question, not a choice",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SAME DEVICE</span>the author’s style → keep the <b>one</b> preferred term</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NOT CLEAR</span>ask: “On page seven you write ‘intelligent meter’. Is this the <b>same device</b> as the smart meter elsewhere in the report?”</span>"
   ]
  },
  {
   "id": "s95",
   "type": "content",
   "kicker": "Question Five",
   "title": "A lawyer reads your contract",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Page three: <b>інтелектуальний</b> лічильник<br>Page nine: <b>розумний</b> лічильник</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“Is it a <b>different device</b>, with different obligations?”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Both names are correct Ukrainian. The translator created a question the author <b>never asked</b>.</span>"
   ]
  },
  {
   "id": "s96",
   "type": "content",
   "kicker": "Question Five",
   "title": "One concept, one name",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>terminology consistency</b> <span class=\"muted\">/ˌtɜːrmɪˈnɑːlədʒi kənˌsɪstənsi/</span><br>термінологічна узгодженість<br><i>one concept keeps one name throughout a project</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>MQM</b>, a typology of translation errors, lists:</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">· a <b>wrong</b> term<br>· <b>several</b> terms for one concept<br>· inconsistency with the <b>termbase</b></span>"
   ],
   "teaches": [
    "concept: consistency"
   ]
  },
  {
   "type": "mcq",
   "kicker": "Quick check",
   "id": "t10",
   "needs": [
    "terminology consistency",
    "termbase",
    "concept: consistency",
    "concept: term status"
   ],
   "prompt": "The termbase marks <b>смарт-лічильник</b> as deprecated. The translator used it <b>all 40 times</b>. What will the reviewer write?",
   "options": [
    "No error: the translation is consistent",
    "Several terms for one concept",
    "Inconsistent with the termbase"
   ],
   "family": "label"
  },
  {
   "id": "s97",
   "type": "content",
   "kicker": "Question Five",
   "title": "A machine never forgets",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OMEGAT</span><b>Check Issues → Terminology Issues:</b> the approved translation is not in the target</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MATECAT</span>highlights the term in yellow until its translation appears</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ MateCat’s guide does not list <b>Ukrainian</b> for this check.</span></span>"
   ],
   "teaches": [
    "concept: terminology check"
   ]
  },
  {
   "id": "s98",
   "type": "content",
   "kicker": "Question Five",
   "title": "A false alarm",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Glossary: <b>gate valve = засувка</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“Close the gate valve before the inspection.”<br><span style=\"color:var(--ok)\">✓ Перед оглядом закрийте <b>засувку</b>.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The program looks for <b>засувка</b> and reports an error. There is none.</span>"
   ]
  },
  {
   "id": "s99",
   "type": "content",
   "kicker": "Question Five",
   "title": "And a real error in silence",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">“The gate valve must be closed, and the gate valve must not leak.”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ <b>Засувка</b> має бути закрита, а <b>вентиль</b> не повинен пропускати.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>засувка</b> is there, so the program is satisfied. The reader sees <b>two devices</b>.</span>"
   ]
  },
  {
   "id": "m6",
   "type": "match",
   "kicker": "Quick check",
   "needs": [
    "concept: terminology check",
    "string"
   ],
   "prompt": "Glossary: <b>smart meter = інтелектуальний лічильник</b>. What does a string check do? One is extra.",
   "left": [
    "встановили інтелекту­альні лічильники",
    "встановили смарт-лічильник",
    "інтелекту­альний лічильник працює, розумний ні"
   ],
   "right": [
    "silence, but there is an error",
    "a useful warning",
    "the program corrects it",
    "a false alarm"
   ],
   "family": "cause"
  },
  {
   "id": "s100",
   "type": "content",
   "kicker": "Question Five",
   "title": "Test it in five minutes",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">How well does OmegaT cope with Ukrainian endings? <b>Do not assume. Test.</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>a tiny project with three segments</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>the term in three <b>case forms</b>: засувка, засувку, засувкою</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>run the check and read the report</span>"
   ]
  },
  {
   "id": "s101",
   "type": "content",
   "kicker": "Question Five",
   "title": "Places to look, not a verdict",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The check says</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">You</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“missing term”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">another <b>form</b>? Move on.<br>Another <b>name</b>? Decide.</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">nothing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">remember what it does <b>not</b> see</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">It does not see: synonyms outside the glossary, the wrong concept, a new name in the next segment.</span>"
   ]
  },
  {
   "id": "g3",
   "type": "gap",
   "kicker": "Last search",
   "needs": [
    "stem",
    "concept: criterion"
   ],
   "instruction": "You rejected <b>розумний</b> for the meter. Make sure that no form of it is left.",
   "prompt": "OmegaT, Ctrl+F. Search for: ___",
   "placeholder": "що шукати",
   "family": "form"
  },
  {
   "id": "s102",
   "type": "content",
   "kicker": "Question Five",
   "title": "Search for the rejected names",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Search</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Finds</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>смарт</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">смарт-лічильник, -а, -ів</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>розумн</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">розумний, розумного… and розумні мережі, which <b>stay</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A stem does not care about endings.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Next month, a second report: the same decisions, the same <b>search</b>.</span>"
   ]
  },
  {
   "type": "mcq",
   "kicker": "The same question again",
   "id": "t11",
   "needs": [
    "concept: IATE",
    "concept: Ukrainian law",
    "concept: criterion"
   ],
   "prompt": "An English technical report says <b>smart meter</b> 40 times. Which name do you write?",
   "options": [
    "розумний лічильник",
    "смарт-лічильник",
    "інтелектуальний лічильник"
   ],
   "family": "justify"
  },
  {
   "id": "s103",
   "type": "content",
   "kicker": "Question Five",
   "title": "A decision you can defend",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ the <b>concept</b>: IATE</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ the <b>name</b>: Article One, item 15</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ the <b>record</b>: source, status, note</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ the <b>check</b>: you know what its warnings mean</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The other two names are legitimate <b>in their own places</b>.</span>"
   ]
  },
  {
   "id": "s104",
   "type": "content",
   "kicker": "Question Five",
   "title": "And the smart grids?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">smart meter</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">інтелектуальний лічильник</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">smart grids</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">розумні мережі</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">You do not have to like the difference. You have to <b>keep</b> it.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">The word “smart” did not decide anything. The <b>concepts</b> did.</span>"
   ]
  },
  {
   "id": "s105",
   "type": "content",
   "kicker": "Question Five · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Variation is normal in a language. In <b>one translation</b>, one concept keeps one name.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">A check <b>points</b>. You decide.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">Test it with Ukrainian endings.</span>"
   ]
  },
  {
   "id": "y5q",
   "type": "content",
   "kicker": "Say it in English",
   "title": "How do you say it in English?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Термінологічна варіативність у мові — норма, але не в межах одного договору.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Термінологічна узгодженість не гарантує, що термін правильний.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Програма повідомила про помилку, бо не впізнала знахідного відмінка.</span>"
   ],
   "family": "translate",
   "needs": [
    "terminological variation",
    "terminology consistency"
   ]
  },
  {
   "id": "y5a",
   "type": "content",
   "kicker": "Say it in English",
   "title": "In English",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> <b>Terminological variation</b> is normal in a language, but not within one contract.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> <b>Terminology consistency</b> does not guarantee that the term is correct.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> The program reported an error because it did not recognize the accusative case.</span>"
   ],
   "family": "translate",
   "needs": [
    "terminological variation",
    "terminology consistency"
   ]
  },
  {
   "id": "sum",
   "type": "end",
   "kicker": "Lecture 2",
   "title": "Summing Up"
  },
  {
   "id": "s110",
   "type": "content",
   "kicker": "Summing Up",
   "title": "A procedure, not a preference",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CONCEPT</span>Christmas tree → фонтанна арматура</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CAPACITY</span>one English word, two Ukrainian names in one sentence</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PROGRAM</span>compares strings, so <b>you</b> build the glossary around concepts</span>"
   ]
  },
  {
   "id": "s111",
   "type": "content",
   "kicker": "Summing Up",
   "title": "Find and verify",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>By hand</b>: rare terms, but you tire</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Voyant</b>: what repeats, not what matters</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>A model</b>: fast, but find every item in the text</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>IATE</b> → concept · <b>law</b> → name · nothing → <b>not verified</b></span>"
   ]
  },
  {
   "id": "s112",
   "type": "content",
   "kicker": "Summing Up",
   "title": "Record and keep",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">One entry, one concept, every name with a <b>status</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>UTF-8</b> · CSV for a list · TBX for full entries</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">One document → one concept, <b>one name</b></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:19px;line-height:1.42\">The termbase remembers the decision for the <b>next</b> document.</span>"
   ]
  },
  {
   "id": "k1",
   "type": "content",
   "kicker": "Key Terms · 1/2",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">term</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">термін</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">concept</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">поняття</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">definition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">дефініція; визначення</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">term extraction</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">видобування термінів</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">candidate term</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">термін-кандидат</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">frequency list</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">частотний список</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">stop word</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">стоп-слово</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">collocation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">колокація</td></tr></table>"
   ]
  },
  {
   "id": "k2",
   "type": "content",
   "kicker": "Key Terms · 2/2",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">termbase</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">термінологічна база</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">term entry</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">термінологічна стаття</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">term status</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">статус терміна</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">CSV</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">текстова таблиця, CSV</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">character encoding</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">кодування символів</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">TBX</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">формат обміну термінологічними даними</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">terminological variation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">термінологічна варіативність</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">terminology consistency</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">термінологічна узгодженість</td></tr></table>"
   ]
  },
  {
   "id": "fin",
   "type": "end",
   "kicker": "Lecture 2",
   "title": "Self-check questions",
   "text": "Twelve questions are at the end of Lecture 2 in Moodle."
  }
 ]
};
/* лише для проєктора: більший текст, схеми й фото за висотою екрана */
if (typeof document !== "undefined") { const st = document.createElement("style"); st.textContent = ".slide.mode-screen{padding:3vh 5vw;gap:1.8vh}.mode-screen .s-h{font-size:min(3.4vw,6vh)}.mode-screen .s-items{gap:1.3vh}.mode-screen .s-items li{padding:1.4vh 1.6vw}\n.mode-screen .tp-t,.mode-screen .rc{font-size:min(1.9vw,3.4vh)!important}.mode-screen .tp-k{font-size:min(2.2vw,3.9vh)!important}.mode-screen .gt{font-size:min(1.8vw,3.1vh)!important}.mode-screen .rc>span:first-child{font-size:min(1.2vw,2.1vh)!important}\n.mode-screen .s-items li svg{width:auto!important;max-width:100%;height:23vh;margin:0 auto}.mode-screen .s-items li img{height:25vh!important;width:auto!important;max-width:100%}\n.mode-screen .s-h img,.mode-screen .s-prompt img{height:27vh!important;width:auto!important;max-width:100%}\n.mode-screen code{font-size:min(1.8vw,3.1vh)!important}.mode-screen .s-prompt>span{font-size:min(1.8vw,3.1vh)!important}\n"; document.head.appendChild(st); }
