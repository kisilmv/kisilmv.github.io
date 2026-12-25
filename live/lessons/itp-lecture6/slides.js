/* Лекція 6 (ІТ у перекладі) · публічна частина (бачать студенти). Нотатки — у teacher.js (не публікується). */
window.LESSON = {
 "id": "itp-lecture6",
 "title": "Lecture 6 · Managing a Translation Project: From the Client’s Brief to the Delivered File",
 "audience": "Філологія (переклад) · 4th year, semester 8 · B2 · Information Technologies in Translation · lecture, group",
 "concept": "Презентація лекції без вправ і без окремого задуму (рішення Миколи): слайди йдуть строго за текстом Лекції 6 — вступ, п’ять питань, підсумок, ключові терміни; весь текст лекції — у нотатках викладача.",
 "known": [
  "CAT tool",
  "translation memory",
  "termbase",
  "machine translation",
  "large language model",
  "post-editing",
  "glossary",
  "source",
  "segment"
 ],
 "parts": {
  "gas pressure regulator": [],
  "translation project specification": [],
  "translation project manager": [],
  "final verification": [],
  "optical character recognition (OCR)": [],
  "inlet pressure": [],
  "tightening torque": [],
  "translation workflow": [],
  "risk assessment": [],
  "QA report": [],
  "documented exception": [],
  "AI agent": [],
  "agentic workflow": [
   "AI agent"
  ],
  "human in the loop": []
 },
 "noTr": [],
 "slides": [
  {
   "id": "s01",
   "type": "title",
   "kicker": "Lecture 6",
   "title": "Managing a Translation Project: From the Client’s Brief to the Delivered File",
   "subtitle": "Перекладацький проєкт: від замовлення до здачі"
  },
  {
   "id": "s02",
   "type": "content",
   "kicker": "Introduction",
   "title": "You will be able to",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">turn a client’s request into a <b>specification</b> that someone else could check</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">tell apart <b>check, revision, review, proofreading</b> and <b>final verification</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">prepare a <b>scanned document</b> and correct it against the scan</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">choose raw MT, post-editing or human translation by <b>risk</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">sort the warnings of a <b>QA report</b> and judge a claim about <b>AI agents</b></span>"
   ]
  },
  {
   "id": "s03",
   "type": "content",
   "kicker": "Introduction",
   "title": "Monday morning",
   "items": [
    "<img class=\"pic\" src=\"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/%D0%A8%D0%B0%D1%84%D0%BE%D0%B2%D0%B8%D0%B9_%D0%B3%D0%B0%D0%B7%D0%BE%D1%80%D0%B5%D0%B3%D1%83%D0%BB%D1%8F%D1%82%D0%BE%D1%80%D0%BD%D0%B8%D0%B9_%D0%BF%D1%83%D0%BD%D0%BA%D1%82_%28%D0%A8%D0%93%D0%A0%D0%9F%29.jpg/960px-%D0%A8%D0%B0%D1%84%D0%BE%D0%B2%D0%B8%D0%B9_%D0%B3%D0%B0%D0%B7%D0%BE%D1%80%D0%B5%D0%B3%D1%83%D0%BB%D1%8F%D1%82%D0%BE%D1%80%D0%BD%D0%B8%D0%B9_%D0%BF%D1%83%D0%BD%D0%BA%D1%82_%28%D0%A8%D0%93%D0%A0%D0%9F%29.jpg\" alt=\"A yellow gas regulator cabinet behind a fence in Ukraine\" referrerpolicy=\"no-referrer\" style=\"display:block;width:100%;height:150px;object-fit:cover;object-position:50% 74%;border-radius:10px\"><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span class=\"muted\">A real regulator cabinet, Ukraine</span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FROM</span>A regional gas distribution company sends you a document in English.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>gas pressure regulator</b> <span class=\"muted\">/ˈɡæs ˌpreʃər ˌreɡjəleɪtər/</span><br>регулятор тиску газу<br><i>a device that lowers the pressure of gas and keeps it steady</i></span>"
   ]
  },
  {
   "id": "s04",
   "type": "content",
   "kicker": "Introduction",
   "title": "Twelve pictures of paper",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEXT</span>the <b>data sheet</b> <span class=\"muted\">(аркуш технічних даних)</span> and the <b>safety instructions</b> for a new regulator, the GR-20</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PLAN</span>The company will install these regulators across the region.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">EMAIL</span>“Please translate by Friday. Thanks.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ATTACHMENT</span>a <b>scan</b>: twelve pictures of paper pages, with tables, drawings and a stamp</span>"
   ]
  },
  {
   "id": "s05",
   "type": "content",
   "kicker": "Introduction",
   "title": "Everything is at hand",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A CAT tool, a translation memory, a termbase, machine translation, a large language model, automatic checks</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>1</b> In what <b>order</b> do you use them?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>2</b> Which of them <b>may</b> you use with this client’s text?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>3</b> How will you <b>show</b> the client that the translation can be trusted?</span>"
   ]
  },
  {
   "id": "s06",
   "type": "content",
   "kicker": "Introduction",
   "title": "A paradox",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">COMPANIES SAY</span>We are certified under <b>ISO 17100</b>, the international standard for translation services.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BUT</span>The certificate was issued <b>before</b> your document existed. It says nothing about any particular text.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">It certifies the way the work is organized.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Why is a way of working the thing a client can actually check?</span>"
   ]
  },
  {
   "id": "s07",
   "type": "content",
   "kicker": "Introduction",
   "title": "Five questions",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>1</b> What does the client actually need?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>2</b> How does an international standard describe a translation project?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>3</b> How do you prepare a scanned document and the resources for it?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>4</b> How do you choose the chain, and how do you read the final checks?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>5</b> Where is the work going?</span>"
   ]
  },
  {
   "id": "q1",
   "type": "end",
   "kicker": "Question One",
   "title": "What does the client actually need?"
  },
  {
   "id": "a01",
   "type": "content",
   "kicker": "Question One",
   "title": "Five clear words, and you cannot start",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">EMAIL</span>“Please translate by Friday. Thanks.”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>Who will read the Ukrainian?</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">an engineer who plans the installation?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">a <b>fitter</b> <span class=\"muted\">(слюсар-монтажник)</span> at a roadside cabinet, with a wrench in one hand?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">a state inspector who checks the documents?</span>"
   ]
  },
  {
   "id": "a02",
   "type": "content",
   "kicker": "Question One",
   "title": "What for? In which words?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PURPOSE</span>printed and fixed inside the cabinet door?<br>kept in the archive?<br>read once, to decide whether to buy more?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WORDS</span>The company may have a glossary or a translation memory, and its fitters may already use <b>settled names</b> for the parts.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Your translation should speak their language, not yours.</span>"
   ]
  },
  {
   "id": "a03",
   "type": "content",
   "kicker": "Question One",
   "title": "What form? Which tools? When?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FORM</span>Keep the tables and the page order, or is plain text enough? Word or PDF?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TOOLS</span>The data sheet has part numbers and drawings. May it go into an online service or a chat assistant?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FRIDAY</span>nine in the morning, or midnight?</span>"
   ]
  },
  {
   "id": "a04",
   "type": "content",
   "kicker": "Question One",
   "title": "Every answer changes the job",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">If the text…</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">then…</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">is for a quick decision</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">it may be rough</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">is printed on equipment</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">it must be <b>exact</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">may not leave your computer</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">no online engine</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">is read by fitters on site</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">it uses the fitters’ words</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Lecture Four: how much to change depends on <b>what the translation is for</b>. The same principle covers the whole project.</span>"
   ]
  },
  {
   "id": "a05",
   "type": "content",
   "kicker": "Question One",
   "title": "A request or a specification?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>translation project specification</b> <span class=\"muted\">/ˌspesɪfɪˈkeɪʃn/</span><br>специфікація перекладацького проєкту<br><i>an agreed description of the requirements for a particular translation job</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REQUEST</span>says <b>what</b> the client wants</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SPECIFICATION</span>says how anyone will <b>know</b> that the client got it</span>"
   ]
  },
  {
   "id": "a06",
   "type": "content",
   "kicker": "Question One",
   "title": "A test for your description",
   "items": [
    "<svg viewBox=\"0 0 300 118\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Another person compares the finished translation with the description\"><defs><marker id=\"t6\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"2\" y=\"4\" width=\"130\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"67\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the translation</text><rect x=\"168\" y=\"4\" width=\"130\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"233\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the description</text><path d=\"M136 27 H164\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#t6)\"/><path d=\"M164 27 H136\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#t6)\"/><rect x=\"70\" y=\"72\" width=\"160\" height=\"42\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"98\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">another person</text><path d=\"M150 70 V34\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#t6)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Could a person <b>other than you</b> take the finished translation and check it against the description?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ Yes: you have a specification.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ No: you still have a request.</span></span>"
   ]
  },
  {
   "id": "a07",
   "type": "content",
   "kicker": "Question One",
   "title": "Two descriptions of one job",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>“Translate it <b>well</b> and <b>quickly</b>.”<br><i>Nobody can check “well”. “Quickly” has no time attached.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span><span style=\"color:var(--ok)\">✓ Use the client’s glossary.</span><br><span style=\"color:var(--ok)\">✓ Keep all tables.</span><br><span style=\"color:var(--ok)\">✓ Deliver a Word file by 12 noon on Friday.</span><br><span style=\"color:var(--ok)\">✓ Do not use online services.</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">The second is longer because it is checkable, not because it is more formal.</span>"
   ]
  },
  {
   "id": "a08",
   "type": "content",
   "kicker": "Question One",
   "title": "ISO 11669: a standard for this step",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2024</span>guidance for <b>every stage</b> of a translation project</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CENTER</span>a framework for writing <b>specifications</b>: the basis for requesting, setting up, managing and evaluating a project</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ALSO</span>a list of parameters, a checklist, advice on the client’s needs and on risks</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">It is written mainly for those who <u>order</u> translations.</span>"
   ]
  },
  {
   "id": "a09",
   "type": "content",
   "kicker": "Question One",
   "title": "Four groups of requirements",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SOURCE TEXT</span>what it is, how long, in what form<br><i>Ours: a twelve-page scan</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TARGET TEXT</span>who reads it, why, in what style<br><i>Ours: fitters; short and clear</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RESOURCES</span>glossaries, memories, earlier translations, people who can answer</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CONDITIONS</span>deadline, format, confidentiality, tools, who checks</span>"
   ]
  },
  {
   "id": "a10",
   "type": "content",
   "kicker": "Question One",
   "title": "You call the chief engineer",
   "items": [
    "<img class=\"pic\" src=\"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Erdgas-Druckregelstation%2C_Sztehlo_G%C3%A1bor_Stra%C3%9Fe%2C_2023_Zugliget.jpg/960px-Erdgas-Druckregelstation%2C_Sztehlo_G%C3%A1bor_Stra%C3%9Fe%2C_2023_Zugliget.jpg\" alt=\"A green gas regulator cabinet with double doors\" referrerpolicy=\"no-referrer\" style=\"display:block;width:100%;height:150px;object-fit:cover;object-position:50% 47%;border-radius:10px\"><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span class=\"muted\">A regulator cabinet, Budapest</span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SAFETY INSTRUCTIONS</span>printed and fixed inside the door of <b>every</b> regulator cabinet; fitters read them on site, often in <b>poor light</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DATA SHEET</span>goes to the engineers who plan the installation</span>"
   ]
  },
  {
   "id": "a11",
   "type": "content",
   "kicker": "Question One",
   "title": "What else you learn",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Question</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Answer</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">resources</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a glossary and a <b>TMX</b> memory from an older manual</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">format</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a Word file, tables kept</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">online tools</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ confidential text: none</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">local engine</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ on your own computer</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Friday</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>12 noon</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">who checks</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the chief engineer reads the Ukrainian on Friday morning</td></tr></table>"
   ]
  },
  {
   "id": "a12",
   "type": "content",
   "kicker": "Question One",
   "title": "After five minutes, you know",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ the <b>riskiest</b> part: the safety instructions</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ the words the fitters already use</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ which tools are out</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ that a specialist will read the result</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ that your deadline is noon, not midnight</span></span>"
   ]
  },
  {
   "id": "a13",
   "type": "content",
   "kicker": "Question One",
   "title": "Put it in writing",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SHORT EMAIL</span>“To confirm, we will…”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The written version protects <b>both</b> sides.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">IN THREE MONTHS</span>A fitter asks: why <b>регулятор тиску</b> and not <b>редуктор</b>?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ANSWER</span>It is in the specification: the client’s glossary required it.</span>"
   ]
  },
  {
   "id": "a14",
   "type": "content",
   "kicker": "Question One",
   "title": "What if nobody answers?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Write down <b>reasonable assumptions</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">EXAMPLE</span>“Unless you tell us otherwise by Tuesday, we will use the terminology of your earlier manual. We will deliver a Word file with the original tables.”</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">An assumption…</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">is</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">written and sent</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ part of the specification</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in your head</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ only a guess</span></td></tr></table>"
   ]
  },
  {
   "id": "a15",
   "type": "content",
   "kicker": "Question One",
   "title": "Who should write it?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">IDEALLY</span>the client and the translator <b>together</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">IN PRACTICE</span>Clients know their equipment, not translation. So the translator or the project manager asks the questions.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A good <b>list of questions</b> is a professional tool, just like a CAT tool.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Asking is the first part of doing the job.</span>"
   ]
  },
  {
   "id": "a16",
   "type": "content",
   "kicker": "Question One",
   "title": "What if nobody asks?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Without the call</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What went wrong</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a free online engine</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a foreign server: the contract forbids it</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">your own natural words</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">names the fitters never used</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">sent on Friday evening</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">late: Friday meant noon</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a neat PDF</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">nobody there can edit it</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">None of this is about your English or your Ukrainian.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Each failure is a question that nobody asked.</span>"
   ]
  },
  {
   "id": "a17",
   "type": "content",
   "kicker": "Question One",
   "title": "It protects the translator",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WITH A SPECIFICATION</span>A complaint can be checked:<br><span style=\"color:var(--ok)\">✓ Did we use the client’s glossary?</span><br><span style=\"color:var(--ok)\">✓ Was the file delivered by noon?</span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WITHOUT ONE</span>Every complaint is a matter of <b>opinion</b>, and the client’s opinion usually wins.</span>"
   ]
  },
  {
   "id": "a18",
   "type": "content",
   "kicker": "Question One",
   "title": "A prompt and a specification",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Lecture Five: a prompt</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Today: a specification</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">for a <b>machine</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">for <b>people</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">role, reader, glossary, rules</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">text, reader, resources, conditions</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">too short → an added word in the director’s mouth</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">too short → a fluent translation of the <b>wrong kind</b></td></tr></table>"
   ]
  },
  {
   "id": "a19",
   "type": "content",
   "kicker": "Question One · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The first step is a <b>conversation</b>: it tells you what “translation” means in this case.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A specification turns a request into a task that can be checked.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Ask your questions before you translate the first sentence.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Keep the answers in writing.</span>"
   ]
  },
  {
   "id": "q2",
   "type": "end",
   "kicker": "Question Two",
   "title": "How does an international standard describe a translation project?"
  },
  {
   "id": "b01",
   "type": "content",
   "kicker": "Question Two",
   "title": "Two offers for one job",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AGENCY 1</span>promises “fast, high-quality translation”<br><i>cheaper</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AGENCY 2</span>says that it is certified under <b>ISO 17100</b><br><i>more expensive</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The chief engineer calls you and asks a fair question:</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">What does the extra money buy?</span>"
   ]
  },
  {
   "id": "b02",
   "type": "content",
   "kicker": "Question Two",
   "title": "Inside ISO 17100",
   "items": [
    "<svg viewBox=\"0 0 300 174\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"ISO 17100 divides a project into three parts: before translation, the translation process, after delivery\"><defs><marker id=\"a6\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"21\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">before translation</text><text x=\"150\" y=\"38\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">the inquiry and the preparation</text><rect x=\"40\" y=\"64\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"83\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the translation process</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">the steps with exact names</text><path d=\"M150 48 V62\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a6)\"/><rect x=\"40\" y=\"126\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"145\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">after delivery</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">feedback, corrections, archive</text><path d=\"M150 110 V124\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#a6)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Published in <b>2015</b>. Requirements for translation service providers: their <b>people</b>, their <b>resources</b> and, above all, the <b>way they carry out a project</b>.</span>"
   ]
  },
  {
   "id": "b03",
   "type": "content",
   "kicker": "Question Two",
   "title": "Before translation",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">INQUIRY</span>Is the job <b>feasible</b>? Is there a translator who knows gas equipment? Can it be done by Friday?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AGREEMENT</span>a price quotation and the terms</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PREPARATION</span>people, resources, files</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">IN ADVANCE</span>quality requirements, scope of quality checks, style guides: the <b>specification</b> again</span>"
   ]
  },
  {
   "id": "b04",
   "type": "content",
   "kicker": "Question Two",
   "title": "Who holds it together?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>translation project manager</b> <span class=\"muted\">/ˈprɑːdʒekt ˌmænɪdʒər/</span><br>менеджер перекладацького проєкту<br><i>plans the project, assigns the people, keeps in contact with the client and makes sure that the agreed process is followed</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LARGE AGENCY</span>a separate job</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">YOU ALONE</span>You are your own project manager.</span>"
   ]
  },
  {
   "id": "b05",
   "type": "content",
   "kicker": "Question Two",
   "title": "Five steps with exact names",
   "items": [
    "<svg viewBox=\"0 0 300 298\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Five steps: translation with a check, revision, review, proofreading, final verification\"><defs><marker id=\"b6\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"21\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 translation</text><text x=\"150\" y=\"38\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">with a check</text><rect x=\"40\" y=\"64\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"83\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">2 revision</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">obligatory</text><path d=\"M150 48 V62\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#b6)\"/><rect x=\"40\" y=\"126\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"145\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3 review</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">optional</text><path d=\"M150 110 V124\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#b6)\"/><rect x=\"40\" y=\"188\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"207\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">4 proofreading</text><text x=\"150\" y=\"224\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">optional</text><path d=\"M150 172 V186\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#b6)\"/><rect x=\"40\" y=\"250\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"269\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">5 final verification</text><text x=\"150\" y=\"286\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">before release to the client</text><path d=\"M150 234 V248\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#b6)\"/></svg>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">People often mix these names up. Learn them exactly.</span>"
   ]
  },
  {
   "id": "b06",
   "type": "content",
   "kicker": "Question Two · Step 1",
   "title": "Translation includes a check",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>check</b> <span class=\"muted\">/tʃek/</span><br>самоперевірка<br><i>the translator’s own examination of the finished translation against the source</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The translator compares <b>meaning</b>, looks for <b>omissions</b>, checks <b>terms and numbers</b>, and makes sure the text meets the <b>specification</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Not an optional extra: a part of what it means to translate.</span>"
   ]
  },
  {
   "id": "b07",
   "type": "content",
   "kicker": "Question Two · Step 2",
   "title": "Revision",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>revision</b> <span class=\"muted\">/rɪˈvɪʒn/</span><br>редагування перекладу другою особою<br><i>a second person, the <b>reviser</b>, compares the translation with the source and judges whether it suits the agreed purpose</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BILINGUAL</span>reads English and Ukrainian side by side</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OBLIGATORY</span>the most important requirement of the standard</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WHO</span>a different person, a translator who knows the field</span>"
   ]
  },
  {
   "id": "b08",
   "type": "content",
   "kicker": "Question Two · Step 3",
   "title": "Review",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>review</b> <span class=\"muted\">/rɪˈvjuː/</span><br>фахове рецензування перекладу<br><i>an examination of the translation <b>alone</b>, usually by a specialist, to judge whether it suits its purpose and its field</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MONOLINGUAL</span>The reviewer does not need to read the source.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OPTIONAL</span>It happens when the client asks for it.</span>"
   ]
  },
  {
   "id": "b09",
   "type": "content",
   "kicker": "Question Two · Steps 4 and 5",
   "title": "Proofreading and final verification",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>proofreading</b> <span class=\"muted\">/ˈpruːfriːdɪŋ/</span><br>коректура<br><i>a check of the revised translation before it is printed or published; optional</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>final verification</b> <span class=\"muted\">/ˌfaɪnl ˌverɪfɪˈkeɪʃn/</span><br>остаточна перевірка перед здачею<br><i>the project manager confirms that the project meets the specification</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The right file, format and edition, every agreed step completed</span>"
   ]
  },
  {
   "id": "b10",
   "type": "content",
   "kicker": "Question Two",
   "title": "Who reads? And against what?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Step</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Who reads</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Against what</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>check</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the translator</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the source</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>revision</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a second person</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the source</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>review</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a specialist</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the purpose</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>proof&shy;reading</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">someone</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">language rules, layout</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>final verifi&shy;cation</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the project manager</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the specifi&shy;cation</td></tr></table>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Two questions tell them apart.</span>"
   ]
  },
  {
   "id": "b11",
   "type": "content",
   "kicker": "Question Two",
   "title": "Revision: a wrong word",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ENGLISH</span>“<b>Close</b> valve K1 before maintenance.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DRAFT</span>«Перед технічним обслуговуванням <b style=\"color:var(--no)\">відкрийте</b> кран K1»</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE REVISER</span>reads both sides and sees it at once: <b>close</b> has become <b>open</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A fluent sentence turns a safety instruction into a dangerous one.</span>"
   ]
  },
  {
   "id": "b12",
   "type": "content",
   "kicker": "Question Two",
   "title": "Is this sentence correct?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ENGLISH</span>“Do not open the regulator housing while the line is under pressure.”<br><span class=\"muted\">housing = корпус</span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">UKRAINIAN</span>«Відкриття корпусу регулятора під час перебування лінії під тиском не допускається»</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE REVISER</span>compares the two and finds <b>nothing wrong</b>. The meaning is exact.</span>"
   ]
  },
  {
   "id": "b13",
   "type": "content",
   "kicker": "Question Two",
   "title": "Review: a wrong tone",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CHIEF ENGINEER</span>“My fitters will read this in a <b>dark cabinet</b>. Give them a command, not a regulation.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BEFORE</span>«Відкриття корпусу регулятора <b>…</b> не допускається»</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AFTER</span><b>«Не відкривайте корпус регулятора, поки лінія під тиском»</b></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Review judges the text by its purpose and its reader.</span>"
   ]
  },
  {
   "id": "b14",
   "type": "content",
   "kicker": "Question Two",
   "title": "Each reader finds something else",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">may miss</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>reviewer</b> who does not read English</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">that <b>open</b> should be <b>close</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a <b>reviser</b> who has never stood in front of a cabinet</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">that the light is poor</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Each finds what the other cannot.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Two readings, two different questions.</span>"
   ]
  },
  {
   "id": "b15",
   "type": "content",
   "kicker": "Question Two",
   "title": "A trap: one word, two meanings",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Comparison with the source</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Reading the translation alone</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Lecture One</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">bilingual <b>review</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>ISO 17100</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">check or revision</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>review</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">When a client orders “a review”, ask <b>which one</b> they mean.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Different people, different time, different money.</span>"
   ]
  },
  {
   "id": "b16",
   "type": "content",
   "kicker": "Question Two",
   "title": "After delivery",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FEEDBACK</span>a process for the client’s comments, with corrections where they are needed</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLOSING</span>The project is closed and archived.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DATA</span>The provider protects the client’s data throughout.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">It sounds like paperwork. It lets a provider <u>learn</u> from a mistake instead of repeating it.</span>"
   ]
  },
  {
   "id": "b17",
   "type": "content",
   "kicker": "Question Two",
   "title": "Two limits of the standard",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ ISO 17100 does not cover <b>interpreting</b>.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ Raw machine output plus <b>post-editing</b> is outside its scope.</span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LECTURE FOUR</span>Post-editing has its own standard, <b>ISO 18587</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A certified provider has promised a human translation process, and nothing about post-edited machine output.</span>"
   ]
  },
  {
   "id": "b18",
   "type": "content",
   "kicker": "Question Two",
   "title": "The standard is being revised",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2025</span>a public discussion: a European association of translation companies and the ISO committee for translation</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OPEN</span>Should machine translation and AI enter its scope?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE HARDEST</span>A machine drafts, a person post-edits. Is that person the <b>second pair of eyes</b>?</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">The main argument is about who counts as the second reader.</span>"
   ]
  },
  {
   "id": "b19",
   "type": "content",
   "kicker": "Question Two",
   "title": "What does the extra money buy?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ qualified people, requirements agreed in advance</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ every translation <b>checked</b> by its translator</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ every translation <b>revised</b> by a second person</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ records of what was done</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ a promise that every sentence is right: nobody can promise that</span></span>"
   ]
  },
  {
   "id": "b20",
   "type": "content",
   "kicker": "Question Two",
   "title": "Think of a kitchen inspection",
   "items": [
    "<img class=\"pic\" src=\"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Chefs_at_work_%288150562599%29.jpg/960px-Chefs_at_work_%288150562599%29.jpg\" alt=\"Cooks in white uniforms at work in a restaurant kitchen\" referrerpolicy=\"no-referrer\" style=\"display:block;width:100%;height:150px;object-fit:cover;object-position:50% 40%;border-radius:10px\"><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span class=\"muted\">A restaurant kitchen at work</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ An inspector cannot promise that every dish will <b>taste good</b>.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ An inspector can check: food stored cold, cooked through, handled with clean hands.</span></span>"
   ]
  },
  {
   "id": "b21",
   "type": "content",
   "kicker": "Question Two",
   "title": "The client can check the process",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LIMIT</span>Taste is a matter of opinion. A translation that says <b>open</b> instead of <b>close</b> is simply wrong.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ The client cannot check every sentence.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ The client can check the <b>process</b>.</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A good process makes errors less likely and shows how an error happened.</span>"
   ]
  },
  {
   "id": "b22",
   "type": "content",
   "kicker": "Question Two",
   "title": "And if you work alone?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">No certificate, but the same logic:</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>1</b> Agree on the specification.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>2</b> Check your own work against the source.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>3</b> For any text that matters, find a colleague to <b>revise</b> it.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A second pair of eyes costs less than a printed safety instruction with the wrong valve.</span>"
   ]
  },
  {
   "id": "b23",
   "type": "content",
   "kicker": "Question Two · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">ISO 17100 does not certify a text. It certifies a <u>process</u>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Every translation is checked by its translator and revised by a second person, against an agreed specification.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Quality means at least two independent readers and a record of what they did.</span>"
   ]
  },
  {
   "id": "q3",
   "type": "end",
   "kicker": "Question Three",
   "title": "How do you prepare a scanned document and the resources for it?"
  },
  {
   "id": "c01",
   "type": "content",
   "kicker": "Question Three",
   "title": "The editor shows nothing",
   "items": [
    "<img class=\"scan\" src=\"data:image/jpeg;base64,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\" alt=\"A blurred line of a scan: Close valve K1 before maintenance\" style=\"display:block;width:100%;border-radius:8px;border:1px solid var(--line)\">",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">For you, these are words. For the machine, they are no different from a picture of a cat.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WHY</span>A page scanned as a picture contains no text. It is made of <b>dots of different shades</b>, not of letters.</span>"
   ]
  },
  {
   "id": "c02",
   "type": "content",
   "kicker": "Question Three",
   "title": "The text has to be recognized",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Before the translation can start, the picture must become text.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A <b>character</b>: one letter, digit or sign</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>optical character recognition (OCR)</b> <span class=\"muted\">/ˌɑːptɪkl ˈkærəktər ˌrekəɡˈnɪʃn/</span><br>оптичне розпізнавання символів<br><i>automatic conversion of an image of text into text that a computer can edit</i></span>"
   ]
  },
  {
   "id": "c02b",
   "type": "content",
   "kicker": "Question Three",
   "title": "How does OCR read a page?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>It finds the <b>lines</b> on the page.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>Along each line, it decides which letter or digit each shape <b>most likely</b> is.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>A <b>model of the language</b> helps it guess.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Page</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Result</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">clean print</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">very good</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">noisy scan, small print, tables, symbols</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">worse. How much?</td></tr></table>"
   ]
  },
  {
   "id": "c03",
   "type": "content",
   "kicker": "Question Three",
   "title": "Our test page",
   "items": [
    "<img class=\"scan\" src=\"data:image/jpeg;base64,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SKNYbsQs+115dVIpVxt/Ys+z05dFY14i8PMbS4dCRzUuhjc7cWNJ9SEMERx+zby6cldzWubhwBHoqNgib92No/kruaHDBAI9CFAY0dGgfyTY3ptGP0UgAdAAhaD1AP8AJMDGMDCbR6DP6JgfzTA9FOEREREREREREREREREREzzxlERERERERFVz2tIBIBPT81ZEREREREREUEBwweilERERERERERMoiIiIiIiggOGCpRFBAOM+SlEQnAygORlEREREREVBE0SmQD7RGM5V0VZHhjcuzj8lZERERERQQCQSBy6KUREVWPDwS3PXHMKyIiIoc4MaXHoBlRG8SMa9ucEZGVZV3nibdpxjOfJWREREUAhwyFKIqvDjja7bz58uoVkRFGACTjmVKHmCFVgcGgOduPmcdVZEREREREUDPPOFKHooAIABOSpJwgORkcwiKsrXOYQx2xx6HHRS0ENAJyfVSiIiIiIiIoAOTk8vRSiIidVVjAxgaM4HqVIOSRg8lKIiIiIiIiIijc3OC4Z9MqVV8jI/vuDf1Kp3mEnAlZ7rKCCMhFgbMGSGOWVhe45a0cjhZ/0ToFRkrJCQx4djrg9FdCQASegWGvagslwhla/acHac4V8ua5znuGzHL8ljrXILW7gStk2nB2nos6gEHoVKIiIiIiIiIiIihzQ5pa4ZBGCFDGNjYGtGGjkArIiIiIoPIHHNSOnPkUREREREREREUEZBHqpHREREREREREPQ4Xhe1lC3Uu1bVW5K6eSUDZnlhe3r7uCzf97aM/qtHVdNjukSSOdiMH7IOF4jsbSbqN7VIZpJDw5MM+0fsr0s/aaCpLJXjaZe7Ya8hXl7StksGCnEZpQwPI/Jed7RX54+0mmTMje1zmEmPPmuqztiZNGtXWwYfWftcwqundsJLdyvXlq8MWI9zDla+ja9BTZqk74iwxS4PPIJXZg1m4+J076uYeHvY5p6/ktGt2sdNqUFOWEAWGEjHVq1ewrsanq4J+yJSf0XV1nXjDqMGnV2tdJM0ncemF53spdmpDWZRHveyUnaF1KfamezqMtMxtB4O9rh5HC1Oy+q6jJT1C3KRMWPcA3P5rc0ztRPY1uGlM0bZmbgR5fkvXBERERERERERFV5LWkgZI8vVSCSBkYKlERMhEREREREREUFoLs+alERERERERERERERQeQK8RqH/wAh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\" alt=\"Our test page: a heading, a table of five technical values and a paragraph of safety instructions, slightly tilted, with specks of dirt\" style=\"display:block;width:100%;border-radius:8px;border:1px solid var(--line)\">",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LIKE THE GR-20 SHEET</span>five technical values and a paragraph of safety instructions</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LIKE AN OFFICE SCAN</span>a slight tilt, low resolution, specks of dirt</span>"
   ]
  },
  {
   "id": "c03b",
   "type": "content",
   "kicker": "Question Three",
   "title": "How we tested it",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PROGRAM</span><b>Tesseract</b>: a free, open-source OCR program</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SETTINGS</span>the English model, the default settings</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">VERSIONS</span>four versions of the page, from fairly clean to fairly dirty</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DATE</span>December 2026</span>"
   ]
  },
  {
   "id": "c04",
   "type": "content",
   "kicker": "Question Three",
   "title": "Version 1: with grid lines",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE PROGRAM READ</span><span style=\"font-family:Consolas,Menlo,monospace\">GR-20 Gas Pressure Regulator<br>Technical Data Sheet<br>3. Safety instructions<br>Do not open the regulator housing…</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ The main heading and the paragraph came out.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ The table <b>did not come out at all</b>. Its heading was gone too.</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Not with errors. It was simply missing.</span>"
   ],
   "authentic": true
  },
  {
   "id": "c05",
   "type": "content",
   "kicker": "Question Three",
   "title": "A data sheet without data",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OTHER SETTINGS</span>the same result</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE TABLE ALONE</span>nothing, or a line of nonsense</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A WARNING</span><span style=\"color:var(--no)\">✗ The program gave none.</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Anyone who opened only the recognized text would have received a data sheet without data.</span>"
   ]
  },
  {
   "id": "c06",
   "type": "content",
   "kicker": "Question Three",
   "title": "Without grid lines: a range",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">In the other three versions the table came out. <b>With errors.</b></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The scan</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The program read</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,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\" alt=\"0.5 to 4.0 bar\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\">0.5 <b style=\"color:var(--no)\">10</b> 4.0 bar</span></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>inlet pressure</b> <span class=\"muted\">/ˈɪnlet ˌpreʃər/</span><br>тиск на вході</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A range of two values became three numbers in a row.</span>"
   ],
   "authentic": true
  },
  {
   "id": "c07",
   "type": "content",
   "kicker": "Question Three",
   "title": "The lost minus",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The scan</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The program read</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAwICQsJCAwLCgsODQwOEh4UEhEREiUbHBYeLCcuLisnKyoxN0Y7MTRCNCorPVM+QkhKTk9OLztWXFVMW0ZNTkv/wAALCABEAVQBAREA/8QAGwABAAIDAQEAAAAAAAAAAAAAAAEFAgMEBgf/xAAqEAACAgICAgIBBAIDAQAAAAAAAQIDBBEFIRIxE1FBFBUicQZCIyRhMv/aAAgBAQAAPwD6oAAuwG9BdgAAAAAAAAJgALsBPsAB9AAPoAAAEmMulsxVkfyydp+mTtL2x5R+yQjGU1H8hSUvTJel7Zh8sd62PlSfs2JqS6I0ySQQAPRJBhK6MfbMIZCk+jKy2MY+zCORF9b7N0e1vYctM03ZEYemZVXRmtb7MpzUY+znedCL0zKOZF+zdCxWLoz9AAABnDyOS6634nncjlLq5NtNIseL5NXQ25m7L5FR1qXv0cv7hZBqU9xj9lthZiugmpbX2dNtnjHf4+ypysqW349mrEzbPL+XRty+SjFa81v6OajLtsfkk2jbO+5Nbizu4++VjaZ3+XRySzK/mUPNbOmNifp7RLl0TFp+mSDjycnwlrZuot84bZqzMlVRfk9FJbmyss1W/Lb/AAd+O3GtuXTRXZGfJ2uMHvRjPKtqipSTSLfis354Lb2vs7siSjU5JlFZkSlY0TTkzhfp+tHPmcq1PwUu/o6MKud/c00zZdCcPSZ1cfOe/wCSZZgAGqy6NfuRq/V1t/8A0Yzy629KRqsqWRHpldyeBCGK99yKvArddE2kaoWyus1L/V9FjycNYEWOFyeo1/Z6S1eWPpFFkwnFvSNCU4xbeymsyfkzVB/Z63jMdKmJ23Y8WhjUKuW1+SMmTgpNfR47Iy5rPaX2XlHIeFOpPs1vkbZet6NmHyvlZ4t9l3Xb5w2aMjIdb0igz82StOrDz5fGVvNclKUWji426zua/HZY1cnuM/JlfgX/ADZstfZacuvDDX9Ef47durR6WUPko1/4VF+LKuTaRzWUz7keesm/3SKl9nueOhFQi/zo6bKYyFdUYM2gAiS8lo4crDlP1I5P2yb/ANmK+Ls8tuTO6FX6ePbOHLujc517OeON4Yk2ilqg4XNv8ss+Ul/0Ir/w1cJVuyEj1kF/DTNN2PCUd6NN2JH4Xpfg8Tl0fFyO19nr+KvXwx2WUrI6EZxekjDI04y/o8VfGP7ot/Znmyat/j62WOF4SpW/eiuog4Zc3+PI9dgLdKMrsf5Nsos/DTtOrFwf+IpuVxEp9m3jqIqia17RWypfnKKHF0/p75TZccq/lwk/tE/47RqrZ6aC1BCdcZ+0c9+OpVuEV2eI5Gh0com/s9VxmVFxin9He8mJsrtjM2AAAGLXj2VfL3yjW9HnI5Fim332WeLbO6Hj2Y5WDJWVyS6JyMeVsFH2vosuJxPiim4loiTGcfKLRQcpx3yNtRW/s5cOFmOvBt9MsoTnNrtljjwaimzZfHyraXs8rmcdOWWppP2bJ8fOUXtbIxsOyuft6OrE45q1ya3tl7TD44JGaeznvx1J70jbVWow1or+SwvlTaiV1OBZFNJtG7H41+3HbJv43rqOjU8GbiovbS/Ba8fiqmHrR2rokhrf9lRyPGK+Tl4pv7OCPHXVPqUkd2Nj2JrybZZ1Q8V6NwAAA9nPkYcLlpnG+Hr+jpo4+ur0b3RGS016NX6VeXo3wj4rSMiNiLbInBSXaNDwoSflrsmOLGLOhLS0DXKmEntolVQS1oxePDe0iYw8X6NnsxSaZl7Gw0muzH44r8CMUvwTKO/wYqpfRn0l0QiQQ/6I+OL9oKuK/BloAAAAALoNbABGiQAARrvY0SAAAAANdgAAAAAAAAAAAAAAAAAAAAAAAAAA/9k=\" alt=\"−20 °C to +60 °C\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\"><b style=\"color:var(--no)\">20°C</b> to <b style=\"color:var(--no)\">60°C</b></span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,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\" alt=\"−20 °C to +60 °C\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\"><b style=\"color:var(--no)\">7</b> 20 °C to +60 °C</span></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">In <b>two</b> versions the minus disappeared. In the <b>third</b> it turned into a seven.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Twenty degrees below zero became twenty degrees above zero.</span>"
   ],
   "authentic": true
  },
  {
   "id": "c08",
   "type": "content",
   "kicker": "Question Three",
   "title": "Plus-or-minus, cubic meters",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The scan</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The program read</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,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\" alt=\"20 mbar ± 2 mbar\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\">20 mbar <b style=\"color:var(--no)\">+</b> 2 mbar</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAwICQsJCAwLCgsODQwOEh4UEhEREiUbHBYeLCcuLisnKyoxN0Y7MTRCNCorPVM+QkhKTk9OLztWXFVMW0ZNTkv/wAALCABUAVQBAREA/8QAGwABAAIDAQEAAAAAAAAAAAAAAAQFAQMGAgf/xAAqEAACAgEDBAICAgIDAAAAAAAAAQIDBAURIQYSMUETURQiJDIjJTRhgf/aAAgBAQAAPwD6oAAPfkAAAAAAAAAAAAAAAAAAAABeWQJSu/J2W/buTwAAAAAAAAAAAAAAAAAAAA/B4ssjD2kxGakls9z2zVddGtJtnmOVXPhPk3rlAAAGu26NS5I8c+uU+3clQl38rwa8i9URcpPwQL9YrrrUtyVh59eVzB8PwS0AAAAAAAAAAADxa328HJ6/n3Y0+Gyd03mzysaDk+S5yMhU1OT9HMX6nLKyZV1vjcxfbdhpTk3sW+kan+TVDd8suPoy0YbS9mFKL9mW17Zj5I+EQtSi3U2jlJ5E6sxrfjc63TLe/GTZA1a52KdafKOf1SuVeFu2Tek7N6od0jrI2Qb23Pa4XAAAAAAAAAAABiXEWcj1XBfF3bft9m3pDjGRM6kvdWG3F7NnOdOpW5Sk+d2X3Ula/E329FL01kyjcq+7wzu4t9iZB1TO/Fqclw/spatf+Vtb7s13a5OizeUtokiOsu6nug+SNTrliyFCc/fgvbMqu3HTfO5zufTCV7lXHyXumSlXi7SZCm3dnyT5iyF1LBQ01tLZorNEyJ10RVfEiwo1m2GUo2TOqwb/AJ61JP8AV+CUvLAAAAAAAAAABiX9Wcp1Wv4566S/4yRt6prbwmUfSy7bop+UzoupH/E/8OX6eg3n93rc+iVr/HEp+pK98V/Zy2i0KeVtL7JvU+HGupOCHTlEZ4+0iFq1Coz5SXC3Oi02t34i2+iXVp3dt3Lk25ajj09q4Iem1/JarPshdWr/AF8l/wBkLpvHjKmPcvRF1WlVZ+6XG51mgT7sWBbewAAAAAAAAAAH45OR6rsXa4+jPSVq+GC+y41rGeRjtbbo5bArlh5vjZJlrrd/5GMox87GjprA7e2co87nXx/rt9FP1HZ24jOU0S7fL5XstOp7o/jpJcmvpu5Kj9kQdfujLMfB0vTdkXjRWxecJsp9Um7JOPo3aTUq6Ytop+q7IOmUEuCD01kpVJWeSPrV6ll/r4Oj6ati8eES+9gAAAAAAAAAA8W79uyOc1rTLMqXC8mdG0uzEaTXg6FLvh2sq8zTFKxyiuWalpjbXci1xMWNEEkvBvivJXaliPKrcfRVYmhfDZ3pG/O0h5Na3QwdI+CO2xrzdCV9ne1yyy0/A/EjFFlsmQ7cVTs5JFdShDtXorNR0tZTaZow9Erofg85Gh1W2dzRYadgRxlsvCLDj0EAAAAAAAAAADDSb3aM7GEkvAaT8hpPyZBjZbbegkl4RkxshsjPkDbncDYAGEkvBkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//Z\" alt=\"10 m³/h\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\">10 m<b style=\"color:var(--no)\">*</b>/h</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAwICQsJCAwLCgsODQwOEh4UEhEREiUbHBYeLCcuLisnKyoxN0Y7MTRCNCorPVM+QkhKTk9OLztWXFVMW0ZNTkv/wAALCABEAVQBAREA/8QAGwABAAIDAQEAAAAAAAAAAAAAAAEDAgUGBAf/xAAoEAACAgICAgIBBAMBAAAAAAAAAQIDBBEFEiExE0EUBjJRYSIjcWL/2gAIAQEAAD8A+qAhjZK/sAAAAB+CE/BIAAAAAAAAAAAAADBjKUV7ZKew5Je2YqyDfszTT9AAArd0YeJMmM1P0/BLlGL8spnmVqWtl1clJbTMgAAAAAAAAAAAACrIs+OO9bNBfy+slV9H79m7hkRlX2/o12XyCbaieWvOlF7aekbfj8pZENrwexvRHZDutex3XXeyHYlX39mh5XKlVLaT8nr43J+SrbWiMy9qTSfs5/JybKspJyb2zpeNyEq12e9o2MWpLaZIAAAAAAAAAAABD9FWStxOP5D/AAz1/wBN8vGG3v6Ocpud2a4N/ZseSh8GI2v4Mv01lOdbTZ0M7etO2aW7ldWOKZTPlnH78CHLOVUtMvwuU+StxbK+Q/3NaRdgp1wMb253mk5uLryINF9OZOuEXs3fGZ7t0mzcb9EgAAAAAAAAAAAFORtLf0cjyfnNT+tm66yeE1/5ObxK3HkHvx5Nvy/nFaf8FP6aqkk0kdJkQX4kt+GkcdKO8tpv7Lc2hRxpTX0Y8dQp40tvzoxw10tcd+d+jpcfEU1FyX0TlVqqPg8+PBz1Jr7NPz6TyY6Jtpj+LCSLeGbV6R1a9RMgAAAAAAAAAAADz5rfxNI5DkKrZXx0n+46LCjKdPWX8GuyeNdV/wAiRjdXZkJQaejacTh/jxPbl7+GSS3tHJW0WLIbUH7M8qF08WUerGBXbCrXV+iqqm1ZXbo/Z1mNvpH/AIV5dbmYY9ThXo0XMYs7LtpESpt/FjHT8FvFY9kLk2mdRFPqtmQAAAAAAAAAAAD8ETipR0zySwq5y20eiulQ9E2VRmvKMIY0I/Raopeg3tNa2eaeNHe+qMnjwdbXVCNEILXVCONBPfRF0IpLwTJJshxSRVLFhZ5aCxq/26MoY8IPaRb9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//9k=\" alt=\"10 m³/h\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\">10m<b style=\"color:var(--no)\">’</b>h</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAwICQsJCAwLCgsODQwOEh4UEhEREiUbHBYeLCcuLisnKyoxN0Y7MTRCNCorPVM+QkhKTk9OLztWXFVMW0ZNTkv/wAALCABCAVQBAREA/8QAGwABAAIDAQEAAAAAAAAAAAAAAAEFAgQGAwf/xAAnEAACAgICAgEEAwEBAAAAAAAAAQIDBBEFIRIxBhNBUWEVMnEUJP/aAAgBAQAAPwD6oAAAAAAANbIUEn0iQAAAAAAAAAAAAACHJR9sKSl6YbS9mLtguvJbMlJP0yRrv9AMGE7IxXvsxqtU3pS2Zzl4Jts155tcF21s9ab42raZ6tfsAAAAAAAAAAAAAP0c/wA1nTok9P0bHBZjyYbbM+Wz1jxlp9lS8m6datTeiw4vkXZJQl7LmEvJbDmk9MecfyPKLI+pF7SZUctOddbcGaXC5dll7UmW2df4w192cxyNl0ZbTetlxwOUpVy832i+VkWumZAAAAAAAAAAAAAh+jnfkcY+L6I+MdY0n+GVvP5D/kFW30/sWWFWpYD69IpcO6UOWhBSaWzuKZ6pTKPnOSljNuLaRpLkrp48JxlLv7mOJy1ts7K3KXkmTDkrKMhec5NN+mWtuRG+jy8U00afGUSje5JaRtZrc7IJPemV/NQ8aF0VuBK2MZOMmkW/BcjKVs4WzctP7nTVy8opmQAAAAAAAAAAABD/AKnPfI/6M8/jL/8ANJfsr+ext5/1Pwtljx9usCS/RT4lH1OWhL9nb1R8aUmcv8oivFv9k4UIfx9e19jQ42Mf5Oza6J5aMfrQ8fydJxdEbMOCZuTphTBtIraV9TJls1/kcPGhGjxUIrHs8vujx4tqGdP/AE7Whp0x1+D0AAAAAAAAAAAAIfRzvP1ztUlFPtGPx6idEEpJlhyOF/0Qk1Fba9lcsSyFarWzd43jVXNWSitotkumjm+d4+zJ2o79jGwbIYng99I1cPi7IZUrHvTRGfxVl1kWt9HQ8TTKjGjCXtG1l1uyGkauLiuubk0aPO4U8pJRbNPE42yqicW3tmGHxVkMnz79nVUR8a0j0AAAAAAAAAAAAH+nlZRXY9yRMaIR/qjPpIx+lBvejLWvXonRg6ot7aIjVHTWhGqKTWgqYJ9ozUUvRO0OvRh4x32ifpR/AVcV6Rl6AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//9k=\" alt=\"10 m³/h\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\">10 <b style=\"color:var(--no)\">mh</b></span></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">An allowed <b>deviation</b> in both directions became an <b>addition</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The small raised 3 fell out or turned into another sign.</span>"
   ],
   "authentic": true
  },
  {
   "id": "c09",
   "type": "content",
   "kicker": "Question Three",
   "title": "Weight and torque",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The scan</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The program read</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAwICQsJCAwLCgsODQwOEh4UEhEREiUbHBYeLCcuLisnKyoxN0Y7MTRCNCorPVM+QkhKTk9OLztWXFVMW0ZNTkv/wAALCABUAVQBAREA/8QAGwABAAIDAQEAAAAAAAAAAAAAAAEGAgQFAwf/xAAqEAACAQMDAwMEAwEAAAAAAAAAAQIDBBEFITEGEkETInEUNFFhIyQyJf/aAAgBAQAAPwD6oAAAA+GaH8/r7R9pvrgAAAAAAAAAAAAAAAAAAAHnWrKksyFCsq0VKPDM+1ZySAASQAAAAAAAAAAAAAAACG0uWQppyaTyY1qSqxxIUKMaMFGPCPQxc4rlhVIy4eTIHhXuYUYuUpYSMba7hWXdGWY/k2QAAAAAAAMgAAAAAAEN4OJrd5Ut4NxOdomq1biqk35LZHeKbJZjUeI7Fa6gvq1qnOLeDLpy/ndxzJlljwJcFZ6lqVaVKco/5PDpm6nVpJSfktmUktyeSHLDIU0yfgkAAAACXB4fUwVR03/pHunlZHIAAAAAAaOJ1FSzbyePBXOncxvceMl9jlxRLDWVuVrqumnavC2RpdJe2P6LlHhCXBXeqsqxlscjpyr6dBPjc61xqc/XcINvB0ba7n6PdLZGnW1dOu6dOWZfg1K2tu3y6r7Uje03VVd47JZZ24vKAAAAAe5ru1hKs6md2bCWFgAAAAAAA5HUH20vgrGgv+8/kvkH7ES8snwV7qr7OZzelX/Gvkua4EuCv9V/Yzf6KTp+oujHHjJbdIVO8jGo8ZkdTUaLoWj7PwVCyqf9ReozZ16lTqW8nDk3+lLdxt6cmty1x4JQAAAAAAAAAAAAyuDkdQtfTS+CraHJK+e/kvkXikm+DUralRp1XBz4NujWjVh3J5RweqZRdpJJnK6XqRwoZ92eC7Qa7UTLgrnVsv6MkvJSbOy9Wk8L3ZOnpd67C59Ko3GMS3O9p3FplyysFRvK9KnqDcPHk2aNanWg1PyWjR3RVKKptfB1VwQuCQAAAAAOAAAAAARLg42sW1W4puMcnD07SK9Gv3NPktlGE3SUZHLvNPnK6lJLY6dnSlCjhnM1myncqSS2NLSdJqW9TOC0UItU1nkzlwcbWLCd2nFcHMs9ElReMGN70+51nUS5PWVtK1tcS4Rwp2crmvKcMbnstMuKSyjf0idencdjzsW6nJuKyZgAAAAhcnjdKfb7ORZqfpR7+T3YAAAAABDWfGSFCKee1GWf0Q1nwF8Edqb3Ww7UuEZIB/pEKK5aDimczWLeVWi4wW5Vla3dvNpQ2Ru0ZXVRdridbTrKUWpzjuzsxWEiQAAAADwuq8aEcyexFpcwr01OLymbDWQAAAAAAAAAAACJRjPlGvO0pyluiadrSg9onsoJccGXCAAAAAB5XFBVoNMwtKMaNNQXg2SAAAAAAAAAAAAQ0SuAESQAAAAA+A9kaCqS+rks7G+uAAAAf//Z\" alt=\"1.1 kg\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\"><b style=\"color:var(--no)\">Like</b></span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAwICQsJCAwLCgsODQwOEh4UEhEREiUbHBYeLCcuLisnKyoxN0Y7MTRCNCorPVM+QkhKTk9OLztWXFVMW0ZNTkv/wAALCABCAVQBAREA/8QAGwABAAIDAQEAAAAAAAAAAAAAAAEFAgMGBAf/xAAtEAEAAgIBAwICCgMAAAAAAAAAAQIDEQQFITEGEkFxExQjJDI0UWFykSIzQv/aAAgBAQAAPwD6oAAAAAAAAAAAAAABHhhky0xxM2nTHFnx5fwy2nw7tOXNjwxMzPhOHk0y/hlta8uSMeOZl48PUsd7/RxPd79xbUp33NiUAAAAAAAAAEqXrk3x4ck132qr/T3Kvl17pdTWe0J8qD1Da+Pj5Jjbz+n818lo3O3Tb7w8nUY3x7anvpyXTMlq9Xn3TuNOujl44pWPdXfzb4z0mN7hhbmYq/8Adf7RTl48k6rav9t9Z2kAAAAAAAAAlWdd/K3/AIqL01H2lnXVj/GrLvtS+pfyeT5K301Osjq/3efmV+zvP7OBx8yOP1bJafkveJH1q1bQ9PUstuNgjU63OlbS85sVpmzHpOa9uZeneYq7HDv2Rts+MgAAAAAAAAEqvr0/db/xUHpu+sk7ny62+WuPDFrTEa/Vji5dMsx7bRPyVvqOYniZO/wVfp60Rl7y62O9YefnW9uG++3Z815GG2TqOSIifO1x0jn/AFbLWl59sfut+r5cWbjVt7onuo8XLpSZrC46LjwxmnJExu3l09Z3Ea8J0AAAAAAAAAK3qvHvmpasR2mNKvpvTbcfLHbwuuVgnJgmuvMNPB4k4vgw6pxLcjFamvLx9O6ZOHJE6X9ImIiGnmY/pcc1UEdE+9Tk15hjk6F9pFtNHU8X0OCKTGu6tw8Otom0PdwovhyREfF1vFtacUbbwAAAAAAAAA8+YYxSsTvTKTwiYifMEREeISiYiTUfojW7d47Krq3T55Mdq9o7wqsXTs+OdeydLThdP1MTaveFvWIrWIj4JAAAAAAAAAAAAA1tjNK78MtRHgAAAETaI8zpMWifAAAAAAAAAAlAAAAPJzvENnD/ANbeAAAAP//Z\" alt=\"1.1 kg\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\"><b style=\"color:var(--no)\">Li</b> kg</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><img class=\"cut\" src=\"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAwICQsJCAwLCgsODQwOEh4UEhEREiUbHBYeLCcuLisnKyoxN0Y7MTRCNCorPVM+QkhKTk9OLztWXFVMW0ZNTkv/wAALCABeAPABAREA/8QAGwABAAIDAQEAAAAAAAAAAAAAAAEFAwQGAgf/xAApEAACAgICAgIBBAIDAAAAAAAAAQIDBBEFIRIxE0FRFCJhcQYVI1KB/9oACAEBAAA/APqgAAAAAa2EtDQAAAGtjQ0AAAGA/wCCFv7JCIfRII8lsN6JXo8tvZ6XrsbQ2iPJeWiQANMdgEkAAHmcvFbK/J5NU/Zq1c1GVnbLWnJjdFaZn3pEP9xgvt+GO9lXkc3HHlpv2TjcurZIt6rlZFPRFs/BbKvJ5T4pabIxeYjdb4bLWqSsXTNbMyP0/ZoV8l52+y2ou84ozr0R2OyQCN9kpkkAA1Mybimkc9m1ztk+mUuVG3HltRZbf4/nTsmotnWruK79kv8AYim5fJSg15aOY2sm17lvTLri8VbT0dHTGMYLSPVkPOOjl+cxnBScTlsfMsozu9pHZ8LyHyLuRucjH5YeyqxqPG3R0OLX4wWzP5afQdiRilkwT15LZ5/VQT7kkT+qj/2QeXBe5JHuM4y7Uk9mSJ6IACZhsr8mYpYsX7SKfmcWLg0tGjwWP8d/r7OvUE1F/gWrcWc1zWLKaetnM/DZiWN6fbOg4bkE2os6mqScE0efl3tFZydfyQZyWXxznY2keMTJnh2qL2dLVmK6lPfYxpbu2XE7nGo01nNWpfye8nJcW3/Bzd3KtZjjt+zPkZUp+ElvowV8pJ5CjtmbMyZ+SfZucXn+Ukt9nSVT84JnsAGHHl5LbMxivkl9lJlt23OPtG3x2JGDUi06S/oKSZivohYu9FTyPF1zqckl0c5j0ypy9L1s7LCcnSt/g2I1e2aOf+1aKumCndrRpcpxfuyMSnpzZ49nhLekXnG5Stkns6WNStqRrrA/5E9emec+lKMv6OLso8uS/wDTobcWMcZP+Dn6YL/Y6/kvcumPhH+is4x6zJL6TO2xJx+Jdmx5J/YAMWPHwh2TdNVwctnP5/KfucV0YKc2CSlJ7ZZ4udGa66M889QXa2TVlqyO0Y7M9RemeZ5cZVSS72VVNPnk719nTY0PGpGX0im5S5Jvo0+PsU8pJouLaI3VOOjjua4iVc5TizFwzshNRafs7zCe6Vv8Gf0V3JrdcpJnEWTlDP8ALW+zoHY3i+TX16Ofqk3n+Xj9l3lWN1J6+io4+cnlzetdnSwzXVFLx2bmHluyxbj0WUZeRIIS10V3LTnCptHGXStvvcY79mWGBkbXsuOPw7Y63s37MSTrf5GJizjDswZmJY3+0xY2LbFtS32WuJhqOm12WC0lpBroqM/GlY3o1cLDnDI8tF1TBr2YcvChd7Ro1cTGF24x6LmqHhBI9Gnm1OcGiilxPlb5aNx4b+Lx0akOI1b5aNuzBcoa0a2NxPha5aN2WG/WjaxcZ16ejeitHogaMGZSr6nEqsXh41X+cl1stf01W+oo9qqMfSJ8U/o9eCS6Rjdab7R7+OH4JSXpEpaJPLjGXtEKEU+keiHHZKWkCTy0pIj44/gfHH8BwivoKEfwT4RX0FCP4J6RIIAA0gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//Z\" alt=\"2.5 N·m\" style=\"display:block;height:25px;width:auto;max-width:100%;object-fit:contain;object-position:0 50%;border-radius:4px\"></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"font-family:Consolas,Menlo,monospace\">2.5 <b style=\"color:var(--no)\">Nom</b></span></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">In every version, <b>1.1</b> turned into letters.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>tightening torque</b> <span class=\"muted\">/ˈtaɪtnɪŋ tɔːrk/</span><br>момент затягування</span>"
   ],
   "authentic": true
  },
  {
   "id": "c10",
   "type": "content",
   "kicker": "Question Three",
   "title": "Broken words",
   "items": [
    "<img class=\"scan\" src=\"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAwICQsJCAwLCgsODQwOEh4UEhEREiUbHBYeLCcuLisnKyoxN0Y7MTRCNCorPVM+QkhKTk9OLztWXFVMW0ZNTkv/wAALCABAAoABAREA/8QAGwAAAgMBAQEAAAAAAAAAAAAAAAQCAwUBBgf/xAA2EAACAQQBAwMDAwIFAwUAAAABAgMABAUREhMhMQZBURQiYRUycSORFjNCUoEkQ6E0cpKxwf/aAAgBAQAAPwD6oKKKKKKKKKKKKKKKKP5oooooooqLlgh4jbe1cjfYAYjl7ge1TooqtYEWUygfeRre6sqCyo7FVYFh5G6nRRRUJZUhXlIwUfJqSsHUMp2D4Nd13370UUUMdAn4qiC8huHZInDFfOjXbi5jt1BlYKCdDdQa/t1mSIyDm/gbpmioSypEjM50F81VZ3kV7GXhO1B1V7MFUsx0B5NCsGAKkEHwaUuMnBbXKQSEh38VNL2N7o24B5Ab3qmaKKWurxbaSNGRm5nWwPFMA7APsa7XBoeK7RSOWyK4636rqSAR4pq2mFxAsqjQYbqzdAoqLgshCtonwaIwQgBbkR5NSo2KKKKhIjM6srEa8j5qdFFFUXjOlu7x/uUbFYGJymRyUMsiFBwYrrXxTeIzn1V09ncJ05087PmtczRg6Lrv+asqszxLvbr27Hv4qXNePLkNfO6h9TFxZg4IUbPel8fk4L8uIW3xOjTbusY27AD81BLmF1JWRSB57+KqOQthrcydzrzVslxFEvJ3ABqBvYOmX6i8fndEV9byydNJAW+K7e3SWdu00n7VrzWWzRucbDc2shXcgBA+N1uY/JQTpHH1QZOI2DVs2StYH4ySgHdMrIrJzB+0je6S/WbLqFOsOQOtfmiXL2cTBXlAJ7VZPkraDXKQdxvtSxz1iIy4lBVex7Va+YtVMamT/N7LWPBOy+pZlMjdPphtb7VrfrVoGUc/J1ukznh+sGz4HQGyablzVtFvZJCnRI9qjc56zt0jZpBqT9tM2N9HfxF4t68d68xDkPoPUN1yDuhXxvxXoY8zbPaLcBtqx0P5qtc5B1ek4KufAPvUI8/FJDPIqH+gfuqZzkPQidRsy+ATVV/k7eSxLzxsFB8VyTPW9n9PGFJEo+2rLLPQ3JmDKYzF3YH4qmX1JHGiydImNjoNWv1y1t1VU9xsCsP/ABITBNIIG/pEgimI80Z7aCRIier7fFYWMvpLG+vnSEsAxJHxWtd5qCSwt7h4OaOwGj7GlMky/rOOkA1s/wD5Tt16hERkEMZfp+dVq2F59ZaLOqlSw8H2rzkF9eXORv4ZNGNNgClMPlJsdYyssJaMTHZ/5ravM6mkjjHJpE2RqmMFkmvomVoyhQ68arO9RgDLWRHnkKvGTcZeWARAFUBB+aRX1DfSW8k6xgLE2jTk3qEskKw/5kig6pvB5G4vOqtxGVKHsdeaqzmRks7u1QKCsja2RS8+cdb1oOSxkftDe9bqu72gYEcyteehy13JbXxZhyg8aqm4zd6trZshUmbsaugzN3bXk0V2ykBCykfilM1PcX+GkuVcBOXYfjdXxZWbjBawd26e6hdZPK22NkeRQjK32k/FbWEF60fVupFYOAQBWZlbu+ObW0glVVcdtjxSC5bIQLeW8rgyQglWq2K/v7fGpeyyhhIo0B80xDLlBcJKoPSZdnZ3VVtl3N6Y7l2ik5a0fBFbS561NyINnme3g1qA7Gx4Ndoooooqm7/9NJ/7TXnfRZCwXXf/ALre9ZGRkdvUs89qN9KM7I+acH/U4R7vmwuAfmvRYWaS4xcTyghivfdeXitvqbnIrJISE7gb/NQhvpja2MTs3TZtM3/NN3qPb5aNbYkxSL9w3seKZ9GJEouPZ+fg1P1FcOuUs4m2IHb7jSF7GYcsUtmJheIlgDSdvZRXGGuJC7GZHPE78VK3uZWntob2Vo0ZNcjVmTs4bbFymK4aXkwO9/mrHjitshj3jJBYAHvXp80ofGTA99rXkJWh/wAN26AjfUGwPPk1dcBIL6yMB0zR99Hz2qFm0F0JobyVkk5eD5NewtEWOwVFJKqutmvLYm1imu8kNcnVvs3S9j9LOktveOyyiT9pHmrr+RLLIwsHHEx8eLnVC2sf6NdtG6SSO3Pip3qqbi6SWHHhAxZHHLt4704ZkX1BK/kCEDX/AB4rOvp/qYYZEQrxmG1A8d6dJIzfU4MOpEADr3oxjdK1vbe5Q9Rt62PNJS2rwW9ksqk/1d614Fe6tURLdCgABXfb+K8tGQc/fM6HiY9A6rNiguHsY2RGPSlDFdeRutW9gbJXdm8CMpjH3kj8UgHe0bIWjROzyjakDzViwCfG28c0UiOv+rXg12ZbsYWaOdHfR+08e5omDNPij0XIj/d28VNRrJXzPE6xsnnj2pK1uImVIZ0m6SPsfb2r3du8bW6Mh+0jtXm77DTnKyCIatph92qngMZPaTyrNsxRH7PzSlrHMk+QJgf+oDrt5qgwXJwkEPQcukmyNe1N3sM8t7YMkL6Qfd28VVHb3+OvplW2EsUp2CfavVWauLYB1CsR4Fee+kurXKXjrFySbuKTjsrv9HuLfonm7lh/epPjchA9tdW8YZlTiytXo8QLgxmS4jWMt/pFZ2ftLm4yFs8MfJUYEmqGs7z9ZkuOkOJj1S9vjb5MdcwmEbkbYrjYXIRx21xAAJogAVPv2r0OIiulQvdqEc/6R4pLP2Nzd3Vs0CjjE2yaWvcTcXrsskae3Ft9xW7Y27W9mkLnbKuia8/Lg75JrtYSBFcfnxVcmCvhDaR7DdE7JJq2XDXVxftLIFEbJxI3S0eDyDWU1mkmoefYnzTE/py6HRmt5uM0Y0fyKvvMNe3WO6LyhpCe9bVhFJDZxxy/uUarzWW5n1ND0m02qeuME8kVwxb+rONE/FWRYQviBZXDdwOxFQx+EurccZrpnjA+0H2obAtNIDNJy4nYNbCWsKaIReQ99VfRRRRRRVVzF1oXj2RyGu1Y9n6cS0V1incK7EnvT1niba0VwibL/uJ8mqEwNujtxLCNjspvtWnHEkcQjQaUDXastMBAjzMHcGXz3qUeAtEthB3Kg7BPfRq+3xcEDctFm+T3rtpi4LSd5YgQX7kVZe2MF4gEy714PxSsthDaW0hUFm4kAnuax/TGPV4JROjKTITxPit28xFpeIqyxAhfHbxUHw1o9uICmkobDWrNGxUkx/t/FNcondrY/cQO4/FLNhbJo+HSAWu/pFr1EfpjaftJ9q7JibOSfrNAhf50Kc4Lw4aGta1S8FhbwSNJFGFZu5/NcbG2jTdYwIX871WFlsfO+R6ptVni1oD4p3EYoQs7vGIw41w1WimPtU1qBOx3+2pfRW3U6nSXn86oFjbj/sp3O/21M28PIEopK+DqhraFm5NGpP5FD20MmucanXjYqwKFUKAAB7VX9NDyLdNdnydV1II0BCooB86qSxog+1QKgbeIydQxqX1reqmYkI0VBH8UGJCNFRr+K50Y/wDYv9qovrNbm3eNdKWGt1kW2EukVY5ZUaIfjvW5DAsUSxgdl8VbRXOI+B/ajQ+BXaND4oo1RRqiiiiiiuOdDYG/xXR3HcaoooooooopJ8XbSXYuGXco8GnfFFFFFFFFFFFFFFFFFFFFFFBAI0fFcVVUfaABXaKK5xG96G67RRRRRRRRRRRRujdFFFFFFFc5DetjdccsEPAAn2FdTfAcxo67iu0UUUUUUUVCaZIV3IwUfJNUfqNpvX1Ef/yqQvrYsqiZCW7Ab80xRRRRRRXCQASfApe2voLqR0ibkUOj+KZo3RRRRUQgDFvc1LdFBOvNcBB8EH+KQOWhGRFnohyN7rQ896N1XPIYomcLy4jwKhZXH1UAkKld+xFX0UUVzY+RRsfNGx80bHyK7vfiism6y4F2bW3XqSDzr2ofI3MDpHLD+73qOJysl3fzwSDQj8Vqu+1IRlD+26rmMoh0josvyfFWqwCAsw8ea6rKw2pB/iuNIinRdQfjdHUTlx5DfxuoiZGOldSfjdYtpk5jm57aVh00XYraWeJ15K6kD813rxheXMa+d11HWQbUgj8V5n1HlbmxyFtFDIoEjaYEVc0l5dXcQtJvtA+8+1amQlmtcezxkF1XyarwN697jo5puzHzSnqi6ntIYnhfiOQBrRsr6GdEXqAvxGxurJb6CJuLuAaxvUGXWB4IY311G0SPimrF0sVJmuSynuAaeN/biIy9UcR5PxUYsnay7CSqdDZrsORtppekko5/FWXV1FaR85mCp8mlf1qy58esASNjtU7fKWtw7JHJsqNntVUmatlJCtyb/SPmqI7i3fIB3lZZeOzHvxVjeoLBQxMo+06Pal8l6gS2mtUjHJZj2I9xTF7lkhjUrIFO9sCPah8/ZRwpIZAQx1upWuctbmdolYhgN9/iufrtsJArHQLaBqM/qC0gnMJJLgb1VtvmrWe2acPpVOj/ADUYszC8/TYMuxsEiqp8/bQv37pvXLfvWtHIJYw6nYPil7+yS8ChydL7fNeTtbOM+qZIGB6fHsN1PN2646+suGztydA/+K2rLOxSvLHIhjaIbOzVb+o40ljBiJRzoMK157gRWrTa5ALvQrDtPU31G36DCMHRb2qf+JUE8SmJunIdBqsnzw6kiwR8hGu2pYepma3gmWAhJXC96ZfMN+oLatGdOvn/AIrOwsptrzJuqltP2H/FNpnpBdxwyJrq+D8UrjcrdfXXzXDDpRHxTM2enS3F30ibff8A4qu79RzC5jht4S/VUkVuQTStZ9SVOMmtkVgfr97JHcvHFroHv2ob1BdrDBcmMCKTsRqmIcvcvkmtzrRTkp14qmHPTrZTvIPuifjuiTJXFzjp3jlQ6XkCBTnpV55caj3D8i1ZWX66+pI/p9CQxnuf5qVv6jubb6iC9UdWLuD81fbZPIG6h0nKGTz28VuZOWSKxkeLQYDfevNSZm8XE29xEVDO/E9qYtcpeW+USG6dWjkG+w8VswZi0nn6Mcm3+NGn6ovXeO1kaMbYAkV5myyck8vTknaOTuOLDW/4quC9uWxt8TO3KE/aapushfdDHtFcMOr2Ov4q1b675w2nVYs672w0a2MCt7G8i3bbX/T3rYk7xtrzo15D0uSuevhP/mcjrfxuvWyCNtF9fivHx3TWd9kZU8gdv71OWSb9Hjv45W6m9kVXdZG55RTTIzQvGCSvsaskybXNxbW0Un9N13smtfA29xbvIJZg6nuF34pX1TbvC0N7EW1G33AH2oheO7ikveZSPj2NZJuTBf2ZhduDNoknz3p6GMTeorhG8NCB5payc2V1cY6QMS7fYSatu3MWSispG4R8e2z5Na+AtfpeqouOqCew3vVY3ryLqy2aq3F2Yjeu9RweSkws62N/+19cZDXpslIkuMlZWDKV8ikfSWnw0Y8+ap9ZRhseq6+0MP8A7rJv7JbeezlsN9VlHIKTULMxXouIry5MUokPY+aYzMUUUmPHPl9wH3VasgGfdLnQhKALvxWdcROq5MA/0N7X+1XzW6wenYbi2U8io5EdzT2Ljs7i4huI5S0oGtD2p/1dx/R5N9iCNf3Fefvkh6GNZdbLLs1e8kVtnZCmihiGwPekLy4WZLaSIcAJtcR7d60pJIz6gVgRxaPvuk7ZIjaZTet7Ov7UMSbfFyFdrGe5+KsmlWLKy/Vxu0Mo+067CjLRWyWtuLeIqhk3oj5qy4lWHNRyRpsCIjQFJZCZ7mFHEcilJdlQvino2WTOpI0Z10dHYpExTm2u+gjbWYtxHuN1t214MlbGNLV1mEeiSuqzMcY4y9reWUjyh+zce1eqt7vjOlsImUa867VoE6G68hAzj1a8nTfgRoNrtTHqcO99ZMsbMFbZ0KRnt5Z8tcrHEyiSPQOvxU8S8iBbWeyYuh0HI7V6i92LCQBSTw8AV5vE2cs+FubcxlHLEjY1UcO1wvC2msvuQ/vI7UpfSGDJz8I34sNNwGxTM0IvMRGtlE3KGQMVI0alHDfTZO3uGgKoq6P9qjbwXyTZBo4mUyHanXntVK4++kurKfoaKH7iaaTF3Zur5Cg4XA7N8dqnFYXn6Y2OaPY3oN+K4MZc2+WtDHHuOJOJP/Nepk2YW0O5FeVtMfdpFkI3i0J2+3+KruMbeNiYbZIhtGHmr5sZfR3sdzCikmPgwNQssVf28FwHRG6jk6P5qy2wMwNwyjprIhHD23Wn6ftLiztejP4U9qpyWMnfJxXlv3KKVINUy+njdpO8/aWUdte1GIx2SgZY7iRelH+0+9bGRikms3ji/cw0K83+gXpxkNqeP9N+W902+Iu5cjBcNxCxjRHzWxDj7eKTqLEof5puqrmIzQOinRYaBrFXAtJcRyzsOUfgjtuqH9NSlrhVnIjn8gUN6am1aqs2hbnY3TeUwAvulIsnCeMaDCrIcTMlo0bXDGRvLbrStojFCqMeRA8ms69wcU9yLmJjHN7ke9X21jIh3LKzUnDgVS7nmeTkJhog/FdiwCRqIuoxhB3xNcvMSTOqoGMbDiQD2AoufTNrPDGgLIY/DKe4p7G49bCPiHZz8saYuYEuYWikG1bzS64y3WyNoq6iI1qkF9MWoEf3OeB2O9XwYOGG+N0GYuRrzTcmPt5LtblkBlUa3VOSw9tkuJmX718MPNX2NjFYw9OLf8nzS2QwtvkJUkmLckOxo1G+wVrfJGs/I9PwferkxcSWptwzcCNdzU7DHxWEXTh2F34q25torqMpKoZTVVvjoLcgquyO2zVUuGspbjrNCvP51UrnE2tyyNIgJTxr2qyXH28oXnGCV8GuPjbZ4TEYxwPkfNTjsoI4OiEHT/267VG2xtrasWhhRCfJAqy5torpOEyBl+DVBxVqQgMSkJ47VL9Ntep1OinIDzquLj7M7AgTz/tqf0Fty5dFOWtb1XBjrUBgsCAN57eamLO3CBOinEe2q7JawSgB4kYDxsVx7SCRQHiQgeO3ij6O35cuim/4rv0sHf8ApL3/ABR9JBy301386qSW8Sb4xqN+e1dSJI98FA38CjpJy5cRv5qXEb3ob+a7UOknLlwGx76rpRSdlQaAig7CgH5rvFd713oPioQnYbacdHX81MqD7VhPgpluXlgnIVzsg961LGzW1Q+7N3Y00BquaHt2ruqNfiijX4ooooooooooooooor//2Q==\" alt=\"Two lines of the scan: under pres-, sure. Close valve K1\" style=\"display:block;width:100%;border-radius:8px;border:1px solid var(--line)\">",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ONE LINE ENDS</span><span style=\"font-family:Consolas,Menlo,monospace\">under <b>pres-</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE NEXT BEGINS</span><span style=\"font-family:Consolas,Menlo,monospace\"><b>sure</b>, Close valve K1</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A word divided at the end of a line stayed divided. Remember it: it will cause trouble in the CAT tool.</span>"
   ],
   "authentic": true
  },
  {
   "id": "c11",
   "type": "content",
   "kicker": "Question Three",
   "title": "Whole lines disappeared",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLEANEST VERSION</span>The <b>first line</b> of the safety text is gone without a trace.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ANOTHER VERSION</span>That line is a string of nonsense, and the line about <b>inspection every 12 months</b> is gone.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Error</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Can you find it?</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a lost line</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--ok)\">✓ yes: count the lines</span></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a changed sign</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span style=\"color:var(--no)\">✗ not this way</span></td></tr></table>"
   ]
  },
  {
   "id": "c12",
   "type": "content",
   "kicker": "Question Three",
   "title": "Look at the pattern",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ Where a line was read, its <b>ordinary words</b> were almost always right.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ The errors gathered in <b>numbers, units and signs</b>.</span></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Sign</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Name</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>−</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">minus</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>±</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">plus-or-minus</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>³</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the raised three</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>·</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the raised dot</td></tr></table>"
   ]
  },
  {
   "id": "c13",
   "type": "content",
   "kicker": "Question Three",
   "title": "Probably two reasons",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1 SIZE</span>A speck of dirt damages a small mark more than a large letter.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2 CONTEXT</span>After “Close valve…” the next word is easy to guess. But is it <b>20</b> or <b>−20</b>? The language does not tell.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">In a technical document, the characters OCR handles worst are the ones that matter most.</span>"
   ]
  },
  {
   "id": "c14",
   "type": "content",
   "kicker": "Question Three",
   "title": "The recognized text looks clean",
   "items": [
    "<svg viewBox=\"0 0 300 236\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"The minus sign is lost between the scan and the recognized text, and every later step repeats the error\"><defs><marker id=\"c6\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"21\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the scan</text><text x=\"150\" y=\"38\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">−20 °C</text><rect x=\"40\" y=\"64\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"83\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">recognized text</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">20 °C</text><path d=\"M150 48 V62\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#c6)\"/><rect x=\"40\" y=\"126\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"145\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">translation</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">від 20 °C</text><path d=\"M150 110 V124\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#c6)\"/><rect x=\"40\" y=\"188\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"207\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">number check</text><text x=\"150\" y=\"224\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">20 = 20: no warning</text><path d=\"M150 172 V186\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#c6)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">“Twenty degrees Celsius” is a perfectly normal temperature. <b>Nothing looks wrong.</b></span>"
   ]
  },
  {
   "id": "c15",
   "type": "content",
   "kicker": "Question Three",
   "title": "Every later step inherits it",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE NUMBER CHECK</span>is not broken. It compares the translation with the text it was given, and <b>that text was already wrong</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE REVISER</span>compares the Ukrainian with the <b>recognized</b> English: no difference in meaning.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Only a person who looks at the scan can see the minus sign.</span>"
   ]
  },
  {
   "id": "c16",
   "type": "content",
   "kicker": "Question Three",
   "title": "What is the source?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">We have met this before: speech recognition gave us a <b>transcript</b> of a video.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The source</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">A working copy</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Lecture Four</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the video</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the transcript</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Today</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the <b>scan</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the recognized text</td></tr></table>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A working copy can lie.</span>"
   ]
  },
  {
   "id": "c17",
   "type": "content",
   "kicker": "Question Three",
   "title": "One sentence, two segments",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SEGMENT 1</span><span style=\"font-family:Consolas,Menlo,monospace\">…while the line is under <b>pres-</b></span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SEGMENT 2</span><span style=\"font-family:Consolas,Menlo,monospace\"><b>sure</b>.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A CAT tool may take the end of a line for the end of a paragraph.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ The memory finds no match for either half.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ The engine translates two fragments, like the split subtitle in Lecture Four.</span></span>"
   ]
  },
  {
   "id": "c18",
   "type": "content",
   "kicker": "Question Three · Working with a scan",
   "title": "First: ask for a better source",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The <b>cheapest</b> step of the whole project</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LIKELY</span>The manufacturer made the data sheet on a computer.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LIKELY</span>The original Word or PDF file is in someone’s mailbox.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">One email can save a day of checking.</span>"
   ]
  },
  {
   "id": "c19",
   "type": "content",
   "kicker": "Question Three · Working with a scan",
   "title": "Second: choose the tool with care",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OCR WEBSITES</span><span style=\"color:var(--no)\">✗ Many upload the scan to their own server. This client forbade online services.</span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TESSERACT</span><span style=\"color:var(--ok)\">✓ It runs on your own computer.</span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LANGUAGE MODEL</span>English for an English page, Ukrainian for a Ukrainian one. A <b>wrong model</b> can make the results worse.</span>"
   ]
  },
  {
   "id": "c20",
   "type": "content",
   "kicker": "Question Three · Working with a scan",
   "title": "Third: compare with the scan",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Focus on what OCR gets wrong:</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">every <b>number</b>, every <b>unit</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">every <b>sign</b>: − &nbsp; + &nbsp; ± &nbsp; °</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">every <b>table</b>: five rows on the page, five rows in the file</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">IN OUR TEST</span>A whole row, the outlet pressure, disappeared without a trace.</span>"
   ]
  },
  {
   "id": "c21",
   "type": "content",
   "kicker": "Question Three · Working with a scan",
   "title": "Fourth and fifth: repair and record",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REPAIR</span>Rebuild the tables. Join the broken words. Remove line breaks inside sentences.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RECORD</span>The source was a scan. The text was recognized and checked against the image. These places were doubtful.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Then the reviser knows what to compare with: the scan.</span>"
   ]
  },
  {
   "id": "c22",
   "type": "content",
   "kicker": "Question Three",
   "title": "The client’s resources",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A <b>glossary</b> and a <b>translation memory</b> from the older manual. Import both, but do not trust them blindly.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LOOK INSIDE</span>Were the translations in this memory <b>revised</b>?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LOOK INSIDE</span>Do the fitters <b>still use</b> these terms?</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Ten minutes now prevent an old mistake from becoming a new one.</span>"
   ]
  },
  {
   "id": "c23",
   "type": "content",
   "kicker": "Question Three",
   "title": "Run the analysis",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>Match statistics</b> show how much is familiar from the older manual.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Now you can tell the client how long the work will really take.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MONDAY AFTERNOON</span>Not a single sentence is translated yet. That is normal.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">With a scan, preparation may be where the most dangerous errors are born.</span>"
   ]
  },
  {
   "id": "c24",
   "type": "content",
   "kicker": "Question Three · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">An error made while preparing the files passes every later check: each check compares with the prepared text.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">The source is the scan, not the recognized text.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Compare every number, unit, sign and table row with the image before you translate.</span>"
   ]
  },
  {
   "id": "q4",
   "type": "end",
   "kicker": "Question Four",
   "title": "How do you choose the chain, and how do you read the final checks?"
  },
  {
   "id": "d01",
   "type": "content",
   "kicker": "Question Four",
   "title": "Wednesday: three documents",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">EMAIL</span>from the manufacturer: two pages of dates, quantities and trucks. The logistics staff need it roughly, <b>by tomorrow</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PRESS RELEASE</span>for the company’s website, next week. Any tools are allowed.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GR-20</span>the scan: data sheet and safety instructions</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Should all three go through the same steps?</span>"
   ]
  },
  {
   "id": "d02",
   "type": "content",
   "kicker": "Question Four",
   "title": "A translation workflow",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>translation workflow</b> <span class=\"muted\">/ˈwɜːrkfloʊ/</span><br>технологічний ланцюг перекладу<br><i>the sequence of steps and tools through which a document passes, from the client’s file to the delivered translation</i></span>",
    "<svg viewBox=\"0 0 300 176\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"A possible workflow for the GR-20 instructions: OCR, CAT tool with memory and termbase, translation, revision, automatic checks, delivery\"><defs><marker id=\"d6\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"126\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"65\" y=\"30\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">OCR</text><path d=\"M132 25 H166\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#d6)\"/><rect x=\"172\" y=\"2\" width=\"126\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"235\" y=\"22\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">CAT tool</text><text x=\"235\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">memory, termbase</text><path d=\"M235 52 V62\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#d6)\"/><rect x=\"172\" y=\"66\" width=\"126\" height=\"46\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"235\" y=\"94\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">translation</text><path d=\"M168 89 H134\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#d6)\"/><rect x=\"2\" y=\"66\" width=\"126\" height=\"46\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"65\" y=\"94\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">revision</text><path d=\"M65 116 V126\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#d6)\"/><rect x=\"2\" y=\"130\" width=\"126\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"65\" y=\"157\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">automatic checks</text><path d=\"M132 152 H166\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#d6)\"/><rect x=\"172\" y=\"130\" width=\"126\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"235\" y=\"157\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">delivery</text></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">How long does it <b>need</b> to be?</span>"
   ]
  },
  {
   "id": "d03",
   "type": "content",
   "kicker": "Question Four",
   "title": "The options you know",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RAW MT</span>the machine’s output, no human correction</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">POST-EDITING</span>light or full (Lecture Four)</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">HUMAN TRANSLATION</span>in a CAT tool: a person translates <b>every segment</b>, perhaps with matches from memory and suggestions from a machine</span>"
   ]
  },
  {
   "id": "d04",
   "type": "content",
   "kicker": "Question Four",
   "title": "Choose by risk",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>risk assessment</b> <span class=\"muted\">/ˈrɪsk əˌsesmənt/</span><br>оцінювання ризиків<br><i>for each document, asking what could go wrong, how likely it is and how bad the consequences would be</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LECTURE THREE</span>A <b>critical</b> error: danger to health or safety, legal consequences, damage to reputation</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">After the translation</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Before it</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">How bad <b>is</b> this error?</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">How bad <b>would</b> an error <b>be</b> here?</td></tr></table>"
   ]
  },
  {
   "id": "d05",
   "type": "content",
   "kicker": "Question Four",
   "title": "Five questions for any document",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>1</b> Who reads the translation, and what will they do with it?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>2</b> What happens if an error gets through?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>3</b> Where may the text go?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>4</b> How much time and money is there?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>5</b> How good is the source?</span>"
   ]
  },
  {
   "id": "d06",
   "type": "content",
   "kicker": "Question Four · The email",
   "title": "The email: what is at risk?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Question</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The email</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">reader</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">logistics staff, to plan when to receive the trucks</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an error</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a truck waits, a warehouse stands empty: <b>money</b>, nobody is hurt</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the text</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">confidential: stays on your computer</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">short</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">source</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a normal digital email</td></tr></table>"
   ]
  },
  {
   "id": "d07",
   "type": "content",
   "kicker": "Question Four · The email",
   "title": "The email: the workflow",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>1</b> Raw machine translation from a <b>local</b> engine</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>2</b> A clear label: machine translation, for information</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>3</b> A check of the <b>dates and quantities</b> by hand: the readers will act on them</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Five minutes with the figures change the risk greatly, at almost no cost.</span>"
   ]
  },
  {
   "id": "d08",
   "type": "content",
   "kicker": "Question Four · The press release",
   "title": "The press release",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Question</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The press release</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">reader</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the public and journalists</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an error</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the company’s <b>reputation</b> suffers, in public</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the text</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">public: any engine or model</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a little more</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WORKFLOW</span>machine or model draft → <b>full post-editing</b> → <b>revision</b> → the client’s approval</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Tell the client how the text was produced (Lecture Five).</span>"
   ]
  },
  {
   "id": "d09",
   "type": "content",
   "kicker": "Question Four · The safety instructions",
   "title": "The instructions: what is at risk?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Question</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The safety instructions</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">reader</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">fitters working with gas under pressure</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an error</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">someone opens a housing under pressure or closes the wrong valve: <b style=\"color:var(--no)\">critical</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the text</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">may not leave your computer</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">time</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Friday noon</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">source</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a scan, the weakest of the three</td></tr></table>"
   ]
  },
  {
   "id": "d10",
   "type": "content",
   "kicker": "Question Four · The safety instructions",
   "title": "The longest workflow",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Step</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">OCR; every number checked against the scan</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>2</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">CAT tool with the client’s memory and termbase</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>3</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translation by a specialist translator, with a <b>check</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>4</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>revision</b> by a second translator, equally bound by confidentiality</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>5</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>review</b> by the chief engineer on Friday morning</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>6</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>final verification</b>, then delivery</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>7</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>proofreading</b> of the printed sheets</td></tr></table>"
   ]
  },
  {
   "id": "d11",
   "type": "content",
   "kicker": "Question Four · The safety instructions",
   "title": "The same scan, the same care",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DATA SHEET</span>It goes through the same workflow. A <b>wrong number</b> in it is just as dangerous.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LOCAL ENGINE</span>Its suggestions may appear in the editor.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BUT</span>Every segment is translated and checked as a <b>human translation</b>.</span>"
   ]
  },
  {
   "id": "d12",
   "type": "content",
   "kicker": "Question Four",
   "title": "Three decisions together",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Document</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Price of an error</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Workflow</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">email</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">money</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">raw MT, figures checked</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">press release</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">reputation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">post-editing, revision</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">GR-20</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--no)\">safety</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">human translation, revision, review</td></tr></table>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">The main rule: the riskiest document gets the most human readers.</span>"
   ]
  },
  {
   "id": "d13",
   "type": "content",
   "kicker": "Question Four",
   "title": "More risk, fewer machines?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>Not always.</b> Even the safety instructions use:</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">OCR · a translation memory · a termbase · automatic checks</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WRONG QUESTION</span>Do machines take part?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RIGHT QUESTION</span>How many <b>independent people</b> read the result before it reaches its reader?</span>"
   ]
  },
  {
   "id": "d14",
   "type": "content",
   "kicker": "Question Four",
   "title": "Cheap this week, expensive later",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RAW MT</span>saves a few days of work on the safety instructions</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ONE WRONG VALVE</span>could cost far more than the whole project</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Imagine the worst outcome of an error. Then choose the cheapest workflow that makes it very unlikely.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Write the workflow into the <b>specification</b>: on Friday the client can check that you did it.</span>"
   ]
  },
  {
   "id": "d15",
   "type": "content",
   "kicker": "Question Four",
   "title": "Thursday evening: 41 warnings",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The text is translated, checked and revised. You run the automatic checks.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>QA report</b> <span class=\"muted\">/ˌkjuː ˈeɪ rɪˌpɔːrt/</span><br>звіт про перевірку якості (QA)<br><i>the list of problems that the automatic checks of a CAT tool find in a translation</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">The report</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">is</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">on its own</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a list of suspicions</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">with your <b>decision</b> next to each warning</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">evidence of how the text was checked</td></tr></table>"
   ]
  },
  {
   "id": "d16",
   "type": "content",
   "kicker": "Question Four",
   "title": "Three kinds of warning",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REAL ERROR</span>You correct it.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FALSE ALARM</span>You leave the text as it is.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DELIBERATE DIFFERENCE</span>You must <b>explain</b> it.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">It is tempting to click through 41 warnings as fast as possible. Let us look at <b>four</b> of them.</span>"
   ]
  },
  {
   "id": "d17",
   "type": "content",
   "kicker": "Question Four · Warning 1",
   "title": "A number is missing?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">English</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">0<b>.</b>5</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Ukrainian</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">0<b>,</b>5</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the check</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“0.5” is missing</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FALSE ALARM</span>The value is the same. The decimal comma is the Ukrainian convention.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">More than <b>half</b> of our 41 warnings are of this kind.</span>"
   ]
  },
  {
   "id": "d18",
   "type": "content",
   "kicker": "Question Four · Warning 2",
   "title": "A term is missing?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">glossary</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">регулятор тиску</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">segment</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">регулятор<b>а</b> тиску</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the check</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the term is missing</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FALSE ALARM</span>The check compares <b>strings of letters</b>, and Ukrainian endings change.</span>"
   ]
  },
  {
   "id": "d19",
   "type": "content",
   "kicker": "Question Four · Warning 3",
   "title": "“K1” is missing?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SOURCE</span>“Close valve <b>K1</b> before maintenance.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TRANSLATION</span>«Перед технічним обслуговуванням закрийте кран <b>К1</b>»</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE CHECK</span>“K1” is missing.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">They look exactly the same. Is it a false alarm?</span>"
   ]
  },
  {
   "id": "d20",
   "type": "content",
   "kicker": "Question Four · Warning 3",
   "title": "Look closer: a real error",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">On the valve</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">In the translation</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>K</b>1: a <b>Latin</b> letter</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>К</b>1: a <b>Cyrillic</b> letter</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The translator did not switch the keyboard for one letter.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ A search for K1 will not find this sentence.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ The memory will store the wrong letter for the next job.</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Look at every warning, even the boring ones.</span>"
   ]
  },
  {
   "id": "d21",
   "type": "content",
   "kicker": "Question Four · Warning 4",
   "title": "Twelve months or six?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ENGLISH</span>“The regulator must be inspected every <b>12 months</b>.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">UKRAINIAN</span>says: every <b>six</b> months</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE CHECK</span>The number is different.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">It is not a typing error. So what is it?</span>"
   ]
  },
  {
   "id": "d22",
   "type": "content",
   "kicker": "Question Four · Warning 4",
   "title": "The source contradicts itself",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">In the document</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Inspection</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">page 3, the paragraph</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">every 12 months</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">page 9, the table</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">every <b>6</b> months</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TUESDAY</span>You noticed it and <b>asked the client</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ANSWER</span>Six is correct; the paragraph was an old version.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">The translation differs on purpose, with written approval.</span>"
   ]
  },
  {
   "id": "d23",
   "type": "content",
   "kicker": "Question Four",
   "title": "A documented exception",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>documented exception</b> <span class=\"muted\">/ˌdɑːkjumentɪd ɪkˈsepʃn/</span><br>задокументований виняток<br><i>a deliberate difference between the translation and what an automatic check expects, recorded in the QA report with its reason</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">False alarm</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Documented exception</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">nothing really differs</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">something really differs</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">any reader sees it: 0.5 = 0,5</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">nobody could guess why</td></tr></table>"
   ]
  },
  {
   "id": "d24",
   "type": "content",
   "kicker": "Question Four",
   "title": "Without a note",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Who</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What happens</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the reviser</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">“corrects” six back to twelve</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the next translator</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">wonders about the memory</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the client, a year later</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">sees a translation that disagrees with its source</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SO WRITE DOWN</span>the <b>date</b> of the email and <b>who</b> confirmed the change</span>"
   ]
  },
  {
   "id": "d25",
   "type": "content",
   "kicker": "Question Four",
   "title": "What is not in the report?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Suppose nobody had checked the scan on Monday:</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Text</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Temperature</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the scan</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>−20 °C</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">recognized English</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--no)\">20 °C</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Ukrainian</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--no)\">20 °C</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">QA report</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">silent</td></tr></table>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">An empty report proves only that the checks found nothing <u>they were looking for</u>.</span>"
   ]
  },
  {
   "id": "d26",
   "type": "content",
   "kicker": "Question Four",
   "title": "What do you send on Friday?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>the <b>translation</b>: the Word file</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>the <b>QA report</b> with your decision on every warning</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>your <b>question</b> about 12 or 6 months, with the client’s <b>answer</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">4</span>a short <b>note on the workflow</b></span>"
   ]
  },
  {
   "id": "d27",
   "type": "content",
   "kicker": "Question Four",
   "title": "The note makes the process visible",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ The scan was recognized and checked.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ The client’s memory and termbase were used.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ A second translator revised the text.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ The chief engineer reviewed it.</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">The client cannot check every sentence, but can see what was done, and by whom.</span>"
   ]
  },
  {
   "id": "d28",
   "type": "content",
   "kicker": "Question Four · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Choose the workflow by the price of an error, not by habit.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">The higher the risk, the more independent human readers the text needs.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Every QA warning is a real error, a false alarm or a documented exception. Write down the reason for every exception.</span>"
   ]
  },
  {
   "id": "q5",
   "type": "end",
   "kicker": "Question Five",
   "title": "Where is the work going?"
  },
  {
   "id": "e01",
   "type": "content",
   "kicker": "Question Five",
   "title": "The same project, run by software",
   "items": [
    "<svg viewBox=\"0 0 300 200\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Program one recognizes the scan, program two translates, program three scores, program four corrects the low scores, program three scores again\"><defs><marker id=\"e6\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"27\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 recognizes the scan</text><path d=\"M150 44 V54\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#e6)\"/><rect x=\"40\" y=\"58\" width=\"220\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"83\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">2 translates it</text><path d=\"M150 100 V110\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#e6)\"/><rect x=\"2\" y=\"122\" width=\"130\" height=\"56\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"67\" y=\"147\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3 scores</text><text x=\"67\" y=\"164\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">every sentence</text><rect x=\"168\" y=\"122\" width=\"130\" height=\"56\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"233\" y=\"147\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">4 corrects</text><text x=\"233\" y=\"164\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">the low scores</text><path d=\"M136 138 H164\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#e6)\"/><path d=\"M164 164 H136\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#e6)\"/><path d=\"M150 110 H67 V118\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#e6)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">No person touches the text until the end, <b>or at all</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Not science fiction: companies describe such systems, and researchers test them.</span>"
   ]
  },
  {
   "id": "e02",
   "type": "content",
   "kicker": "Question Five",
   "title": "An AI agent",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>AI agent</b> <span class=\"muted\">/ˌeɪ ˌaɪ ˈeɪdʒənt/</span><br>ШІ-агент<br><i>a program built around a large language model that pursues a goal in several steps and chooses which tools to use on the way</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TOOLS</span>a translation memory, a glossary, a quality check</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RESULT</span>It passes its result to the next step.</span>"
   ]
  },
  {
   "id": "e03",
   "type": "content",
   "kicker": "Question Five",
   "title": "An agentic workflow",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>Agentic</b>: carried out by agents</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>agentic workflow</b> <span class=\"muted\">/eɪˈdʒentɪk ˈwɜːrkfloʊ/</span><br>агентний робочий процес<br><i>a translation workflow in which AI agents carry out the steps and hand the work to one another</i></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Two real systems: AIDA and CHORUS. Let us read them the way a reviser reads a translation.</span>"
   ]
  },
  {
   "id": "e04",
   "type": "content",
   "kicker": "Question Five · AIDA",
   "title": "AIDA: how it works",
   "items": [
    "<svg viewBox=\"0 0 300 236\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"AIDA: agents translate, evaluate, post-edit and score again\"><defs><marker id=\"f6\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"29\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">translate</text><rect x=\"40\" y=\"64\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"83\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">evaluate</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">criteria based on MQM</text><path d=\"M150 48 V62\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#f6)\"/><rect x=\"40\" y=\"126\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"145\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">post-edit</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">using the evaluation report</text><path d=\"M150 110 V124\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#f6)\"/><rect x=\"40\" y=\"188\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"215\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">score again</text><path d=\"M150 172 V186\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#f6)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Described in <b>2026</b> at the conference of the European association for machine translation, by two authors from a company that <b>sells language services</b>.</span>"
   ]
  },
  {
   "id": "e05",
   "type": "content",
   "kicker": "Question Five · AIDA",
   "title": "AIDA: the headline",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AT EVERY STEP</span>It can retrieve the client’s <b>translation memory, glossary and style guide</b> and add them to the instruction.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CAT TOOLS</span>It works with them through <b>XLIFF</b> files.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE PAPER REPORTS</span>Between <b>70% and 98%</b> of segments were ready for publication without post-editing.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Impressive. Now ask a reviser’s questions.</span>"
   ]
  },
  {
   "id": "e06",
   "type": "content",
   "kicker": "Question Five · AIDA",
   "title": "A reviser’s questions · 1",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WHO WROTE IT?</span>The company that <b>sells</b> the system. Not a sign that it is false, but a reason to read carefully.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">HOW MUCH TEXT?</span><b>96</b> segments per language: a few pages</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WHAT KIND?</span>Technical documentation in IT: repetitive, fairly low in risk. No scans, no safety instructions for gas equipment.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LANGUAGES</span>six, and <b>none was Ukrainian</b></span>"
   ]
  },
  {
   "id": "e07",
   "type": "content",
   "kicker": "Question Five · AIDA",
   "title": "A reviser’s questions · 2",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">WHO DECIDED?</span><b>Three human linguists</b> per language, on a five-point scale, not knowing which system produced what</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AND THE REST?</span>Between 2% and 30% of segments were not ready. Somebody has to <b>find</b> them.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">COMPARED WITH?</span>Machine translation post-edited by professionals: rated <b>higher in five of the six</b> languages. AIDA came first only in German.</span>"
   ]
  },
  {
   "id": "e08",
   "type": "content",
   "kicker": "Question Five · AIDA",
   "title": "What does the result show?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ On a few pages of software documentation, judged by people, many segments needed no correction.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ It does not show that a safety instruction can do without a second reader.</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A claim about AI agents is only as good as the test behind it.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">What text? What purpose? Who checked?</span>"
   ]
  },
  {
   "id": "e09",
   "type": "content",
   "kicker": "Question Five · CHORUS",
   "title": "CHORUS: seven agents",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A research prototype, described in a paper in <b>2026</b>. Each agent is responsible for one dimension of quality:</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">accuracy</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">terminology</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">fluency</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">style</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">fitness for the audience</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">local conventions</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">formatting and markup</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><span class=\"muted\">markup: the tags in a file</span></td></tr></table>"
   ]
  },
  {
   "id": "e10",
   "type": "content",
   "kicker": "Question Five · CHORUS",
   "title": "The translator stays in control",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The <b>translator</b> sets the goal.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">If one agent’s suggestion is wrong, the translator can make <b>that agent</b> do its work again.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE STUDY</span>30 licensed translators, English into Chinese</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE RESULT</span>The time needed for the task fell by <b>about a third</b>.</span>"
   ]
  },
  {
   "id": "e11",
   "type": "content",
   "kicker": "Question Five · CHORUS",
   "title": "An old idea, a modern version",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LECTURE ONE</span><b>Martin Kay</b> imagined a machine that serves the translator rather than replacing them.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE AGENTS</span>do the searching and the suggesting</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE TRANSLATOR</span><b>decides</b></span>"
   ]
  },
  {
   "id": "e12",
   "type": "content",
   "kicker": "Question Five",
   "title": "Where does the person stand?",
   "items": [
    "<svg viewBox=\"0 0 300 150\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"In the first system the person stands at the end; in the second the person decides at every important point\"><defs><marker id=\"g6\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><text x=\"2\" y=\"13\" font-size=\"13\" fill=\"var(--ink-2)\">AIDA: the person at the end</text><rect x=\"2\" y=\"20\" width=\"56\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"30\" y=\"45\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">step</text><path d=\"M61 40 H75\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#g6)\"/><rect x=\"79\" y=\"20\" width=\"56\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"107\" y=\"45\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">step</text><path d=\"M138 40 H152\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#g6)\"/><rect x=\"156\" y=\"20\" width=\"56\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"184\" y=\"45\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">step</text><path d=\"M215 40 H229\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#g6)\"/><rect x=\"233\" y=\"20\" width=\"65\" height=\"40\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"265.5\" y=\"45\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">person</text><text x=\"2\" y=\"93\" font-size=\"13\" fill=\"var(--ink-2)\">CHORUS: the person inside</text><rect x=\"2\" y=\"100\" width=\"56\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"30\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">step</text><path d=\"M61 120 H71\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#g6)\"/><rect x=\"75\" y=\"100\" width=\"65\" height=\"40\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"107.5\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">person</text><path d=\"M143 120 H153\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#g6)\"/><rect x=\"157\" y=\"100\" width=\"56\" height=\"40\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"185\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">step</text><path d=\"M216 120 H226\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#g6)\"/><rect x=\"230\" y=\"100\" width=\"68\" height=\"40\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"264\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">person</text></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A <b>loop</b>: a closed circle of steps</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.36\"><b>human in the loop</b> <span class=\"muted\">/ˌhjuːmən ɪn ðə ˈluːp/</span><br>людина в контурі керування<br><i>a person makes the decisions at <b>defined points</b> of an automated process, not only at the end</i></span>"
   ]
  },
  {
   "id": "e13",
   "type": "content",
   "kicker": "Question Five",
   "title": "Give our scan to the agents",
   "items": [
    "<svg viewBox=\"0 0 300 236\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Four agents read the same wrong text one after another\"><defs><marker id=\"h6\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"21\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">OCR agent</text><text x=\"150\" y=\"38\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">loses the minus sign</text><rect x=\"40\" y=\"64\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"83\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">translation agent</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">translates 20 °C, correctly</text><path d=\"M150 48 V62\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#h6)\"/><rect x=\"40\" y=\"126\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"145\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">evaluation agent</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">perfect agreement</text><path d=\"M150 110 V124\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#h6)\"/><rect x=\"40\" y=\"188\" width=\"220\" height=\"44\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"207\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">correction agent</text><text x=\"150\" y=\"224\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">nothing to correct</text><path d=\"M150 172 V186\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#h6)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Four agents, four steps, and every one of them reads the <b>same wrong text</b>.</span>"
   ]
  },
  {
   "id": "e14",
   "type": "content",
   "kicker": "Question Five",
   "title": "More agents, not more readers",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">If they all look at the <b>same working copy</b>, more agents do not mean more independent readers.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A second pair of eyes is only a second pair if it can see something the first pair could not.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">HERE</span>Somebody has to look at the <b>scan</b>.</span>"
   ]
  },
  {
   "id": "e15",
   "type": "content",
   "kicker": "Question Five",
   "title": "May they see the text at all?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MOST SYSTEMS</span>run on large language models <b>in the cloud</b>, on servers that belong to someone else</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OUR CLIENT</span><span style=\"color:var(--no)\">✗ forbade online services</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">First: <b>may</b> the agents see the text? Then: do they translate well?</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">The question from Lecture One does not disappear because the tool is new.</span>"
   ]
  },
  {
   "id": "e16",
   "type": "content",
   "kicker": "Question Five",
   "title": "What the seller says",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TRANSLATED</span>a company that develops its own AI tools</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TODAY’S AGENTS</span>“best described as <b>advanced workflow automation</b>”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Programs that pass work along a chain, not colleagues that think</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">IT ADDS</span>High-stakes texts still need expert <b>human oversight</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">When the seller says this, it is worth listening.</span>"
   ]
  },
  {
   "id": "e17",
   "type": "content",
   "kicker": "Question Five",
   "title": "Two readers, or none?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ISO 17100</span>The revision debates: does <b>post-editing</b> a machine’s draft count as the second pair of eyes?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AGENTIC WORKFLOW</span>raises exactly this question</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">If one agent translates and another agent checks, are there two readers, or none?</span>"
   ]
  },
  {
   "id": "e18",
   "type": "content",
   "kicker": "Question Five",
   "title": "What employers need",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A Ukrainian study by two researchers named <b>Bondarenko</b>, 2023: <b>localization courses</b> at several Ukrainian universities, compared with the European profile of a translator and localizer</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MORE ATTENTION</span>language, translation and technology skills</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LESS ATTENTION</span>the skills of <b>providing a translation service</b></span>"
   ]
  },
  {
   "id": "e19",
   "type": "content",
   "kicker": "Question Five",
   "title": "Service skills",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">following quality standards such as <b>ISO 17100</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>estimating</b> in advance how much work a job will take</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><b>evaluating</b> technologies</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THE AUTHORS</span>see a gap between what universities teach and what employers need</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Agents make exactly these skills more important, not less.</span>"
   ]
  },
  {
   "id": "e20",
   "type": "content",
   "kicker": "Question Five",
   "title": "Our week: what could agents do?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ Recognize the scan.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ Apply the translation memory and the termbase.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ Draft the translation.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ Run the automatic checks.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ Perhaps even score the result and suggest corrections.</span></span>"
   ]
  },
  {
   "id": "e21",
   "type": "content",
   "kicker": "Question Five",
   "title": "And what could they not do?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Find out that Friday means <b>noon</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Decide <b>how many readers</b> each document needs.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Notice that page nine <b>contradicts</b> page three, and ask.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Know the <b>dark cabinet</b> and the Latin <b>K1</b> on the valve.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Sign the delivery and answer for it.</span>"
   ]
  },
  {
   "id": "e22",
   "type": "content",
   "kicker": "Question Five · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">The work is moving: less of it is <b>typing</b>, more of it is <b>deciding</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Agents can carry out more and more steps, but a claim about them is only as good as the test behind it.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">The more the agents do, the more depends on the people who write the specification, assess the risk and answer for the result.</span>"
   ]
  },
  {
   "id": "sum",
   "type": "end",
   "kicker": "Lecture 6",
   "title": "Summing Up"
  },
  {
   "id": "f01",
   "type": "content",
   "kicker": "Summing Up",
   "title": "First, the specification",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">From a five-word email to a translation the client can trust: the answer is a <b>project</b>, and a project has a shape.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REQUEST</span>what the client wants</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SPECIFICATION</span>how anyone will know the client got it</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">Five minutes on the phone, written down. Every later decision rested on it.</span>"
   ]
  },
  {
   "id": "f02",
   "type": "content",
   "kicker": "Summing Up",
   "title": "Second, the process",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CHECK</span>the translator, against the source</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REVISION</span>a second person, against the source</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REVIEW, PROOFREADING</span>if they are needed</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FINAL VERIFICATION</span>the project manager, against the specification</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">ISO 17100 certifies at least two independent readers, not a text.</span>"
   ]
  },
  {
   "id": "f03",
   "type": "content",
   "kicker": "Summing Up",
   "title": "Third, the preparation",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">What OCR did to our page:</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ lost a whole table with grid lines</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ read a range as three numbers</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ turned −20 °C into 20 °C</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--no)\">✗ lost whole lines</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">No later check could see it. The source was the scan.</span>"
   ]
  },
  {
   "id": "f04",
   "type": "content",
   "kicker": "Summing Up",
   "title": "Fourth, the workflow and the report",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">THREE DOCUMENTS</span>three workflows, chosen by the <b>price of an error</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FALSE ALARMS</span>looked like errors</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A REAL ERROR</span>looked like a false alarm</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AN EXCEPTION</span>needed a written reason</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">And silence about the largest error of the project</span>"
   ]
  },
  {
   "id": "f05",
   "type": "content",
   "kicker": "Summing Up",
   "title": "Fifth, the future",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Agentic workflows can already carry <b>many steps</b> of a project.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">Read critically, their results show <b>less than their headlines</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">More weight falls on the human tasks: the specification, the risk, the decision and the signature.</span>"
   ]
  },
  {
   "id": "f06",
   "type": "content",
   "kicker": "Summing Up",
   "title": "And the paradox?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\">A certificate for a process, not for a text. On Friday the chief engineer cannot check every Ukrainian sentence, <b>but can see</b>:</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ the agreed specification</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ the steps taken and the readers</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.4\"><span style=\"color:var(--ok)\">✓ the warnings and what was decided</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:18px;line-height:1.4;font-weight:600\">A text cannot prove its own quality. A well-documented process can show where that quality came from.</span>"
   ]
  },
  {
   "id": "k1",
   "type": "content",
   "kicker": "Key Terms · 1/3",
   "title": "Key terms: people and steps",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translation project specification</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">специфікація перекладацького проєкту</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translation project manager</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">менеджер перекладацького проєкту</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">check</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">самоперевірка (перевірка перекладачем власного перекладу)</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">revision</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">редагування перекладу другою особою (двомовне)</td></tr></table>"
   ]
  },
  {
   "id": "k2",
   "type": "content",
   "kicker": "Key Terms · 2/3",
   "title": "Key terms: steps and files",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">review</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">фахове рецензування перекладу (одномовне)</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">proofreading</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">коректура</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">final verification</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">остаточна перевірка перед здачею</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">optical character recognition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">оптичне розпізнавання символів (OCR)</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translation workflow</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">технологічний ланцюг перекладу; робочий процес перекладу</td></tr></table>"
   ]
  },
  {
   "id": "k3",
   "type": "content",
   "kicker": "Key Terms · 3/3",
   "title": "Key terms: risk, checks, agents",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Українська</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">risk assessment</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">оцінювання ризиків</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">QA report</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">звіт про перевірку якості (QA)</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">documented exception</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">задокументований виняток</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">AI agent</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">ШІ-агент</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">agentic workflow</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">агентний робочий процес</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">human in the loop</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">людина в контурі керування; участь людини в ухваленні рішень</td></tr></table>"
   ]
  },
  {
   "id": "fin",
   "type": "end",
   "kicker": "Lecture 6",
   "title": "Self-check questions",
   "text": "Twelve questions are at the end of Lecture 6 in Moodle."
  },
  {
   "id": "r01",
   "type": "content",
   "kicker": "Links and PDF copies: Moodle",
   "title": "Recommended reading",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">STANDARDS</span>ISO 17100:2015 and ISO 11669:2024: the abstracts on the ISO site</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AI AGENTS, 2026</span>the AIDA paper; the CHORUS paper</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">УКРАЇНСЬКОЮ</span>К. Бондаренко, О. Бондаренко, 2023: профіль перекладача-локалізатора</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:18px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ONLINE</span>Tesseract: improving the quality of the output<br>Translated: AI agents, what is real and what is hype</span>"
   ]
  }
 ]
};
/* лише для проєктора: більший текст, схеми й фото за висотою екрана */
if (typeof document !== "undefined") { const st = document.createElement("style"); st.textContent = ".slide.mode-screen{max-width:none;padding:3.5vh 7vw;gap:2vh}.mode-screen .s-h{font-size:min(3.6vw,6.4vh)}.mode-screen .s-kicker{font-size:min(1.35vw,2.4vh)}\n.mode-screen .s-items{gap:1.4vh}.mode-screen .s-items li{padding:1.6vh 1.8vw}\n.mode-screen .tp-t,.mode-screen .rc,.mode-screen .tp-k{font-size:min(2.3vw,4.1vh)!important}.mode-screen .gt{font-size:min(2.15vw,3.8vh)!important}.mode-screen .gt td,.mode-screen .gt th{padding:.8vh .8vw!important}\n.mode-screen .rc>span:first-child{margin-right:.7em!important;font-size:min(1.35vw,2.4vh)!important}\n.mode-screen .s-items:has(>li>svg),.mode-screen .s-items:has(>li>img.pic),.mode-screen .s-items:has(>li>img.scan){display:grid;grid-template-columns:1fr 1fr;align-items:stretch}\n.mode-screen .s-items:has(>li>svg)>li,.mode-screen .s-items:has(>li>img.pic)>li,.mode-screen .s-items:has(>li>img.scan)>li{display:flex;flex-direction:column;justify-content:center}\n.mode-screen .s-items>li:has(>svg,>img.pic,>img.scan):first-child:nth-last-child(3){grid-row:span 2}.mode-screen .s-items>li:has(>svg,>img.pic,>img.scan):first-child:nth-last-child(4){grid-row:span 3}.mode-screen .s-items>li:has(>svg,>img.pic,>img.scan):first-child:nth-last-child(5){grid-row:span 4}\n.mode-screen .s-items>li:nth-child(2):nth-last-child(2):has(>svg){grid-row:1/span 2;grid-column:2}\n.mode-screen .s-items li svg{width:100%!important;height:auto;max-height:66vh;margin:0 auto}\n.mode-screen .s-items li img.pic{height:44vh!important}.mode-screen .s-items li img.scan{width:100%!important;max-height:62vh;object-fit:contain}.mode-screen .s-items li img.cut{width:auto!important;height:6.4vh}\n@media (max-aspect-ratio:3/2){.mode-screen .tp-t,.mode-screen .rc,.mode-screen .tp-k{font-size:min(2.7vw,4.1vh)!important}.mode-screen .gt{font-size:min(2.5vw,3.8vh)!important}.mode-screen .s-h{font-size:min(4.4vw,6.4vh)}.slide.mode-screen{padding:3.5vh 4vw}}"; document.head.appendChild(st); }
