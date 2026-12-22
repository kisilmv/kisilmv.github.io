/* Лекція 2 · публічна частина (бачать студенти). Нотатки й ключі — у teacher.js (не публікується). */
window.LESSON = {
 "id": "tp-lecture2",
 "title": "Lecture 2 · Equivalence, Models of Translation, Transformations",
 "audience": "Філологія (переклад) · 2nd year, semester 4 · B1+/B2 · Theory of Translation · lecture, group",
 "concept": "Без окремого задуму (рішення Миколи): слайди йдуть за текстом Лекції 2 — п’ять питань, підсумок, ключові терміни; між ними швидкі перевірки.",
 "wordlistExtra": [
  {
   "after": "s07",
   "term": "hearty",
   "ipa": "/ˈhɑːrti/",
   "uk": "щирий, сердечний"
  },
  {
   "after": "p2",
   "term": "betrayal",
   "ipa": "/bɪˈtreɪəl/",
   "uk": "зрада"
  },
  {
   "after": "s13",
   "term": "denotative",
   "ipa": "/ˈdiːnoʊteɪtɪv/",
   "uk": "денотативний"
  },
  {
   "after": "s13",
   "term": "pragmatic",
   "ipa": "/præɡˈmætɪk/",
   "uk": "прагматичний"
  },
  {
   "after": "s13",
   "term": "formal-aesthetic",
   "ipa": "/ˌfɔːrml esˈθetɪk/",
   "uk": "формально-естетичний"
  },
  {
   "after": "m1",
   "term": "thrifty",
   "ipa": "/ˈθrɪfti/",
   "uk": "ощадливий"
  },
  {
   "after": "s25",
   "term": "sense unit",
   "ipa": "/ˈsens ˌjuːnɪt/",
   "uk": "смислова одиниця"
  },
  {
   "after": "s28",
   "term": "run out of",
   "ipa": "/ˌrʌn ˈaʊt əv/",
   "uk": "закінчитися (про запас)"
  },
  {
   "after": "g2",
   "term": "look after",
   "ipa": "/ˌlʊk ˈæftər/",
   "uk": "доглядати"
  },
  {
   "after": "s37",
   "term": "restructuring",
   "ipa": "/ˌriːˈstrʌktʃərɪŋ/",
   "uk": "побудова тексту перекладу, синтез"
  },
  {
   "after": "s41",
   "term": "receiver",
   "ipa": "/rɪˈsiːvər/",
   "uk": "одержувач"
  },
  {
   "after": "s41",
   "term": "thesaurus",
   "ipa": "/θɪˈsɔːrəs/",
   "uk": "тезаурус, запас знань людини"
  },
  {
   "after": "m4",
   "term": "vacancy",
   "ipa": "/ˈveɪkənsi/",
   "uk": "вільне місце (у готелі)"
  },
  {
   "after": "s44",
   "term": "kernel",
   "ipa": "/ˈkɜːrnl/",
   "uk": "ядро"
  },
  {
   "after": "s48",
   "term": "liberty",
   "ipa": "/ˈlɪbərti/",
   "uk": "вільність"
  },
  {
   "after": "t3",
   "term": "jaywalker",
   "ipa": "/ˈdʒeɪˌwɔːkər/",
   "uk": "той, хто переходить вулицю в недозволеному місці"
  },
  {
   "after": "s65",
   "term": "airsick",
   "ipa": "/ˈersɪk/",
   "uk": "якого нудить у літаку"
  },
  {
   "after": "s67",
   "term": "modulation",
   "ipa": "/ˌmɑːdʒəˈleɪʃn/",
   "uk": "модуляція"
  },
  {
   "after": "s68",
   "term": "ford",
   "ipa": "/fɔːrd/",
   "uk": "брід"
  },
  {
   "after": "s68",
   "term": "leap",
   "ipa": "/liːp/",
   "uk": "стрибати"
  }
 ],
 "known": [
  "translation",
  "free adaptation"
 ],
 "slides": [
  {
   "id": "s01",
   "type": "title",
   "kicker": "Lecture 2",
   "title": "Equivalence, Models, Transformations",
   "subtitle": "Еквівалентність, моделі перекладу і перекладацькі трансформації"
  },
  {
   "id": "s02",
   "type": "content",
   "kicker": "Introduction",
   "title": "After this lecture you can",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">say what a translation is <b>faithful</b> to: the form or the reader</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">find the <b>unit</b> that must be translated as a whole</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">explain a translation with one of three <b>models</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">say <b>what</b> changed in a translation and <b>why</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">name six <b>devices</b> of a translator</span>"
   ]
  },
  {
   "id": "s03",
   "type": "content",
   "kicker": "Introduction",
   "title": "Keep Calm and Carry On",
   "items": [
    "<img src=\"lessons/tp-lecture2/keep-calm.jpg\" alt=\"The original poster: Keep Calm and Carry On\" style=\"display:block;height:145px;width:auto;margin:0 auto 8px;border-radius:8px\"><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">1939: a British government poster, hardly ever displayed.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Today: on mugs, T-shirts and memes.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>carry on</b> = continue <span class=\"muted\">продовжувати</span><br>How would <b>you</b> say it in Ukrainian?</span>"
   ]
  },
  {
   "id": "s04",
   "type": "content",
   "kicker": "Introduction",
   "title": "Five versions",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Зберігайте спокій і продовжуйте роботу.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> Зберігаймо спокій і робімо свою справу.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Спокійно, працюємо далі.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Без паніки! Робимо своє.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>5</b> Не панікуй, роби своє.</span>"
   ]
  },
  {
   "id": "p1",
   "type": "mcq",
   "poll": true,
   "kicker": "Your opinion",
   "prompt": "All five versions are correct. Is translation simply a matter of <b>taste</b>? <span class=\"muted\">(смак)</span>",
   "options": [
    "Yes: every translator likes something different",
    "No: every choice has a reason",
    "Only in jokes and slogans"
   ],
   "family": "bet"
  },
  {
   "id": "s05",
   "type": "content",
   "kicker": "Introduction",
   "title": "Five questions",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> Faithful to the words or to the reader?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> What does a translator translate: a word, a sentence or a text?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> What happens between reading and writing?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Why must the form change?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>5</b> What exactly can a translator change?</span>"
   ]
  },
  {
   "id": "q1",
   "type": "end",
   "kicker": "Question One",
   "title": "Faithful to the words or to the reader?"
  },
  {
   "id": "s07",
   "type": "content",
   "kicker": "Question One",
   "title": "One verse, two translations",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Paul</b>, a verse <span class=\"muted\">вірш Біблії</span><br><b>Greet one another with a holy kiss.</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Ivan Ohiienko:</b><br>Вітайте один одного святим <b>поцілунком</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>J. B. Phillips</b>, for British readers:<br>Give one another a hearty <b>handshake</b> all around.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>hearty</b> = warm and friendly <span class=\"muted\">щирий, сердечний</span></span>"
   ]
  },
  {
   "id": "p2",
   "type": "mcq",
   "poll": true,
   "kicker": "Your opinion",
   "prompt": "A kiss became a handshake. Is this a translation or a <b>betrayal</b>? <span class=\"muted\">(зрада)</span>",
   "options": [
    "A translation: readers get the meaning",
    "A betrayal: Paul wrote “kiss”",
    "Something is kept, something is lost"
   ],
   "family": "bet"
  },
  {
   "id": "s08",
   "type": "content",
   "kicker": "Question One",
   "title": "What was kept, what was lost",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">First century: a kiss is a <b>normal greeting</b> among friends.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Phillips’s time: a British reader, told to kiss everyone in church, is confused or embarrassed.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Kept</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Lost</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the warmth: greet each other like family</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the word <b>holy</b>, and with it the ritual</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The translator <b>decides</b> which is more important for the reader.</span>"
   ]
  },
  {
   "id": "s09",
   "type": "content",
   "kicker": "Question One",
   "title": "Two directions of faithfulness",
   "teaches": [
    "concept: formal and dynamic equivalence"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Eugene Nida</b>, 1964: two ways of being faithful</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>formal equivalence</b> <span class=\"muted\">/ˈfɔːrml ɪˈkwɪvələns/</span><br>формальна еквівалентність</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">close to the <b>message</b>: its words, images, structure<br><i>святим поцілунком</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>dynamic equivalence</b> <span class=\"muted\">/daɪˈnæmɪk ɪˈkwɪvələns/</span><br>динамічна еквівалентність</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">close to the <b>reader</b>: the same reaction<br><i>a hearty handshake</i></span>"
   ]
  },
  {
   "id": "s10",
   "type": "content",
   "kicker": "Question One",
   "title": "You do it every day",
   "teaches": [
    "concept: test one"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Someone sneezes. <span class=\"muted\">чхає</span><br><b>Bless you!</b> <span class=\"muted\">= God bless you!</span></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Formal</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Dynamic</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Хай благословить тебе Бог!<br><span class=\"muted\">a blessing in a church</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Будь здоров!</b><br><span class=\"muted\">the same situation</span></td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>Does it copy <b>how the original says it</b>, or recreate <b>how the reader reacts</b>?</span>"
   ]
  },
  {
   "id": "t1",
   "type": "mcq",
   "needs": [
    "concept: formal and dynamic equivalence",
    "concept: test one"
   ],
   "kicker": "Quick check",
   "prompt": "A friend is leaving: “Have a safe trip!”<br>Which translation is <b>dynamic</b>?",
   "options": [
    "Май безпечну поїздку!",
    "Їдь повільно!",
    "Щасливої дороги!"
   ],
   "family": "transform"
  },
  {
   "id": "s11",
   "type": "content",
   "kicker": "Question One",
   "title": "Neither way is always right",
   "teaches": [
    "concept: border of dynamic equivalence"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">FORMAL</span>when the form itself matters<br><i>a legal text · a sacred text for study</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DYNAMIC</span>when the reader must respond<br><i>an ad · a sign · a children’s book · a greeting</i></span>",
    "<svg viewBox=\"0 0 300 98\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"From formal equivalence to free adaptation\"><line x1=\"16\" y1=\"46\" x2=\"200\" y2=\"46\" stroke=\"var(--accent)\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"204\" y1=\"46\" x2=\"284\" y2=\"46\" stroke=\"var(--no)\" stroke-width=\"4\" stroke-dasharray=\"3 9\" stroke-linecap=\"round\"/><line x1=\"202\" y1=\"32\" x2=\"202\" y2=\"60\" stroke=\"var(--ink-2)\" stroke-width=\"2\"/><circle cx=\"22\" cy=\"46\" r=\"9\" fill=\"var(--ok)\"/><circle cx=\"150\" cy=\"46\" r=\"9\" fill=\"var(--ok)\"/><circle cx=\"279\" cy=\"46\" r=\"9\" fill=\"var(--no)\"/><g font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\"><text x=\"12\" y=\"24\">formal</text><text x=\"150\" y=\"24\" text-anchor=\"middle\">dynamic</text><text x=\"290\" y=\"24\" text-anchor=\"end\">adaptation</text></g><g font-size=\"13\" fill=\"var(--ink-2)\"><text x=\"12\" y=\"80\">a holy kiss</text><text x=\"150\" y=\"80\" text-anchor=\"middle\">a handshake</text><text x=\"290\" y=\"80\" text-anchor=\"end\">football fans</text></g></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The <b>work itself</b> changed → a <b>free adaptation</b>.</span>"
   ]
  },
  {
   "id": "s12",
   "type": "content",
   "kicker": "Question One",
   "title": "One idea, two names",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Year</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Nida’s term</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">1964</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>dynamic</b> equivalence</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">1986, with Jan de Waard</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>functional</b> equivalence</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">In the literature you will meet both. They mean nearly the same thing.</span>"
   ]
  },
  {
   "id": "s13",
   "type": "content",
   "kicker": "Question One",
   "title": "Equal in what?",
   "teaches": [
    "concept: types of equivalence"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Werner Koller</b>, 1979: five types of equivalence</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Type</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Its question</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>denotative</b><br>денотативна</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the same thing in the real world?</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>connotative</b><br>конотативна</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the same feelings?</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>text-normative</b><br>текстонормативна</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the rules of this kind of text?</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>pragmatic</b><br>прагматична</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">will this reader understand?</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>formal-aesthetic</b><br>формально-естетична</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the same beauty: sound, rhyme, wordplay?</td></tr></table>"
   ]
  },
  {
   "id": "s14",
   "type": "content",
   "kicker": "Question One · Connotative",
   "title": "Slim or skinny?",
   "teaches": [
    "concept: connotative equivalence"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>connotative</b> <span class=\"muted\">/ˈkɑːnəteɪtɪv/</span><br>конотативна: ті самі почуття</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Word</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Feeling</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">slim</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">thin in an attractive way 🙂</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">skinny</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">too thin, usually negative 🙁</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">She is slim → <span style=\"color:var(--no)\">✗ Вона худа</span><br>True, but a compliment became a complaint.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">She is slim → <span style=\"color:var(--ok)\">✓ Вона струнка</span></span>"
   ]
  },
  {
   "id": "s15",
   "type": "content",
   "kicker": "Question One · Text-normative",
   "title": "What the medicine box says",
   "teaches": [
    "concept: text-normative equivalence"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>text-normative</b> <span class=\"muted\">/ˌtekst ˈnɔːrmətɪv/</span><br>текстонормативна: норма жанру</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Keep out of reach of children</b><br><span style=\"color:var(--no)\">✗ Тримайте там, де діти не дістануть</span><br>Clear, but not what medicine boxes say.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--ok)\">✓ Зберігати в недоступному для дітей місці</span><br>Ukrainian warnings usually take the <b>infinitive</b>: зберіга<b>ти</b>.</span>"
   ]
  },
  {
   "id": "g1",
   "type": "gap",
   "needs": [
    "concept: text-normative equivalence"
   ],
   "kicker": "Quick check",
   "instruction": "A sign in a museum. Type one Ukrainian verb in the form that signs use. <i>Example: Keep dry → <b>Берегти</b> від вологи</i>",
   "prompt": "Do not touch → Руками не ___",
   "placeholder": "дієслово українською",
   "family": "genre"
  },
  {
   "id": "s16",
   "type": "content",
   "kicker": "Question One · Denotative or pragmatic",
   "title": "How tall is he?",
   "teaches": [
    "concept: denotative equivalence",
    "concept: pragmatic equivalence"
   ],
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">He is six feet tall</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Він на зріст шість футів.</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">exact, but who can picture it?</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Він на зріст понад метр вісімдесят.</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">almost the same height, in units the reader knows</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">DENOTATIVE</span>asks: is the <b>same thing</b> named?<br><i>a kick (drilling) → газонафтоводопрояв, not гідроудар</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">PRAGMATIC</span>asks: will <b>this reader</b> understand it?</span>"
   ]
  },
  {
   "id": "m1",
   "type": "match",
   "needs": [
    "concept: types of equivalence",
    "concept: connotative equivalence",
    "concept: text-normative equivalence",
    "concept: pragmatic equivalence",
    "concept: denotative equivalence"
   ],
   "kicker": "Quick check",
   "prompt": "What was <b>lost</b>? One is extra. <span class=\"muted\">(thrifty = careful with money)</span>",
   "left": [
    "a new magazine → новий магазин",
    "my thrifty aunt → моя скупа тітка",
    "Dear Sir or Madam → Дорогий пане або пані",
    "It is 70 °F today → Сьогодні 70 °F"
   ],
   "right": [
    "pragmatic",
    "text-normative",
    "formal-aesthetic",
    "denotative",
    "connotative"
   ],
   "family": "label"
  },
  {
   "id": "s17",
   "type": "content",
   "kicker": "Question One",
   "title": "Two warnings about names",
   "teaches": [
    "concept: formal-aesthetic equivalence"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">CLOSE</span>Koller’s <b>pragmatic</b> ≈ Nida’s <b>dynamic</b>: both look at the reader</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NOT THE SAME</span>Koller’s <b>formal-aesthetic</b> ≠ Nida’s <b>formal</b></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16.5px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Formal (Nida)</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Formal-aesthetic (Koller)</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">keeps the <b>words and structure</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">keeps the <b>beauty</b> of the form, often with completely new words:<br><i>Фі-Кус, бо кусається</i></td></tr></table>"
   ]
  },
  {
   "id": "s18",
   "type": "content",
   "kicker": "Question One",
   "title": "What comes first?",
   "teaches": [
    "concept: hierarchy of equivalence"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Usually a translation <b>cannot keep all five</b> types at once.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16.5px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Text</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What matters most</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a contract, a drilling report, the doses in a medicine leaflet</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>denotative:</b> exact facts</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a warning on a package, a user manual</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>text-normative:</b> usual formulas</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">an advertisement, a slogan</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>pragmatic:</b> understand and act</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a poem, a joke</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>formal-aesthetic:</b> the form</td></tr></table>"
   ]
  },
  {
   "id": "s19",
   "type": "content",
   "kicker": "Question One",
   "title": "The poster: a first answer",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Version</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What it keeps</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Зберігайте спокій і продовжуйте роботу</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the words and the <b>official voice</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Не панікуй, роби своє</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the way the slogan is used <b>today</b>: a friendly joke on a mug</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Both are correct, for <b>different purposes</b>.</span>"
   ]
  },
  {
   "id": "s20",
   "type": "content",
   "kicker": "Question One",
   "title": "Not everybody agrees",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">AGAINST</span>Mary Snell-Hornby, 1988: languages are too different to be “equal”</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A GOAL</span>Others: equivalence is a <b>goal</b> the translator sets for each text</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Even the critics agree: the translator always <b>decides</b> what to keep and must <b>explain</b> it.</span>"
   ]
  },
  {
   "id": "s21",
   "type": "content",
   "kicker": "Question One · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Faithful to the <b>form</b> → formal equivalence.<br>Faithful to the <b>reader’s reaction</b> → dynamic equivalence.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Koller: five types of equivalence.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">The <b>type of text</b> decides which comes first.</span>"
   ]
  },
  {
   "id": "q2",
   "type": "end",
   "kicker": "Question Two",
   "title": "What does a translator translate: a word, a sentence or a text?"
  },
  {
   "id": "s23",
   "type": "content",
   "kicker": "Question Two",
   "title": "The verb with the most meanings",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">2011: the editors of the <i>Oxford English Dictionary</i> finish revising one short verb.</span>",
    "<span style=\"display:block;text-align:center;font-size:64px;font-weight:800;line-height:1.1;color:var(--accent)\">645</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">different senses, more than any other word in the dictionary</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Which verb is it?</span>"
   ]
  },
  {
   "id": "s24q",
   "type": "content",
   "kicker": "Question Two",
   "title": "The verb is run: four sentences",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">1. She <b>runs</b> five kilometers every morning.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">2. He <b>runs</b> a small company.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">3. The meeting <b>ran late</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">4. My nose is <b>running</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">How would you say them in Ukrainian?</span>"
   ]
  },
  {
   "id": "s24",
   "type": "content",
   "kicker": "Question Two",
   "title": "Run in Ukrainian: four different words",
   "teaches": [
    "concept: context chooses"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">She <b>runs</b> five kilometers every morning.<br>→ Вона щоранку <b>бігає</b>…</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">He <b>runs</b> a small company.<br>→ Він <b>керує</b> невеликою компанією.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The meeting <b>ran late</b>.<br>→ Нарада <b>затяглася</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">My nose is <b>running</b>.<br>→ У мене <b>нежить</b>.</span>"
   ]
  },
  {
   "id": "m2",
   "type": "match",
   "needs": [
    "concept: context chooses"
   ],
   "kicker": "Quick check",
   "prompt": "Which verb fits <b>run</b> here? One is extra.",
   "left": [
    "The bus <b>runs</b> every ten minutes.",
    "The engine is <b>running</b>.",
    "He <b>ran</b> for mayor.",
    "Tears <b>ran</b> down his face."
   ],
   "right": [
    "текти",
    "ходити",
    "бігти",
    "працювати",
    "балотува­тися"
   ],
   "family": "polysemy"
  },
  {
   "id": "s25",
   "type": "content",
   "kicker": "Question Two",
   "title": "The unit of translation",
   "teaches": [
    "concept: unit of translation"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>unit of translation</b> <span class=\"muted\">/ˈjuːnɪt əv trænzˈleɪʃn/</span><br>одиниця перекладу</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The <b>smallest</b> piece of the source text that must be translated <b>as a whole</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Its parts, taken separately, do not give a reliable translation.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Vinay and Darbelnet</b>, 1958 · Korunets says <b>sense unit</b> <span class=\"muted\">смислова одиниця</span></span>"
   ]
  },
  {
   "id": "s26",
   "type": "content",
   "kicker": "Question Two",
   "title": "Four sizes of a unit",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A WORD</span><br><i>three → три · Kyiv → Київ · Monday → понеділок</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A PHRASE</span>word by word: взяти міри ✗<br><i>take measures → вжити заходів</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A SENTENCE</span><br><i>Help yourself! → Пригощайтеся!</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">A TEXT</span>a pun, a poem or an advertisement: built anew as a whole</span>"
   ]
  },
  {
   "id": "s27q",
   "type": "content",
   "kicker": "Question Two",
   "title": "The same in the other direction",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The verb <b>сісти</b> has no single English equivalent.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">1. Телефон <b>сів</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">2. <b>Сідай</b> у потяг.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">3. Сонце <b>сіло</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">How would you say them in English?</span>"
   ]
  },
  {
   "id": "s27",
   "type": "content",
   "kicker": "Question Two",
   "title": "Сісти: three English verbs",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Телефон <b>сів</b>.</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">My phone <b>died</b>.</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Сідай</b> у потяг.</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Get on</b> the train.</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Сонце <b>сіло</b>.</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">The sun has <b>set</b>.</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The unit = the verb <b>together with its neighbors</b>.</span>"
   ]
  },
  {
   "id": "s28",
   "type": "content",
   "kicker": "Question Two",
   "title": "Three habits",
   "teaches": [
    "concept: finding the unit"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span><b>Read</b> the whole sentence first.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span><b>Look</b> for words that stick together.<br><i>run out of · by the way · a piece of cake</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span><b>Ask:</b> does the whole Ukrainian sentence say what the whole English one says?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">We <b>ran out of</b> milk. → У нас <b>закінчилося</b> молоко.</span>"
   ]
  },
  {
   "id": "g2",
   "type": "gap",
   "needs": [
    "concept: unit of translation",
    "concept: finding the unit"
   ],
   "kicker": "Quick check",
   "instruction": "Type the <b>whole unit</b>, exactly as in the sentence. <i>Example: We ran out of milk → <b>ran out of</b></i>",
   "prompt": "She looks after her little brother.<br>The unit for «доглядає» is: ___",
   "placeholder": "words from the sentence",
   "family": "chunk"
  },
  {
   "id": "s29",
   "type": "content",
   "kicker": "Question Two",
   "title": "Two kinds of correspondence",
   "teaches": [
    "concept: formal correspondence",
    "concept: textual equivalent"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Language level</b>: out of context (three)<br><b>Speech level</b>: only in a text (run, сісти)</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>formal correspondence</b> <span class=\"muted\">/ˈfɔːrml ˌkɔːrəˈspɑːndəns/</span><br>формальна відповідність</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">two <b>systems</b>: past tense ↔ past tense</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>textual equivalent</b> <span class=\"muted\">/ˈtekstʃuəl ɪˈkwɪvələnt/</span><br>текстуальний еквівалент</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>this text</b>: ran late → затяглася</span>"
   ]
  },
  {
   "id": "s30",
   "type": "content",
   "kicker": "Question Two",
   "title": "And the dictionary?",
   "teaches": [
    "concept: dictionary equivalent"
   ],
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16.5px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Where it lives</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>formal correspondence</b><br>noun ↔ noun</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in the two language systems</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>dictionary equivalent</b><br>run → бігти, керувати, тривати</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">before the text: each for <b>one meaning</b> of the word</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>textual equivalent</b><br>runs a company → керує</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">only in a real sentence</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">⚠ <b>бігти</b> for <b>run</b> is not a formal correspondence: it is a dictionary equivalent.</span>"
   ]
  },
  {
   "id": "s31",
   "type": "content",
   "kicker": "Question Two",
   "title": "A test you can use",
   "teaches": [
    "concept: test two"
   ],
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Can I give the correct equivalent <b>before I see the sentence</b>?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">YES</span>three → три<br><i>language level: the dictionary is enough</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NO</span>run → ?<br><i>speech level: only the textual equivalent</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Lecture 1: a river <b>bank</b> (берег), a <b>Christmas tree</b> on a well (фонтанна арматура). The mistakes stopped at the dictionary.</span>"
   ]
  },
  {
   "id": "s32",
   "type": "content",
   "kicker": "Question Two",
   "title": "Three “formal” terms",
   "teaches": [
    "concept: three formal terms"
   ],
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Term</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What it means</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>formal equivalence</b><br><span class=\"muted\">Nida</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translating a whole text close to its words and structure</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>formal-aesthetic equivalence</b><br><span class=\"muted\">Koller</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">keeping the beauty of the form: sound, rhyme, wordplay</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>formal correspondence</b><br><span class=\"muted\">Catford</span></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a relation between two language systems, before any text is translated</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">In a book, check <b>whose idea</b> it is.</span>"
   ]
  },
  {
   "id": "m3",
   "type": "match",
   "needs": [
    "concept: three formal terms",
    "concept: formal and dynamic equivalence",
    "concept: textual equivalent"
   ],
   "kicker": "Quick check",
   "prompt": "Which term fits? One is extra.",
   "left": [
    "A rhyme stays a rhyme, with new words",
    "An English plural ↔ a Ukrainian plural",
    "“The engine is running” → працює",
    "A holy kiss stays a holy kiss"
   ],
   "right": [
    "formal equivalence",
    "textual equivalent",
    "dynamic equivalence",
    "formal-aesthetic equivalence",
    "formal correspondence"
   ],
   "family": "label"
  },
  {
   "id": "s33",
   "type": "content",
   "kicker": "Question Two · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">A unit = the <b>smallest</b> piece that must be translated <b>as a whole</b>: a word, a phrase, a sentence or a text.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">The text demands <b>textual equivalents</b>.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">The <b>context</b>, not the dictionary, chooses the meaning.</span>"
   ]
  },
  {
   "id": "q3",
   "type": "end",
   "kicker": "Question Three",
   "title": "What happens between reading and writing?"
  },
  {
   "id": "s35",
   "type": "content",
   "kicker": "Question Three",
   "title": "A sign on a bench",
   "items": [
    "<img src=\"lessons/tp-lecture2/wet-paint.jpg\" alt=\"A yellow sign: Wet paint\" style=\"display:block;width:100%;height:150px;object-fit:cover;object-position:50% 45%;border-radius:12px;margin-bottom:8px\"><span class=\"muted\" style=\"font-size:12px\">Photo: Gordon Leggett, CC BY 4.0</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">English: <b>Wet paint</b><br>In Ukraine: <b>Обережно, пофарбовано!</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">wet ≠ обережно · paint ≠ пофарбовано<br>And yet the translation is <b>perfect</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Мокра фарба</span> would look like a mistake.</span>"
   ]
  },
  {
   "id": "s36",
   "type": "content",
   "kicker": "Question Three",
   "title": "What a model is",
   "teaches": [
    "concept: model of translation"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>model of translation</b> <span class=\"muted\">/ˈmɑːdl əv trænzˈleɪʃn/</span><br>модель перекладу</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A <b>simplified picture</b> of what happens when a person translates.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Nobody can look inside a translator’s head. A model explains <b>why</b> a translation came out the way it did.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">🗺 Like a map: many details are left out to show the main roads.</span>"
   ]
  },
  {
   "id": "s37",
   "type": "content",
   "kicker": "Question Three",
   "title": "Three stages",
   "teaches": [
    "concept: three stages"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Nida and Taber</b>, 1969</span><svg viewBox=\"0 0 300 104\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Three stages: analysis, transfer, restructuring\"><defs><marker id=\"tp2a\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><g fill=\"var(--surface-2)\" stroke=\"var(--line)\"><rect x=\"4\" y=\"52\" width=\"104\" height=\"44\" rx=\"10\"/><rect x=\"192\" y=\"52\" width=\"104\" height=\"44\" rx=\"10\"/></g><rect x=\"98\" y=\"4\" width=\"104\" height=\"30\" rx=\"10\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><path d=\"M56 50 V20 H94\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\" marker-end=\"url(#tp2a)\"/><path d=\"M204 20 H244 V48\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\" marker-end=\"url(#tp2a)\"/><g font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\" text-anchor=\"middle\"><text x=\"56\" y=\"71\">1 analysis</text><text x=\"150\" y=\"24\">2 transfer</text><text x=\"244\" y=\"71\">3 restructuring</text></g><g font-size=\"13\" fill=\"var(--ink-2)\" text-anchor=\"middle\"><text x=\"56\" y=\"88\">source text</text><text x=\"244\" y=\"88\">target text</text></g></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1 Analysis</b>: work out the meaning. <span class=\"muted\">аналіз</span><br><b>2 Transfer</b>: carry it over in the mind. <span class=\"muted\">перенесення</span><br><b>3 Restructuring</b>: build a natural text. <span class=\"muted\">синтез</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">What does the translator <b>rely on</b> during transfer? Three models, three answers. <span class=\"muted\">спиратися на</span></span>"
   ]
  },
  {
   "id": "s38",
   "type": "content",
   "kicker": "Question Three · Model one",
   "title": "Relying on language rules",
   "teaches": [
    "concept: transformational model",
    "concept: -но -то rule"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>transformational model</b> <span class=\"muted\">/ˌtrænsfərˈmeɪʃənl ˈmɑːdl/</span><br>трансформаційна модель</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16.5px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">On your phone</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Your password has been changed</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Пароль змін<b>ено</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">The file has been deleted</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Файл видал<b>ено</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Rule</b>: passive, finished action → very often <b>-но, -то</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">No rule turns <b>wet</b> into <b>обережно</b>.</span>"
   ]
  },
  {
   "id": "g3",
   "type": "gap",
   "needs": [
    "concept: -но -то rule"
   ],
   "kicker": "Quick check",
   "instruction": "Use the same rule. Type one Ukrainian word. <i>Example: The file has been deleted → Файл <b>видалено</b></i>",
   "prompt": "The bill has been paid. → Рахунок ___.",
   "placeholder": "одне слово",
   "family": "transform"
  },
  {
   "id": "s39",
   "type": "content",
   "kicker": "Question Three · Model two",
   "title": "Relying on the situation",
   "teaches": [
    "concept: situational model"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>situational model</b> <span class=\"muted\">/ˌsɪtʃuˈeɪʃənl ˈmɑːdl/</span><br>ситуативна (денотативна) модель</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Imagine the situation. What would a Ukrainian say <b>in this very situation</b>?</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Push / Pull</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Від себе / До себе</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Out of order (an elevator)</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Не працює</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Wet paint</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Обережно, пофарбовано!</td></tr></table>"
   ]
  },
  {
   "id": "s40",
   "type": "content",
   "kicker": "Question Three",
   "title": "Rule or situation?",
   "teaches": [
    "concept: test three"
   ],
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Can a <b>rule</b> explain it, a rule that works for many other sentences?</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">YES</span>Your password has been changed → Пароль змінено<br><i>transformational model</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NO</span>Wet paint → Обережно, пофарбовано!<br><i>situational model</i></span>"
   ]
  },
  {
   "id": "s41",
   "type": "content",
   "kicker": "Question Three · Model three",
   "title": "Relying on the reader",
   "teaches": [
    "concept: communicative model",
    "concept: thesaurus"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>communicative model</b> <span class=\"muted\">/kəˈmjuːnɪkeɪtɪv ˈmɑːdl/</span><br>комунікативна модель</span>",
    "<svg viewBox=\"0 0 300 84\" style=\"display:block;width:100%\" role=\"img\" aria-label=\"Sender, translator, receiver\"><defs><marker id=\"tp2b\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"var(--accent)\"/></marker></defs><g fill=\"var(--surface-2)\" stroke=\"var(--line)\"><rect x=\"2\" y=\"20\" width=\"78\" height=\"38\" rx=\"10\"/><rect x=\"220\" y=\"20\" width=\"78\" height=\"38\" rx=\"10\"/></g><rect x=\"106\" y=\"20\" width=\"88\" height=\"38\" rx=\"10\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><g stroke=\"var(--accent)\" stroke-width=\"2.5\"><line x1=\"82\" y1=\"39\" x2=\"103\" y2=\"39\" marker-end=\"url(#tp2b)\"/><line x1=\"196\" y1=\"39\" x2=\"217\" y2=\"39\" marker-end=\"url(#tp2b)\"/></g><g font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\" text-anchor=\"middle\"><text x=\"41\" y=\"44\">sender</text><text x=\"150\" y=\"44\">translator</text><text x=\"259\" y=\"44\">receiver</text></g><g font-size=\"13\" fill=\"var(--ink-2)\" text-anchor=\"middle\"><text x=\"92\" y=\"76\">language 1</text><text x=\"208\" y=\"76\">language 2</text></g></svg>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Otto Kade</b>, Leipzig, 1960s</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Thesaurus</b> /θɪˈsɔːrəs/ here = a person’s <b>store of knowledge</b> about language and the world. <b>What does my reader already know?</b></span>"
   ]
  },
  {
   "id": "s42",
   "type": "content",
   "kicker": "Question Three",
   "title": "A Super Bowl party",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">They invited friends to a <b>Super Bowl party</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">An American: all clear 🏈<br>Many Ukrainians: a strange word</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Вони запросили друзів на вечірку, щоб разом подивитися Супербоул, <b>фінал чемпіонату з американського футболу</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>Would the translation change if the <b>reader</b> changed?<br><i>Push: no → situational<br>Super Bowl: yes → communicative</i></span>"
   ],
   "teaches": [
    "concept: test four"
   ]
  },
  {
   "id": "m4",
   "type": "match",
   "needs": [
    "concept: transformational model",
    "concept: situational model",
    "concept: communicative model",
    "concept: test three",
    "concept: test four"
   ],
   "kicker": "Quick check",
   "prompt": "Which model explains it? One is extra.",
   "left": [
    "The road has been closed → Дорогу закрито",
    "No vacancies (hotel) → Місць немає",
    "a Yankees cap → кепка бейсбольної команди «Янкіз»"
   ],
   "right": [
    "communicative",
    "no model: a mistake",
    "situational",
    "transformational"
   ],
   "family": "label"
  },
  {
   "id": "s43",
   "type": "content",
   "kicker": "Question Three",
   "title": "Three lenses, not three schools",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Lens 🔍</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What it shows</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">transformational</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the regular <b>grammar</b> of translation</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">situational</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">why <b>words</b> can change completely</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">communicative</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">why different <b>readers</b> need different translations</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Which is correct? <b>All</b> of them, and <b>none alone</b>.</span>"
   ]
  },
  {
   "id": "s44",
   "type": "content",
   "kicker": "Question Three",
   "title": "Be careful with “transformational”",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">HERE</span>a <b>group of models</b>: relying on language rules<br><i>mainly Eastern European tradition</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">NIDA</span>his own approach: complex sentences → simple <b>“kernel” sentences</b> → transfer<br><i>most English-language introductions</i></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>kernel</b> /ˈkɜːrnl/ = the core, the smallest central part <span class=\"muted\">ядро</span></span>"
   ]
  },
  {
   "id": "s45",
   "type": "content",
   "kicker": "Question Three · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\"><b>Transformational</b> → language rules</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\"><b>Situational</b> → the situation</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\"><b>Communicative</b> → the receiver’s knowledge</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Lenses, not rivals: each explains a <b>different kind of decision</b>.</span>"
   ]
  },
  {
   "id": "q4",
   "type": "end",
   "kicker": "Question Four",
   "title": "Why must the form change?"
  },
  {
   "id": "s47",
   "type": "content",
   "kicker": "Question Four",
   "title": "Where did three words go?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Your password has been changed</b>: 5 words<br><b>Пароль змінено</b>: 2 words</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><s>Your</s> password <s>has been</s> changed</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Nothing was lost: every user understands the message <b>at once</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Korunets: translating sense units is a process of <b>constant transformations</b>.</span>"
   ]
  },
  {
   "id": "s48",
   "type": "content",
   "kicker": "Question Four",
   "title": "What a transformation is",
   "teaches": [
    "concept: transformation"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>translator’s transformation</b> <span class=\"muted\">/trænzˈleɪtərz ˌtrænsfərˈmeɪʃn/</span><br>перекладацька трансформація</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A change in the <b>form</b> of a unit, made <b>in order to keep its meaning</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Not a mistake. Not a liberty. <span class=\"muted\">вільність</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Some sentences pass unchanged: Who said this yesterday? → Хто сказав це вчора? But most change <b>at least once</b>.</span>"
   ]
  },
  {
   "id": "s49",
   "type": "content",
   "kicker": "Question Four · What changed?",
   "title": "Inner transformation",
   "teaches": [
    "concept: inner transformation"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>inner (implicit)</b> <span class=\"muted\">/ˈɪnər, ɪmˈplɪsɪt/</span><br>внутрішня (імпліцитна)</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The structure is the same. Only the <b>meaning</b> is chosen, and it is not the one the form suggests.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">She finally <b>realized</b> her mistake.<br><span style=\"color:var(--no)\">✗ реалізувала</span><br><span style=\"color:var(--ok)\">✓ усвідомила</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>icon</b> → ікона, but on a phone screen: <b>значок</b></span>"
   ]
  },
  {
   "id": "s50",
   "type": "content",
   "kicker": "Question Four · What changed?",
   "title": "Outer transformation",
   "teaches": [
    "concept: outer transformation"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>outer (explicit)</b> <span class=\"muted\">/ˈaʊtər, ɪkˈsplɪsɪt/</span><br>зовнішня (експліцитна)</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The <b>structure</b> itself changes: the number of words, their kind, the construction.<br><b>grandparents → бабуся й дідусь</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A transcoded name is outer too: its sound is adapted.<br><b>Leicester → Лестер</b> <span class=\"muted\">phonetic</span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>Did the <b>structure</b> (or the sound) change?<br><i>no → inner · yes → outer</i></span>"
   ]
  },
  {
   "id": "g5",
   "type": "gap",
   "needs": [
    "concept: inner transformation"
   ],
   "kicker": "Quick check",
   "instruction": "An inner transformation: the first idea is wrong. Type one Ukrainian adjective. <i>Example: She <b>realized</b> her mistake → <b>усвідомила</b></i>",
   "prompt": "The <b>actual</b> price is higher. → ___ ціна вища.",
   "placeholder": "прикметник українською",
   "family": "trap"
  },
  {
   "id": "s51",
   "type": "content",
   "kicker": "Question Four · Why did it change?",
   "title": "Obligatory: the language requires it",
   "teaches": [
    "concept: objectively conditioned"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>objectively conditioned</b> <span class=\"muted\">/əbˈdʒektɪvli kənˈdɪʃnd/</span><br>об’єктивно зумовлена</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">(also: <b>grammatically</b> conditioned)</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">He put <b>his</b> hands in <b>his</b> pockets.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><span style=\"color:var(--no)\">✗ Він засунув свої руки у свої кишені</span><br><span style=\"color:var(--ok)\">✓ Він засунув руки в кишені</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Ukrainian normally does not repeat the possessive when the owner is <b>obvious</b>.</span>"
   ]
  },
  {
   "id": "s52",
   "type": "content",
   "kicker": "Question Four · Why did it change?",
   "title": "Optional: the translator chooses it",
   "teaches": [
    "concept: subjectively conditioned"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>subjectively conditioned</b> <span class=\"muted\">/səbˈdʒektɪvli kənˈdɪʃnd/</span><br>суб’єктивно зумовлена</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">(also: <b>stylistically</b> conditioned)</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A coach: Just remember you’re on my team.</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Close</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">By choice</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Просто пам’ятай, що ти в моїй команді</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Не забувай</b>, що ти в моїй команді</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Both are correct. The second is <b>firmer</b>.</span>"
   ]
  },
  {
   "id": "s53",
   "type": "content",
   "kicker": "Question Four",
   "title": "Impossible or only weaker?",
   "teaches": [
    "concept: test five"
   ],
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>Without the change, is the version <b>impossible or unnatural</b>, or only <b>weaker</b>?<br><i>impossible or unnatural → obligatory<br>weaker → optional</i></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16.5px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian → English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Why?</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Мені двадцять років → <b>I am twenty</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">objective: the grammar requires it</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Він не дурень → <b>He is no fool</b> / <b>He’s smart</b></td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">subjective: both are correct</td></tr></table>"
   ]
  },
  {
   "id": "s54",
   "type": "content",
   "kicker": "Question Four",
   "title": "Two questions, one change",
   "teaches": [
    "concept: two classifications"
   ],
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Change</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What?</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Why?</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">his hands → руки</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">outer</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">objective</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">remember → не забувай</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">outer</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">subjective</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>What</b> changed: the meaning (<b>inner</b>) or the structure (<b>outer</b>)?</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Why:</b> the language demands it (<b>objective</b>) or the translator chose it (<b>subjective</b>)?</span>"
   ]
  },
  {
   "id": "m5",
   "type": "match",
   "needs": [
    "concept: two classifications",
    "concept: inner transformation",
    "concept: outer transformation",
    "concept: objectively conditioned",
    "concept: subjectively conditioned",
    "concept: test five"
   ],
   "kicker": "Quick check",
   "prompt": "What kind of change is it? One is extra.",
   "left": [
    "I brushed <b>my</b> teeth → Я почистила зуби",
    "intelligent students → розумні студенти",
    "It’s difficult → Це нелегко"
   ],
   "right": [
    "outer, subjective",
    "a mistake",
    "outer, objective",
    "inner"
   ],
   "family": "label"
  },
  {
   "id": "s55",
   "type": "content",
   "kicker": "Question Four",
   "title": "Where the border blurs",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A sentence can be <b>grammatically correct</b> and still sound like a <b>translation</b>:<br>The report was written by Anna.<br><span style=\"color:var(--no)\">✗ Звіт був написаний Анною</span><br><span style=\"color:var(--ok)\">✓ Звіт написала Анна</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Then the translator’s “choice” is really a <b>duty</b> to natural Ukrainian. <span class=\"muted\">обов’язок</span></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">HONEST RULE</span>Say which reason you see: the language or the style. Cannot decide? Explain <b>why</b> the case is near the border.</span>"
   ]
  },
  {
   "id": "s56",
   "type": "content",
   "kicker": "Question Four",
   "title": "Different names, one idea",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:19px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Author</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Name</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Korunets</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>transformations</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Catford, 1965</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>shifts</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Vinay and Darbelnet</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>procedures</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Pym</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>solutions</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The form changes so that the meaning is kept.</span>"
   ]
  },
  {
   "id": "s57",
   "type": "content",
   "kicker": "Question Four · Takeaway",
   "title": "Takeaway",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">A transformation: the <b>form</b> changes, the <b>meaning</b> is kept.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\"><b>What?</b> the chosen meaning → inner; the structure → outer</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\"><b>Why?</b> the language requires it → objective; the translator chooses it → subjective</span>"
   ]
  },
  {
   "id": "q5",
   "type": "end",
   "kicker": "Question Five",
   "title": "What exactly can a translator change?"
  },
  {
   "id": "t2",
   "type": "mcq",
   "discovery": true,
   "needs": [
    "concept: text-normative equivalence"
   ],
   "kicker": "Take a moment and count",
   "prompt": "<img src=\"lessons/tp-lecture2/keep-off-grass.jpg\" alt=\"A wooden sign: please keep off the grass\" style=\"display:block;height:96px;width:auto;border-radius:10px;margin-bottom:4px\"><span class=\"muted\" style=\"font-size:12px;font-weight:400;display:block\">Photo: Christopher, CC BY 2.0</span><b>Keep off the grass</b><br>→ По газону не ходити<br>How many changes?",
   "options": [
    "One",
    "Two",
    "Three or more"
   ],
   "family": "notice"
  },
  {
   "id": "s59",
   "type": "content",
   "kicker": "Question Five",
   "title": "A four-word sign",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>positive:</b> keep off</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>negative:</b> не ходити</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>imperative:</b> keep</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>infinitive:</b> ходити</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">keep <b>off</b> the grass</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>по</b> газону: a different preposition</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Each change is a <b>device</b> with a name. Together they are a translator’s <b>toolbox</b>. 🧰</span>"
   ]
  },
  {
   "id": "s60",
   "type": "content",
   "kicker": "Question Five · Device one",
   "title": "Transposition",
   "teaches": [
    "concept: transposition"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>transposition</b> <span class=\"muted\">/ˌtrænspəˈzɪʃn/</span><br>перестановка</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The <b>order</b> changes. The words do not.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>A girl</b> came into the room.<br><span class=\"muted\">Дівчина зайшла в кімнату: correct, but a different message</span><br><span style=\"color:var(--ok)\">✓ У кімнату зайшла <b>дівчина</b></span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>A</b> girl = new information. In Ukrainian it usually comes <b>at the end</b>.</span>"
   ]
  },
  {
   "id": "s61",
   "type": "content",
   "kicker": "Question Five · Device one",
   "title": "A warning about the term",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17.5px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Transposition means</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\"></th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in Ukrainian books and here</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a change of <b>word order</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">in Vinay and Darbelnet and many English-language books</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a change of <b>word class</b>: a noun → a verb</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Here, a change of word class is the <b>next</b> device.</span>"
   ]
  },
  {
   "id": "s62",
   "type": "content",
   "kicker": "Question Five · Device two",
   "title": "Replacement",
   "teaches": [
    "concept: replacement"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>replacement</b> <span class=\"muted\">/rɪˈpleɪsmənt/</span><br>заміна</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">A <b>different</b> part of speech, sentence part, form or word.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">He is a fast learner. → Він швидко вчиться.<br><span class=\"muted\">learner (noun) → вчиться (verb)</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Мені холодно. → <b>I am cold</b>.</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>same words, new order → transposition<br>new elements → replacement</span>"
   ]
  },
  {
   "id": "g6",
   "type": "gap",
   "needs": [
    "concept: replacement"
   ],
   "kicker": "Quick check",
   "instruction": "Replace the noun with a verb. Type one Ukrainian word. <i>Example: He is a fast learner → Він швидко <b>вчиться</b></i>",
   "prompt": "She is a good dancer. → Вона добре ___.",
   "placeholder": "дієслово українською",
   "family": "wordform"
  },
  {
   "id": "s63",
   "type": "content",
   "kicker": "Question Five · Devices three and four",
   "title": "Addition and omission",
   "teaches": [
    "concept: addition",
    "concept: omission"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>addition</b> <span class=\"muted\">/əˈdɪʃn/</span><br>додавання</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Він мешкає на Подолі.<br>→ He lives in <b>the</b> Podil <b>district of Kyiv</b>.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>omission</b> <span class=\"muted\">/oʊˈmɪʃn/</span><br>вилучення</span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">He shook <b>his</b> head.<br>→ Він похитав головою.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Add what the reader <b>needs</b>. Omit what is <b>obvious</b>.</span>"
   ]
  },
  {
   "id": "s64",
   "type": "content",
   "kicker": "Question Five",
   "title": "Larger relatives and double names",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">EXTENSION</span>a big addition: one word → a whole phrase</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">REDUCTION</span>a big omission: two sentences → one</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>на Подолі → in the Podil district of Kyiv</b><br>Question Four: an <b>outer</b> transformation<br>The toolbox: an <b>addition</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">One change, two correct names.</span>"
   ]
  },
  {
   "id": "s65",
   "type": "content",
   "kicker": "Question Five · Device five",
   "title": "Descriptive translation",
   "teaches": [
    "concept: descriptive translation"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>descriptive translation</b> <span class=\"muted\">/dɪˈskrɪptɪv trænzˈleɪʃn/</span><br>описовий переклад</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">No equivalent exists, so a <b>phrase explains</b> the meaning.<br>airsick → якого нудить у літаку<br>Він мій кум → He is my son’s godfather</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Addition</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Descriptive</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the equivalent exists; new words <b>complete</b> it</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">no equivalent; new words <b>replace</b> it</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the Podil district of Kyiv</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">якого нудить у літаку</td></tr></table>"
   ]
  },
  {
   "id": "t3",
   "type": "mcq",
   "needs": [
    "concept: descriptive translation",
    "concept: addition",
    "concept: omission"
   ],
   "kicker": "Quick check",
   "prompt": "<b>a jaywalker</b><br>→ людина, яка переходить вулицю в недозволеному місці<br>Which device is it?",
   "options": [
    "Descriptive translation",
    "Addition",
    "Omission"
   ],
   "family": "define"
  },
  {
   "id": "s66",
   "type": "content",
   "kicker": "Question Five · Device six",
   "title": "Antonymic translation",
   "teaches": [
    "concept: antonymic translation"
   ],
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:19px;line-height:1.35\"><b>antonymic translation</b> <span class=\"muted\">/ˌæntəˈnɪmɪk trænzˈleɪʃn/</span><br>антонімічний переклад</span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16.5px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Keep off the grass</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">По газону <b>не ходити</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>not in</b>frequently</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">часто</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">Take it easy</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Не</b> хвилюйся</td></tr></table>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">TEST</span>+ became − (or − became +), same meaning?<br><i>It is a kind of replacement: use this more precise name.</i></span>"
   ]
  },
  {
   "id": "g4",
   "type": "gap",
   "needs": [
    "concept: antonymic translation"
   ],
   "kicker": "Quick check",
   "instruction": "Translate with the opposite: use a negative form. Type one Ukrainian verb. <i>Example: Remember! → Не <b>забувай</b>!</i>",
   "prompt": "Hold on! (on the phone) → Не ___ слухавку!",
   "placeholder": "дієслово українською",
   "family": "transform"
  },
  {
   "id": "s67",
   "type": "content",
   "kicker": "Question Five",
   "title": "Why turn it around?",
   "items": [
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">1</span>no direct equivalent in the target language</span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">2</span>a <b>double negation</b> in the source<br><i>not infrequently</i></span>",
    "<span class=\"rc\" style=\"display:block;border-left:4px solid var(--accent);padding:2px 0 2px 10px;font-size:17px;line-height:1.4\"><span style=\"display:inline-block;background:var(--accent);color:var(--surface);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;margin-right:6px\">3</span>more <b>expressiveness</b></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">In Vinay and Darbelnet: a kind of <b>modulation</b>, a change in the <b>point of view</b> on the same idea. <span class=\"muted\">модуляція</span></span>"
   ]
  },
  {
   "id": "m6",
   "type": "match",
   "needs": [
    "concept: transposition",
    "concept: replacement",
    "concept: addition",
    "concept: omission",
    "concept: antonymic translation"
   ],
   "kicker": "Quick check",
   "prompt": "Name the device. One is extra.",
   "left": [
    "A man came in → Зайшов чоловік",
    "He smokes a lot → Він затятий курець",
    "He nodded his head → Він кивнув головою",
    "Stay! → Не йди!"
   ],
   "right": [
    "omission",
    "antonymic translation",
    "addition",
    "transposition",
    "replacement"
   ],
   "family": "label"
  },
  {
   "id": "s68q",
   "type": "content",
   "kicker": "Question Five · The strongest case",
   "title": "One proverb, several changes",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Не спитавши броду, не лізь у воду</b><br><span class=\"muted\">брід = a ford, a place to cross a river on foot</span></span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Which English proverb gives the same advice?</span>"
   ]
  },
  {
   "id": "s68",
   "type": "content",
   "kicker": "Question Five · The strongest case",
   "title": "What happened to the proverb",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Не спитавши броду, не лізь у воду</b><br><span class=\"muted\">брід = a ford, a place to cross a river on foot</span></span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>Look before you leap</b> <span class=\"muted\">leap = jump</span></span>",
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What changed</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Name</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a river → a jump</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>replacement</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">two negatives → two positives</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>antonymic</b> translation</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">the rhyme броду, воду → look… leap</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>formal-aesthetic</b> quality, by other means</td></tr></table>"
   ]
  },
  {
   "id": "s69",
   "type": "content",
   "reveal": true,
   "kicker": "Question Five · The strongest case",
   "title": "Is it unfaithful?",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\"><b>No.</b></span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">The same <b>advice</b><br>The same <b>genre</b>: a proverb<br>The same <b>force</b> of a well-known saying</span><span style=\"display:block;height:10px\"></span><span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Almost everything in the form changed, and <b>every change can be named</b>.</span>"
   ]
  },
  {
   "id": "s70",
   "type": "content",
   "kicker": "Question Five · Takeaway",
   "title": "Takeaway: the toolbox",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:18px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Device</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">What happens</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">transposition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a new <b>order</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">replacement</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a different <b>element</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">addition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">words <b>come in</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">omission</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">words <b>go out</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">descriptive translation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">a phrase <b>explains</b></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">antonymic translation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>+ ↔ −</b></td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Naming the device is the <b>first step</b> to explaining a decision.</span>"
   ]
  },
  {
   "id": "q6",
   "type": "end",
   "kicker": "Lecture 2",
   "title": "Summing up"
  },
  {
   "id": "t4",
   "type": "mcq",
   "needs": [
    "concept: types of equivalence",
    "concept: transformation"
   ],
   "kicker": "Vote again",
   "prompt": "All five versions of the poster are correct. Is translation simply a matter of <b>taste</b>?",
   "options": [
    "Yes: every translator likes something different",
    "No: every choice has a reason",
    "Only in jokes and slogans"
   ],
   "family": "bet"
  },
  {
   "id": "s72",
   "type": "content",
   "kicker": "Summing up",
   "title": "Five reasons: 1–4",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>1</b> The versions keep <b>different things</b>: the official voice or a friendly joke.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>2</b> <i>Carry on</i> is <b>one unit</b>. On a mug, the whole slogan works as one joke.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>3</b> Different <b>readers</b>: Зберігайте for the public, роби for a friend.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\"><b>4</b> Some changes are close to obligatory (<b>роботу</b> is added). Most are <b>optional</b>.</span>"
   ]
  },
  {
   "id": "s73q",
   "type": "content",
   "kicker": "Summing up",
   "title": "Reason five: which tools?",
   "items": [
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Keep Calm and Carry On</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">1. <b>Спокійно,</b> працюємо далі.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">2. <b>Без паніки!</b> Робимо своє.</span>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">3. <b>Не панікуй</b>, роби своє.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Which devices do you see?</span>"
   ]
  },
  {
   "id": "s73",
   "type": "content",
   "kicker": "Summing up",
   "title": "Reason five: the tools",
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:17px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Version</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Devices</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Спокійно,</b> працюємо далі</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>replacement:</b> keep calm → an adverb<br><b>omission:</b> <s>and</s></td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Без паніки!</b> Робимо своє</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>antonymic:</b> keep calm → no panic</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>Не панікуй</b>, роби своє</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\"><b>antonymic:</b> keep calm → don’t panic</td></tr></table>",
    "<span class=\"tp-t\" style=\"display:block;font-size:18px;line-height:1.42\">Now <b>you</b> can name them too.</span>"
   ]
  },
  {
   "id": "s74",
   "type": "content",
   "kicker": "Summing up",
   "title": "So the answer is no",
   "items": [
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">A text has <b>several things</b> worth keeping. The translator chooses which comes first.</span>",
    "<span class=\"tp-k\" style=\"display:block;font-size:20px;line-height:1.42\">Every choice has a <b>reason</b>.<br>Every reason has a <b>name</b>.</span>"
   ]
  },
  {
   "id": "k1",
   "type": "content",
   "kicker": "Key terms · 1/4",
   "title": "Key terms",
   "glossOnly": true,
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">formal equivalence</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">формальна еквівалентність</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">dynamic (functional) equivalence</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">динамічна (функціональна) еквівалентність</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">types of equivalence: denotative, connotative, text-normative, pragmatic, formal-aesthetic</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">типи еквівалентності: денотативна, конотативна, текстонормативна, прагматична, формально-естетична</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">unit of translation (sense unit)</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">одиниця перекладу (смислова одиниця)</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">formal correspondence</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">формальна відповідність</td></tr></table>"
   ]
  },
  {
   "id": "k2",
   "type": "content",
   "kicker": "Key terms · 2/4",
   "title": "Key terms",
   "glossOnly": true,
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">textual equivalent</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">текстуальний еквівалент</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">model of translation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">модель перекладу</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">transformational model</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">трансформаційна модель</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">situational (denotative) model</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">ситуативна (денотативна) модель</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">communicative model</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">комунікативна модель</td></tr></table>"
   ]
  },
  {
   "id": "k3",
   "type": "content",
   "kicker": "Key terms · 3/4",
   "title": "Key terms",
   "glossOnly": true,
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">translator’s transformation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">перекладацька трансформація</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">inner (implicit) transformation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">внутрішня (імпліцитна) трансформація</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">outer (explicit) transformation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">зовнішня (експліцитна) трансформація</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">objectively (grammatically) conditioned transformation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">об’єктивно (граматично) зумовлена трансформація</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">subjectively (stylistically) conditioned transformation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">суб’єктивно (стилістично) зумовлена трансформація</td></tr></table>"
   ]
  },
  {
   "id": "k4",
   "type": "content",
   "kicker": "Key terms · 4/4",
   "title": "Key terms",
   "glossOnly": true,
   "items": [
    "<table class=\"gt\" style=\"width:100%;border-collapse:collapse;font-size:16px;line-height:1.32\"><tr><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">English</th><th style=\"text-align:left;color:var(--ink-2);font-weight:600;padding:4px;border-bottom:2px solid var(--line)\">Ukrainian</th></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">transposition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">перестановка</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">replacement</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">заміна</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">addition</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">додавання</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">omission</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">вилучення</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">descriptive translation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">описовий переклад</td></tr><tr><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">antonymic translation</td><td style=\"padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top\">антонімічний переклад</td></tr></table>"
   ]
  },
  {
   "id": "fin",
   "type": "end",
   "kicker": "Lecture 2",
   "title": "Self-check questions",
   "text": "Thirteen questions are at the end of Lecture 2 in Moodle. We discuss them in Practicals 1.2 and 1.3."
  }
 ]
};
/* лише для проєктора: більший текст, схеми й фото за висотою екрана */
if (typeof document !== "undefined") { const st = document.createElement("style"); st.textContent = ".slide.mode-screen{padding:3vh 5vw;gap:1.8vh}.mode-screen .s-h{font-size:min(3.4vw,6vh)}.mode-screen .s-items{gap:1.3vh}.mode-screen .s-items li{padding:1.4vh 1.6vw}\r\n.mode-screen .tp-t,.mode-screen .rc{font-size:min(1.9vw,3.4vh)!important}.mode-screen .tp-k{font-size:min(2.2vw,3.9vh)!important}.mode-screen .gt{font-size:min(1.8vw,3.1vh)!important}.mode-screen .rc>span:first-child{font-size:min(1.2vw,2.1vh)!important}\r\n.mode-screen .s-items li svg{width:auto!important;max-width:100%;height:23vh;margin:0 auto}.mode-screen .s-items li img{height:25vh!important;width:auto!important;max-width:100%}\r\n.mode-screen .s-h img,.mode-screen .s-prompt img{height:27vh!important;width:auto!important;max-width:100%}"; document.head.appendChild(st); }
