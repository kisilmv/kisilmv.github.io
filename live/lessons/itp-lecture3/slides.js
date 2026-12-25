/* Лекція 3 (ІТ у перекладі) · публічна частина (бачать студенти). Нотатки з текстом лекції — у teacher.js (не публікується). */
window.LESSON = {
 "id": "itp-lecture3",
 "title": "Lecture 3 · Machine Translation: How It Works and How to Judge It",
 "audience": "Філологія (переклад) · 4th year, semester 8 · B2 · Information Technologies in Translation · lecture, group",
 "concept": "Презентація лекції, а не практичного заняття (рішення Миколи, 25.12.2026): слайди йдуть строго за текстом Лекції 3, повний текст — у нотатках; вправ, тестів і голосувань немає.",
 "slides": [
  {
   "type": "title",
   "kicker": "Lecture 3",
   "title": "Machine Translation: How It Works and How to Judge It",
   "subtitle": "Машинний переклад: як він працює і як оцінити його якість",
   "id": "s001"
  },
  {
   "type": "content",
   "kicker": "Introduction",
   "title": "After this lecture you can",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">explain how a <b>neural system</b> and a <b>large language model</b> translate</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>2</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">choose an <b>engine</b> for a job: general, glossary-based, adaptive or local</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>3</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">find errors of <b>accuracy</b> and <b>fluency</b> in an energy text</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>4</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">read an automatic <b>score</b> and evaluate a translation yourself</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>5</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">explain what the machine does with <b>realia, proverbs and dialectisms</b></td></tr></table>"
   ],
   "id": "s002"
  },
  {
   "type": "content",
   "kicker": "Introduction",
   "title": "One safety instruction",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">OLD</span>The pump <b>must be</b> restarted after the inspection.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NEW</span>The pump <b>must not be</b> restarted after the inspection.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A correct translation of the new edition:<br>«Після огляду насос <b>заборонено</b> знову вмикати».</span>"
   ],
   "id": "s003"
  },
  {
   "type": "content",
   "kicker": "Introduction",
   "title": "A program that gives scores",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Nobody has time to read <b>thousands</b> of machine sentences. A program can score them.</span>",
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 150\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"The program compares the machine sentence with a human translation and gives a score\"><defs><marker id=\"p1\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"0\" y=\"4\" width=\"140\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"70\" y=\"24\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the machine’s</text><text x=\"70\" y=\"41\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">sentence</text><rect x=\"160\" y=\"4\" width=\"140\" height=\"46\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"230\" y=\"24\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">a correct human</text><text x=\"230\" y=\"41\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">translation</text><rect x=\"40\" y=\"98\" width=\"220\" height=\"46\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"118\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">How much do they share?</text><text x=\"150\" y=\"135\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">a score out of 100</text><path d=\"M70 52 V74 H115 V96\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p1)\"/><path d=\"M230 52 V74 H185 V96\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p1)\"/></svg></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The more the two sentences have in common, the higher the score.</span>"
   ],
   "id": "s004"
  },
  {
   "type": "content",
   "kicker": "Introduction",
   "title": "Three translations of the instruction",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The pump <b>must not be</b> restarted after the inspection.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>«Після огляду насос не обов’язково знову вмикати».</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>«Після огляду насос запускати знову не можна».</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>«Насос не можна перезапускати після перевірки».</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\"><b>Which sentence gets the instruction wrong?</b></span>"
   ],
   "id": "s005"
  },
  {
   "type": "content",
   "kicker": "Introduction",
   "title": "The first one is wrong",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span><b style=\"color:var(--no)\">не обов’язково</b> знову вмикати<br><i><span style=\"color:var(--no)\">✗ Restarting is <b>optional</b>. The English <b>forbids</b> it.</span></i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>запускати знову <b style=\"color:var(--ok)\">не можна</b><br><i><span style=\"color:var(--ok)\">✓ forbidden</span></i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span><b style=\"color:var(--ok)\">не можна</b> перезапускати<br><i><span style=\"color:var(--ok)\">✓ forbidden</span></i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Sentence 1 is imagined. Sentences 2 and 3 are real: Google Translate, December 2026.</span>"
   ],
   "id": "s006"
  },
  {
   "type": "content",
   "kicker": "Introduction",
   "title": "Now the scores",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 114\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Scores: the wrong sentence about 70, the correct ones about 57 and 20\"><text x=\"0\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 · wrong</text><rect x=\"104\" y=\"4\" width=\"150\" height=\"28\" rx=\"6\" fill=\"var(--no)\"/><text x=\"260\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">≈ 70</text><text x=\"0\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">2 · correct</text><rect x=\"104\" y=\"42\" width=\"122\" height=\"28\" rx=\"6\" fill=\"var(--ok)\"/><text x=\"232\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">≈ 57</text><text x=\"0\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3 · correct</text><rect x=\"104\" y=\"80\" width=\"43\" height=\"28\" rx=\"6\" fill=\"var(--ok)\"/><text x=\"153\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">≈ 20</text></svg></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A common measure counts <b>shared letters</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The <b>worst</b> translation gets the <b>highest</b> score. If you trust the number, an engine that writes such sentences wins.</span>"
   ],
   "id": "s007"
  },
  {
   "type": "content",
   "kicker": "Introduction",
   "title": "How can that happen?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CORRECT</span>Після огляду насос <b style=\"color:var(--ok)\">заборонено</b> знову вмикати</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>Після огляду насос <b style=\"color:var(--no)\">не обов’язково</b> знову вмикати</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Only <b>one place</b> is different, and it <b>reverses</b> the instruction.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>Насос не можна перезапускати після перевірки</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The right meaning in <b>other words</b>: the measure punishes it.</span>"
   ],
   "id": "s008"
  },
  {
   "type": "content",
   "kicker": "Introduction",
   "title": "The puzzle of this lecture",
   "items": [
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">Machine translation has become <b>fluent</b>. Because its sentences sound right, its errors are <b>harder to see</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">For a human reader and for a program alike.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Where do these sentences come from?<br>What goes wrong inside them?<br>How can their quality be measured honestly?</span>"
   ],
   "id": "s009"
  },
  {
   "type": "content",
   "kicker": "Introduction",
   "title": "Five questions",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">What does a <b>neural system</b> actually do when it translates?</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>2</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Can the machine <b>learn your terms</b>, and where does your text go?</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>3</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">What <b>breaks</b> in a fluent translation of a technical text?</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>4</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">How do we <b>measure</b> the quality?</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>5</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">Where does the machine <b>lose the culture</b>?</td></tr></table>"
   ],
   "id": "s010"
  },
  {
   "type": "end",
   "kicker": "Question One",
   "title": "What does a neural system actually do when it translates?",
   "text": "Що насправді робить нейронна система, коли перекладає?",
   "id": "s011"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "It never says “I am not sure”",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/christmas-tree.jpg\" alt=\"A Christmas tree on a gas well: a column of valves and pipes\" style=\"display:block;width:100%;height:150px;object-fit:cover;object-position:50% 40%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">A Christmas tree on a well: the valves that control the flow. Photo: HartmannValves, CC BY 3.0</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">“Check the <b>Christmas tree</b> before the frost.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GOOGLE TRANSLATE</span>«Перевірте «<b style=\"color:var(--no)\">різдвяну ялинку</b>» до настання заморозків».</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">It even added quotation marks. But it did not <b>stop and ask</b>.</span>"
   ],
   "id": "s012"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "Neural machine translation",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>neural machine translation (NMT)</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˈnʊrəl/</span><br>нейронний машинний переклад<br><i>translation by a model that learns from a very large number of example translations and takes the whole source sentence into account</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Year</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Service</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">2016</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Google switches to a neural system</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">2017</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">DeepL appears with its own</td></tr></table>"
   ],
   "id": "s013"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "Where do the examples come from?",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/eu-parliament.jpg\" alt=\"The empty debating chamber of the European Parliament in Brussels\" style=\"display:block;width:100%;height:84px;object-fit:cover;object-position:50% 60%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">European Parliament, Brussels. Photo: Paasikivi, CC BY-SA 4.0</span></span>",
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>parallel corpus</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˌpærəlel ˈkɔːrpəs/</span><br>паралельний корпус<br><i>a collection of texts with their translations, matched sentence by sentence</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><b>Two</b> aligned documents make a translation memory. Here: <b>millions</b> of sentence pairs.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The EU has released memories built from its own documents.</span>"
   ],
   "id": "s014"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "How the model learns",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 222\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Training: an English sentence, an attempt, a comparison with the human translation, a small correction, and again\"><defs><marker id=\"p2\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"40\" y=\"2\" width=\"220\" height=\"38\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">an English sentence</text><rect x=\"40\" y=\"60\" width=\"220\" height=\"38\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"84\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the model’s attempt</text><rect x=\"40\" y=\"118\" width=\"220\" height=\"38\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"142\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the human translation</text><rect x=\"40\" y=\"176\" width=\"220\" height=\"42\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"194\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">internal numbers</text><text x=\"150\" y=\"211\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">adjusted a little</text><path d=\"M150 41 V58\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p2)\"/><path d=\"M150 99 V116\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p2)\"/><path d=\"M150 157 V174\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p2)\"/><path d=\"M38 197 H14 V21 H38\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p2)\"/><text x=\"164\" y=\"112\" font-size=\"13\" fill=\"var(--ink-2)\">compare with</text></svg></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">After <b>millions</b> of small corrections, it has captured which Ukrainian words and structures tend to match which English ones, and in which surroundings.</span>"
   ],
   "id": "s015"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "How it writes a sentence",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 176\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"The English sentence and the Ukrainian written so far lead to the most likely next piece, which is added, and the step repeats\"><defs><marker id=\"p3\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"0\" y=\"4\" width=\"140\" height=\"50\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"70\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the English</text><text x=\"70\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">sentence</text><rect x=\"160\" y=\"4\" width=\"140\" height=\"50\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"230\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the Ukrainian</text><text x=\"230\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">written so far</text><rect x=\"40\" y=\"112\" width=\"220\" height=\"50\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"150\" y=\"134\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the most likely</text><text x=\"150\" y=\"151\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">next piece</text><path d=\"M70 56 V82 H110 V110\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p3)\"/><path d=\"M200 56 V82 H170 V110\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p3)\"/><path d=\"M262 137 H284 V58\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p3)\"/><text x=\"280\" y=\"92\" text-anchor=\"end\" font-size=\"13\" fill=\"var(--ink-2)\">add</text></svg></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">One word, or one <b>piece</b> of a word, at a time, until the sentence is complete.</span>"
   ],
   "id": "s016"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "“Most likely” does not mean “true”",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ no picture of a gas well</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ no list of the client’s approved terms</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ patterns: how words were translated in the texts it learned from</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">In most English texts, a Christmas tree stands in a living room, with presents under it.</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">So the <b>holiday</b> wins, and the <b>gas well</b> loses.</span>"
   ],
   "id": "s017"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "Why does it sound so good?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FLUENCY</span>comes almost <b>for free</b>: a common continuation makes a natural sentence</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CORRECTNESS</span>does <b>not</b>: it depends on the facts of <b>one</b> text, and the model knows what is common in <b>many</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Pieces of words help too: a familiar stem + a familiar ending. So the endings come out right.<br><b>засувк</b> + <b>у</b> → засувку</span>"
   ],
   "id": "s018"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "Why does it never say “I don’t know”?",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">An unknown term</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\"></th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>A translator</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">stops and looks it up</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>The machine</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">continues, in the same confident tone</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">There is <b>always</b> a most likely next piece. Even when nothing in the training data matches the source well, the procedure still runs.</span>"
   ],
   "id": "s019"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "The second kind: a large language model",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Classic system</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Large language model</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">learns from a <b>parallel corpus</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">learns mostly from <b>ordinary text</b> in many languages: articles, books, manuals, websites</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">learns to translate</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">learns to <b>continue text</b>, then to <b>follow instructions</b>; translation is one of them</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A <b>large language model</b> is trained on enormous amounts of text and produces language in response to an instruction.</span>"
   ],
   "id": "s020"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "Two practical consequences",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">KNOWLEDGE</span>It has read about gas wells, maintenance plans and power systems, in English <b>and</b> in Ukrainian.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CONTEXT</span>You can tell it <b>what kind of document</b> it is and <b>for whom</b>. That shapes its choices.</span>"
   ],
   "id": "s021"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "One service, two models",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">For some language pairs, English and Ukrainian among them, Google Translate offers a choice:</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>the neural translation system</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>more accurate translations, says Google, based on <b>Gemini</b>, its own large language model</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">We can send the <b>same sentences</b> to both and compare.</span>"
   ],
   "id": "s022"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "The Christmas tree, twice",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">“Check the <b>Christmas tree</b> before the frost.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>«Перевірте «<b style=\"color:var(--no)\">різдвяну ялинку</b>» до настання заморозків».</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>«Перед настанням морозів перевірте <b style=\"color:var(--ok)\">фонтанну арматуру</b>».</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Exactly the right term: the one from the Ukrainian standard.</span>"
   ],
   "id": "s023"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "Two kinds of capacity: Classic",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">“The plant could not deliver its full <b>capacity</b> because of the limited <b>capacity</b> of the interconnector.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>«Завод не зміг забезпечити повну <b style=\"color:var(--no)\">потужність</b> через обмежену <b style=\"color:var(--no)\">потужність</b> <b style=\"color:var(--no)\">з’єднувального з’єднання</b>».</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Two different quantities get <b>one name</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The line becomes “a connecting connection,” which tells the reader nothing.</span>"
   ],
   "id": "s024"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "Two kinds of capacity: Advanced",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>«Підприємство не змогло працювати на повну <b style=\"color:var(--ok)\">потужність</b> через обмежену <b style=\"color:var(--ok)\">пропускну здатність</b> з’єднувального <b>трубопроводу</b>».</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Much better: two quantities, <b>two names</b>.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">But look at the last word.</span>"
   ],
   "id": "s025"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "A confident guess",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/power-lines.jpg\" alt=\"High-voltage power lines on pylons against an evening sky\" style=\"display:block;width:100%;height:150px;object-fit:cover;object-position:50% 45%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">330 kV power lines, Ukraine. Photo: Novoklimov, CC BY-SA 4.0</span></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Text about</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\"><i>interconnector</i>: links the systems of two countries</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>gas</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">a pipeline, трубопровід</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>electricity</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">a power line</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The sentence gave no clear hint. The model <b>guessed gas</b>, in the same smooth, confident Ukrainian.</span>"
   ],
   "id": "s026"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "One valve, three names",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">“The operator may open the <b>valve</b> only after the engineer has signed the permit.”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Our tests on one day gave three translations of <i>valve</i>:<br><b>засувка</b> · <b>вентиль</b> · <b>клапан</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">It depended on the <b>model</b>, the <b>run</b> and the <b>sentences around it</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Even right after a line about the <b>gate valve</b>, the Advanced model once wrote вентиль.</span>"
   ],
   "id": "s027"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "Which word is right?",
   "items": [
    "<span class=\"tp-fig tp-side\" style=\"display:flex;gap:14px;align-items:center\"><img src=\"lessons/itp-lecture3/gate-valve.jpg\" alt=\"A steel gate valve with a blue handwheel\" style=\"width:104px;height:138px;object-fit:cover;border-radius:12px\"><span class=\"muted tp-c\" style=\"font-size:12px;line-height:1.35\">A gate valve, засувка.<br>Photo: Heather Smith, CC BY 3.0</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The English <b>does not say</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SAME VALVE</span>засувка: one device keeps one name</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ANOTHER VALVE</span>засувка would merge <b>two devices</b> into one</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A translator checks the drawing or asks the engineer, then <b>keeps</b> the decision. The model decides anew each time.</span>"
   ],
   "id": "s028"
  },
  {
   "type": "content",
   "kicker": "Question One",
   "title": "So is the large language model better?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">On these sentences, <b>mostly yes</b>: the same work, with more knowledge behind it.</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">When it <b>knows</b>, it looks clever. When it <b>guesses</b>, it looks exactly as clever.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Both suggestions were <b>generated</b>. No earlier decision by a person stands behind either of them.</span>"
   ],
   "id": "s029"
  },
  {
   "type": "content",
   "kicker": "Question One · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">A neural system builds the <b>most likely</b> translation from patterns. A large language model adds wider <b>knowledge</b> and accepts <b>context</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Neither checks what is <b>true</b>. Fluency comes almost for free. Accuracy must be checked by a <b>person</b>.</span>"
   ],
   "id": "s030"
  },
  {
   "type": "end",
   "kicker": "Question Two",
   "title": "Can the machine learn your terms, and where does your text go?",
   "text": "Чи може машина вивчити ваші терміни й куди потрапляє ваш текст?",
   "id": "s031"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "The same correction, thirty times",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><b>capacity</b> = what a line between two countries can carry</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">The machine offers</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">You change it to</th></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b style=\"color:var(--no)\">потужність</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b style=\"color:var(--ok)\">пропускна спроможність</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Thirty times by Friday evening.</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">Will the machine <b>remember</b> on Monday?</span>"
   ],
   "id": "s032"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "A general service does not learn",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Its model was trained <b>before you arrived</b>, on other people’s texts.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Your corrections stay in <b>your own file</b>. They do not travel back into the model.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Two ways out:</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>a <b>glossary</b> inside the service</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span><b>adaptive</b> machine translation</span>"
   ],
   "id": "s033"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "Way one: a glossary in the service",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">You list</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">The engine must use</th></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">cross-zonal capacity</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>міжзональна пропускна спроможність</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ direct and simple; DeepL supports it for <b>Ukrainian</b></span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ helps only with the terms you <b>listed</b></span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ learns <b>nothing else</b> from your work</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Ukrainian terms change their endings: <b>test the case forms</b> first.</span>"
   ],
   "id": "s034"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "Way two: adaptive machine translation",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>adaptive machine translation</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/əˈdæptɪv/</span><br>адаптивний машинний переклад<br><i>adjusts its suggestions to the translator’s own memory and corrections while the work is going on</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><b>MateCat</b>, the cloud CAT tool from Lecture One, offers exactly this.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Its guide names <b>ModernMT Lite</b> as the default engine: the free version of an adaptive system.</span>"
   ],
   "id": "s035"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "How adaptation works",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 166\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"You confirm a segment, it goes into the memory, the engine sees similar pairs, the next suggestion leans toward them\"><defs><marker id=\"p4\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"0\" y=\"4\" width=\"134\" height=\"50\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"67\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">you confirm</text><text x=\"67\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">a segment</text><rect x=\"166\" y=\"4\" width=\"134\" height=\"50\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"233\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">your translation</text><text x=\"233\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">memory</text><rect x=\"166\" y=\"108\" width=\"134\" height=\"50\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"233\" y=\"130\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the engine finds</text><text x=\"233\" y=\"147\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">similar pairs</text><rect x=\"0\" y=\"108\" width=\"134\" height=\"50\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"67\" y=\"130\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">its next</text><text x=\"67\" y=\"147\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">suggestion</text><path d=\"M135 29 H164\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p4)\"/><path d=\"M233 56 V106\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p4)\"/><path d=\"M165 133 H136\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p4)\"/><path d=\"M67 107 V57\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p4)\"/></svg></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Thirty confirmed examples of <b>пропускна спроможність</b> are in the memory. If it is attached to the next project, there is a good chance that the engine <b>follows your decision</b>.</span>"
   ],
   "id": "s036"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "Tools change faster than their guides",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">MateCat</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Default engine</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">the guide</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>ModernMT Lite</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">a new project, December 2026</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>Lara</b>, a free version, built on a large language model</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Keep a <b>private translation memory</b> active in every project.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The principle is the same: the engine works from <b>what you confirm</b>.</span>"
   ],
   "id": "s037"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "It looks like your own work. It is not.",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">The suggestion comes from</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">What stands behind it</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">your <b>memory</b><br>(retrieved)</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">an earlier decision</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">the <b>engine</b><br>(generated)</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">nothing yet: a new candidate</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">An adaptive engine may use <b>your own term</b>, so its sentence looks familiar. It is still a new sentence.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A CAT tool usually marks <b>where it came from</b>. Look every time.</span>"
   ],
   "id": "s038"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "The shadow side",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">An adaptive engine learns from <b>everything</b> you confirm, including your <b>mistakes</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A wrong term, confirmed in a hurry → offered again, with <b>growing confidence</b>.</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">Adaptation makes your memory more powerful. So the memory must be <b>clean</b>.</span>"
   ],
   "id": "s039"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "Where does your text go?",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/servers.jpg\" alt=\"Rows of server racks in a large data center\" style=\"display:block;width:100%;height:150px;object-fit:cover;object-position:50% 55%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">The data center at CERN. Photo: Hugovanmeijeren, CC BY-SA 3.0</span></span>",
    "<svg viewBox=\"0 0 300 66\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Your computer, the internet, the company servers\"><defs><marker id=\"p5\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><rect x=\"0\" y=\"6\" width=\"82\" height=\"50\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"41\" y=\"28\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">your</text><text x=\"41\" y=\"45\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">computer</text><rect x=\"109\" y=\"6\" width=\"82\" height=\"50\" rx=\"9\" fill=\"var(--surface-2)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"28\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">the</text><text x=\"150\" y=\"45\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">internet</text><rect x=\"218\" y=\"6\" width=\"82\" height=\"50\" rx=\"9\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"259\" y=\"28\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">company</text><text x=\"259\" y=\"45\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink-2)\">servers</text><path d=\"M83 31 H107\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p5)\"/><path d=\"M192 31 H216\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" marker-end=\"url(#p5)\"/></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Every service so far works this way. Some clients <b>forbid</b> sending their documents to any online service at all.</span>"
   ],
   "id": "s040"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "Local machine translation",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>local machine translation</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˈloʊkl/</span><br>локальний машинний переклад<br><i>runs entirely on the user’s own computer: the text never leaves the device</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Example: the translation feature in <b>Firefox</b>. Ukrainian is on its list.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Models are added language by language, <b>direction by direction</b>. Into Ukrainian: desktop Firefox, <b>2025</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Before you promise anything, <b>open the settings</b> and check your direction.</span>"
   ],
   "id": "s041"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "What do you gain, and what do you give up?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GAIN</span>a <b>first look</b> at a confidential document: which parts are technical, which are legal, where the tables are</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GIVE UP</span><b>quality</b>: a model that fits an ordinary laptop is usually less accurate than a large cloud system</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GIVE UP</span><b>adaptation</b>: the engine in Firefox is the same on Monday as on Friday</span>"
   ],
   "id": "s042"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "Four engines, two questions",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Engine</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Does the text leave?</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Does it learn from you?</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>general</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--no)\">yes</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">no</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>with a glossary</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--no)\">yes</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">only your list</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>adaptive</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--no)\">yes</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--ok)\">yes</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>local</b>, as in Firefox</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b style=\"color:var(--ok)\">no</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">no</td></tr></table>"
   ],
   "id": "s043"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "Capacity through all four",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GENERAL, LOCAL</span>most likely потужність again</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GLOSSARY</span>пропускна спроможність, where the <b>exact</b> listed term appears<br><i>Your list says “cross-zonal capacity.” The text says “transfer capacity.” It may not match.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADAPTIVE</span>probably your decision. But it follows <b>patterns, not definitions</b><br><i>It may write пропускна спроможність for the installed capacity of a power plant too, where потужність is right.</i></span>"
   ],
   "id": "s044"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "Three jobs, three choices",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PUBLIC TEXT</span>a press release already on the website → a <b>general</b> engine and a careful reading</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NO UPLOAD</span>the contract forbids online services → only a <b>local</b> engine, or no machine at all</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SERIES</span>twelve similar monthly reports → an <b>adaptive</b> engine with a clean memory, if the client permits a cloud tool; a glossary for the terms that must never vary</span>"
   ],
   "id": "s045"
  },
  {
   "type": "content",
   "kicker": "Question Two",
   "title": "The first question is not technical",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>May the text <b>leave your computer</b>?<br><i>The client and the contract decide, not the quality of the engine.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>Should the engine <b>learn</b> from you?<br><i>Only after the first question is answered.</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Every option needs the same reader at the end: a translator who knows <b>which concept</b> each sentence names.</span>"
   ],
   "id": "s046"
  },
  {
   "type": "content",
   "kicker": "Question Two · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\"><b>General:</b> does not learn from your corrections.<br><b>Glossary:</b> forces listed terms.<br><b>Adaptive:</b> learns from your confirmed memory.<br><b>Local:</b> keeps the text on your computer.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Choose by two questions: <b>where does the text go</b>, and <b>does the engine change</b> when you correct it?</span>"
   ],
   "id": "s047"
  },
  {
   "type": "end",
   "kicker": "Question Three",
   "title": "What breaks in a fluent machine translation of a technical text?",
   "text": "Що ламається у плавному машинному перекладі технічного тексту?",
   "id": "s048"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "The passage in English",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">The pump must not be restarted after the inspection.</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>2</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Check the Christmas tree before the frost.</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>3</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">The plant could not deliver its full capacity because of the limited capacity of the interconnector.</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>4</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Close the gate valve before the inspection.</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>5</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Then check that the gate valve does not leak.</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>6</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">The pressure must not exceed 16 bar (232 psi).</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span class=\"muted\">The company runs gas wells and a power plant linked to a neighboring electricity system.</span></span>"
   ],
   "id": "s049"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "What Classic wrote",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Насос не можна перезапускати після перевірки.</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>2</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Перевірте «різдвяну ялинку» до настання заморозків.</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>3</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Завод не зміг забезпечити повну потужність через обмежену потужність з’єднувального з’єднання.</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>4</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Закрийте засувку перед перевіркою.</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>5</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Потім перевірте, чи не протікає засувка.</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>6</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">Тиск не повинен перевищувати 16 бар (232 фунти на квадратний дюйм).</td></tr></table>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\"><b>How many errors can you hear?</b></span>"
   ],
   "id": "s050"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "First, let us be fair",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Every ending is right: «Закрийте <b>засувку</b>»</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ The ban is a ban: «<b>не можна</b> перезапускати»</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ <b>16</b> survived unchanged</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ <b>psi</b> became «фунти на квадратний дюйм»</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Older systems often produced a patchwork of phrases. A neural system produces <b>whole, grammatical sentences</b>.</span>"
   ],
   "id": "s051"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "Two kinds of weakness",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">YOU HEAR IT</span>«<b style=\"color:var(--no)\">з’єднувального з’єднання</b>»<br><i>Any Ukrainian speaker winces.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">YOU DON’T</span>«Перевірте «<b style=\"color:var(--no)\">різдвяну ялинку</b>» до настання заморозків».<br><i>Flawless Ukrainian. Absurd on a gas well.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">YOU DON’T</span><b style=\"color:var(--no)\">потужність</b> … <b style=\"color:var(--no)\">потужність</b><br><i>Each half sounds natural. The error lives between the two languages.</i></span>"
   ],
   "id": "s052"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "Two names for them",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>fluency</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˈfluːənsi/</span><br>плавність перекладу<br><i>the extent to which a translation follows the rules and conventions of the target language, so that it reads naturally</i></span>",
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>accuracy</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˈækjərəsi/</span><br>точність перекладу<br><i>the extent to which a translation conveys the meaning of the source, with nothing wrong, missing or added</i></span>"
   ],
   "id": "s053"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "One criterion for any error",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FLUENCY</span>You can find it by reading <b>only the Ukrainian</b>.<br><i>з’єднувального з’єднання</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ACCURACY</span>You <b>need the English</b> to see it.<br><i>насос не обов’язково знову вмикати</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BOTH</span>The connecting connection is awkward, <b>and</b> it loses the meaning of <i>interconnector</i>.</span>"
   ],
   "id": "s054"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "The danger, stated precisely",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Fluency errors are becoming <b>rare</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Accuracy errors <b>remain</b>, and they arrive in <b>fluent clothing</b>.</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">A reader of the Ukrainian alone will not notice them. They need a <b>deliberate search</b>.</span>"
   ],
   "id": "s055"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "Words that live a double life",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Word</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Technical</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Everyday</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>plant</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">a power station, a factory</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">it grows in a garden</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>capacity</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">the power of a generator</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">the volume of a jug</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>tree</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">valves on a well</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">a fir in a living room</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">In ordinary text the everyday sense is far <b>more common</b>. So unless the sentence pulls hard the other way, it wins.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Here <i>plant</i> did not become a flower. But it became <b>завод</b>, not a power plant.</span>"
   ],
   "id": "s056"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "Strong exactly where a beginner is weak",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\"></th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Grammar, common phrases</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Terms</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>The machine</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--ok)\">often excellent</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--no)\">weakest</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>A beginner</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b style=\"color:var(--no)\">may struggle</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b style=\"color:var(--ok)\">checks every one</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">“before the inspection,” “must not exceed”: the model has seen such phrases <b>thousands of times</b>.</span>"
   ],
   "id": "s057"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "Where to look: 1. Terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Client</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Machine</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">the inspection</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--ok)\">огляд</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--no)\">перевірка</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">check</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">—</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">перевірте</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The inspection and the check <b>merged</b> into one word. The reader cannot tell them apart.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The machine could not know the client’s word. Only a <b>glossary</b> or an <b>adaptive memory</b> could have told it.</span>"
   ],
   "id": "s058"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "One sentence, one model, two terms",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">“Close the gate valve before the <b>inspection</b>.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">LONGER TEXT</span>«Закрийте засувку перед <b style=\"color:var(--no)\">перевіркою</b>».</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SHORTER TEXT</span>«Перед <b style=\"color:var(--ok)\">оглядом</b> закрийте засувку».</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">The machine has <b>no memory of decisions</b>. It recalculates each time, and the neighbors change the result.</span>"
   ],
   "id": "s059"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "2. Negation · 3. Numbers and units",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NEGATION</span><b>must · must not · need not · may · may not</b><br><i>Small words, large consequences: an obligation becomes an option, a ban becomes a permission.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NUMBERS</span><b>16 bar (232 psi)</b><br><i>Here they survived. They do not always. One wrong digit in a pressure limit is a dangerous instruction.</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Check <b>every</b> one of them against the source.</span>"
   ],
   "id": "s060"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "4. Omission",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>omission</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/oʊˈmɪʃn/</span><br>пропуск<br><i>part of the source meaning is missing from the translation</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Imagine the source says: “Close the gate valve <b style=\"color:var(--no)\">slowly</b> before the inspection.”</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">«Перед оглядом закрийте засувку».</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A liquid stopped suddenly can send a <b>wave of high pressure</b> through the pipe. Nothing sounds missing.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Read the source <b>phrase by phrase</b>: where did each phrase go?</span>"
   ],
   "id": "s061"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "What the Advanced model got right",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ «Після огляду насос запускати знову <b>не можна</b>».</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ <b>фонтанна арматура</b></span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ «Перед <b>оглядом</b> закрийте засувку. Потім переконайтеся, що засувка не пропускає».</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ <b>16</b> and <b>232 psi</b>: both numbers are kept</span></span>"
   ],
   "id": "s062"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "Three problems remain",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PLANT</span><b style=\"color:var(--no)\">підприємство</b><br><i>an enterprise: vaguer than електростанція</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CAPACITY</span><b style=\"color:var(--no)\">пропускна здатність</b><br><i>Ukrainian electricity law says пропускна спроможність</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">INTERCONNECTOR</span><b style=\"color:var(--no)\">трубопровід</b><br><i>a pipeline; in this company it is a power line</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">All three are in one sentence: the capacity sentence.</span>"
   ],
   "id": "s063"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "From five errors to three",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 76\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Errors: Classic five, Advanced three\"><text x=\"0\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Classic</text><rect x=\"104\" y=\"4\" width=\"150\" height=\"28\" rx=\"6\" fill=\"var(--no)\"/><text x=\"260\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">5</text><text x=\"0\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Advanced</text><rect x=\"104\" y=\"42\" width=\"90\" height=\"28\" rx=\"6\" fill=\"var(--no)\"/><text x=\"200\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3</text></svg></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>різдвяна ялинка · потужність twice · з’єднувальне з’єднання · завод · перевірка</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>підприємство · пропускна здатність · трубопровід</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A better model means <b>fewer</b> errors, not less need to read against the source. The remaining ones sound just as natural.</span>"
   ],
   "id": "s064"
  },
  {
   "type": "content",
   "kicker": "Question Three",
   "title": "Two readings, not one",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FIRST</span><b>against the source</b>, sentence by sentence<br><i>Are the terms approved? Are negation, obligation and every number right? Is anything missing or added?</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SECOND</span><b>the Ukrainian alone</b>, as a reader will meet it<br><i>Does anything sound unnatural?</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The order matters: if you read the Ukrainian first, its fluency will make you <b>trust</b> it.</span>"
   ],
   "id": "s065"
  },
  {
   "type": "content",
   "kicker": "Question Three · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Neural machine translation is strong in <b>fluency</b> and weak in <b>accuracy</b>. Its accuracy errors sound perfectly natural.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Read against the source for <b>terms, negation, numbers and omissions</b>. Then read the target alone.</span>"
   ],
   "id": "s066"
  },
  {
   "type": "end",
   "kicker": "Question Four",
   "title": "How do we measure the quality of a machine translation?",
   "text": "Як вимірюють якість машинного перекладу?",
   "id": "s067"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "Back to the puzzle",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 114\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Scores: the wrong sentence about 70, the correct ones about 57 and 20\"><text x=\"0\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 · wrong</text><rect x=\"104\" y=\"4\" width=\"150\" height=\"28\" rx=\"6\" fill=\"var(--no)\"/><text x=\"260\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">≈ 70</text><text x=\"0\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">2 · correct</text><rect x=\"104\" y=\"42\" width=\"122\" height=\"28\" rx=\"6\" fill=\"var(--ok)\"/><text x=\"232\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">≈ 57</text><text x=\"0\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3 · correct</text><rect x=\"104\" y=\"80\" width=\"43\" height=\"28\" rx=\"6\" fill=\"var(--ok)\"/><text x=\"153\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">≈ 20</text></svg></span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">Who was at fault: the <b>translations</b>, or the <b>program</b> that measured them?</span>"
   ],
   "id": "s068"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "The best judge is a person",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A qualified person reads the translation <b>against the source</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SCORE</span>each sentence from 0 to 100</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">RANK</span>several translations from best to worst</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Both give an overall impression. <b>Neither says what exactly is wrong.</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">And people are <b>slow and expensive</b>: three engines on ten thousand sentences, or a new model every day.</span>"
   ],
   "id": "s069"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "So we use programs",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>reference translation</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˈrefrəns/</span><br>еталонний переклад<br><i>a human translation used as the standard against which a machine translation is compared</i></span>",
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>automatic evaluation metric</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˌɔːtəˈmætɪk ɪˌvæljuˈeɪʃn ˌmetrɪk/</span><br>автоматична метрика оцінювання<br><i>a program that scores a machine translation, usually by comparing it with a reference</i></span>"
   ],
   "id": "s070"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "BLEU counts words, chrF counts characters",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>BLEU</b><br>IBM, 2002</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">shared <b>words</b> and short sequences of words</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>chrF</b><br>Maja Popović, 2015</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">shared sequences of <b>characters</b></td></tr></table>",
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 84\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"засувка and засувку share six letters of seven\"><rect x=\"28\" y=\"2\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"43.5\" y=\"25\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">з</text><rect x=\"63\" y=\"2\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"78.5\" y=\"25\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">а</text><rect x=\"98\" y=\"2\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"113.5\" y=\"25\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">с</text><rect x=\"133\" y=\"2\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"148.5\" y=\"25\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">у</text><rect x=\"168\" y=\"2\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"183.5\" y=\"25\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">в</text><rect x=\"203\" y=\"2\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"218.5\" y=\"25\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">к</text><rect x=\"238\" y=\"2\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--no-soft)\" stroke=\"var(--no)\"/><text x=\"253.5\" y=\"25\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">а</text><rect x=\"28\" y=\"46\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"43.5\" y=\"69\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">з</text><rect x=\"63\" y=\"46\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"78.5\" y=\"69\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">а</text><rect x=\"98\" y=\"46\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"113.5\" y=\"69\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">с</text><rect x=\"133\" y=\"46\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"148.5\" y=\"69\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">у</text><rect x=\"168\" y=\"46\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"183.5\" y=\"69\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">в</text><rect x=\"203\" y=\"46\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"218.5\" y=\"69\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">к</text><rect x=\"238\" y=\"46\" width=\"31\" height=\"34\" rx=\"6\" fill=\"var(--no-soft)\" stroke=\"var(--no)\"/><text x=\"253.5\" y=\"69\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink)\">у</text></svg></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">For BLEU these are two <b>different words</b>. chrF gives <b>partial credit</b>.</span>"
   ],
   "id": "s071"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "What works for Ukrainian?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A study of metrics for translation into Ukrainian, <b>2025</b>:</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">BLEU</span>too sensitive to the many <b>word forms</b> and the free <b>word order</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">chrF</span>and the newer <b>neural</b> metrics: more reliable</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The scores in our puzzle were calculated in the spirit of <b>chrF</b>.</span>"
   ],
   "id": "s072"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "The puzzle explains itself",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REFERENCE</span>Після огляду насос <b>заборонено</b> знову вмикати</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1 · ≈ 70</span>Після огляду насос <b style=\"color:var(--no)\">не обов’язково</b> знову вмикати<br><i>one small loss of letters</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3 · ≈ 20</span>Насос <b style=\"color:var(--ok)\">не можна перезапускати</b> після <b style=\"color:var(--ok)\">перевірки</b><br><i>every changed word costs letters</i></span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">The metric measured <b>similarity</b>, not <b>meaning</b>. It cannot know which letters matter.</span>"
   ],
   "id": "s073"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "COMET compares meanings",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><b>COMET</b>, Unbabel, 2020: a <b>neural</b> metric, trained on scores that people gave to real translations</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">It reads the source, the machine translation <b>and</b> the reference.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ its authors showed: it agrees with human judgments better than BLEU</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ is itself a <b>model</b>: it <b>predicts</b> the score a person would probably give</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">No metric promises to notice the two words that turn a ban into an option.</span>"
   ],
   "id": "s074"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "The rule for any automatic metric",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ <b>comparing systems</b> over thousands of sentences, where individual mistakes average out</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ judging <b>one sentence</b></span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ and certainly not one <b>safety instruction</b></span></span>"
   ],
   "id": "s075"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "Analytic evaluation",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>analytic evaluation</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˌænəˈlɪtɪk/</span><br>аналітичне оцінювання<br><i>a person marks each error, assigns it a type and a severity, and converts the errors into penalty points and a score</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><b>ISO 5060</b>, 2024: guidance for exactly this kind of evaluation.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">It covers <b>human</b> translations, <b>post-edited</b> machine translations and <b>raw</b> machine output.</span>"
   ],
   "id": "s076"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "What type of error is it?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A typology such as <b>MQM</b>:</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Dimension</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Errors</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>Terminology</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">wrong or inconsistent terms, a term that differs from the termbase</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>Accuracy</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">mistranslation, omission</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>Linguistic conventions</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">grammar, spelling: much of what we call fluency</td></tr></table>"
   ],
   "id": "s077"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "Disagreement becomes useful",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A MARK OUT OF TEN</span>two reviewers may differ by three points, and <b>neither can say why</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TWO LISTS</span><b>підприємство</b>: an error or not?<br><b>трубопровід</b>: major or critical? <span class=\"muted\">(levels: next slide)</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Now they argue about specific words and consequences. The <b>specification</b> and the <b>purpose</b> of the text can settle it.</span>"
   ],
   "id": "s078"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "How serious is it?",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>error severity</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˈerər sɪˌverəti/</span><br>ступінь серйозності помилки<br><i>the degree to which an error affects the usefulness of a translation for its purpose</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Level</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Effect</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Points</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>minor</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">noticeable, does not affect understanding</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>major</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">affects the meaning or makes the text harder to use</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>5</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>critical</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">can cause serious harm: health, safety, law, reputation</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>25</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A project can set its own weights: check the <b>specification</b>.</span>"
   ],
   "id": "s079"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "Classic: 17 points",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Error</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Severity</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Points</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">різдвяна ялинка</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">major</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>5</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">потужність twice</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">major</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>5</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">з’єднувальне з’єднання</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">major</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>5</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">завод</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">minor</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">перевірка for огляд</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">minor</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>Total</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>17</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><b>Major</b>: the meaning is lost. <b>Minor</b>: the reader still understands.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">перевірка appears twice, but it is <b>one decision</b>: counted once.</span>"
   ],
   "id": "s080"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "Points and length",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A long document naturally has more errors than a short one. So points are related to the <b>length</b>.</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">17 points ÷ 57 words × 100 ≈ <b>30</b> points per 100 words</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The <b>specification</b> says which rate is acceptable. Above that line, the translation goes back for correction.</span>"
   ],
   "id": "s081"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "Advanced: 7 points",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Error</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Severity</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Points</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">трубопровід</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">major</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>5</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">підприємство</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">minor</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">пропускна здатність</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">minor</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>Total</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>7</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">About <b>12</b> points per 100 words, against 30.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">It confirms our reading, in numbers that two reviewers can compare.</span>"
   ],
   "id": "s082"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "One critical error",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">If the first sentence had said «<b style=\"color:var(--no)\">не обов’язково</b>»:</span>",
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 114\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Penalty points: one critical error 25, the Classic version 17, the Advanced version 7\"><text x=\"0\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 critical</text><rect x=\"104\" y=\"4\" width=\"150\" height=\"28\" rx=\"6\" fill=\"var(--no)\"/><text x=\"260\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">25</text><text x=\"0\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Classic</text><rect x=\"104\" y=\"42\" width=\"102\" height=\"28\" rx=\"6\" fill=\"var(--accent)\"/><text x=\"212\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">17</text><text x=\"0\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">Advanced</text><rect x=\"104\" y=\"80\" width=\"42\" height=\"28\" rx=\"6\" fill=\"var(--accent)\"/><text x=\"152\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">7</text></svg></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">One reversed safety instruction weighs more than <b>all the other errors</b> in the passage put together.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Any engineer would agree. The letter-counting metric got it exactly <b>backwards</b>.</span>"
   ],
   "id": "s083"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "Quality estimation",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>quality estimation</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˈkwɑːləti ˌestɪˈmeɪʃn/</span><br>оцінювання якості перекладу без еталона<br><i>predicts the quality of a machine translation from the source and the machine output alone</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A well-known example: <b>CometKiwi</b>, 2022, by Unbabel and its research partners.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">In real projects nobody has a reference: the translation <b>does not exist yet</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">It can mark the <b>risky segments</b>, so that a person reads those first.</span>"
   ],
   "id": "s084"
  },
  {
   "type": "content",
   "kicker": "Question Four",
   "title": "A model judges a model",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">It is a <b>prediction</b>, made by one model, about the output of another.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A fluent sentence with a wrong term can look perfectly <b>safe</b> to it.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ It can decide where a person looks <b>first</b>.</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ It cannot decide that a person <b>need not look</b>.</span></span>"
   ],
   "id": "s085"
  },
  {
   "type": "content",
   "kicker": "Question Four · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Automatic metrics compare <b>systems</b> over many sentences. Those that count words or letters measure <b>similarity, not meaning</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">To judge one translation, use <b>analytic evaluation</b>: error types, severity and penalty points assigned by a person.</span>"
   ],
   "id": "s086"
  },
  {
   "type": "end",
   "kicker": "Question Five",
   "title": "Where does the machine lose the culture?",
   "text": "Де машина втрачає культуру?",
   "id": "s087"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Oleksa Dovbush",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/dovbush.jpg\" alt=\"A painting: a crowd of opryshky in red trousers with axes raised\" style=\"display:block;width:100%;height:150px;object-fit:cover;object-position:50% 40%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">Fedir Krychevsky, “Dovbush,” 1931</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A real man: born in <b>1700</b>, killed in the village of Kosmach in <b>1745</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">He led the <b>opryshky</b>, the folk avengers of the Carpathians, remembered for robbing the rich and helping the poor.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Many legends tell where he hid his <b>treasure</b>.</span>"
   ],
   "id": "s088"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Narrative travels well",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/dovbush-rocks.jpg\" alt=\"Dovbush Rocks above an autumn forest at sunrise\" style=\"display:block;width:100%;height:98px;object-fit:cover;object-position:30% 40%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">The Dovbush Rocks. Photo: Pavlo Pyvovar, CC BY-SA 4.0</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A sentence of the kind these legends contain:<br>«Довбуш сховав свої скарби в скелі, і відтоді їх ніхто не знайшов».</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>Dovbush hid his treasures in a rock, and since then no one has found them.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">People doing things in a sequence: no serious trouble. The trouble begins with words that carry a <b>whole way of life</b>.</span>"
   ],
   "id": "s089"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Three kinds of such words",
   "items": [
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>realia</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/riˈeɪliə/</span><br>реалії<br><i>words for objects, customs or institutions of one culture, with no direct equivalent in another language</i></span>",
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>proverb</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˈprɑːvɜːrb/</span><br>прислів’я<br><i>a short traditional saying that expresses advice or a general truth, often through an image</i></span>",
    "<span class=\"tp-t term\" style=\"display:block;font-size:17px;line-height:1.42\"><b>dialectism</b> <span class=\"muted\" style=\"display:inline-block;white-space:nowrap\">/ˈdaɪəlektɪzəm/</span><br>діалектизм<br><i>a word of a regional variety of a language, not of its standard form</i></span>"
   ],
   "id": "s090"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "The other direction",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Text</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Direction</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">The source carries</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">energy</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">English → Ukrainian</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">a technical culture</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">folklore</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">Ukrainian → English</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">the culture of <b>one region</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The English reader of a Hutsul legend knows <b>nothing</b> of the Carpathians.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Everything a Ukrainian reader understands without thinking must reach that reader <b>through the translation</b>.</span>"
   ],
   "id": "s091"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Realia: one sentence, two models",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">«Гуцули зібралися на <b>полонині</b>, а біля <b>ґражди</b> заграла <b>трембіта</b>».</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>The Hutsuls gathered in the <b style=\"color:var(--no)\">meadow</b>, and near the <b>grazhda</b> the <b>trembita</b> played.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>The Hutsuls gathered on the <b style=\"color:var(--ok)\">mountain pasture</b>, and a <b>trembita</b> sounded near the <b>grazhda</b>.</span>"
   ],
   "id": "s092"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Полонина",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/polonyna.jpg\" alt=\"A green treeless mountain slope with shepherds’ huts in the Carpathians\" style=\"display:block;width:100%;height:170px;object-fit:cover;object-position:50% 60%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">A polonyna in the Chornohora range. Photo: Alex Zelenko, CC BY-SA 4.0</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The Ukrainian academic dictionary: a <b>treeless</b> area <b>high</b> in the Carpathians, used for pasture and hay.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ <b>meadow</b> loses the mountains entirely</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ <b>mountain pasture</b> keeps them</span></span>"
   ],
   "id": "s093"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Ґражда",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/grazhda.jpg\" alt=\"A wooden Hutsul homestead with a closed yard\" style=\"display:block;width:100%;height:170px;object-fit:cover;object-position:50% 55%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">A grazhda. Photo: Andrii, Ukrainian Wikipedia, CC BY-SA 3.0</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A Hutsul <b>homestead</b>: the house, the farm buildings and a high fence close around a <b>yard</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Both models simply wrote the sounds in English letters: <b>grazhda</b>.</span>"
   ],
   "id": "s094"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Трембіта",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/trembita.jpg\" alt=\"A musician playing a trembita, a long wooden horn\" style=\"display:block;width:100%;height:170px;object-fit:cover;object-position:0% 30%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">A trembita, Roman Kumlyk Museum, Verkhovyna. Photo: Klarqa, CC BY-SA 4.0</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A Hutsul wind instrument, a long <b>wooden horn</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">An English reader now knows how these things <b>sound</b>, and nothing about what they <b>are</b>.</span>"
   ],
   "id": "s095"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "How much to explain depends on the reader",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GUIDEBOOK</span>“a trembita, the long wooden horn of the Hutsul shepherds,” then simply “the trembita”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">SCHOLARLY EDITION</span>a short <b>note</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CHILDREN’S BOOK</span>a <b>description</b> instead of the foreign word</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The machine makes none of these choices. It produces <b>one version for every reader</b>.</span>"
   ],
   "id": "s096"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "An explanation is a claim",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">A chat model will gladly <b>add explanations</b> of such words.</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">But a claim you cannot check is <b>only a claim</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Compare each one with a <b>dictionary</b> or an <b>ethnographic source</b> before it goes into the text.</span>"
   ],
   "id": "s097"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Dialect words",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><img src=\"lessons/itp-lecture3/bartka.jpg\" alt=\"A drawing of a carved Hutsul axe\" style=\"display:block;width:100%;height:138px;object-fit:cover;object-position:50% 50%;border-radius:12px\"><span class=\"muted tp-c\" style=\"display:block;font-size:12px;line-height:1.35;margin-top:5px\">A bartka. Drawing: Seweryn Obst, public domain</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">«<b>Ґазда</b> купив <b>файну бартку</b>».</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>ґазда</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">господар, the head of a household and its farm</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>файний</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">гарний</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>бартка</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">a small axe, here a traditional Hutsul one</td></tr></table>"
   ],
   "id": "s098"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "The farmer became a landlord",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">«<b>Ґазда</b> купив <b>файну бартку</b>».</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>The <b style=\"color:var(--no)\">landlord</b> bought a nice bartka.<br><i>A landlord is a person who rents out property to others.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>The <b style=\"color:var(--ok)\">master of the house</b> bought a fine bartka.<br><i>Much closer.</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">And again, <b>bartka</b> stayed a sound without a meaning.</span>"
   ],
   "id": "s099"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Proverb one: an equivalent exists",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">«Не все те золото, що блищить».</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span><b style=\"color:var(--ok)\">All that glitters is not gold.</b></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span><b style=\"color:var(--ok)\">Not all that glitters is gold.</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">English has its <b>own version</b>, and the pair is very common in translated texts. The machine found it because the <b>patterns</b> were there.</span>"
   ],
   "id": "s100"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Proverb two: Видно пана по халявах",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 120\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"A tall boot: the upper part around the calf is called халява\"><path d=\"M92 6 H146 V74 C160 84 190 84 200 100 V112 H92 Z\" fill=\"var(--surface-2)\" stroke=\"var(--ink-2)\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M92 6 H146 V70 H92 Z\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" stroke-width=\"2.4\"/><path d=\"M156 8 H164 V68 H156\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\"/><text x=\"172\" y=\"36\" font-size=\"16\" font-weight=\"700\" fill=\"var(--ink)\">халява</text><text x=\"172\" y=\"54\" font-size=\"13\" fill=\"var(--ink-2)\">boot-shaft</text></svg></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">You can tell a person’s <b>status</b> by their boots, by the way they look. Often said with <b>irony</b>.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">халява</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\"></th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">in the proverb</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">the upper part of a boot</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">in informal speech today</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">something you get for free</td></tr></table>"
   ],
   "id": "s101"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "The words survived. The proverb did not.",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>You can tell the master by the <b style=\"color:var(--no)\">freebies</b>.<br><i>The meaning that is frequent today: nonsense.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>You can tell a gentleman by his <b>boot-shafts</b>.<br><i>Every word is correct.</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Yet the English reader meets a strange statement about boots, with no idea that it is a <b>saying</b> or what it means.</span>"
   ],
   "id": "s102"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Proverb three: a transparent image",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">«Дурень думкою багатіє».</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>A fool gets rich with his thoughts.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>A fool grows rich on his own thoughts.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Neither found an English proverb. But a reader can <b>guess</b>: the fool is only dreaming of wealth.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The literal translation keeps the <b>image</b> and the <b>point</b>. The translator may leave it.</span>"
   ],
   "id": "s103"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Three outcomes",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">The case</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">The result</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">English has its <b>own version</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--ok)\">often found</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">the image is <b>transparent</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b style=\"color:var(--ok)\">a literal version may work</b></td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">the word has <b>changed its meaning</b>, or the reader has never seen the thing</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b style=\"color:var(--no)\">the literal version fails</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The machine <b>cannot tell</b> these cases apart. It writes a fluent English sentence in all of them.</span>"
   ],
   "id": "s104"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Why does it fail exactly here?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Such words are <b>rare</b> in the training texts. The most likely choice wins:</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">rare old meaning against frequent new one</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">→ the <b>frequent</b> one (халява)</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">no English word for the thing</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">→ its <b>sound</b> in English letters (grazhda)</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">no pattern for the proverb</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">→ the <b>words</b>, without the saying</td></tr></table>"
   ],
   "id": "s105"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "No measuring tool helps",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">METRIC</span>needs a <b>reference</b>. For a folklore text there is usually none.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">QUALITY ESTIMATION</span>asks whether the output seems <b>plausible</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">“You can tell a gentleman by his boot-shafts.”<br>Fluent, grammatical, close to the source: it may well look <b>safe</b>.</span>"
   ],
   "id": "s106"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "What the machine output is good for",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A DRAFT</span>a quick literal version of the plain narrative, often correct</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A MAP</span>a word in English letters or a strange image marks a place where the culture <b>resists translation</b></span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">Its failures are <b>informative</b>.</span>"
   ],
   "id": "s107"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "The decision returns to a person",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">You need <b>knowledge of the culture</b> and a clear <b>purpose</b>: who will read it, and what do they need to understand?</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>keep</b> the foreign word and explain it</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>2</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>describe</b> the thing in English</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>3</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">find an English <b>saying</b> with the same point</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The machine can propose words. Only a person can decide what the words <b>must do</b>.</span>"
   ],
   "id": "s108"
  },
  {
   "type": "content",
   "kicker": "Question Five",
   "title": "Two halves of one lecture",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Text</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">The danger</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Example</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">technical</td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">a fluent <b>wrong term</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">a Christmas tree becomes a holiday tree</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\">folklore</td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">a fluent <b>empty phrase</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">a proverb becomes a remark about boots</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">In both cases the reader <b>cannot see the loss</b>. You can: if you read against the source and know the field, or the culture.</span>"
   ],
   "id": "s109"
  },
  {
   "type": "content",
   "kicker": "Question Five · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Machine translation handles <b>plain narrative</b> well but loses <b>realia, proverbs and dialectisms</b>: they are rare in training texts, and their meaning lies in a culture.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Only a translator who knows the <b>culture</b> and the <b>reader</b> can decide what to keep, explain or replace.</span>"
   ],
   "id": "s110"
  },
  {
   "type": "content",
   "kicker": "Summing Up",
   "title": "The puzzle has an explanation",
   "items": [
    "<span class=\"tp-fig\" style=\"display:block\"><svg viewBox=\"0 0 300 114\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Scores: the wrong sentence about 70, the correct ones about 57 and 20\"><text x=\"0\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">1 · wrong</text><rect x=\"104\" y=\"4\" width=\"150\" height=\"28\" rx=\"6\" fill=\"var(--no)\"/><text x=\"260\" y=\"23\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">≈ 70</text><text x=\"0\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">2 · correct</text><rect x=\"104\" y=\"42\" width=\"122\" height=\"28\" rx=\"6\" fill=\"var(--ok)\"/><text x=\"232\" y=\"61\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">≈ 57</text><text x=\"0\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">3 · correct</text><rect x=\"104\" y=\"80\" width=\"43\" height=\"28\" rx=\"6\" fill=\"var(--ok)\"/><text x=\"153\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">≈ 20</text></svg></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The program gave the <b>highest</b> mark to the one translation of a safety instruction that was <b>wrong</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">The explanation runs through everything we discussed.</span>"
   ],
   "id": "s111"
  },
  {
   "type": "content",
   "kicker": "Summing Up",
   "title": "1. How the machine translates",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><b>Neural system:</b> a parallel corpus → the most likely next piece</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><b>Large language model:</b> much wider text + context → often knows more</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Both: fluency almost for free. Neither checks what is <b>true</b> or says “I don’t know.”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLASSIC</span>a holiday tree on a gas well</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>the right term, then a confident guess about a pipeline</span>"
   ],
   "id": "s112"
  },
  {
   "type": "content",
   "kicker": "Summing Up",
   "title": "2. Four kinds of engine",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>General</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">does not learn from your corrections</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>Glossary</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">forces the terms you list</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>Adaptive</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">learns from the memory you confirm, mistakes included</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>Local</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">keeps the text on your computer, gives up some quality and all adaptation</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Where does the text go? Does the engine change when you correct it?</span>"
   ],
   "id": "s113"
  },
  {
   "type": "content",
   "kicker": "Summing Up",
   "title": "3. What breaks",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Strong in <b>fluency</b>, weak in <b>accuracy</b>: terms, negation, numbers, omissions.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">First read <b>against the source</b>. Then read the <b>target alone</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">EVERYDAY SENSE</span>plant, capacity, tree</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NO DECISIONS KEPT</span>перевірка in one passage, огляд in another; засувка, вентиль or клапан</span>"
   ],
   "id": "s114"
  },
  {
   "type": "content",
   "kicker": "Summing Up",
   "title": "4. How we measure",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">METRICS</span>good for comparing <b>systems</b>. Word and letter counts measure similarity, not meaning</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ANALYTIC EVALUATION</span>types, severity, penalty points: good for judging <b>one translation</b><br><i>Classic 17 points, Advanced 7. One critical error: 25.</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">QUALITY ESTIMATION</span>no reference; only decides where a person looks <b>first</b></span>"
   ],
   "id": "s115"
  },
  {
   "type": "content",
   "kicker": "Summing Up",
   "title": "5. Where the culture is lost",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ the story of Dovbush’s treasure</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ the mountain pasture and the farmer (Classic)</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\"><span style=\"color:var(--no)\">✗ the homestead and the horn, left unexplained (both)</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">Proverbs: an equivalent found, an image kept, a saying lost</span>",
    "<span class=\"tp-key\" style=\"display:block;font-size:17px;line-height:1.42\">There the measuring tools are silent. The <b>translator’s knowledge</b> decides.</span>"
   ],
   "id": "s116"
  },
  {
   "type": "content",
   "kicker": "Key Terms · 1/3",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Українська</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>neural machine translation</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">нейронний машинний переклад</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>parallel corpus</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">паралельний корпус</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>adaptive machine translation</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">адаптивний машинний переклад</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>local machine translation</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">локальний машинний переклад</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>fluency</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">плавність перекладу</td></tr></table>"
   ],
   "id": "s117"
  },
  {
   "type": "content",
   "kicker": "Key Terms · 2/3",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Українська</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>accuracy</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">точність перекладу</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>omission</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">пропуск</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>reference translation</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">еталонний переклад</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>automatic evaluation metric</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">автоматична метрика оцінювання</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>analytic evaluation</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">аналітичне оцінювання</td></tr></table>"
   ],
   "id": "s118"
  },
  {
   "type": "content",
   "kicker": "Key Terms · 3/3",
   "title": "Key terms",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:5px 6px 5px 0;border-bottom:2px solid var(--line);vertical-align:bottom\">Українська</th></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>error severity</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">ступінь серйозності помилки</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>quality estimation</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">оцінювання якості перекладу без еталона</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>realia</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">реалії</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>proverb</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">прислів’я</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>dialectism</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">діалектизм</td></tr></table>"
   ],
   "id": "s119"
  },
  {
   "type": "content",
   "kicker": "Self-Check Questions · 1/3",
   "title": "Check yourself after the lecture",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>1</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Why did the Classic model write a fluent but wrong «різдвяну ялинку»?</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>2</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Why does a machine never answer “I don’t know,” and why is that a risk?</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>3</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">When is <i>interconnector</i> a трубопровід, and when is it not?</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>4</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">Without a glossary, which engine offers your term on Monday, what must your memory be like, and what is the risk?</td></tr></table>"
   ],
   "id": "s120"
  },
  {
   "type": "content",
   "kicker": "Self-Check Questions · 2/3",
   "title": "Check yourself after the lecture",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>5</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">The client forbids online services. What can you still use, and what do you give up?</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>6</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">з’єднувального з’єднання, потужність twice: fluency or accuracy? How do you decide?</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>7</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Why is an omission hard to find, and how do you find it?</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>8</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">Why did the wrong pump sentence score higher than a correct one?</td></tr></table>"
   ],
   "id": "s121"
  },
  {
   "type": "content",
   "kicker": "Self-Check Questions · 3/3",
   "title": "Check yourself after the lecture",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.34\"><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>9</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">May a metric approve each safety instruction before delivery? What is it useful for?</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>10</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">Three major errors and one minor, or one critical: which has more points, and why is that fair?</td></tr><tr><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\"><b>11</b></td><td style=\"padding:7px 6px 7px 0;border-bottom:1px solid var(--line);vertical-align:top\">“You can tell the master by the freebies”: what went wrong, and why was «Не все те золото…» no trouble?</td></tr><tr><td style=\"padding:7px 6px 7px 0;vertical-align:top\"><b>12</b></td><td style=\"padding:7px 6px 7px 0;vertical-align:top\">Полонина, ґражда, трембіта in a guidebook: what would you do, and why can no tool check it?</td></tr></table>"
   ],
   "id": "s122"
  },
  {
   "type": "content",
   "kicker": "Recommended Reading · 1/2",
   "title": "What to read",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">ADVANCED</span>Rei R. et al. <b>COMET: A Neural Framework for MT Evaluation</b>, 2020: the abstract and the introduction</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">INTRODUCTORY</span><b>ISO 5060:2024</b>: the abstract on the ISO page</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">INTERMEDIATE</span>Shpigunov A. <b>Using Automated Quality Metrics to Improve Machine Translation into Ukrainian</b>, 2025</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">INTRODUCTORY</span><b>«Горох»</b>, goroh.pp.ua: полонина, ґражда, трембіта, бартка, ґазда</span>"
   ],
   "id": "s123"
  },
  {
   "type": "content",
   "kicker": "Recommended Reading · 2/2",
   "title": "What to try online",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">GOOGLE TRANSLATE</span>one sentence from an energy text, both models if shown: is each difference about <b>accuracy</b> or <b>fluency</b>?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MATECAT GUIDE</span>what does the default engine <b>learn from</b>?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.42\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">MOZILLA</span>“Translate a webpage with Firefox”: <b>where</b> are translations processed?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:17px;line-height:1.42\">All the links are at the end of Lecture 3 in Moodle.</span>"
   ],
   "id": "s124"
  }
 ]
};
/* щільніші картки на телефоні й більший текст на проєкторі, однаково на всіх слайдах */
if (typeof document !== "undefined") { const st = document.createElement("style"); st.textContent = ".s-items{gap:9px}.s-items li{padding:10px 14px}.s-items li:has(.tp-key){background:var(--accent-soft);border-color:var(--accent)}\n.slide.mode-screen{max-width:min(1500px,92vw);padding:3vh 3vw;gap:2vh}.mode-screen .s-kicker{font-size:min(1.3vw,2.2vh)}.mode-screen .s-h{font-size:min(3.7vw,6.4vh)}.mode-screen .s-title{font-size:min(5.6vw,9vh)}.mode-screen .s-items{gap:1.5vh}.mode-screen .s-items li{padding:1.5vh 1.7vw}\n.mode-screen .tp-t,.mode-screen .rc,.mode-screen .tp-key,.mode-screen .gt{font-size:min(2.1vw,3.7vh)!important;line-height:1.36!important}.mode-screen .tp-k{font-size:min(2.6vw,4.6vh)!important}.mode-screen .tp-c{font-size:min(1.1vw,2vh)!important}.mode-screen .rc>span:first-child{font-size:min(1.3vw,2.3vh)!important}\n.mode-screen .gt td,.mode-screen .gt th{padding-top:.7vh!important;padding-bottom:.7vh!important}\n.mode-screen .s-items li>svg{width:auto!important;max-width:100%;height:13vh;margin:0 auto}\n.mode-screen .s-items:has(.tp-fig){position:relative;padding-left:40%;min-height:54vh;justify-content:center}\n.mode-screen .s-items li:has(.tp-fig){position:absolute;left:0;top:0;bottom:0;width:38%;display:flex;flex-direction:column;justify-content:center}\n.mode-screen .tp-fig img{width:100%!important;height:min(44vh,27vw)!important}.mode-screen .tp-fig svg{width:100%!important;max-height:48vh}\n.mode-screen .tp-side{flex-direction:column;align-items:stretch!important}.mode-screen .tp-side img{object-fit:contain!important}"; document.head.appendChild(st); }
