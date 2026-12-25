/* Лекція 4 (ІТ у перекладі) · публічна частина (бачать студенти). Нотатки й ключі — у teacher.js (не публікується). */
window.LESSON = {
 "id": "itp-lecture4",
 "title": "Lecture 4 · Post-Editing: How Much Should You Change?",
 "audience": "Філологія (переклад) · 4th year, semester 8 · B2 · Information Technologies in Translation · lecture, group",
 "concept": "Презентація лекції: слайди йдуть строго за текстом Лекції 4 — п’ять питань, підсумок, ключові терміни; завдань для студентів немає. Увесь текст лекції — у нотатках викладача.",
 "slides": [
  {
   "id": "s01",
   "type": "title",
   "kicker": "Lecture 4",
   "title": "Post-Editing: How Much Should You Change?",
   "subtitle": "Постредагування: скільки треба змінювати?"
  },
  {
   "id": "s02",
   "type": "content",
   "kicker": "Introduction",
   "title": "After this lecture you can",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">choose between <b>light</b> and <b>full</b> post-editing</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">rewrite an <b>ambiguous</b> instruction in Simplified Technical English</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">read <b>effort</b> and <b>time</b> in a CAT tool report</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">choose between a <b>fuzzy match</b> and a <b>machine</b> suggestion</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">post-edit a <b>subtitle</b> within its limits</span>"
   ]
  },
  {
   "id": "s03",
   "type": "content",
   "kicker": "Introduction",
   "title": "Two post-editors, one report",
   "items": [
    "<svg viewBox=\"0 0 300 118\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Two post-editors: Olena changed about 60 percent of the words, Taras about 15 percent\"><text x=\"2\" y=\"14\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Olena</text><rect x=\"2\" y=\"22\" width=\"296\" height=\"26\" rx=\"6\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><rect x=\"2\" y=\"22\" width=\"178\" height=\"26\" rx=\"6\" fill=\"var(--accent)\"/><text x=\"190\" y=\"40\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">about 60%</text><text x=\"2\" y=\"72\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Taras</text><rect x=\"2\" y=\"80\" width=\"296\" height=\"26\" rx=\"6\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><rect x=\"2\" y=\"80\" width=\"44\" height=\"26\" rx=\"6\" fill=\"var(--accent)\"/><text x=\"56\" y=\"98\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">about 15%</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">How many of the machine’s words each of them changed</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A reviewer read both translations against the English: <b>no errors</b> in either of them.</span>"
   ]
  },
  {
   "id": "s04",
   "type": "content",
   "kicker": "Introduction",
   "title": "Who did the better job?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The usual answer</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The reason</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Olena</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">she worked <b>harder</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Taras</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">he worked <b>faster</b></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Both answers are <b>premature</b>, and both may be wrong. The number does not say whether the changes were <b>needed</b>.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">What was the translation for?</span>"
   ]
  },
  {
   "id": "s05",
   "type": "content",
   "kicker": "Introduction",
   "title": "Same numbers, two purposes",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The report is for</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Then</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an internal <b>meeting</b> the next morning</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">many of Olena’s changes were more than anyone required, and the client <b>paid</b> for that time</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the client’s <b>website</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Taras may have left sentences that are correct but <b>clumsy</b></td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The purpose of the text changes the verdict.</span>"
   ]
  },
  {
   "id": "s06",
   "type": "content",
   "kicker": "Introduction",
   "title": "The question of this lecture",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LECTURE 3</span>how a machine builds a translation, and how errors <b>hide</b> inside fluent sentences</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LECTURE 4</span>a person turns the machine’s output into a translation that <b>does its job</b></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">How much should that person change, and how do we know?</span>"
   ]
  },
  {
   "id": "s07",
   "type": "content",
   "kicker": "Introduction",
   "title": "Five questions",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> What is post-editing, and how much should you change?</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Can we make the source easier for the machine?</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> How do we measure the effort, and what do the numbers say?</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> What changes inside a CAT tool?</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>5</b> What if the translation must fit on a screen?</span>"
   ]
  },
  {
   "id": "q1",
   "type": "end",
   "kicker": "Question One",
   "title": "What is post-editing, and how much should you change?"
  },
  {
   "id": "s10",
   "type": "content",
   "kicker": "Question One",
   "title": "First the machine, then the person",
   "items": [
    "<svg viewBox=\"0 0 300 159\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"The machine translates first, the person edits after it\"><defs><marker id=\"a4a\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"36\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"25\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">source text</text><path d=\"M150 40 V56\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4a)\"/><rect x=\"40\" y=\"58\" width=\"220\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"75\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">raw output</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">the machine translates</text><path d=\"M150 100 V114\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4a)\"/><rect x=\"40\" y=\"116\" width=\"220\" height=\"40\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"133\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">translation</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">a person post-edits</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>post-editing</b> <span class=\"muted\">/ˌpoʊst ˈedɪtɪŋ/</span><br>постредагування<br><i>the correction of machine translation output by a person, so that the translation meets the requirements of its purpose</i></span>"
   ]
  },
  {
   "id": "s11",
   "type": "content",
   "kicker": "Question One",
   "title": "What the person receives",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>raw machine translation output</b> <span class=\"muted\">/rɔː/</span><br>необроблений (сирий) машинний переклад<br><i>exactly as the machine produced it</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Classic model</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Christmas tree</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ різдвяна ялинка</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">capacity × 2</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ потужність × 2</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">interconnector</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ з’єднувальне з’єднання</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">power plant</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ завод</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">inspection</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ перевірка</span><br><span style=\"color:var(--ok)\">✓ огляд</span></td></tr></table>"
   ]
  },
  {
   "id": "s12",
   "type": "content",
   "kicker": "Question One",
   "title": "Not the same as translating",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Translator</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Post-editor</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">starts from</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an empty line</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a sentence that already exists</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">main risk</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">to <b>make</b> an error</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">to <b>accept</b> one</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A fluent machine sentence pulls the reader along.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Every error you fail to notice goes straight to the client.</span>"
   ]
  },
  {
   "id": "s13",
   "type": "content",
   "kicker": "Question One",
   "title": "It begins with reading",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FIRST</span>the target <b>against the source</b>, sentence by sentence: wrong terms, reversed negation, wrong numbers, omissions</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THEN</span>the target <b>alone</b>, for fluency</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Without this reading, post-editing is just <b>proofreading</b> of a text whose meaning nobody has checked.</span>"
   ]
  },
  {
   "id": "s14",
   "type": "content",
   "kicker": "Question One",
   "title": "Two levels",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>light post-editing</b> <span class=\"muted\">/laɪt/</span><br>легке (поверхове) постредагування<br><i>a text the reader can understand correctly; it need not be as good as a human translation</i></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>full post-editing</b> <span class=\"muted\">/fʊl/</span><br>повне постредагування<br><i>a text comparable to a good human translation</i></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>ISO 18587</b> (2017) sets requirements for full and only <b>describes</b> light, in an annex.</span>"
   ]
  },
  {
   "id": "s15",
   "type": "content",
   "kicker": "Question One",
   "title": "Light: the TAUS guidelines",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ the meaning is <b>correct</b></span><br><span style=\"color:var(--ok)\">✓ nothing is <b>added or omitted</b></span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ basic <b>spelling</b> rules apply</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Not needed:<br><span style=\"color:var(--no)\">✗ corrections that are only a matter of <b>style</b></span><br><span style=\"color:var(--no)\">✗ <b>restructuring</b> just to sound more natural</span></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">For both levels: use as much of the raw output as possible.</span>"
   ]
  },
  {
   "id": "s16",
   "type": "content",
   "kicker": "Question One",
   "title": "Full: what is added",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Everything from light, <b>plus</b></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ grammar and syntax, spelling and punctuation</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ correct <b>formatting</b></span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ <b>key terminology</b> translated correctly; by ISO 18587, consistent and in line with the field</span></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The result is comparable to a good human translation.</span>"
   ]
  },
  {
   "id": "s17",
   "type": "content",
   "kicker": "Question One · Job 1: a meeting",
   "title": "Light: what must be fixed",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Raw output</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Why it must go</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">різдвяна ялинка</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">which equipment is meant? → <b>фонтанна арматура</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">потужність × 2</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">it hides the difference between what the plant <b>produces</b> and what the line can <b>carry</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">з’єднувальне з’єднання</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">it carries no meaning at all</td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">All three change or hide the meaning.</span>"
   ]
  },
  {
   "id": "s18",
   "type": "content",
   "kicker": "Question One · Job 1: a meeting",
   "title": "Light: what may stay",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Raw output</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Why it may stay</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">перевірка<br><span class=\"muted\">client: огляд</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">nothing is false: the inspection comes first, then the leak check, and the engineers <b>know the procedure</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">завод<br><span class=\"muted\">power plant</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>borderline</b> case: the engineers know which plant it is</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Consistency with the glossary is a requirement of <b>full</b> post-editing, not of light.</span>"
   ]
  },
  {
   "id": "s19",
   "type": "content",
   "kicker": "Question One · Job 2: a publication",
   "title": "Full: the maintenance report",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">All the fixes from job 1, <b>and also</b></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Raw output</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Published text</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">перевірка</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>огляд</b>, the client’s term</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">завод</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>електростанція</b></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Then read the Ukrainian <b>alone</b>, as a reader will meet it, and smooth anything that sounds translated.</span>"
   ]
  },
  {
   "id": "s20",
   "type": "content",
   "kicker": "Question One",
   "title": "One word, two verdicts",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">перевірка</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Verdict</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in a text for a <b>meeting</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ a word you may leave</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in a <b>published</b> report</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ an error you must fix</span></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The same word, in the same sentence.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The difference is not in the word. It is in the purpose of the translation.</span>"
   ]
  },
  {
   "id": "s21",
   "type": "content",
   "kicker": "Question One",
   "title": "Is this an improvement?",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MACHINE</span>«<b>Потім</b> перевірте, чи не протікає засувка».</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PERSON</span>«<b>Після цього</b> перевірте, чи не протікає засувка».</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Both sentences are correct Ukrainian. Both say the same thing.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The change reflects only the post-editor’s taste.</span>"
   ]
  },
  {
   "id": "s22",
   "type": "content",
   "kicker": "Question One",
   "title": "A change with a name",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>preferential change</b> <span class=\"muted\">/ˌprefəˈrenʃl/</span><br>необов’язкова, смакова правка<br><i>the post-editor prefers another wording, although the machine’s wording is already correct and suitable for the purpose</i></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Every translator has <b>favorite</b> words and structures, and the machine rarely uses the same ones.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">So the urge to rewrite is strong: the <b>classic temptation</b> of post-editing.</span>"
   ]
  },
  {
   "id": "s23",
   "type": "content",
   "kicker": "Question One",
   "title": "Why resist it?",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TIME</span>the client <b>pays</b> for it</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RISK</span>every change is a new chance to make a <b>mistake</b>: a dropped word, a changed number</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">METHOD</span>if you rewrite everything, you are <b>translating from scratch</b>, and the price agreed for post-editing no longer matches the work</span>"
   ]
  },
  {
   "id": "s24",
   "type": "content",
   "kicker": "Question One · Core skills",
   "title": "A strange skill to praise",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>find and fix <b>real</b> problems</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>work at a reasonable <b>speed</b></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>keep <b>preferential</b> changes to a minimum: the strange one</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Translators are trained to look for a better word.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Post-editing asks them to stop when the word is good enough for its purpose.</span>"
   ]
  },
  {
   "id": "s25",
   "type": "content",
   "kicker": "Question One",
   "title": "The opposite error: too little",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GUIDELINES</span>“use as much of the raw output as possible”, “no need to correct style”</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A TIRED PERSON</span>may read it as “<b>change nothing</b>”</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">But a holiday tree on a gas well is not a matter of style.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Leave it, and you have not done light post-editing. You have done no post-editing at all.</span>"
   ]
  },
  {
   "id": "s26",
   "type": "content",
   "kicker": "Question One",
   "title": "Both levels are careful",
   "items": [
    "<svg viewBox=\"0 0 300 166\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Light post-editing cares about meaning; full post-editing cares about meaning, form, terminology and style\"><rect x=\"2\" y=\"2\" width=\"296\" height=\"162\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"24\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">FULL</text><rect x=\"50\" y=\"34\" width=\"200\" height=\"52\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"55\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--accent)\">LIGHT</text><text x=\"150\" y=\"75\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--ink)\">meaning</text><text x=\"150\" y=\"108\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--ink)\">+ form</text><text x=\"150\" y=\"130\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--ink)\">+ terminology</text><text x=\"150\" y=\"152\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--ink)\">+ style</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">They are not a scale from careful to careless. They differ in <b>what they care about</b>.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">In both, every sentence is read against the source.</span>"
   ]
  },
  {
   "id": "s27",
   "type": "content",
   "kicker": "Question One",
   "title": "Who decides the level?",
   "items": [
    "<svg viewBox=\"0 0 300 150\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"The purpose decides the level, the level decides the changes\"><defs><marker id=\"a4b\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"50\" y=\"2\" width=\"200\" height=\"36\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"25\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the purpose</text><path d=\"M150 40 V56\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4b)\"/><rect x=\"50\" y=\"58\" width=\"200\" height=\"36\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"81\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the level: light or full</text><path d=\"M150 96 V112\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4b)\"/><rect x=\"50\" y=\"114\" width=\"200\" height=\"36\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"137\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">what you change</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Not the post-editor. The level is part of the job, agreed with the <b>client</b> before the work starts.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Nobody told you the level? Ask.</span>"
   ]
  },
  {
   "id": "s28",
   "type": "content",
   "kicker": "Question One",
   "title": "An outdated standard?",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THEN</span>machine output was often <b>barely readable</b></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NOW</span>neural output is usually <b>fluent</b>: a “comprehensible” text often arrives straight from the machine</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DRAFT</span>the new edition says “<b>non-human</b> translation output”: wide enough for large language models</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The core idea remains: the purpose decides the level.</span>"
   ]
  },
  {
   "id": "s29",
   "type": "content",
   "kicker": "Question One",
   "title": "Back to Olena and Taras",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The job was</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Then</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>light</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Olena’s 60% probably contains many <b>preferential</b> changes</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>full</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Taras’s 15% may have left <b>clumsy</b> sentences that a published text cannot keep</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">We still cannot say who did better. But we know <b>what to ask</b>.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The number alone settles nothing.</span>"
   ]
  },
  {
   "id": "s30",
   "type": "content",
   "kicker": "Question One · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Light</b> fixes everything that changes or hides the meaning.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Full</b> also fixes grammar, terminology and style.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The <b>purpose</b> of the translation decides the level.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Do not rewrite a correct sentence just to suit your taste.</span>"
   ]
  },
  {
   "id": "q2",
   "type": "end",
   "kicker": "Question Two",
   "title": "Can we make the source easier for the machine?"
  },
  {
   "id": "s31",
   "type": "content",
   "kicker": "Question Two",
   "title": "One line from a manual",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">“Make sure the line is dead before you touch it.”</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The words</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">What an electrician reads</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">line</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an <b>electrical</b> line</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">dead</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">there is <b>no voltage</b> on it</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">it</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the line</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A <b>live</b> line has voltage on it. Touching it can kill you.</span>"
   ]
  },
  {
   "id": "s32",
   "type": "content",
   "kicker": "Question Two",
   "title": "Two models, two hazards",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>«Переконайтеся, що лінія без напруги, перш ніж торкатися її».<br><span style=\"color:var(--ok)\">✓ correct</span></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>«Перш ніж торкатися <b>магістралі</b>, переконайтеся, що в ній відсутній <b>тиск</b>».<br><span style=\"color:var(--no)\">✗ a pipeline and its pressure</span></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The electrician checks the pressure. Nothing warns them about the voltage.</span>"
   ]
  },
  {
   "id": "s33",
   "type": "content",
   "kicker": "Question Two",
   "title": "Three chances to go wrong",
   "items": [
    "<svg viewBox=\"0 0 300 104\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"The word line can be a power line, a pipeline or a line of text\"><defs><marker id=\"a4c\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"100\" y=\"2\" width=\"100\" height=\"32\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"23\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">“line”</text><path d=\"M120 36 L56 62\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4c)\"/><path d=\"M150 36 V62\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4c)\"/><path d=\"M180 36 L244 62\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4c)\"/><rect x=\"2\" y=\"66\" width=\"92\" height=\"34\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"48\" y=\"88\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">power line</text><rect x=\"104\" y=\"66\" width=\"92\" height=\"34\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"88\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">pipeline</text><rect x=\"206\" y=\"66\" width=\"92\" height=\"34\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"252\" y=\"88\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">line of text</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>dead</b>: an informal sense; the everyday meaning has nothing to do with voltage</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>it</b>: must be linked back to the right noun</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The better model, Advanced, made the worse error.</span>"
   ]
  },
  {
   "id": "s34",
   "type": "content",
   "kicker": "Question Two",
   "title": "The same instruction, rewritten",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">“Make sure that there is no voltage on the cable before you touch the cable.”</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>«Перш ніж торкатися кабелю, переконайтеся, що на ньому немає напруги».</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>«Переконайтеся, що на кабелі немає напруги, перш ніж торкатися його».</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Both are correct. The English changed, and the danger <b>disappeared</b>.</span>"
   ]
  },
  {
   "id": "s35",
   "type": "content",
   "kicker": "Question Two",
   "title": "Before and after the machine",
   "items": [
    "<svg viewBox=\"0 0 300 210\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Source text, pre-editing, machine translation, raw output, post-editing, translation\"><defs><marker id=\"a4d\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"60\" y=\"2\" width=\"180\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"23\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">source text</text><path d=\"M150 36 V50\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4d)\"/><rect x=\"20\" y=\"52\" width=\"260\" height=\"40\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"69\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">PRE-editing</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">prevents some of the damage</text><path d=\"M150 94 V108\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4d)\"/><rect x=\"60\" y=\"110\" width=\"180\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"131\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">machine translation</text><path d=\"M150 144 V158\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4d)\"/><rect x=\"20\" y=\"160\" width=\"260\" height=\"40\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"177\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">POST-editing</text><text x=\"150\" y=\"194\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">repairs the output</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>pre-editing</b> <span class=\"muted\">/ˌpriː ˈedɪtɪŋ/</span><br>попереднє редагування<br><i>editing a source text before machine translation, to remove features that are likely to cause errors</i></span>"
   ]
  },
  {
   "id": "s36",
   "type": "content",
   "kicker": "Question Two",
   "title": "Rules, not intuition",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>controlled language</b> <span class=\"muted\">/kənˌtroʊld ˈlæŋɡwɪdʒ/</span><br>контрольована мова<br><i>a restricted form of a natural language: limited vocabulary and grammar, clearer and easier to translate</i></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Simplified Technical English</b> <span class=\"muted\">/ˈsɪmplɪfaɪd/</span><br>спрощена технічна англійська<br><i>the best known one for technical texts: the standard ASD-STE100, created for aircraft maintenance</i></span>"
   ]
  },
  {
   "id": "s37",
   "type": "content",
   "kicker": "Question Two",
   "title": "Why aircraft?",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A misunderstood instruction on an aircraft can be <b>fatal</b>.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">When</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">What happened</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">around 1980</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">manuals are in English; mechanics all over the world read them, many <b>not native speakers</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">then</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the European manufacturers’ association develops <b>AECMA Simplified English</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">January 2025</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Issue 9</b> of ASD-STE100: “a standard for technical documentation”</td></tr></table>"
   ]
  },
  {
   "id": "s38",
   "type": "content",
   "kicker": "Question Two",
   "title": "Rules 1 and 2",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1 · LENGTH</span>a <b>procedure</b> (what to do): no more than <b>20</b> words in a sentence<br>a <b>description</b> (how it works): no more than <b>25</b></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2 · ONE INSTRUCTION</span>per sentence</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Disconnect the hose and clean the pump.</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Disconnect the hose. Clean the pump.</span></span>"
   ]
  },
  {
   "id": "s39",
   "type": "content",
   "kicker": "Question Two",
   "title": "Rules 3 and 4",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3 · ONE MEANING</span>per word, from a dictionary of <b>approved</b> words; no “dead” for “without voltage”</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">4 · ACTIVE VOICE</span>in procedures: the reader must know <b>who does what</b></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ The valve is to be closed.</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Close the valve.</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">There are more rules, but these four carry most of the effect.</span>"
   ]
  },
  {
   "id": "s40",
   "type": "content",
   "kicker": "Question Two · Test 1",
   "title": "Clean what?",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">“Disconnect the hose from the pump before you clean <u>it</u>.”</span><span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">It = the hose or the pump?</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>«перед <b>його</b> очищенням»: still unclear</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>«Перед очищенням від’єднайте шланг…»: does not say <b>what</b> to clean</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PRE-EDITED</span>“Disconnect the hose from the pump. Then clean <b>the pump</b>.” <span style=\"color:var(--ok)\">✓ both correct</span></span>"
   ]
  },
  {
   "id": "s41",
   "type": "content",
   "kicker": "Question Two · Test 2",
   "title": "Isolate the meter",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">“<u>Isolate</u> the meter before the test.”</span><span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">For an electrician: disconnect it from the supply.</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BOTH MODELS</span>«…<b>ізолюйте</b>…»: a reader will probably think of <b>insulation</b></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PRE-EDITED</span>“<b>Disconnect</b> the meter from the electrical supply before the test.”</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>«<b>Від’єднайте</b> лічильник від електромережі…»</span>"
   ]
  },
  {
   "id": "s42",
   "type": "content",
   "kicker": "Question Two · Test 3",
   "title": "Torque in sequence",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">“<u>Torque</u> the flange bolts <u>in sequence</u>.”</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The words</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">For a mechanic</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">flange</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a flat ring on a pipe</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">torque</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">tighten with a <b>specified turning force</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in sequence</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in a <b>fixed pattern</b>, usually on a diagram</td></tr></table>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>«…<b>по черзі</b>»: one by one, no pattern</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>«…у <b>визначеній послідовності</b>»: better</span>"
   ]
  },
  {
   "id": "s43",
   "type": "content",
   "kicker": "Question Two · Test 3",
   "title": "Keep the torque",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PRE-EDITED</span>“Tighten the flange bolts to the <b>specified torque</b> in the sequence that the <b>diagram</b> shows.”</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>«Затягніть болти фланця із зазначеним моментом затягування у послідовності, показаній на схемі».</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ A careless “tighten the bolts” loses the torque.</span></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The machine would have translated that loss perfectly.</span>"
   ]
  },
  {
   "id": "s44",
   "type": "content",
   "kicker": "Question Two",
   "title": "A heavy sentence of 31 words",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SOURCE</span>“Prior to the commencement of maintenance on the regulator, the inlet valve is to be closed and the downstream pressure verified as having fallen to zero, failing which gas may escape.”</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Long, passive, full of formal phrases</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">A surprise: both models translated it correctly.</span>"
   ]
  },
  {
   "id": "s45",
   "type": "content",
   "kicker": "Question Two",
   "title": "What still breaks the machine",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Older systems</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Neural systems</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">length</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ often trouble</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ far less trouble</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">ambiguity</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ trouble</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ <b>still</b> trouble</span></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">· a word with several meanings<br>· an informal sense<br>· a pronoun that can point to <b>two nouns</b></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">These are exactly the things that a controlled language removes.</span>"
   ]
  },
  {
   "id": "s46",
   "type": "content",
   "kicker": "Question Two",
   "title": "Clear for people, clear for machines",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Simplified Technical English was designed for <b>human</b> readers first.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A mechanic who learned English as a second language reads “<b>Close the valve</b>” faster and more safely than “The valve is to be closed”.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">A sentence that leaves a human no choice of meaning leaves the machine no choice either.</span>"
   ]
  },
  {
   "id": "s47",
   "type": "content",
   "kicker": "Question Two",
   "title": "A checklist for every sentence",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>In a procedure: does it contain <b>one action</b>?</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>Does every <b>pronoun</b> point to one noun only?</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>Is every word used in its <b>plain, dictionary</b> sense?</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">4</span>Is it clear <b>who does what</b>?</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Four questions remove most of the traps we have just seen.</span>"
   ]
  },
  {
   "id": "s48",
   "type": "content",
   "kicker": "Question Two",
   "title": "Who may pre-edit?",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The source text belongs to the <b>client</b>.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Text</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Pre-edit it?</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a law, a contract, a published standard</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ its exact wording has <b>legal force</b></span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a company’s own manuals, translated into ten languages</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ the client controls the source and wants it controlled</span></td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">One hour on the English may save an hour in each of the ten languages.</span>"
   ]
  },
  {
   "id": "s49",
   "type": "content",
   "kicker": "Question Two",
   "title": "A private copy",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The original stays <b>untouched</b>. The pre-edited copy is only input for the machine.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Your decision about meaning</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The machine</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“the line” = “the cable”: <b>right</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translates it well</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>wrong</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translates your mistake perfectly</td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Pre-editing does not remove the need to understand the source. It moves that moment earlier.</span>"
   ]
  },
  {
   "id": "s50",
   "type": "content",
   "kicker": "Question Two · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Pre-editing gives the machine <b>fewer chances</b> to go wrong.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A neural system copes with long sentences, but not with <b>ambiguity</b>.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The rules that matter most:</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">one meaning per word<br>one instruction per sentence<br>a clear subject and object</span>"
   ]
  },
  {
   "id": "q3",
   "type": "end",
   "kicker": "Question Three",
   "title": "How do we measure post-editing effort?"
  },
  {
   "id": "s51",
   "type": "content",
   "kicker": "Question Three",
   "title": "What do the numbers measure?",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">60% and 15% came from a CAT tool.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>post-editing effort</b> <span class=\"muted\">/ˈefərt/</span><br>зусилля постредагування<br><i>the work a person needs to turn raw machine output into a translation that meets its requirements</i></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Hans P. Krings</b>, “Repairing Texts” (in English, 2001): effort has <b>three dimensions</b>.</span>"
   ]
  },
  {
   "id": "s52",
   "type": "content",
   "kicker": "Question Three",
   "title": "Three dimensions of effort",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEMPORAL</span>the <b>time</b> the work takes; the easiest to measure</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TECHNICAL</span>words deleted, inserted, moved; seen in <b>keystrokes</b>, or by comparing the raw output with the final text</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">COGNITIVE</span>reading, noticing, weighing two terms, deciding; it <b>cannot be seen</b></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Krings asked post-editors to <b>think aloud</b>, to catch at least part of it.</span>"
   ]
  },
  {
   "id": "s53",
   "type": "content",
   "kicker": "Question Three",
   "title": "Where the time goes",
   "items": [
    "<svg viewBox=\"0 0 300 112\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Thinking takes time and typing takes time\"><defs><marker id=\"a4e\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"138\" height=\"42\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"71\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">thinking</text><text x=\"71\" y=\"37\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">cognitive effort</text><rect x=\"160\" y=\"2\" width=\"138\" height=\"42\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"229\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">typing</text><text x=\"229\" y=\"37\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">technical effort</text><path d=\"M71 46 L128 68\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4e)\"/><path d=\"M229 46 L172 68\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4e)\"/><rect x=\"80\" y=\"70\" width=\"140\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"87\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">time</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">temporal effort</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Thinking takes time, and typing takes time: for Krings, time is the <b>result</b> of the other two.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The thinking is the part that no ordinary report shows.</span>"
   ]
  },
  {
   "id": "s54",
   "type": "content",
   "kicker": "Question Three",
   "title": "Counting the changes",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>edit distance</b> <span class=\"muted\">/ˈedɪt ˌdɪstəns/</span><br>редакційна відстань<br><i>the smallest number of operations (inserting, deleting, replacing, moving a word) that turns one text into another</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The final sentence</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Edit distance</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">identical to the machine’s</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>0</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">completely rewritten</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">close to the <b>length</b> of the sentence</td></tr></table>"
   ]
  },
  {
   "id": "s55",
   "type": "content",
   "kicker": "Question Three",
   "title": "Two figures in MateCat",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Figure</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">What it shows</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>PEE</b><br>Post-Editing Effort</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">how much of the machine’s suggestion you <b>changed</b>, in percent</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>TTE</b><br>Time to Edit</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">how <b>long</b> you spent on a segment: checking, editing, saving</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Olena’s 60% and Taras’s 15% are values of <b>PEE</b>.</span>"
   ]
  },
  {
   "id": "s56",
   "type": "content",
   "kicker": "Question Three",
   "title": "Example 1: the holiday tree",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Перевірте <s style=\"color:var(--no)\">«різдвяну ялинку»</s> <b style=\"color:var(--ok)\">фонтанну арматуру</b> до настання заморозків.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Words in the sentence</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Words changed</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Share</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">6</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">2</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>about a third</b></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A <b>puzzling term</b> has been fixed.</span>"
   ]
  },
  {
   "id": "s57",
   "type": "content",
   "kicker": "Question Three",
   "title": "Example 2: the pump",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Після огляду насос <s style=\"color:var(--no)\">не</s> <s style=\"color:var(--no)\">обов’язково</s> <b style=\"color:var(--ok)\">заборонено</b> знову вмикати.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Words in the sentence</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Operations</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Share</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">7</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">2</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>close to a third</b></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The English <b>forbids</b> it; now the Ukrainian does too. This may have saved a pump, or a person.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">PEE shows how much text changed. It does not show how much the change mattered.</span>"
   ]
  },
  {
   "id": "s58",
   "type": "content",
   "kicker": "Question Three",
   "title": "What does a high PEE mean?",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">EITHER</span>hard work on <b>poor</b> machine output</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OR</span><b>over-editing</b>: a correct sentence rewritten because someone likes another word order</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">In the second case the change is preferential and adds <b>nothing</b>.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The number cannot tell them apart.</span>"
   ]
  },
  {
   "id": "s59",
   "type": "content",
   "kicker": "Question Three",
   "title": "What does a long TTE mean?",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The clock runs while the segment is open.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Ten minutes on one segment</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Needed?</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a hard sentence</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a careful search for one term</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a phone call, a cup of coffee</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ no</span></td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">A long time has many explanations. The figure gives none.</span>"
   ]
  },
  {
   "id": "s60",
   "type": "content",
   "kicker": "Question Three",
   "title": "Left out of the average PEE",
   "items": [
    "<svg viewBox=\"0 0 300 96\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"MateCat leaves out segments under half a second per word and over twenty-five seconds per word\"><rect x=\"2\" y=\"30\" width=\"66\" height=\"26\" fill=\"var(--no-soft)\" stroke=\"var(--no)\"/><rect x=\"68\" y=\"30\" width=\"164\" height=\"26\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><rect x=\"232\" y=\"30\" width=\"66\" height=\"26\" fill=\"var(--no-soft)\" stroke=\"var(--no)\"/><text x=\"35\" y=\"48\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"var(--no)\">left out</text><text x=\"150\" y=\"48\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"var(--ok)\">counted in the PEE</text><text x=\"265\" y=\"48\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"var(--no)\">left out</text><text x=\"68\" y=\"74\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">0.5</text><text x=\"232\" y=\"74\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">25</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">seconds per word</text><text x=\"35\" y=\"20\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink)\">not read?</text><text x=\"265\" y=\"20\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink)\">a break?</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Over <b>25 seconds</b> per word: the time may well include a break.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Under <b>half a second</b> per word: most likely confirmed without being read.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Nobody reads a sentence against its source that fast.</span>"
   ]
  },
  {
   "id": "s61",
   "type": "content",
   "kicker": "Question Three",
   "title": "A warning, not a success",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The report shows</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">It looks like</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">It may mean</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a very low PEE<br>+ a very short time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an excellent machine</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">suggestions accepted <b>without checking</b></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The numbers look like efficiency.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">In fact, nobody did the reading that post-editing requires.</span>"
   ]
  },
  {
   "id": "s62",
   "type": "content",
   "kicker": "Question Three",
   "title": "The process, not the result",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Effort figures</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Quality figures</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">question</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">How much <b>work</b> did this take?</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Is the result <b>good enough</b>?</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in MateCat</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">PEE, TTE</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">error points per 1,000 reviewed words</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">who</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the tool counts</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>reviewer</b> marks errors by category and severity</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A client needs <b>both</b>: speed without quality is waste.</span>"
   ]
  },
  {
   "id": "s63",
   "type": "content",
   "kicker": "Question Three",
   "title": "As good as a human translation?",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Full post-editing aims at a text “comparable to a human translation”.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">But human translations <b>vary in quality</b> too (O’Brien).</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">VAGUE</span>an ideal human translation that nobody has defined</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BETTER</span>the quality the client <b>needs</b>, written in a <b>specification</b></span>"
   ]
  },
  {
   "id": "s64",
   "type": "content",
   "kicker": "Question Three",
   "title": "What PEE tells an agency",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Averaged over many segments and several careful post-editors:</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">They change</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The engine</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">So</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">60%</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>poor</b> for this text</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">perhaps another engine, an adaptive one, or a glossary</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">10%</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>suits</b> the text well</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">it saves work here</td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The numbers show where the machine saves work and where it only creates work.</span>"
   ]
  },
  {
   "id": "s65",
   "type": "content",
   "kicker": "Question Three",
   "title": "What the report tells you",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">In your own report</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Ask yourself</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a very <b>short</b> time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Did I really read it?</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">effort always <b>high</b> on one type of text</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Does the engine suit it? Tell the project manager.</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">several <b>minutes</b> on one segment</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Was it a term? Where else does it return?</td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The report is a map of where your attention went.</span>"
   ]
  },
  {
   "id": "s66",
   "type": "content",
   "kicker": "Question Three",
   "title": "Three pieces of information",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">To judge Olena and Taras we need</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>the <b>level</b> that was ordered</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>the <b>quality</b> of the result, measured by a reviewer</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>the <b>nature</b> of the changes: necessary or preferential?</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">PEE alone is not enough.</span>"
   ]
  },
  {
   "id": "s67",
   "type": "content",
   "kicker": "Question Three",
   "title": "Now we can judge",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The job</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Olena, 60%</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Taras, 15%</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>light</b>, both texts passed review</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">correct, but probably many preferential changes</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">did what was asked</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>full</b>, for publication</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">may simply reflect the stylistic work the text needs</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">perhaps fine; the reviewer should look again for clumsy sentences</td></tr></table>"
   ]
  },
  {
   "id": "s68",
   "type": "content",
   "kicker": "Question Three",
   "title": "The answer is a question",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">What was the translation for?</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The same pair of numbers can describe a <b>good</b> post-editor and a <b>poor</b> one.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Only two things can tell us which:<br>· the <b>purpose</b><br>· a <b>review</b> of the result</span>"
   ]
  },
  {
   "id": "s69",
   "type": "content",
   "kicker": "Question Three · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Effort has three dimensions: <b>time</b>, <b>editing operations</b>, <b>thinking</b>.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>PEE</b>: how much was changed<br><b>TTE</b>: how long it took</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Neither shows the thinking. Neither measures <b>quality</b>.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Read them together with the level that was ordered and a review of the result.</span>"
   ]
  },
  {
   "id": "q4",
   "type": "end",
   "kicker": "Question Four",
   "title": "What changes when the memory and the glossary are switched on?"
  },
  {
   "id": "s70",
   "type": "content",
   "kicker": "Question Four",
   "title": "The machine rarely comes alone",
   "items": [
    "<svg viewBox=\"0 0 300 140\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"A segment with two suggestions above it: a fuzzy match of 85 percent and a machine suggestion\"><defs><marker id=\"a4f\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"142\" height=\"48\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"73\" y=\"23\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">fuzzy match</text><text x=\"73\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">85% similar</text><rect x=\"156\" y=\"2\" width=\"142\" height=\"48\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"227\" y=\"23\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">machine</text><text x=\"227\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">for this sentence</text><path d=\"M73 52 V74\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4f)\"/><path d=\"M227 52 V74\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4f)\"/><rect x=\"2\" y=\"78\" width=\"296\" height=\"58\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the editing field</text><text x=\"150\" y=\"122\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink)\">Which one do you start from?</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">In a CAT tool the segment also has a <b>translation memory</b> behind it and a <b>glossary</b> beside it.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">This changes the post-editor’s work in ways that are easy to <b>miss</b>.</span>"
   ]
  },
  {
   "id": "s71",
   "type": "content",
   "kicker": "Question Four",
   "title": "A fuzzy match",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ It comes from an earlier sentence that a <b>person</b> once confirmed.</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Many tools <b>highlight</b> where the old source differs from the new one.</span></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BUT</span>Lecture One: the pump that <b>must</b> or <b>must not</b> be restarted. One short word reversed the instruction.</span>"
   ]
  },
  {
   "id": "s72",
   "type": "content",
   "kicker": "Question Four",
   "title": "Two kinds of risk",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Fuzzy match</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Machine</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">made for</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an <b>earlier</b> sentence</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">exactly <b>this</b> sentence</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a human decision</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ none</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">main risk</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in the <b>difference</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>anywhere</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">does the tool show it?</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ many tools do</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ no</span></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A machine suggestion looks <b>finished</b> whether it is right or wrong.</span>"
   ]
  },
  {
   "id": "s73",
   "type": "content",
   "kicker": "Question Four",
   "title": "Start from the match",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MEMORY</span>“Close the gate valve before the inspection.”<br>«Перед оглядом закрийте засувку».</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TODAY</span>“Close the gate valve <b>slowly</b> before the inspection.”</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Add <b>повільно</b>, read against the source, confirm.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">огляд and засувка are already in place: a person put them there.</span>"
   ]
  },
  {
   "id": "s74",
   "type": "content",
   "kicker": "Question Four",
   "title": "Starting from the machine",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The machine may write</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\"></th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">огляд</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ the client’s term</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">перевірка</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ as the Classic model did</span></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Nothing on the screen tells you <b>which</b>. So you must check <b>every</b> word, not just one.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Here the match is clearly the better starting point.</span>"
   ]
  },
  {
   "id": "s75",
   "type": "content",
   "kicker": "Question Four",
   "title": "A practical rule",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The fuzzy match</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Start from</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>high</b>, small highlighted difference</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the <b>match</b>: fix exactly the difference</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>lower</b>, or the difference touches the core of the sentence</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the <b>machine</b> may be better</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">In both cases, read the result against the source before you confirm.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Whatever you start from, you sign the final sentence.</span>"
   ]
  },
  {
   "id": "s76",
   "type": "content",
   "kicker": "Question Four",
   "title": "Two places for a glossary",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">A glossary</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">What it does</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">inside the translation <b>engine</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>forces</b> listed terms into the output</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">inside the <b>CAT tool</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>shows</b> approved translations beside the segment; usually the machine’s suggestion does not change</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The <b>terminology check</b> in OmegaT then warns you when an approved term seems to be missing.</span>"
   ]
  },
  {
   "id": "s77",
   "type": "content",
   "kicker": "Question Four",
   "title": "The right sense at the right moment",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Machine translation is weakest in its <b>terms</b>: the everyday sense is more common in the training texts than the technical one.</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MACHINE</span>перевірка</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GLOSSARY</span>inspection = <b>огляд</b></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Side by side, the mismatch is hard to miss.</span>"
   ]
  },
  {
   "id": "s78",
   "type": "content",
   "kicker": "Question Four",
   "title": "The terminology check",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">It compares only <b>letters</b>.</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FALSE ALARM</span>it says <b>засувка</b> is missing, but <b>засувку</b> is there</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SILENCE</span>the approved term appears once, and a <b>second name</b> for the same concept stands beside it</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The check helps you look. It does not look for you.</span>"
   ]
  },
  {
   "id": "s79",
   "type": "content",
   "kicker": "Question Four",
   "title": "One click, a thousand segments",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>pre-translation</b> <span class=\"muted\">/ˌpriː trænzˈleɪʃn/</span><br>пакетний попередній переклад<br><i>automatic filling of all segments with memory matches or machine translation before the translator starts</i></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A thousand <b>empty</b> segments become a thousand <b>full</b> ones.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">It saves time and hides risk in equal measure.</span>"
   ]
  },
  {
   "id": "s80",
   "type": "content",
   "kicker": "Question Four",
   "title": "The document looks finished",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Every segment already holds a fluent sentence, so the work <b>feels</b> like checking a finished text.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">You confirm, the tool marks it as <b>translated</b>, the progress bar climbs.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Nobody sees which segments were read and which were only confirmed.</span>"
   ]
  },
  {
   "id": "s81",
   "type": "content",
   "kicker": "Question Four",
   "title": "The rule does not change",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Every segment is read against the source, whether you typed in it or not.</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">HABIT 1</span>work through the document <b>in order</b></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">HABIT 2</span>look at source and target <b>side by side</b>, then confirm</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">HABIT 3</span>if you can filter by origin, look first at the segments from the <b>machine</b>: no human decision stands behind them</span>"
   ]
  },
  {
   "id": "s82",
   "type": "content",
   "kicker": "Question Four",
   "title": "The engine learns from you",
   "items": [
    "<svg viewBox=\"0 0 300 150\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"You confirm a segment, it goes into the translation memory, the adaptive engine learns from it and suggests it again\"><defs><marker id=\"a4g\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"34\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"24\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">you confirm a segment</text><path d=\"M150 38 V54\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4g)\"/><rect x=\"40\" y=\"56\" width=\"220\" height=\"34\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"78\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">translation memory</text><path d=\"M150 92 V108\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4g)\"/><rect x=\"40\" y=\"110\" width=\"220\" height=\"34\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"132\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">adaptive engine</text><path d=\"M262 127 H284 V19 H264\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4g)\"/></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Every segment you post-edit and confirm goes into your <b>memory</b>.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">An <b>adaptive</b> engine (ModernMT, or Lara in MateCat) then leans on that memory.</span>"
   ]
  },
  {
   "id": "s83",
   "type": "content",
   "kicker": "Question Four",
   "title": "A light decision travels",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TODAY</span>light post-editing: <b>перевірка</b> stays. Correct for this job.</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MEMORY</span>it is confirmed, as if it were an <b>approved</b> decision</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LATER</span>the engine may offer it; a fuzzy match will, in a job that may be <b>published</b></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The light standard of one job has quietly become the standard of the next.</span>"
   ]
  },
  {
   "id": "s84",
   "type": "content",
   "kicker": "Question Four",
   "title": "The remedy is organizational",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Not a new program. A <b>decision</b> about where the segments go:</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">APART</span>keep light output out of the client’s <b>main</b> translation memory</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OR MARKED</span>label it clearly</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Good enough for an internal meeting is not good enough for print.</span>"
   ]
  },
  {
   "id": "s85",
   "type": "content",
   "kicker": "Question Four",
   "title": "One sentence at a time",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Segment</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Text</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">1</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">…the <b>pump</b>…</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">2</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">…<b>it</b>…</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A CAT tool <b>shows</b> one sentence, and a machine <b>translates</b> one segment. But “it” in one segment can mean the pump from the previous one.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Read the neighboring segments, or the preview of the whole document.</span>"
   ]
  },
  {
   "id": "s86",
   "type": "content",
   "kicker": "Question Four",
   "title": "The opposite temptation",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Some translators <b>delete</b> every suggestion and translate from scratch.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">They believe</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">What we know</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“My own translation is better.”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">often true of <b>older</b> systems; neural output is far more usable (O’Brien)</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“It is quicker to write than to repair.”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">post-editing can be faster <b>even when</b> translators feel it is not</td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Our sense of time while we work is not a reliable measure.</span>"
   ]
  },
  {
   "id": "s87",
   "type": "content",
   "kicker": "Question Four",
   "title": "Keep it or replace it?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The suggestion</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">What to do</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">is usable</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>keep</b> it and repair it</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">misreads the whole sentence</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>replace</b> it: that is faster</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Judging this quickly is a skill, and it grows with <b>practice</b>.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">A judgment for each segment, not a habit for the whole document.</span>"
   ]
  },
  {
   "id": "s88",
   "type": "content",
   "kicker": "Question Four",
   "title": "Small decisions",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">START</span>from the <b>match</b> or from the <b>machine</b>?</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TERM</span><b>trust</b> it or check the glossary?</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CONFIRM</span><b>now</b>, or read once more?</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">KEEP</span>in the <b>main</b> memory or apart?</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">None is difficult. But a tool invites us to skip them fast.</span>"
   ]
  },
  {
   "id": "s89",
   "type": "content",
   "kicker": "Question Four · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A <b>fuzzy match</b> carries an earlier human decision and usually shows where it differs.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A <b>machine suggestion</b> carries no decision and hides its risks.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Pre-translation</b> fills every segment but replaces no reading.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Light post-editing, confirmed into a memory, can spread into later jobs.</span>"
   ]
  },
  {
   "id": "q5",
   "type": "end",
   "kicker": "Question Five",
   "title": "What happens when the translation must fit on the screen?"
  },
  {
   "id": "s90",
   "type": "content",
   "kicker": "Question Five",
   "title": "A chain of machines",
   "items": [
    "<svg viewBox=\"0 0 300 214\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Speech goes through speech recognition, machine translation and the screen; each link adds its own errors\"><defs><marker id=\"a4h\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"32\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"23\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the voice in the video</text><path d=\"M150 36 V50\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4h)\"/><rect x=\"20\" y=\"52\" width=\"260\" height=\"40\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"69\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 speech recognition</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">writes what it hears</text><path d=\"M150 94 V108\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4h)\"/><rect x=\"20\" y=\"110\" width=\"260\" height=\"40\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">2 machine translation</text><text x=\"150\" y=\"144\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">translates piece by piece</text><path d=\"M150 152 V166\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a4h)\"/><rect x=\"20\" y=\"168\" width=\"260\" height=\"40\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3 the screen</text><text x=\"150\" y=\"202\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">space and time are limited</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A short <b>English video</b> needs <b>Ukrainian subtitles</b>; a person post-edits the result.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Every link adds <b>its own kind of error</b>.</span>"
   ]
  },
  {
   "id": "s91",
   "type": "content",
   "kicker": "Question Five · Link 1",
   "title": "From speech to text",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>automatic speech recognition</b> <span class=\"muted\">/ˌrekəɡˈnɪʃn/</span><br>автоматичне розпізнавання мовлення<br><i>the conversion of spoken language into written text by a computer program</i></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The result is a <b>subtitle file</b>, often <b>SRT</b>: plain text in which each subtitle has</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">· a number<br>· a start time and an end time<br>· its text</span>"
   ]
  },
  {
   "id": "s92",
   "type": "content",
   "kicker": "Question Five · Link 1",
   "title": "It hears sounds, not meanings",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SAID</span>“We check the <b>meters</b> every month.” <span class=\"muted\">/ˈmiːtərz/</span></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WRITTEN</span>“We check the <b>matters</b> every month.” <span class=\"muted\">/ˈmætərz/</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Both sentences are grammatical, and the translation of the second will be <b>perfectly fluent</b>.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Read only the transcript, and you will not see the error. Listen to the video, and you will.</span>"
   ]
  },
  {
   "id": "s93",
   "type": "content",
   "kicker": "Question Five",
   "title": "The first rule of subtitles",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The source is not the transcript. The source is the video.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Check</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">against</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the <b>transcript</b>: raw machine output too</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">what is actually said</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the <b>translation</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the text it translates</td></tr></table>"
   ]
  },
  {
   "id": "s94",
   "type": "content",
   "kicker": "Question Five · Link 2",
   "title": "Speech is cut into pieces",
   "items": [
    "<svg viewBox=\"0 0 300 146\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Two subtitles, one after the other\"><rect x=\"20\" y=\"2\" width=\"260\" height=\"66\" rx=\"6\" fill=\"#23262d\"/><g fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\"><text x=\"150\" y=\"38\">The new boiler house, built last year</text><text x=\"150\" y=\"57\">with money from the city,</text></g><rect x=\"20\" y=\"76\" width=\"260\" height=\"66\" rx=\"6\" fill=\"#23262d\"/><g fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\"><text x=\"150\" y=\"128\">has already paid for itself.</text></g></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A sentence that takes <b>six seconds</b> to say does not fit into one subtitle.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The transcript splits it, and the two halves appear <b>one after the other</b>.</span>"
   ]
  },
  {
   "id": "s95",
   "type": "content",
   "kicker": "Question Five · Link 2",
   "title": "What does the machine see?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">It gets</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Advanced model writes</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the <b>whole</b> sentence</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">«Нова котельня, збудована минулого року за кошти міста, вже <b>окупилася</b>».<br><span style=\"color:var(--ok)\">✓ feminine: котельня</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">only “<b>has already paid for itself</b>”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">«вже <b>окупилося</b>».<br><span style=\"color:var(--no)\">✗ neuter</span></td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">In the second half, the machine had no idea what the subject was.</span>"
   ]
  },
  {
   "id": "s96",
   "type": "content",
   "kicker": "Question Five · Link 2",
   "title": "A small trap in every split",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">A past-tense verb</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Gender</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">English: paid for itself</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">none</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Ukrainian: окупи<b>вся</b>, окупи<b>лася</b>, окупи<b>лося</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">always, in the singular</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">If the tool translates each subtitle on its own, <b>agreement</b> across the split can break.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Read each subtitle with its neighbors, as part of a sentence.</span>"
   ]
  },
  {
   "id": "s97",
   "type": "content",
   "kicker": "Question Five · Link 3",
   "title": "Limit 1: space",
   "items": [
    "<svg viewBox=\"0 0 300 134\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"A subtitle on the screen: at most two lines, at most 42 characters in a line\"><rect x=\"2\" y=\"2\" width=\"296\" height=\"104\" rx=\"8\" fill=\"#23262d\"/><g stroke=\"#8b93a3\" stroke-dasharray=\"4 4\" fill=\"none\"><rect x=\"16\" y=\"50\" width=\"268\" height=\"22\"/><rect x=\"16\" y=\"76\" width=\"268\" height=\"22\"/></g><g fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\"><text x=\"150\" y=\"66\">line 1</text><text x=\"150\" y=\"92\">line 2</text></g><text x=\"150\" y=\"126\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">at most 42 characters in a line</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A subtitle is read while the picture <b>moves</b> and the speaker <b>talks</b>.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">At most <b>two lines</b> in a subtitle</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Source: the <b>Netflix</b> style guide for Ukrainian</span>"
   ]
  },
  {
   "id": "s98",
   "type": "content",
   "kicker": "Question Five · Link 3",
   "title": "Limit 2: time",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>reading speed</b> <span class=\"muted\">/ˈriːdɪŋ spiːd/</span><br>швидкість читання субтитрів<br><i>the number of characters per second that a viewer is expected to read</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Netflix, Ukrainian</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Characters per second</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">programs for adults</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>17</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">children’s programs</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>13</b></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Reading speed</b> = the length of the text ÷ the time on the screen</span>"
   ]
  },
  {
   "id": "s99",
   "type": "content",
   "kicker": "Question Five · Link 3",
   "title": "How much text fits?",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">“According to our engineers, the station will be ready by the winter.”</span><span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A new <b>pumping</b> station</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">On the screen</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Reading speed</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Room for</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">3 seconds</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">17 per second</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>about 51</b> characters</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">3 seconds × 17 characters = <b>51</b>, counting spaces</span>"
   ]
  },
  {
   "id": "s100",
   "type": "content",
   "kicker": "Question Five · Link 3",
   "title": "A good translation that is too long",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">55 CHARACTERS</span>«За словами наших інженерів, станція буде готова до зими»</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Every word of the English has its counterpart.</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ 55 is more than 51.</span></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The viewer cannot read it before it disappears.</span>"
   ]
  },
  {
   "id": "s101",
   "type": "content",
   "kicker": "Question Five",
   "title": "So the post-editor makes it shorter",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>condensation</b> <span class=\"muted\">/ˌkɑːndenˈseɪʃn/</span><br>компресія, стиснення тексту субтитра<br><i>removing or compressing elements that the viewer does not need, so that the subtitle can be read in the time available</i></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">This is <b>not a failure</b> of translation.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">It is a normal and necessary part of subtitling.</span>"
   ]
  },
  {
   "id": "s102",
   "type": "content",
   "kicker": "Question Five",
   "title": "Where to break the line",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Netflix guide for Ukrainian: one line if the text fits; if not, two.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Break</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Never separate</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>after</b> a punctuation mark</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an adjective and its noun</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>before</b> a conjunction or a preposition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a verb and its negation: <b>не</b> never ends line 1</td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The machine sends one long string. You decide where it breaks.</span>"
   ]
  },
  {
   "id": "s103",
   "type": "content",
   "kicker": "Question Five",
   "title": "What can go?",
   "items": [
    "<svg viewBox=\"0 0 300 132\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Two versions against the limit of 51 characters: 55 is too long, 49 fits\"><text x=\"2\" y=\"14\" text-anchor=\"start\" font-size=\"13\" fill=\"var(--ink)\">the full translation</text><rect x=\"2\" y=\"19\" width=\"264\" height=\"18\" rx=\"4\" fill=\"var(--no)\"/><text x=\"272\" y=\"33\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">55</text><text x=\"2\" y=\"54\" text-anchor=\"start\" font-size=\"13\" fill=\"var(--ink)\">without наших</text><rect x=\"2\" y=\"59\" width=\"235\" height=\"18\" rx=\"4\" fill=\"var(--ok)\"/><text x=\"272\" y=\"73\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">49</text><line x1=\"245\" y1=\"4\" x2=\"245\" y2=\"104\" stroke=\"var(--ink)\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"245\" y=\"122\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">limit: 51</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The company made the video, so the engineers are obviously <b>its own</b>: <s style=\"color:var(--no)\">наших</s></span>",
    "<svg viewBox=\"0 0 300 70\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Two lines of the finished subtitle\"><rect x=\"20\" y=\"2\" width=\"260\" height=\"66\" rx=\"6\" fill=\"#23262d\"/><g fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\"><text x=\"150\" y=\"38\">За словами інженерів,</text><text x=\"150\" y=\"57\">станція буде готова до зими</text></g></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ It fits, and it keeps everything the viewer needs.</span></span>"
   ]
  },
  {
   "id": "s104",
   "type": "content",
   "kicker": "Question Five",
   "title": "Shorter still, and wrong",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">27 CHARACTERS</span>«Станція буде готова до зими»</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">It says</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the English</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>claim</b> by the engineers</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">this subtitle</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>fact</b>, a promise by the company</td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">This is not condensation. It is an omission.</span>"
   ]
  },
  {
   "id": "s105",
   "type": "content",
   "kicker": "Question Five",
   "title": "Condensation or omission?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">May go</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Must stay</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">repetitions, hesitations</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>who</b> said it</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“well”, “you know”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">whether it is <b>certain</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">names the viewer knows from the picture</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">what is <b>forbidden</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">what the viewer can see and hear</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>how much</b></td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">An omission begins where the viewer loses something they need.</span>"
   ]
  },
  {
   "id": "s106",
   "type": "content",
   "kicker": "Question Five",
   "title": "Nobody pronounces commas",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A machine transcript often has <b>few</b> punctuation marks, or misplaced ones.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Listen again to decide<br>· where a sentence <b>ends</b><br>· where a question <b>begins</b><br>· which words <b>belong together</b></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">A period in the wrong place splits one claim into two, and the machine faithfully translates two.</span>"
   ]
  },
  {
   "id": "s107",
   "type": "content",
   "kicker": "Question Five",
   "title": "Never condense these",
   "items": [
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">“The pressure must <u>not</u> exceed <u>sixteen bar</u>.”</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ALWAYS KEEP</span>the word <b>not</b></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ALWAYS KEEP</span>a <b>number</b>: sixteen</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ALWAYS KEEP</span>a <b>unit</b>: bar</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The rules from Lecture Three still hold inside a subtitle. Many other words may go.</span>"
   ]
  },
  {
   "id": "s108",
   "type": "content",
   "kicker": "Question Five",
   "title": "The machine cannot do this for us",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ It does not know how long a subtitle stays on the screen.</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ It does not count characters.</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">It translates <b>every</b> word. The result is often complete, accurate and impossible to read in time.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">You remove correct material, deliberately, because the medium demands it.</span>"
   ]
  },
  {
   "id": "s109",
   "type": "content",
   "kicker": "Question Five",
   "title": "It depends on the viewer",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Who watches</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">What it means</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>company</b> video</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">keep the claim and its source</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>safety training</b> film</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">keep every warning</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>children’s</b> program</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">slower readers: 13 characters per second, so cut more</td></tr></table>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">The purpose and the reader decide again.</span>"
   ]
  },
  {
   "id": "s110",
   "type": "content",
   "kicker": "Question Five",
   "title": "From Olena and Taras to the screen",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A REPORT</span>change as much as the <b>purpose</b> requires</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A SUBTITLE</span>sometimes change a <b>correct</b> translation into a shorter one</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The best subtitle is not the most complete translation.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">It tells the viewer what they need while they still have time to read it.</span>"
   ]
  },
  {
   "id": "s111",
   "type": "content",
   "kicker": "Question Five · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Recognition, segmentation, translation: <b>each link</b> adds its own errors.</span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Check against the <b>video</b>. Read each subtitle with its <b>neighbors</b>.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Condensation removes what the viewer does not need. An omission removes what they do.</span>"
   ]
  },
  {
   "id": "sum",
   "type": "end",
   "kicker": "Lecture 4",
   "title": "Summing Up"
  },
  {
   "id": "s120",
   "type": "content",
   "kicker": "Summing Up",
   "title": "Two numbers and a question",
   "items": [
    "<svg viewBox=\"0 0 300 118\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Two post-editors: Olena changed about 60 percent of the words, Taras about 15 percent\"><text x=\"2\" y=\"14\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Olena</text><rect x=\"2\" y=\"22\" width=\"296\" height=\"26\" rx=\"6\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><rect x=\"2\" y=\"22\" width=\"178\" height=\"26\" rx=\"6\" fill=\"var(--accent)\"/><text x=\"190\" y=\"40\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">about 60%</text><text x=\"2\" y=\"72\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Taras</text><rect x=\"2\" y=\"80\" width=\"296\" height=\"26\" rx=\"6\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><rect x=\"2\" y=\"80\" width=\"44\" height=\"26\" rx=\"6\" fill=\"var(--accent)\"/><text x=\"56\" y=\"98\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">about 15%</text></svg>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">Both texts were correct. Who did better?</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">No answer, until we asked: what was the translation for?</span>"
   ]
  },
  {
   "id": "s121",
   "type": "content",
   "kicker": "Summing Up · 1",
   "title": "Post-editing",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LIGHT</span>fixes everything that changes or hides the <b>meaning</b></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FULL</span>also grammar, terminology and style: перевірка → <b>огляд</b></span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TOO MUCH</span>preferential changes cost time and add risk</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TOO LITTLE</span>even light post-editing requires correct meaning</span>"
   ]
  },
  {
   "id": "s122",
   "type": "content",
   "kicker": "Summing Up · 2",
   "title": "Pre-editing",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The source</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">The machine</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">31 words, formal, passive</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ no trouble</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“the line is dead”</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ a pipeline without pressure</span></td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Ambiguity</b>, not length, is what a controlled language removes.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Pre-editing moves the moment of understanding earlier. It never removes it.</span>"
   ]
  },
  {
   "id": "s123",
   "type": "content",
   "kicker": "Summing Up · 3",
   "title": "Measuring effort",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Dimension</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">In a CAT tool</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>TTE</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">editing operations</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>PEE</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">thinking</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">not shown</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">A very fast confirmation is a <b>warning sign</b>, not a success.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">To judge: the level ordered, the review of the result, the nature of the changes.</span>"
   ]
  },
  {
   "id": "s124",
   "type": "content",
   "kicker": "Summing Up · 4",
   "title": "Inside a CAT tool",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MATCH</span>an earlier human decision; it usually shows the difference</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MACHINE</span>no decision; it hides its risks</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TERM CHECK</span>compares letters</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PRE-TRANSLATION</span>fills every segment, replaces no reading</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">Light post-editing in a memory can travel into a published job.</span>"
   ]
  },
  {
   "id": "s125",
   "type": "content",
   "kicker": "Summing Up · 5",
   "title": "Subtitles",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Limit</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Netflix, Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">line</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">42 characters</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">subtitle</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">2 lines</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">speed, adults</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">17 characters per second</td></tr></table>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">The source is the <b>video</b>. Read across the split.</span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">A subtitle must not make a promise the speaker never made.</span>"
   ]
  },
  {
   "id": "s126",
   "type": "content",
   "kicker": "Summing Up · The machine",
   "title": "It does not know",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Does the report go to a meeting or to <b>print</b>?</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Does the line carry <b>voltage</b> or gas?</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Was the confirmed segment really <b>read</b>?</span></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ How long does the subtitle stay on the <b>screen</b>?</span></span>",
    "<span class=\"t key\" style=\"display:block;font-size:18px;line-height:1.42;color:var(--accent);font-weight:600\">It has taken over much of the typing, not the decision about how much to change.</span>"
   ]
  },
  {
   "id": "k1",
   "type": "content",
   "kicker": "Key Terms · 1/3",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">post-editing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">постредагування</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">raw machine translation output</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">необроблений (сирий) машинний переклад</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">light post-editing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">легке (поверхове) постредагування</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">full post-editing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">повне постредагування</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">preferential change</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">необов’язкова, смакова правка</td></tr></table>"
   ]
  },
  {
   "id": "k2",
   "type": "content",
   "kicker": "Key Terms · 2/3",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">pre-editing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">попереднє редагування</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">controlled language</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">контрольована мова</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Simplified Technical English</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">спрощена технічна англійська</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">post-editing effort</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">зусилля постредагування</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">edit distance</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">редакційна відстань</td></tr></table>"
   ]
  },
  {
   "id": "k3",
   "type": "content",
   "kicker": "Key Terms · 3/3",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">pre-translation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">пакетний попередній переклад</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">automatic speech recognition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">автоматичне розпізнавання мовлення</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">reading speed</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">швидкість читання субтитрів</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">condensation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">компресія, стиснення тексту субтитра</td></tr></table>"
   ]
  },
  {
   "id": "fin1",
   "type": "content",
   "kicker": "After the lecture",
   "title": "Self-check questions",
   "items": [
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Twelve</b> questions are at the end of Lecture 4 in Moodle.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">They ask about</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line);vertical-align:bottom\">Questions</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">light and full post-editing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">1–3</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">pre-editing</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">4–5</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">effort and its measures</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">6–8</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">work inside a CAT tool</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">9–10</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">subtitles</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">11–12</td></tr></table>"
   ]
  },
  {
   "id": "fin2",
   "type": "content",
   "kicker": "After the lecture",
   "title": "Recommended reading",
   "items": [
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PDF</span>S. O’Brien, <b>How to deal with errors in machine translation: Post-editing</b> (2022)</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PDF</span>Т. Корольова, Н. Жмаєва, Ю. Колчаг, <b>Постредагування при машинному перекладі</b> (2020)</span>",
    "<span class=\"t rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.42\"><span class=\"bd\" style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ONLINE</span><b>ISO 18587</b> · MateCat, <b>Quality report</b> · Netflix, <b>Ukrainian Timed Text Style Guide</b></span>",
    "<span class=\"t\" style=\"display:block;font-size:18px;line-height:1.42\">PDFs: the <b>Course Library</b> in Moodle</span>"
   ]
  }
 ]
};
/* лише для проєктора: більший текст, схеми й фото за висотою екрана */
if (typeof document !== "undefined") { const st = document.createElement("style"); st.textContent = ".slide.mode-screen{max-width:none;padding:3.5vh 6vw;gap:2vh}\n.mode-screen .s-h{font-size:min(3.6vw,6.4vh)}.mode-screen .s-kicker{font-size:min(1.3vw,2.3vh)}\n.mode-screen .s-items{gap:1.5vh}.mode-screen .s-items li{padding:1.7vh 1.8vw}\n.mode-screen .t{font-size:min(2.35vw,4.2vh)!important;line-height:1.36!important}.mode-screen .gt{font-size:min(2.2vw,3.9vh)!important}.mode-screen .gt td,.mode-screen .gt th{padding:.9vh .8vw!important}\n.mode-screen .bd{font-size:min(1.5vw,2.7vh)!important;margin-right:.8vw!important}\n.mode-screen .s-items:has(>li>svg){display:grid;grid-template-columns:1fr 1fr;align-items:stretch}\n.mode-screen .s-items:has(>li>svg)>li{display:flex;flex-direction:column;justify-content:center}\n.mode-screen .s-items>li:has(>svg):first-child:nth-last-child(3){grid-row:span 2}.mode-screen .s-items>li:has(>svg):first-child:nth-last-child(4){grid-row:span 3}.mode-screen .s-items>li:has(>svg):first-child:nth-last-child(5){grid-row:span 4}\n.mode-screen .s-items li svg{width:100%!important;height:auto;max-height:66vh;margin:0 auto}\n@media (max-aspect-ratio:3/2){.mode-screen .t{font-size:min(2.9vw,4.2vh)!important}.mode-screen .gt{font-size:min(2.7vw,3.9vh)!important}.mode-screen .s-h{font-size:min(4.4vw,6.4vh)}.slide.mode-screen{padding:3.5vh 4vw}}\n"; document.head.appendChild(st); }
