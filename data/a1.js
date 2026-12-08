/* Level A1 — Beginner. See README.md for the lesson format. */
(window.SKT = window.SKT || { levels: [] }).levels.push({
  id: 'A1', order: 1, name: 'Beginner', sa: 'प्रथमः सोपानः', ia: 'prathamaḥ sopānaḥ',
  blurb: 'Read Devanagari, greet people, introduce yourself and build your first sentences with nouns and verbs.',
  can: [
    'Read and write every letter of the Devanagari alphabet, with vowel signs and common conjuncts',
    'Greet people, introduce yourself and ask simple questions',
    'Use I / you / he / she / it with the verb “to be”',
    'Make simple present‑tense sentences with a subject, an object and a verb',
    'Count from one to ten'
  ],
  units: [
    {
      id: 'a1-1', title: 'Script and sounds', sa: 'वर्णमाला', ia: 'varṇamālā',
      lessons: [
        {
          id: 'a1-1-1', kind: 'script', title: 'Vowels', sa: 'स्वराः', ia: 'svarāḥ',
          goal: 'Recognise and pronounce the Sanskrit vowels.',
          teach: [
            'Sanskrit is written in <b>Devanagari</b> (देवनागरी). Each letter stands for exactly one sound, so once you know the letters you can pronounce any word correctly. Writing runs left to right, and letters hang from a top line called the शिरोरेखा (śirorekhā).',
            'Vowels are called स्वराः (svarāḥ). Most come in pairs: a <b>short</b> vowel (ह्रस्व, one beat) and a <b>long</b> vowel (दीर्घ, two beats). In the romanization used here (IAST), a line over a letter marks it long: a / ā, i / ī, u / ū.',
            { table: [['Short', 'Long', 'Sounds like'], ['अ a', 'आ ā', 'u in “but” / a in “father”'], ['इ i', 'ई ī', 'i in “sit” / ee in “meet”'], ['उ u', 'ऊ ū', 'u in “put” / oo in “pool”'], ['ऋ ṛ', 'ॠ ṝ', 'a vowel r, usually said “ri”'], ['ऌ ḷ', '—', 'a vowel l (very rare)']] },
            { table: [['Letter', 'IAST', 'Sounds like'], ['ए', 'e', 'a in “gate”'], ['ऐ', 'ai', 'ai in “aisle”'], ['ओ', 'o', 'o in “go”'], ['औ', 'au', 'ou in “loud”']], cap: 'Diphthongs: always long' },
            { tip: 'ए e and ओ o are <b>always long</b> in Sanskrit, even though IAST gives them no line.' },
            'Two extra marks follow a vowel. The <b>anusvāra</b> ं (ṃ) is a nasal hum: अं aṃ. The <b>visarga</b> ः (ḥ) is a soft breath that echoes the vowel before it: रामः rāmaḥ sounds like “rāma‑ha”.'
          ],
          vocab: [
            ['अ', 'a', 'a — like u in “but”'], ['आ', 'ā', 'ā — like a in “father”'], ['इ', 'i', 'i — like i in “sit”'], ['ई', 'ī', 'ī — like ee in “meet”'],
            ['उ', 'u', 'u — like u in “put”'], ['ऊ', 'ū', 'ū — like oo in “pool”'], ['ऋ', 'ṛ', 'ṛ — vowel r, said “ri”'], ['ॠ', 'ṝ', 'ṝ — long vowel r (rare)'],
            ['ऌ', 'ḷ', 'ḷ — vowel l (very rare)'], ['ए', 'e', 'e — like a in “gate”'], ['ऐ', 'ai', 'ai — like ai in “aisle”'], ['ओ', 'o', 'o — like o in “go”'],
            ['औ', 'au', 'au — like ou in “loud”'], ['अं', 'aṃ', 'aṃ — anusvāra, a nasal hum'], ['अः', 'aḥ', 'aḥ — visarga, an echoing breath']
          ],
          quiz: [
            { t: 'mc', q: 'Which of these is a <b>long</b> vowel?', o: ['ई', 'इ', 'उ', 'अ'], a: 0 },
            { t: 'mc', q: 'In IAST, what does the line over ā tell you?', o: ['The vowel is long (two beats)', 'The vowel is nasal', 'The vowel is silent', 'The syllable is stressed'], a: 0 },
            { t: 'mc', q: 'In Sanskrit, ए (e) is…', o: ['always long', 'always short', 'short or long', 'never used'], a: 0 },
            { t: 'mc', q: 'Which mark is the visarga?', o: ['ः', 'ं', '्', 'ा'], a: 0, x: 'The visarga ः (ḥ) is a soft breath echoing the vowel before it.' }
          ]
        },
        {
          id: 'a1-1-2', kind: 'script', title: 'Consonants: throat and palate', sa: 'कवर्गः चवर्गः च', ia: 'kavargaḥ cavargaḥ ca',
          goal: 'Learn the first two rows of consonants.',
          teach: [
            'Consonants (व्यञ्जनानि, vyañjanāni) are arranged by <b>where in the mouth</b> they are made, from the throat forward to the lips. Each row (वर्ग, varga) has five letters: plain, aspirated, voiced, voiced‑aspirated and nasal.',
            'Every consonant letter carries a built‑in a: क is <i>ka</i>, not just <i>k</i>.',
            { table: [['Row', 'Plain', 'Aspirated', 'Voiced', 'Voiced + breath', 'Nasal'], ['Throat (कण्ठ्य)', 'क ka', 'ख kha', 'ग ga', 'घ gha', 'ङ ṅa'], ['Palate (तालव्य)', 'च ca', 'छ cha', 'ज ja', 'झ jha', 'ञ ña']] },
            { tip: '<b>Aspirated</b> means said with a puff of breath. kh is the k‑h in “blockhead”, never the “ch” of Scottish “loch”.' },
            { tip: 'In IAST the letter <b>c</b> always means the sound “ch” as in “church”: च ca, चन्द्रः candraḥ (moon).' }
          ],
          vocab: [
            ['क', 'ka', 'ka — k in “skip”'], ['ख', 'kha', 'kha — k with a breath (“blockhead”)'], ['ग', 'ga', 'ga — g in “go”'], ['घ', 'gha', 'gha — g with a breath (“log‑house”)'], ['ङ', 'ṅa', 'ṅa — ng in “sing”'],
            ['च', 'ca', 'ca — ch in “church”'], ['छ', 'cha', 'cha — ch with a breath (“church‑hall”)'], ['ज', 'ja', 'ja — j in “jam”'], ['झ', 'jha', 'jha — j with a breath (“hedgehog”)'], ['ञ', 'ña', 'ña — ny in “canyon”']
          ],
          quiz: [
            { t: 'mc', q: 'Why is च written <i>ca</i> in IAST?', o: ['In IAST, c always stands for the “ch” sound', 'It is pronounced like “ka”', 'It is pronounced like “sa”', 'It is silent'], a: 0 },
            { t: 'mc', q: 'Which row is made in the <b>throat</b>?', o: ['क ख ग घ ङ', 'च छ ज झ ञ', 'प फ ब भ म', 'त थ द ध न'], a: 0 },
            { t: 'mc', q: 'Which letter is the <b>aspirated</b> partner of ग (ga)?', o: ['घ', 'ख', 'ङ', 'ज'], a: 0 }
          ]
        },
        {
          id: 'a1-1-3', kind: 'script', title: 'Consonants: retroflex and dental', sa: 'टवर्गः तवर्गः च', ia: 'ṭavargaḥ tavargaḥ ca',
          goal: 'Tell apart the two kinds of t, d and n.',
          teach: [
            '<b>Retroflex</b> sounds (मूर्धन्य, mūrdhanya): curl the tip of your tongue back and touch the roof of your mouth. IAST marks them with a dot below: ṭ, ḍ, ṇ.',
            '<b>Dental</b> sounds (दन्त्य, dantya): the tongue tip touches the back of the upper teeth. They are softer than English t and d, like Spanish or French t.',
            { table: [['Row', 'Plain', 'Aspirated', 'Voiced', 'Voiced + breath', 'Nasal'], ['Retroflex', 'ट ṭa', 'ठ ṭha', 'ड ḍa', 'ढ ḍha', 'ण ṇa'], ['Dental', 'त ta', 'थ tha', 'द da', 'ध dha', 'न na']] },
            { tip: 'थ tha is t with a breath. It is never the “th” of English “thin”.' }
          ],
          vocab: [
            ['ट', 'ṭa', 'ṭa — t with the tongue curled back'], ['ठ', 'ṭha', 'ṭha — curled t with a breath'], ['ड', 'ḍa', 'ḍa — d with the tongue curled back'], ['ढ', 'ḍha', 'ḍha — curled d with a breath'], ['ण', 'ṇa', 'ṇa — n with the tongue curled back'],
            ['त', 'ta', 'ta — soft t, tongue on the teeth'], ['थ', 'tha', 'tha — soft t with a breath'], ['द', 'da', 'da — soft d, tongue on the teeth'], ['ध', 'dha', 'dha — soft d with a breath'], ['न', 'na', 'na — n in “name”']
          ],
          quiz: [
            { t: 'mc', q: 'In IAST, a dot under t, d or n (ṭ ḍ ṇ) means…', o: ['the tongue curls back (retroflex)', 'the sound is long', 'the sound is nasal', 'the letter is silent'], a: 0 },
            { t: 'mc', q: 'Which letter is the dental t?', o: ['त', 'ट', 'थ', 'ठ'], a: 0 },
            { t: 'mc', q: 'थ (tha) sounds like…', o: ['t with a puff of breath', 'th in “thin”', 'th in “this”', 'f'], a: 0 }
          ]
        },
        {
          id: 'a1-1-4', kind: 'script', title: 'Lips, semivowels and sibilants', sa: 'पवर्गः अन्तःस्थाः ऊष्माणः च', ia: 'pavargaḥ antaḥsthāḥ ūṣmāṇaḥ ca',
          goal: 'Complete the consonants.',
          teach: [
            { table: [['Row', 'Plain', 'Aspirated', 'Voiced', 'Voiced + breath', 'Nasal'], ['Lips (ओष्ठ्य)', 'प pa', 'फ pha', 'ब ba', 'भ bha', 'म ma']] },
            { tip: 'फ pha is p with a breath, as in “top‑hat”. It is not f.' },
            'The four <b>semivowels</b> (अन्तःस्थाः): य ya, र ra, ल la, व va. र is a light tapped r. व sits between English v and w.',
            'The <b>sibilants</b> (ऊष्माणः): श śa (sh in “shine”), ष ṣa (sh with the tongue curled back), स sa (s in “sun”), and the breath ह ha.',
            { table: [['Semivowels', 'य ya', 'र ra', 'ल la', 'व va'], ['Sibilants and h', 'श śa', 'ष ṣa', 'स sa', 'ह ha']] }
          ],
          vocab: [
            ['प', 'pa', 'pa — p in “spin”'], ['फ', 'pha', 'pha — p with a breath (not f)'], ['ब', 'ba', 'ba — b in “bat”'], ['भ', 'bha', 'bha — b with a breath (“club‑house”)'], ['म', 'ma', 'ma — m in “man”'],
            ['य', 'ya', 'ya — y in “yes”'], ['र', 'ra', 'ra — a light tapped r'], ['ल', 'la', 'la — l in “love”'], ['व', 'va', 'va — between v and w'],
            ['श', 'śa', 'śa — sh in “shine”'], ['ष', 'ṣa', 'ṣa — sh with the tongue curled back'], ['स', 'sa', 'sa — s in “sun”'], ['ह', 'ha', 'ha — h in “hat”']
          ],
          quiz: [
            { t: 'mc', q: 'फ (pha) is pronounced…', o: ['p with a puff of breath', 'f as in “fun”', 'v as in “van”', 'b as in “bat”'], a: 0 },
            { t: 'mc', q: 'Which of these is a semivowel?', o: ['य', 'श', 'म', 'ह'], a: 0 },
            { t: 'mc', q: 'Which letter sounds like “sh” in “shine”?', o: ['श', 'स', 'ष', 'ह'], a: 0, x: 'ष ṣa is also a “sh”, but with the tongue curled back.' }
          ]
        },
        {
          id: 'a1-1-5', kind: 'words', title: 'Vowel signs', sa: 'मात्राः', ia: 'mātrāḥ',
          goal: 'Read consonants combined with vowels.',
          teach: [
            'After a consonant, a vowel is written as a <b>sign</b> (मात्रा, mātrā) attached to the consonant, not as a full letter. Full vowel letters appear only at the start of a word or after another vowel.',
            { table: [['Vowel', 'Sign', 'With क', 'IAST'], ['अ', '(none)', 'क', 'ka'], ['आ', 'ा', 'का', 'kā'], ['इ', 'ि', 'कि', 'ki'], ['ई', 'ी', 'की', 'kī'], ['उ', 'ु', 'कु', 'ku'], ['ऊ', 'ू', 'कू', 'kū'], ['ऋ', 'ृ', 'कृ', 'kṛ'], ['ए', 'े', 'के', 'ke'], ['ऐ', 'ै', 'कै', 'kai'], ['ओ', 'ो', 'को', 'ko'], ['औ', 'ौ', 'कौ', 'kau'], ['अं', 'ं', 'कं', 'kaṃ'], ['अः', 'ः', 'कः', 'kaḥ']] },
            { tip: 'The sign ि for short i is <b>written before</b> the consonant but <b>said after</b> it: कि = k + i.' },
            'The <b>virāma</b> (्) cancels the built‑in a: क् is just k. You will see it at the end of words: वाक् vāk (speech), अहम् aham (I).',
            { tip: 'र takes special shapes with u and ū: रु ru, रू rū.' },
            'Practise reading the words below. Tap any Devanagari word to hear it.'
          ],
          vocab: [
            ['नमः', 'namaḥ', 'salutation, bow'], ['गीता', 'gītā', 'song; the Bhagavad Gītā'], ['गुरुः', 'guruḥ', 'teacher, guru'], ['देवी', 'devī', 'goddess'], ['नदी', 'nadī', 'river'],
            ['पिता', 'pitā', 'father'], ['माता', 'mātā', 'mother'], ['मधु', 'madhu', 'honey'], ['रविः', 'raviḥ', 'sun'], ['कविः', 'kaviḥ', 'poet']
          ],
          quiz: [
            { t: 'mc', q: 'How do you read कि?', o: ['ki', 'ik', 'kī', 'ka'], a: 0 },
            { t: 'mc', q: 'Which one is <i>kū</i>?', o: ['कू', 'कु', 'के', 'को'], a: 0 },
            { t: 'mc', q: 'What does the virāma ् do?', o: ['Removes the built‑in a', 'Makes the vowel long', 'Adds a nasal hum', 'Marks the end of a sentence'], a: 0 },
            { t: 'mc', q: 'How do you read मौ?', o: ['mau', 'mo', 'mai', 'mū'], a: 0 }
          ]
        },
        {
          id: 'a1-1-6', kind: 'words', title: 'Conjunct letters', sa: 'संयुक्ताक्षराणि', ia: 'saṃyuktākṣarāṇi',
          goal: 'Read clusters of consonants.',
          teach: [
            'When two consonants meet with no vowel between them they join into a <b>conjunct</b>. Usually the first letter loses its vertical stroke: स + त = स्त (sta), न + त = न्त (nta), प + य = प्य (pya).',
            'A few conjuncts look quite different and simply have to be learned:',
            { table: [['Conjunct', 'Made of', 'IAST'], ['क्ष', 'क् + ष', 'kṣa'], ['त्र', 'त् + र', 'tra'], ['ज्ञ', 'ज् + ञ', 'jña'], ['श्र', 'श् + र', 'śra'], ['द्य', 'द् + य', 'dya'], ['द्व', 'द् + व', 'dva']] },
            { tip: 'र <b>before</b> a consonant becomes a small hook on top, the repha: र् + म = र्म in धर्मः. र <b>after</b> a consonant becomes a slanted stroke: प्र, क्र.' },
            { tip: 'ज्ञ is pronounced “gya” in most of North India and “dnya” in Maharashtra.' }
          ],
          vocab: [
            ['क्षमा', 'kṣamā', 'patience, forgiveness'], ['मित्रम्', 'mitram', 'friend'], ['ज्ञानम्', 'jñānam', 'knowledge'], ['श्रमः', 'śramaḥ', 'effort, hard work'], ['विद्या', 'vidyā', 'learning'],
            ['धर्मः', 'dharmaḥ', 'duty, what is right'], ['अस्ति', 'asti', '(he / she / it) is'], ['प्रश्नः', 'praśnaḥ', 'question'], ['पुस्तकम्', 'pustakam', 'book'], ['सत्यम्', 'satyam', 'truth']
          ],
          quiz: [
            { t: 'mc', q: 'क्ष is made of…', o: ['क् + ष', 'क् + श', 'क् + स', 'ख् + ष'], a: 0 },
            { t: 'mc', q: 'Which word has the repha (र written on top)?', o: ['धर्मः', 'प्रश्नः', 'मित्रम्', 'विद्या'], a: 0 },
            { t: 'mc', q: 'How do you read त्र?', o: ['tra', 'tar', 'tri', 'ṭra'], a: 0 }
          ]
        }
      ]
    },
    {
      id: 'a1-2', title: 'Greetings', sa: 'अभिवादनम्', ia: 'abhivādanam',
      lessons: [
        {
          id: 'a1-2-1', kind: 'words', title: 'Hello and thank you', sa: 'नमस्ते', ia: 'namaste',
          goal: 'Use everyday courtesy phrases.',
          teach: [
            'Sanskrit is still spoken today, in schools, on radio news and in conversation groups. These phrases are what modern Sanskrit speakers use every day.',
            { ex: [['नमस्ते।', 'namaste.', 'Hello. (literally “a bow to you”; also goodbye)'], ['सुप्रभातम्।', 'suprabhātam.', 'Good morning.'], ['धन्यवादः।', 'dhanyavādaḥ.', 'Thank you.'], ['स्वागतम्।', 'svāgatam.', 'Welcome. / You are welcome.'], ['क्षम्यताम्।', 'kṣamyatām.', 'Sorry. / Excuse me.'], ['पुनः मिलामः।', 'punaḥ milāmaḥ.', 'See you again. (“We will meet again.”)']] },
            { tip: 'The Devanagari full stop is a vertical bar: । (daṇḍa). A double bar ॥ ends a verse.' }
          ],
          vocab: [
            ['नमस्ते', 'namaste', 'hello; goodbye'], ['सुप्रभातम्', 'suprabhātam', 'good morning'], ['शुभरात्रिः', 'śubharātriḥ', 'good night'], ['धन्यवादः', 'dhanyavādaḥ', 'thank you'], ['स्वागतम्', 'svāgatam', 'welcome'],
            ['क्षम्यताम्', 'kṣamyatām', 'sorry, excuse me'], ['कृपया', 'kṛpayā', 'please'], ['आम्', 'ām', 'yes'], ['न', 'na', 'no, not'], ['पुनः मिलामः', 'punaḥ milāmaḥ', 'see you again']
          ],
          quiz: [
            { t: 'mc', q: 'Someone holds a door for you. What do you say?', o: ['धन्यवादः', 'शुभरात्रिः', 'क्षम्यताम्', 'आम्'], a: 0 },
            { t: 'mc', q: 'You bump into someone by accident. You say…', o: ['क्षम्यताम्', 'स्वागतम्', 'सुप्रभातम्', 'नमस्ते'], a: 0 },
            { t: 'build', en: 'Thank you, see you again.', a: 'धन्यवादः पुनः मिलामः', d: ['नमस्ते', 'न'] }
          ]
        },
        {
          id: 'a1-2-2', kind: 'words', title: 'Introducing yourself', sa: 'परिचयः', ia: 'paricayaḥ',
          goal: 'Ask and give names; ask how someone is.',
          teach: [
            'To be polite, Sanskrit says भवान् (bhavān) to a man and भवती (bhavatī) to a woman for “you”. They are used like “sir” and “madam” and take the <b>he / she</b> form of the verb: भवान् कथम् <b>अस्ति</b>?',
            { ex: [['भवतः नाम किम्?', 'bhavataḥ nāma kim?', 'What is your name? (to a man)'], ['भवत्याः नाम किम्?', 'bhavatyāḥ nāma kim?', 'What is your name? (to a woman)'], ['मम नाम अर्जुनः।', 'mama nāma arjunaḥ.', 'My name is Arjuna.'], ['भवान् कथम् अस्ति?', 'bhavān katham asti?', 'How are you? (to a man)'], ['भवती कथम् अस्ति?', 'bhavatī katham asti?', 'How are you? (to a woman)'], ['अहं कुशली अस्मि।', 'ahaṃ kuśalī asmi.', 'I am fine. (said by a man)'], ['अहं कुशलिनी अस्मि।', 'ahaṃ kuśalinī asmi.', 'I am fine. (said by a woman)']] },
            { tip: 'अहम् + कुशली becomes अहं कुशली: a final m before a consonant turns into the dot ं (anusvāra). You will meet this everywhere.' }
          ],
          vocab: [
            ['मम', 'mama', 'my'], ['नाम', 'nāma', 'name'], ['किम्', 'kim', 'what?'], ['भवान्', 'bhavān', 'you (polite, to a man)'], ['भवती', 'bhavatī', 'you (polite, to a woman)'],
            ['कथम्', 'katham', 'how?'], ['अहम्', 'aham', 'I'], ['कुशली', 'kuśalī', 'well, fine (man)'], ['कुशलिनी', 'kuśalinī', 'well, fine (woman)'], ['अस्मि', 'asmi', '(I) am']
          ],
          quiz: [
            { t: 'build', en: 'My name is Rama.', a: 'मम नाम रामः', d: ['अहम्', 'भवतः'] },
            { t: 'mc', q: 'How does a <b>woman</b> say “I am fine”?', o: ['अहं कुशलिनी अस्मि', 'अहं कुशली अस्मि', 'भवती कुशलिनी', 'मम नाम कुशली'], a: 0 },
            { t: 'mc', q: 'You ask a <b>woman</b> her name. You say…', o: ['भवत्याः नाम किम्?', 'भवतः नाम किम्?', 'मम नाम किम्?', 'कथम् अस्ति?'], a: 0 },
            { t: 'mc', q: 'Why is अहम् written अहं in अहं कुशली?', o: ['A final m before a consonant becomes ं', 'It is a spelling mistake', 'It makes the word plural', 'It shows politeness'], a: 0 }
          ]
        }
      ]
    },
    {
      id: 'a1-3', title: 'I, you and “to be”', sa: 'सर्वनामानि', ia: 'sarvanāmāni',
      lessons: [
        {
          id: 'a1-3-1', kind: 'words', title: 'He, she, it, this', sa: 'सः सा तत्', ia: 'saḥ sā tat',
          goal: 'Use pronouns that agree in gender.',
          teach: [
            'Sanskrit has three genders: masculine (पुंलिङ्ग), feminine (स्त्रीलिङ्ग) and neuter (नपुंसकलिङ्ग). Every noun has one, even objects, and “he / she / it” must match it.',
            { table: [['', 'Masculine', 'Feminine', 'Neuter'], ['he / she / it, that', 'सः', 'सा', 'तत्'], ['this', 'एषः', 'एषा', 'एतत्'], ['who? what?', 'कः', 'का', 'किम्']] },
            'The verb “is” can simply be left out:',
            { ex: [['एषः गजः।', 'eṣaḥ gajaḥ.', 'This is an elephant.'], ['एषा माला।', 'eṣā mālā.', 'This is a garland.'], ['एतत् फलम्।', 'etat phalam.', 'This is a fruit.'], ['सः कः?', 'saḥ kaḥ?', 'Who is he?']] },
            { tip: 'Beginner texts write words separately, as here. In classical texts सः and एषः lose their visarga before a consonant: स गजः.' }
          ],
          vocab: [
            ['सः', 'saḥ', 'he; that (m)'], ['सा', 'sā', 'she; that (f)'], ['तत्', 'tat', 'it; that (n)'], ['एषः', 'eṣaḥ', 'this (m)'], ['एषा', 'eṣā', 'this (f)'],
            ['एतत्', 'etat', 'this (n)'], ['त्वम्', 'tvam', 'you (one person)'], ['कः', 'kaḥ', 'who? (m)'], ['का', 'kā', 'who? (f)'], ['गजः', 'gajaḥ', 'elephant']
          ],
          quiz: [
            { t: 'mc', q: 'फलम् (fruit) is neuter. How do you say “This is a fruit”?', o: ['एतत् फलम्', 'एषः फलम्', 'एषा फलम्', 'सः फलम्'], a: 0 },
            { t: 'mc', q: 'माला (garland) is feminine. “This is a garland” =', o: ['एषा माला', 'एषः माला', 'एतत् माला', 'कः माला'], a: 0 },
            { t: 'mc', q: 'What gender is सा?', o: ['Feminine', 'Masculine', 'Neuter', 'All three'], a: 0 }
          ]
        },
        {
          id: 'a1-3-2', kind: 'words', title: 'The verb “to be”', sa: 'अस् धातुः', ia: 'as dhātuḥ',
          goal: 'Say I am, you are, they are.',
          teach: [
            'Sanskrit has three numbers: <b>singular</b> (one), <b>dual</b> (exactly two) and <b>plural</b> (three or more).',
            { table: [['', 'One', 'Two', 'Many'], ['he / she / it', 'सः अस्ति', 'तौ स्तः', 'ते सन्ति'], ['you', 'त्वम् असि', 'युवाम् स्थः', 'यूयम् स्थ'], ['I / we', 'अहम् अस्मि', 'आवाम् स्वः', 'वयम् स्मः']] },
            { tip: 'Indian grammar counts persons the other way round: प्रथमपुरुषः (“first person”) is he / they and उत्तमपुरुषः is I / we. This course uses the English names.' },
            { ex: [['अहं छात्रः अस्मि।', 'ahaṃ chātraḥ asmi.', 'I am a student.'], ['त्वं शिक्षकः असि।', 'tvaṃ śikṣakaḥ asi.', 'You are a teacher.'], ['ते बालकाः सन्ति।', 'te bālakāḥ santi.', 'They are boys.'], ['वयं मित्राणि स्मः।', 'vayaṃ mitrāṇi smaḥ.', 'We are friends.']] }
          ],
          vocab: [
            ['अस्मि', 'asmi', 'I am'], ['असि', 'asi', 'you are'], ['अस्ति', 'asti', 'he / she / it is'], ['स्मः', 'smaḥ', 'we are'], ['स्थ', 'stha', 'you (all) are'],
            ['सन्ति', 'santi', 'they are'], ['वयम्', 'vayam', 'we'], ['यूयम्', 'yūyam', 'you all'], ['ते', 'te', 'they (m)'], ['ताः', 'tāḥ', 'they (f)']
          ],
          quiz: [
            { t: 'mc', q: 'अहं छात्रः ___ (I am a student)', o: ['अस्मि', 'असि', 'अस्ति', 'सन्ति'], a: 0 },
            { t: 'mc', q: 'वयं मित्राणि ___ (we are friends)', o: ['स्मः', 'स्थ', 'सन्ति', 'अस्मि'], a: 0 },
            { t: 'build', en: 'You are a teacher.', a: 'त्वं शिक्षकः असि', d: ['अस्मि', 'अहम्'] },
            { t: 'build', en: 'They are boys.', a: 'ते बालकाः सन्ति', d: ['अस्ति', 'सः'] }
          ]
        }
      ]
    },
    {
      id: 'a1-4', title: 'Nouns: gender and number', sa: 'नामपदानि', ia: 'nāmapadāni',
      lessons: [
        {
          id: 'a1-4-1', kind: 'words', title: 'Masculine nouns in -a', sa: 'अकारान्तः पुंलिङ्गः', ia: 'akārāntaḥ puṃliṅgaḥ',
          goal: 'Say one, two or many of a masculine noun.',
          teach: [
            'Sanskrit nouns change their ending to show their job in the sentence. These forms are called <b>cases</b> (विभक्तिः). The first case, the nominative (प्रथमा), names the <b>subject</b>.',
            'Most masculine nouns end in -aḥ. The model word is बालक (boy):',
            { table: [['One', 'Two', 'Many'], ['बालकः', 'बालकौ', 'बालकाः'], ['bālakaḥ', 'bālakau', 'bālakāḥ']] },
            { ex: [['एकः गजः', 'ekaḥ gajaḥ', 'one elephant'], ['द्वौ गजौ', 'dvau gajau', 'two elephants'], ['बहवः गजाः', 'bahavaḥ gajāḥ', 'many elephants']] }
          ],
          vocab: [
            ['बालकः', 'bālakaḥ', 'boy'], ['छात्रः', 'chātraḥ', 'student (m)'], ['शिक्षकः', 'śikṣakaḥ', 'teacher (m)'], ['अश्वः', 'aśvaḥ', 'horse'], ['वृक्षः', 'vṛkṣaḥ', 'tree'],
            ['ग्रामः', 'grāmaḥ', 'village'], ['सूर्यः', 'sūryaḥ', 'sun'], ['चन्द्रः', 'candraḥ', 'moon'], ['खगः', 'khagaḥ', 'bird'], ['देवः', 'devaḥ', 'god']
          ],
          quiz: [
            { t: 'mc', q: 'Two horses =', o: ['अश्वौ', 'अश्वाः', 'अश्वः', 'अश्वम्'], a: 0 },
            { t: 'mc', q: 'Many trees =', o: ['वृक्षाः', 'वृक्षौ', 'वृक्षः', 'वृक्षे'], a: 0 },
            { t: 'build', en: 'The boys are students.', a: 'बालकाः छात्राः सन्ति', d: ['बालकः', 'अस्ति'] }
          ]
        },
        {
          id: 'a1-4-2', kind: 'words', title: 'Feminine nouns in -ā and -ī', sa: 'स्त्रीलिङ्गः', ia: 'strīliṅgaḥ',
          goal: 'Say one, two or many of a feminine noun.',
          teach: [
            'Most feminine nouns end in -ā or -ī.',
            { table: [['', 'One', 'Two', 'Many'], ['girl (-ā)', 'बाला', 'बाले', 'बालाः'], ['river (-ī)', 'नदी', 'नद्यौ', 'नद्यः']] },
            'Many masculine words have a feminine partner: छात्रः → छात्रा (female student), शिक्षकः → शिक्षिका (female teacher).',
            { ex: [['बाले हसतः।', 'bāle hasataḥ.', 'The two girls laugh.'], ['नद्यः तत्र सन्ति।', 'nadyaḥ tatra santi.', 'The rivers are there.']] }
          ],
          vocab: [
            ['बाला', 'bālā', 'girl'], ['छात्रा', 'chātrā', 'student (f)'], ['शिक्षिका', 'śikṣikā', 'teacher (f)'], ['माला', 'mālā', 'garland'], ['लता', 'latā', 'vine, creeper'],
            ['शाला', 'śālā', 'hall, school'], ['नौका', 'naukā', 'boat'], ['कन्या', 'kanyā', 'girl, daughter'], ['देवी', 'devī', 'goddess'], ['नदी', 'nadī', 'river']
          ],
          quiz: [
            { t: 'mc', q: 'Two girls =', o: ['बाले', 'बालाः', 'बाला', 'बालौ'], a: 0 },
            { t: 'mc', q: 'Many rivers =', o: ['नद्यः', 'नदीः', 'नद्यौ', 'नदी'], a: 0 },
            { t: 'mc', q: 'The feminine of शिक्षकः (teacher) is…', o: ['शिक्षिका', 'शिक्षका', 'शिक्षकी', 'शिक्षके'], a: 0 }
          ]
        },
        {
          id: 'a1-4-3', kind: 'words', title: 'Neuter nouns in -am', sa: 'नपुंसकलिङ्गः', ia: 'napuṃsakaliṅgaḥ',
          goal: 'Say one, two or many of a neuter noun.',
          teach: [
            'Neuter nouns in -a end in -am in the nominative. Model: फल (fruit).',
            { table: [['One', 'Two', 'Many'], ['फलम्', 'फले', 'फलानि'], ['phalam', 'phale', 'phalāni']] },
            { tip: 'When r, ṛ or ṣ comes earlier in the word, n turns into ṇ: पुष्पाणि, मित्राणि, गृहाणि, but पुस्तकानि.' }
          ],
          vocab: [
            ['फलम्', 'phalam', 'fruit'], ['जलम्', 'jalam', 'water'], ['गृहम्', 'gṛham', 'house, home'], ['पुष्पम्', 'puṣpam', 'flower'], ['वनम्', 'vanam', 'forest'],
            ['पत्रम्', 'patram', 'leaf; letter'], ['नगरम्', 'nagaram', 'city'], ['भोजनम्', 'bhojanam', 'meal, food'], ['चित्रम्', 'citram', 'picture'], ['उद्यानम्', 'udyānam', 'garden']
          ],
          quiz: [
            { t: 'mc', q: 'Many books =', o: ['पुस्तकानि', 'पुस्तकाः', 'पुस्तके', 'पुस्तकाणि'], a: 0 },
            { t: 'mc', q: 'Two fruits =', o: ['फले', 'फलौ', 'फलानि', 'फलम्'], a: 0 },
            { t: 'mc', q: 'Many flowers =', o: ['पुष्पाणि', 'पुष्पानि', 'पुष्पाः', 'पुष्पे'], a: 0, x: 'ṣ comes earlier in the word, so n becomes ṇ.' }
          ]
        }
      ]
    },
    {
      id: 'a1-5', title: 'Verbs in the present', sa: 'लट् लकारः', ia: 'laṭ lakāraḥ',
      lessons: [
        {
          id: 'a1-5-1', kind: 'words', title: 'He reads, they read', sa: 'पठति पठन्ति', ia: 'paṭhati paṭhanti',
          goal: 'Make he / she / they sentences.',
          teach: [
            'Verbs are listed by their <b>root</b> (धातुः), such as पठ् paṭh, “to read, to study”. The present tense is called लट् (laṭ).',
            { table: [['One', 'Two', 'Many'], ['पठति', 'पठतः', 'पठन्ति'], ['he / she reads', 'they two read', 'they read']] },
            { ex: [['बालकः पठति।', 'bālakaḥ paṭhati.', 'The boy reads.'], ['बालकौ पठतः।', 'bālakau paṭhataḥ.', 'The two boys read.'], ['बालाः हसन्ति।', 'bālāḥ hasanti.', 'The girls laugh.']] },
            { tip: 'Word order is free, because the endings show who does what. The usual order is subject, object, verb.' }
          ],
          vocab: [
            ['पठति', 'paṭhati', 'reads, studies'], ['गच्छति', 'gacchati', 'goes'], ['वदति', 'vadati', 'speaks, says'], ['लिखति', 'likhati', 'writes'], ['खादति', 'khādati', 'eats'],
            ['पिबति', 'pibati', 'drinks'], ['पश्यति', 'paśyati', 'sees'], ['धावति', 'dhāvati', 'runs'], ['हसति', 'hasati', 'laughs'], ['क्रीडति', 'krīḍati', 'plays']
          ],
          quiz: [
            { t: 'mc', q: 'गजौ ___ (the two elephants run)', o: ['धावतः', 'धावति', 'धावन्ति', 'धावसि'], a: 0 },
            { t: 'build', en: 'The girls laugh.', a: 'बालाः हसन्ति', d: ['हसति', 'बाला'] },
            { t: 'build', en: 'The horse runs.', a: 'अश्वः धावति', d: ['धावन्ति', 'अश्वाः'] }
          ]
        },
        {
          id: 'a1-5-2', kind: 'words', title: 'I read, you read, we read', sa: 'पुरुषाः', ia: 'puruṣāḥ',
          goal: 'Use every person of a present‑tense verb.',
          teach: [
            'The ending of the verb shows the person and number of the subject:',
            { table: [['', 'One', 'Two', 'Many'], ['he / she / they', 'पठति', 'पठतः', 'पठन्ति'], ['you', 'पठसि', 'पठथः', 'पठथ'], ['I / we', 'पठामि', 'पठावः', 'पठामः']] },
            'Every verb you know works the same way: गच्छामि (I go), वदसि (you speak), खादामः (we eat).',
            { ex: [['अहं गच्छामि।', 'ahaṃ gacchāmi.', 'I go.'], ['त्वं लिखसि।', 'tvaṃ likhasi.', 'You write.'], ['वयं क्रीडामः।', 'vayaṃ krīḍāmaḥ.', 'We play.'], ['यूयं पठथ।', 'yūyaṃ paṭhatha.', 'You all read.']] },
            { tip: 'Because the ending shows the subject, the pronoun is often dropped: गच्छामि alone means “I go”.' }
          ],
          vocab: [
            ['पठामि', 'paṭhāmi', 'I read'], ['पठामः', 'paṭhāmaḥ', 'we read'], ['पठसि', 'paṭhasi', 'you read'], ['पठथ', 'paṭhatha', 'you all read'], ['गच्छामि', 'gacchāmi', 'I go'],
            ['गच्छामः', 'gacchāmaḥ', 'we go'], ['वदामि', 'vadāmi', 'I speak'], ['लिखामि', 'likhāmi', 'I write'], ['खादामः', 'khādāmaḥ', 'we eat'], ['पिबसि', 'pibasi', 'you drink']
          ],
          quiz: [
            { t: 'mc', q: 'अहं ___ (I go)', o: ['गच्छामि', 'गच्छति', 'गच्छसि', 'गच्छामः'], a: 0 },
            { t: 'mc', q: 'यूयं ___ (you all read)', o: ['पठथ', 'पठथः', 'पठसि', 'पठन्ति'], a: 0 },
            { t: 'build', en: 'We play.', a: 'वयं क्रीडामः', d: ['क्रीडन्ति', 'अहम्'] },
            { t: 'build', en: 'You (one person) write.', a: 'त्वं लिखसि', d: ['लिखामि', 'लिखति'] }
          ]
        }
      ]
    },
    {
      id: 'a1-6', title: 'Objects', sa: 'द्वितीया विभक्तिः', ia: 'dvitīyā vibhaktiḥ',
      lessons: [
        {
          id: 'a1-6-1', kind: 'words', title: 'The accusative case', sa: 'कर्म', ia: 'karma',
          goal: 'Say what someone eats, sees or reads, and where they go.',
          teach: [
            'The <b>direct object</b> goes in the accusative (द्वितीया). It also marks the place you go <b>to</b>: ग्रामं गच्छति, “goes to the village”.',
            { table: [['', 'One', 'Two', 'Many'], ['masculine', 'बालकम्', 'बालकौ', 'बालकान्'], ['feminine', 'बालाम्', 'बाले', 'बालाः'], ['neuter', 'फलम्', 'फले', 'फलानि']] },
            { tip: 'Neuter nouns look the same as subject and as object.' },
            { ex: [['बालकः पुस्तकं पठति।', 'bālakaḥ pustakaṃ paṭhati.', 'The boy reads a book.'], ['बाला जलं पिबति।', 'bālā jalaṃ pibati.', 'The girl drinks water.'], ['अहं गजं पश्यामि।', 'ahaṃ gajaṃ paśyāmi.', 'I see an elephant.'], ['सः ग्रामं गच्छति।', 'saḥ grāmaṃ gacchati.', 'He goes to the village.'], ['छात्राः शिक्षकान् पश्यन्ति।', 'chātrāḥ śikṣakān paśyanti.', 'The students see the teachers.']] },
            { tip: 'Remember: पुस्तकम् + पठति → पुस्तकं पठति (m before a consonant becomes ं).' }
          ],
          vocab: [
            ['कन्दुकः', 'kandukaḥ', 'ball'], ['विद्यालयः', 'vidyālayaḥ', 'school'], ['आपणः', 'āpaṇaḥ', 'shop, market'], ['दुग्धम्', 'dugdham', 'milk'], ['लेखनी', 'lekhanī', 'pen'],
            ['ओदनः', 'odanaḥ', 'cooked rice'], ['मार्गः', 'mārgaḥ', 'road, path'], ['पाठः', 'pāṭhaḥ', 'lesson'], ['अन्नम्', 'annam', 'food, grain'], ['कार्यम्', 'kāryam', 'work, task']
          ],
          quiz: [
            { t: 'mc', q: 'बालकः ___ पश्यति (The boy sees an elephant)', o: ['गजम्', 'गजः', 'गजाः', 'गजेन'], a: 0 },
            { t: 'build', en: 'The boy goes to school.', a: 'बालकः विद्यालयं गच्छति', d: ['विद्यालयः', 'गच्छामि'] },
            { t: 'build', en: 'We drink milk.', a: 'वयं दुग्धं पिबामः', d: ['पिबति', 'अहम्'] },
            { t: 'build', en: 'I see the boys.', a: 'अहं बालकान् पश्यामि', d: ['बालकाः', 'पश्यति'] }
          ]
        }
      ]
    },
    {
      id: 'a1-7', title: 'Numbers and questions', sa: 'सङ्ख्याः प्रश्नाः च', ia: 'saṅkhyāḥ praśnāḥ ca',
      lessons: [
        {
          id: 'a1-7-1', kind: 'words', title: 'One to ten', sa: 'सङ्ख्याः', ia: 'saṅkhyāḥ',
          goal: 'Count to ten and read Devanagari digits.',
          teach: [
            { table: [['Digit', '१', '२', '३', '४', '५', '६', '७', '८', '९', '१०'], ['Value', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']], cap: 'Devanagari digits' },
            'One to four change with gender (एकः / एका / एकम्). When simply counting, the neuter forms below are used. From five upwards a number never changes.',
            { ex: [['पञ्च बालकाः', 'pañca bālakāḥ', 'five boys'], ['पञ्च बालाः', 'pañca bālāḥ', 'five girls'], ['पञ्च फलानि', 'pañca phalāni', 'five fruits']] }
          ],
          vocab: [
            ['एकम्', 'ekam', 'one (1)'], ['द्वे', 'dve', 'two (2)'], ['त्रीणि', 'trīṇi', 'three (3)'], ['चत्वारि', 'catvāri', 'four (4)'], ['पञ्च', 'pañca', 'five (5)'],
            ['षट्', 'ṣaṭ', 'six (6)'], ['सप्त', 'sapta', 'seven (7)'], ['अष्ट', 'aṣṭa', 'eight (8)'], ['नव', 'nava', 'nine (9)'], ['दश', 'daśa', 'ten (10)']
          ],
          quiz: [
            { t: 'mc', q: 'Which number is ७?', o: ['7', '1', '9', '4'], a: 0 },
            { t: 'mc', q: 'सप्त + त्रीणि = ?', o: ['दश', 'अष्ट', 'नव', 'षट्'], a: 0 },
            { t: 'mc', q: 'Which number is ९?', o: ['9', '6', '3', '8'], a: 0 }
          ]
        },
        {
          id: 'a1-7-2', kind: 'words', title: 'Asking questions', sa: 'प्रश्नवाचकाः', ia: 'praśnavācakāḥ',
          goal: 'Ask who, what, where, when, how and why.',
          teach: [
            'Question words usually come near the start of the sentence. The word order otherwise stays the same.',
            { ex: [['त्वं कुत्र गच्छसि?', 'tvaṃ kutra gacchasi?', 'Where are you going?'], ['अहं गृहं गच्छामि।', 'ahaṃ gṛhaṃ gacchāmi.', 'I am going home.'], ['सः कः?', 'saḥ kaḥ?', 'Who is he?'], ['किम् एतत्?', 'kim etat?', 'What is this?'], ['एतत् पुस्तकम्।', 'etat pustakam.', 'This is a book.'], ['कति फलानि सन्ति?', 'kati phalāni santi?', 'How many fruits are there?'], ['किमर्थं हससि?', 'kimarthaṃ hasasi?', 'Why are you laughing?']] }
          ],
          vocab: [
            ['कुत्र', 'kutra', 'where?'], ['कदा', 'kadā', 'when?'], ['किमर्थम्', 'kimartham', 'why?'], ['कति', 'kati', 'how many?'], ['अत्र', 'atra', 'here'],
            ['तत्र', 'tatra', 'there'], ['अपि', 'api', 'also, too'], ['च', 'ca', 'and'], ['इदानीम्', 'idānīm', 'now'], ['सर्वत्र', 'sarvatra', 'everywhere']
          ],
          quiz: [
            { t: 'build', en: 'Where is the teacher?', a: 'शिक्षकः कुत्र अस्ति', d: ['कदा', 'कः'] },
            { t: 'mc', q: 'कदा means…', o: ['when?', 'where?', 'why?', 'how many?'], a: 0 },
            { t: 'mc', q: 'Someone asks किम् एतत्? A good answer is…', o: ['एतत् पुस्तकम्।', 'अहं कुशली अस्मि।', 'सः शिक्षकः।', 'पञ्च।'], a: 0 }
          ]
        }
      ]
    }
  ]
});
