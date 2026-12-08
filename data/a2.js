/* Level A2 — Elementary. See README.md for the lesson format. */
(window.SKT = window.SKT || { levels: [] }).levels.push({
  id: 'A2', order: 2, name: 'Elementary', sa: 'द्वितीयः सोपानः', ia: 'dvitīyaḥ sopānaḥ',
  blurb: 'All seven cases, pronouns, past, future and commands, everyday vocabulary, sandhi, and your first real story and proverbs.',
  can: [
    'Use all eight case forms of -a and -ā nouns',
    'Say my / your / his / her and to me / with you',
    'Talk about yesterday and tomorrow; give commands and polite requests',
    'Describe family, body, days of the week and colours',
    'Undo common sandhi and read a short story and famous sayings'
  ],
  units: [
    {
      id: 'a2-1', title: 'The seven cases', sa: 'विभक्तयः', ia: 'vibhaktayaḥ',
      lessons: [
        {
          id: 'a2-1-1', kind: 'words', title: 'With and by: instrumental', sa: 'तृतीया', ia: 'tṛtīyā',
          goal: 'Say “with”, “by” and “by means of”.',
          teach: [
            'The instrumental (तृतीया) means <b>by, with, by means of</b>. Together with सह (saha) it means <b>together with</b>.',
            { table: [['', 'One', 'Two', 'Many'], ['masculine', 'बालकेन', 'बालकाभ्याम्', 'बालकैः'], ['feminine', 'बालया', 'बालाभ्याम्', 'बालाभिः'], ['neuter', 'फलेन', 'फलाभ्याम्', 'फलैः']] },
            { ex: [['सः यानेन गच्छति।', 'saḥ yānena gacchati.', 'He goes by vehicle.'], ['बालकः हस्तेन लिखति।', 'bālakaḥ hastena likhati.', 'The boy writes with his hand.'], ['रामः मित्रेण सह गच्छति।', 'rāmaḥ mitreṇa saha gacchati.', 'Rama goes with a friend.'], ['अहं लेखन्या लिखामि।', 'ahaṃ lekhanyā likhāmi.', 'I write with a pen.']] },
            { tip: 'The n→ṇ rule again: मित्रेण, शिक्षकेण, वृक्षेण, because r or ṣ comes earlier in the word.' }
          ],
          vocab: [
            ['सह', 'saha', 'together with (+ instrumental)'], ['हस्तः', 'hastaḥ', 'hand'], ['यानम्', 'yānam', 'vehicle'], ['रथः', 'rathaḥ', 'chariot'], ['दण्डः', 'daṇḍaḥ', 'stick'],
            ['चमसः', 'camasaḥ', 'spoon'], ['सेवकः', 'sevakaḥ', 'servant, helper'], ['विना', 'vinā', 'without'], ['चलति', 'calati', 'moves, walks'], ['आगच्छति', 'āgacchati', 'comes']
          ],
          quiz: [
            { t: 'mc', q: 'Rama goes <b>with a friend</b>: रामः ___ सह गच्छति', o: ['मित्रेण', 'मित्रम्', 'मित्रस्य', 'मित्राय'], a: 0 },
            { t: 'mc', q: 'Which is the instrumental singular of बाला?', o: ['बालया', 'बालायाः', 'बालायाम्', 'बालायै'], a: 0 },
            { t: 'build', en: 'I go with the teacher.', a: 'अहं शिक्षकेण सह गच्छामि', d: ['शिक्षकः', 'गच्छति'] }
          ]
        },
        {
          id: 'a2-1-2', kind: 'words', title: 'To and from: dative and ablative', sa: 'चतुर्थी पञ्चमी च', ia: 'caturthī pañcamī ca',
          goal: 'Say “to / for” someone and “from” somewhere.',
          teach: [
            'The <b>dative</b> (चतुर्थी) means <b>to, for</b>: the person you give something to, or the purpose of an action. The <b>ablative</b> (पञ्चमी) means <b>from</b>.',
            { table: [['', 'Dative (to)', 'Ablative (from)', 'Both, plural'], ['masculine', 'बालकाय', 'बालकात्', 'बालकेभ्यः'], ['feminine', 'बालायै', 'बालायाः', 'बालाभ्यः'], ['neuter', 'फलाय', 'फलात्', 'फलेभ्यः']], cap: 'Dual for both: बालकाभ्याम्, बालाभ्याम्, फलाभ्याम्' },
            { ex: [['माता बालकाय फलं ददाति।', 'mātā bālakāya phalaṃ dadāti.', 'Mother gives the boy a fruit.'], ['सः विद्यालयात् आगच्छति।', 'saḥ vidyālayāt āgacchati.', 'He comes from school.'], ['वृक्षात् पत्रं पतति।', 'vṛkṣāt patraṃ patati.', 'A leaf falls from the tree.'], ['छात्राः ज्ञानाय पठन्ति।', 'chātrāḥ jñānāya paṭhanti.', 'Students study for knowledge.']] }
          ],
          vocab: [
            ['ददाति', 'dadāti', 'gives'], ['यच्छति', 'yacchati', 'gives, offers'], ['पतति', 'patati', 'falls'], ['इच्छति', 'icchati', 'wants, wishes'], ['कुतः', 'kutaḥ', 'from where?'],
            ['धनम्', 'dhanam', 'money, wealth'], ['उपहारः', 'upahāraḥ', 'gift'], ['रोचते', 'rocate', 'is pleasing to (+ dative)'], ['बहिः', 'bahiḥ', 'outside'], ['दूरम्', 'dūram', 'far']
          ],
          quiz: [
            { t: 'mc', q: '“from the village” =', o: ['ग्रामात्', 'ग्रामाय', 'ग्रामम्', 'ग्रामे'], a: 0 },
            { t: 'mc', q: '“to / for the girl” =', o: ['बालायै', 'बालया', 'बालायाः', 'बालाम्'], a: 0 },
            { t: 'build', en: 'The teacher gives the student a book.', a: 'शिक्षकः छात्राय पुस्तकं ददाति', d: ['छात्रात्', 'ददामि'] },
            { t: 'mc', q: 'मह्यं फलं रोचते means…', o: ['I like fruit (fruit pleases me)', 'I eat fruit', 'I give fruit', 'I buy fruit'], a: 0, x: 'रोचते takes the person in the dative: “is pleasing to me”.' }
          ]
        },
        {
          id: 'a2-1-3', kind: 'words', title: 'Of, in, and calling: genitive, locative, vocative', sa: 'षष्ठी सप्तमी सम्बोधनम्', ia: 'ṣaṣṭhī saptamī sambodhanam',
          goal: 'Say whose something is, where it is, and call someone.',
          teach: [
            'The <b>genitive</b> (षष्ठी) means <b>of, ’s</b>. The <b>locative</b> (सप्तमी) means <b>in, on, at</b>. The <b>vocative</b> (सम्बोधनम्) is used to call someone, often after हे (“O, hey”).',
            { table: [['', 'Genitive (of)', 'Locative (in)', 'Vocative (O …!)'], ['masc. one', 'बालकस्य', 'बालके', 'हे बालक'], ['masc. many', 'बालकानाम्', 'बालकेषु', 'हे बालकाः'], ['fem. one', 'बालायाः', 'बालायाम्', 'हे बाले'], ['fem. many', 'बालानाम्', 'बालासु', 'हे बालाः'], ['neut. one', 'फलस्य', 'फले', 'हे फल']], cap: 'Dual: बालकयोः / बालयोः / फलयोः for both genitive and locative' },
            { ex: [['रामस्य गृहम्', 'rāmasya gṛham', 'Rama’s house'], ['वृक्षे खगः अस्ति।', 'vṛkṣe khagaḥ asti.', 'There is a bird in the tree.'], ['मत्स्याः समुद्रे वसन्ति।', 'matsyāḥ samudre vasanti.', 'Fish live in the ocean.'], ['नद्याः जलम्', 'nadyāḥ jalam', 'the river’s water'], ['हे बालक, त्वं कुत्र गच्छसि?', 'he bālaka, tvaṃ kutra gacchasi?', 'Hey boy, where are you going?']] }
          ],
          vocab: [
            ['वसति', 'vasati', 'lives, dwells'], ['पर्वतः', 'parvataḥ', 'mountain'], ['समुद्रः', 'samudraḥ', 'ocean'], ['आकाशः', 'ākāśaḥ', 'sky'], ['मत्स्यः', 'matsyaḥ', 'fish'],
            ['कूपः', 'kūpaḥ', 'well (for water)'], ['तडागः', 'taḍāgaḥ', 'pond'], ['आसनम्', 'āsanam', 'seat'], ['हे', 'he', 'O, hey (calling)'], ['उपरि', 'upari', 'above, on top']
          ],
          quiz: [
            { t: 'mc', q: '“in the forest” =', o: ['वने', 'वनस्य', 'वनेन', 'वनात्'], a: 0 },
            { t: 'mc', q: '“of the boys” =', o: ['बालकानाम्', 'बालकस्य', 'बालकेषु', 'बालकान्'], a: 0 },
            { t: 'build', en: 'Fish live in the ocean.', a: 'मत्स्याः समुद्रे वसन्ति', d: ['समुद्रः', 'वसति'] },
            { t: 'mc', q: 'How do you call out to a girl?', o: ['हे बाले', 'हे बाला', 'हे बालायाः', 'हे बालाम्'], a: 0 }
          ]
        },
        {
          id: 'a2-1-4', kind: 'words', title: 'The full tables', sa: 'शब्दरूपाणि', ia: 'śabdarūpāṇi',
          goal: 'See and practise all forms together.',
          teach: [
            'Here are the complete tables for the three model nouns. Learn them out loud, column by column; Sanskrit students have always learned them by chanting.',
            { table: [['Case', 'One', 'Two', 'Many'], ['प्रथमा (subject)', 'बालकः', 'बालकौ', 'बालकाः'], ['द्वितीया (object)', 'बालकम्', 'बालकौ', 'बालकान्'], ['तृतीया (by, with)', 'बालकेन', 'बालकाभ्याम्', 'बालकैः'], ['चतुर्थी (to, for)', 'बालकाय', 'बालकाभ्याम्', 'बालकेभ्यः'], ['पञ्चमी (from)', 'बालकात्', 'बालकाभ्याम्', 'बालकेभ्यः'], ['षष्ठी (of)', 'बालकस्य', 'बालकयोः', 'बालकानाम्'], ['सप्तमी (in)', 'बालके', 'बालकयोः', 'बालकेषु'], ['सम्बोधनम् (O …!)', 'हे बालक', 'हे बालकौ', 'हे बालकाः']], cap: 'बालक (boy) — masculine in -a' },
            { table: [['Case', 'One', 'Two', 'Many'], ['प्रथमा', 'बाला', 'बाले', 'बालाः'], ['द्वितीया', 'बालाम्', 'बाले', 'बालाः'], ['तृतीया', 'बालया', 'बालाभ्याम्', 'बालाभिः'], ['चतुर्थी', 'बालायै', 'बालाभ्याम्', 'बालाभ्यः'], ['पञ्चमी', 'बालायाः', 'बालाभ्याम्', 'बालाभ्यः'], ['षष्ठी', 'बालायाः', 'बालयोः', 'बालानाम्'], ['सप्तमी', 'बालायाम्', 'बालयोः', 'बालासु'], ['सम्बोधनम्', 'हे बाले', 'हे बाले', 'हे बालाः']], cap: 'बाला (girl) — feminine in -ā' },
            { table: [['Case', 'One', 'Two', 'Many'], ['प्रथमा', 'फलम्', 'फले', 'फलानि'], ['द्वितीया', 'फलम्', 'फले', 'फलानि'], ['तृतीया', 'फलेन', 'फलाभ्याम्', 'फलैः'], ['चतुर्थी', 'फलाय', 'फलाभ्याम्', 'फलेभ्यः'], ['पञ्चमी', 'फलात्', 'फलाभ्याम्', 'फलेभ्यः'], ['षष्ठी', 'फलस्य', 'फलयोः', 'फलानाम्'], ['सप्तमी', 'फले', 'फलयोः', 'फलेषु'], ['सम्बोधनम्', 'हे फल', 'हे फले', 'हे फलानि']], cap: 'फल (fruit) — neuter in -a' }
          ],
          vocab: [
            ['प्रथमा', 'prathamā', 'nominative (subject)'], ['द्वितीया', 'dvitīyā', 'accusative (object)'], ['तृतीया', 'tṛtīyā', 'instrumental (by, with)'], ['चतुर्थी', 'caturthī', 'dative (to, for)'],
            ['पञ्चमी', 'pañcamī', 'ablative (from)'], ['षष्ठी', 'ṣaṣṭhī', 'genitive (of)'], ['सप्तमी', 'saptamī', 'locative (in, on)'], ['सम्बोधनम्', 'sambodhanam', 'vocative (calling)']
          ],
          quiz: [
            { t: 'mc', q: 'बालकेषु is…', o: ['locative plural (among the boys)', 'genitive plural', 'dative plural', 'instrumental plural'], a: 0 },
            { t: 'mc', q: 'फलानाम् is…', o: ['genitive plural (of the fruits)', 'accusative plural', 'locative plural', 'nominative plural'], a: 0 },
            { t: 'mc', q: 'बालाभिः is…', o: ['instrumental plural (by / with the girls)', 'dative plural', 'ablative singular', 'locative plural'], a: 0 },
            { t: 'mc', q: 'Which two cases share the form बालायाः?', o: ['ablative and genitive singular', 'nominative and accusative', 'dative and locative', 'instrumental and dative'], a: 0 },
            { t: 'mc', q: 'Why is it वृक्षेण, not वृक्षेन?', o: ['ṣ earlier in the word turns n into ṇ', 'It is a plural', 'It is a feminine form', 'Both spellings are correct'], a: 0 }
          ]
        }
      ]
    },
    {
      id: 'a2-2', title: 'Pronouns in every case', sa: 'सर्वनामरूपाणि', ia: 'sarvanāmarūpāṇi',
      lessons: [
        {
          id: 'a2-2-1', kind: 'words', title: 'Me, mine, to you, with him', sa: 'अस्मद् युष्मद् तद्', ia: 'asmad yuṣmad tad',
          goal: 'Use the most common pronoun forms.',
          teach: [
            { table: [['Case', 'I', 'we', 'you', 'you all'], ['subject', 'अहम्', 'वयम्', 'त्वम्', 'यूयम्'], ['object', 'माम्', 'अस्मान्', 'त्वाम्', 'युष्मान्'], ['by / with', 'मया', 'अस्माभिः', 'त्वया', 'युष्माभिः'], ['to / for', 'मह्यम्', 'अस्मभ्यम्', 'तुभ्यम्', 'युष्मभ्यम्'], ['from', 'मत्', 'अस्मत्', 'त्वत्', 'युष्मत्'], ['of (my)', 'मम', 'अस्माकम्', 'तव', 'युष्माकम्'], ['in', 'मयि', 'अस्मासु', 'त्वयि', 'युष्मासु']] },
            { table: [['Case', 'he', 'she', 'they (m)'], ['subject', 'सः', 'सा', 'ते'], ['object', 'तम्', 'ताम्', 'तान्'], ['by / with', 'तेन', 'तया', 'तैः'], ['to / for', 'तस्मै', 'तस्यै', 'तेभ्यः'], ['from', 'तस्मात्', 'तस्याः', 'तेभ्यः'], ['of (his)', 'तस्य', 'तस्याः', 'तेषाम्'], ['in', 'तस्मिन्', 'तस्याम्', 'तेषु']] },
            { ex: [['मम गृहम्', 'mama gṛham', 'my house'], ['तव नाम किम्?', 'tava nāma kim?', 'What is your name? (informal)'], ['सः मह्यं पुस्तकं ददाति।', 'saḥ mahyaṃ pustakaṃ dadāti.', 'He gives me a book.'], ['त्वं मया सह आगच्छ।', 'tvaṃ mayā saha āgaccha.', 'Come with me.'], ['तस्याः माता शिक्षिका अस्ति।', 'tasyāḥ mātā śikṣikā asti.', 'Her mother is a teacher.']] }
          ],
          vocab: [
            ['माम्', 'mām', 'me (object)'], ['तव', 'tava', 'your'], ['त्वाम्', 'tvām', 'you (object)'], ['मया', 'mayā', 'by / with me'], ['त्वया', 'tvayā', 'by / with you'],
            ['मह्यम्', 'mahyam', 'to / for me'], ['तुभ्यम्', 'tubhyam', 'to / for you'], ['अस्माकम्', 'asmākam', 'our'], ['तस्य', 'tasya', 'his, its'], ['तस्याः', 'tasyāḥ', 'her'], ['तेषाम्', 'teṣām', 'their']
          ],
          quiz: [
            { t: 'build', en: 'He gives me a book.', a: 'सः मह्यं पुस्तकं ददाति', d: ['मम', 'अहम्'] },
            { t: 'mc', q: '“with me” =', o: ['मया सह', 'मम सह', 'माम् सह', 'मह्यं सह'], a: 0 },
            { t: 'mc', q: 'तव गृहं कुत्र अस्ति? means…', o: ['Where is your house?', 'Where is my house?', 'Whose house is this?', 'When will you go home?'], a: 0 },
            { t: 'mc', q: '“their teacher (m)” =', o: ['तेषां शिक्षकः', 'तस्य शिक्षकः', 'ते शिक्षकः', 'तान् शिक्षकः'], a: 0 }
          ]
        }
      ]
    },
    {
      id: 'a2-3', title: 'Past, future and commands', sa: 'लकाराः', ia: 'lakārāḥ',
      lessons: [
        {
          id: 'a2-3-1', kind: 'words', title: 'Yesterday: the past tense', sa: 'लङ् लकारः', ia: 'laṅ lakāraḥ',
          goal: 'Talk about what happened.',
          teach: [
            'The simple past (लङ्, laṅ) puts an <b>a‑</b> in front of the verb and uses shorter endings.',
            { table: [['', 'One', 'Two', 'Many'], ['he / she / they', 'अपठत्', 'अपठताम्', 'अपठन्'], ['you', 'अपठः', 'अपठतम्', 'अपठत'], ['I / we', 'अपठम्', 'अपठाव', 'अपठाम']] },
            { ex: [['ह्यः अहं ग्रामम् अगच्छम्।', 'hyaḥ ahaṃ grāmam agaccham.', 'Yesterday I went to the village.'], ['सः पत्रम् अलिखत्।', 'saḥ patram alikhat.', 'He wrote a letter.'], ['ते फलानि अखादन्।', 'te phalāni akhādan.', 'They ate the fruits.'], ['पुरा एकः राजा आसीत्।', 'purā ekaḥ rājā āsīt.', 'Long ago there was a king.']] },
            { tip: 'A verb starting with a vowel merges with the a‑: इच्छति → ऐच्छत् (he wanted).' },
            { tip: 'आसीत् (āsīt, “was, there was”) is the past of अस्ति. Stories begin with it.' }
          ],
          vocab: [
            ['अपठत्', 'apaṭhat', 'he / she read'], ['अगच्छत्', 'agacchat', 'went'], ['अवदत्', 'avadat', 'said'], ['अलिखत्', 'alikhat', 'wrote'], ['अपश्यत्', 'apaśyat', 'saw'],
            ['अखादत्', 'akhādat', 'ate'], ['अपिबत्', 'apibat', 'drank'], ['आसीत्', 'āsīt', 'was, there was'], ['ह्यः', 'hyaḥ', 'yesterday'], ['पुरा', 'purā', 'long ago']
          ],
          quiz: [
            { t: 'mc', q: 'ह्यः वयं ___ (yesterday we read)', o: ['अपठाम', 'पठामः', 'पठिष्यामः', 'अपठत्'], a: 0 },
            { t: 'build', en: 'Yesterday he saw an elephant.', a: 'ह्यः सः गजम् अपश्यत्', d: ['पश्यति', 'गजः'] },
            { t: 'mc', q: 'अहं ग्रामम् ___ (I went to the village)', o: ['अगच्छम्', 'अगच्छत्', 'गच्छामि', 'अगच्छन्'], a: 0 }
          ]
        },
        {
          id: 'a2-3-2', kind: 'words', title: 'Tomorrow: the future tense', sa: 'लृट् लकारः', ia: 'lṛṭ lakāraḥ',
          goal: 'Talk about plans.',
          teach: [
            'The simple future (लृट्, lṛṭ) adds ‑(i)ṣya‑ before the present endings. The stem sometimes changes, so learn each verb’s future.',
            { table: [['', 'One', 'Two', 'Many'], ['he / she / they', 'पठिष्यति', 'पठिष्यतः', 'पठिष्यन्ति'], ['you', 'पठिष्यसि', 'पठिष्यथः', 'पठिष्यथ'], ['I / we', 'पठिष्यामि', 'पठिष्यावः', 'पठिष्यामः']] },
            { table: [['Present', 'Future'], ['गच्छति', 'गमिष्यति'], ['पश्यति', 'द्रक्ष्यति'], ['पिबति', 'पास्यति'], ['लिखति', 'लेखिष्यति'], ['करोति (does)', 'करिष्यति'], ['अस्ति', 'भविष्यति']], cap: 'Verbs whose future stem changes' },
            { ex: [['श्वः अहं गृहं गमिष्यामि।', 'śvaḥ ahaṃ gṛhaṃ gamiṣyāmi.', 'Tomorrow I will go home.'], ['सः पुस्तकं पठिष्यति।', 'saḥ pustakaṃ paṭhiṣyati.', 'He will read the book.'], ['श्वः त्वं किं करिष्यसि?', 'śvaḥ tvaṃ kiṃ kariṣyasi?', 'What will you do tomorrow?']] }
          ],
          vocab: [
            ['पठिष्यति', 'paṭhiṣyati', 'will read'], ['गमिष्यति', 'gamiṣyati', 'will go'], ['वदिष्यति', 'vadiṣyati', 'will speak'], ['लेखिष्यति', 'lekhiṣyati', 'will write'], ['द्रक्ष्यति', 'drakṣyati', 'will see'],
            ['खादिष्यति', 'khādiṣyati', 'will eat'], ['पास्यति', 'pāsyati', 'will drink'], ['करिष्यति', 'kariṣyati', 'will do'], ['भविष्यति', 'bhaviṣyati', 'will be'], ['श्वः', 'śvaḥ', 'tomorrow']
          ],
          quiz: [
            { t: 'build', en: 'Tomorrow we will go to the city.', a: 'श्वः वयं नगरं गमिष्यामः', d: ['अगच्छाम', 'गच्छति'] },
            { t: 'mc', q: 'The future of पश्यति (sees) is…', o: ['द्रक्ष्यति', 'पश्यिष्यति', 'अपश्यत्', 'पश्यतु'], a: 0 },
            { t: 'mc', q: 'श्वः त्वं किं करिष्यसि? asks…', o: ['what you will do tomorrow', 'what you did yesterday', 'where you live', 'what your name is'], a: 0 }
          ]
        },
        {
          id: 'a2-3-3', kind: 'words', title: 'Commands and requests', sa: 'लोट् लकारः', ia: 'loṭ lakāraḥ',
          goal: 'Tell someone to do something, politely or not.',
          teach: [
            'The imperative (लोट्, loṭ) gives commands and makes wishes. To one person you just use the bare stem: पठ!, “read!”.',
            { table: [['', 'One', 'Two', 'Many'], ['let him / her / them', 'पठतु', 'पठताम्', 'पठन्तु'], ['(you) …!', 'पठ', 'पठतम्', 'पठत'], ['let me / us', 'पठानि', 'पठाव', 'पठाम']] },
            { tip: 'For a polite request use भवान् / भवती with the <b>he / she</b> form: भवान् उपविशतु, “please sit, sir”.' },
            { tip: 'मा + imperative means “don’t”: मा गच्छ, “don’t go!”' },
            { ex: [['सत्यं वद। धर्मं चर।', 'satyaṃ vada. dharmaṃ cara.', 'Speak the truth. Do what is right. (Taittirīya Upaniṣad)'], ['अत्र आगच्छ।', 'atra āgaccha.', 'Come here.'], ['भवती उपविशतु।', 'bhavatī upaviśatu.', 'Please sit, madam.'], ['सर्वे पठन्तु।', 'sarve paṭhantu.', 'Let everyone study.']] }
          ],
          vocab: [
            ['पठ', 'paṭha', 'read! study!'], ['गच्छ', 'gaccha', 'go!'], ['आगच्छ', 'āgaccha', 'come!'], ['उपविश', 'upaviśa', 'sit down!'], ['उत्तिष्ठ', 'uttiṣṭha', 'stand up!'],
            ['वद', 'vada', 'speak! say!'], ['पश्य', 'paśya', 'look!'], ['शृणु', 'śṛṇu', 'listen!'], ['उपविशतु', 'upaviśatu', 'please sit (polite)'], ['मा', 'mā', 'don’t (with a command)']
          ],
          quiz: [
            { t: 'mc', q: 'Politely ask a man to sit:', o: ['भवान् उपविशतु', 'त्वम् उपविश', 'भवान् उपविशति', 'उपविशामि'], a: 0 },
            { t: 'build', en: 'Come here!', a: 'अत्र आगच्छ', d: ['आगच्छति', 'तत्र'] },
            { t: 'mc', q: 'पठन्तु means…', o: ['let them read', 'they read', 'they will read', 'they read (past)'], a: 0 },
            { t: 'build', en: 'Don’t go!', a: 'मा गच्छ', d: ['न', 'गच्छति'] }
          ]
        }
      ]
    },
    {
      id: 'a2-4', title: 'Everyday words', sa: 'दैनिकशब्दाः', ia: 'dainikaśabdāḥ',
      lessons: [
        {
          id: 'a2-4-1', kind: 'words', title: 'Family', sa: 'कुटुम्बम्', ia: 'kuṭumbam',
          goal: 'Talk about your family.',
          teach: [
            'Words for father, mother and brother are ṛ‑stems (पितृ, मातृ, भ्रातृ). They have their own endings, so learn these forms as they come:',
            { table: [['', 'One', 'Two', 'Many', 'of (genitive)'], ['father', 'पिता', 'पितरौ', 'पितरः', 'पितुः'], ['mother', 'माता', 'मातरौ', 'मातरः', 'मातुः'], ['brother', 'भ्राता', 'भ्रातरौ', 'भ्रातरः', 'भ्रातुः']] },
            { ex: [['मम पिता शिक्षकः अस्ति।', 'mama pitā śikṣakaḥ asti.', 'My father is a teacher.'], ['मम माता वैद्या अस्ति।', 'mama mātā vaidyā asti.', 'My mother is a doctor.'], ['तस्य भगिनी पठति।', 'tasya bhaginī paṭhati.', 'His sister is studying.'], ['मातुः नाम सीता।', 'mātuḥ nāma sītā.', 'Mother’s name is Sita.']] }
          ],
          vocab: [
            ['पिता', 'pitā', 'father'], ['माता', 'mātā', 'mother'], ['भ्राता', 'bhrātā', 'brother'], ['भगिनी', 'bhaginī', 'sister'], ['पुत्रः', 'putraḥ', 'son'],
            ['पुत्री', 'putrī', 'daughter'], ['पितामहः', 'pitāmahaḥ', 'grandfather (father’s father)'], ['पितामही', 'pitāmahī', 'grandmother (father’s mother)'], ['पतिः', 'patiḥ', 'husband'], ['पत्नी', 'patnī', 'wife'], ['कुटुम्बम्', 'kuṭumbam', 'family']
          ],
          quiz: [
            { t: 'build', en: 'My father is a teacher.', a: 'मम पिता शिक्षकः अस्ति', d: ['पितुः', 'अहम्'] },
            { t: 'mc', q: '“Mother’s house” =', o: ['मातुः गृहम्', 'माता गृहम्', 'मातरः गृहम्', 'मातरम् गृहम्'], a: 0 },
            { t: 'mc', q: 'भगिनी means…', o: ['sister', 'mother', 'daughter', 'wife'], a: 0 }
          ]
        },
        {
          id: 'a2-4-2', kind: 'words', title: 'The body', sa: 'शरीरम्', ia: 'śarīram',
          goal: 'Name the parts of the body.',
          teach: [
            'Body parts are often used in the dual, because we have two of them. The dual instrumental ends in ‑ābhyām:',
            { ex: [['अहं नेत्राभ्यां पश्यामि।', 'ahaṃ netrābhyāṃ paśyāmi.', 'I see with (my two) eyes.'], ['कर्णाभ्यां शृणोमि।', 'karṇābhyāṃ śṛṇomi.', 'I hear with (my two) ears.'], ['पादाभ्यां चलामि।', 'pādābhyāṃ calāmi.', 'I walk with (my two) feet.'], ['मम शिरसि वेदना अस्ति।', 'mama śirasi vedanā asti.', 'I have a headache. (“There is pain in my head.”)']] }
          ],
          vocab: [
            ['शरीरम्', 'śarīram', 'body'], ['शिरः', 'śiraḥ', 'head'], ['मुखम्', 'mukham', 'face, mouth'], ['नेत्रम्', 'netram', 'eye'], ['कर्णः', 'karṇaḥ', 'ear'],
            ['नासिका', 'nāsikā', 'nose'], ['दन्तः', 'dantaḥ', 'tooth'], ['केशः', 'keśaḥ', 'hair'], ['पादः', 'pādaḥ', 'foot'], ['हृदयम्', 'hṛdayam', 'heart'], ['अङ्गुली', 'aṅgulī', 'finger']
          ],
          quiz: [
            { t: 'mc', q: 'अहं नेत्राभ्यां पश्यामि means…', o: ['I see with my eyes', 'I hear with my ears', 'My eyes hurt', 'I close my eyes'], a: 0 },
            { t: 'build', en: 'I walk with my feet.', a: 'पादाभ्यां चलामि', d: ['पादः', 'चलति'] },
            { t: 'mc', q: 'Which word means “ear”?', o: ['कर्णः', 'केशः', 'दन्तः', 'मुखम्'], a: 0 }
          ]
        },
        {
          id: 'a2-4-3', kind: 'words', title: 'Days and time', sa: 'समयः', ia: 'samayaḥ',
          goal: 'Name the days of the week and times of day.',
          teach: [
            'The days of the week are named after the sun, moon and planets, each followed by वासरः (day).',
            { ex: [['अद्य सोमवासरः।', 'adya somavāsaraḥ.', 'Today is Monday.'], ['श्वः कः वासरः?', 'śvaḥ kaḥ vāsaraḥ?', 'What day is tomorrow?'], ['प्रातः अहं पठामि, सायं क्रीडामि।', 'prātaḥ ahaṃ paṭhāmi, sāyaṃ krīḍāmi.', 'In the morning I study, in the evening I play.'], ['सप्ताहे सप्त दिनानि सन्ति।', 'saptāhe sapta dināni santi.', 'There are seven days in a week.']] }
          ],
          vocab: [
            ['रविवासरः', 'ravivāsaraḥ', 'Sunday'], ['सोमवासरः', 'somavāsaraḥ', 'Monday'], ['मङ्गलवासरः', 'maṅgalavāsaraḥ', 'Tuesday'], ['बुधवासरः', 'budhavāsaraḥ', 'Wednesday'],
            ['गुरुवासरः', 'guruvāsaraḥ', 'Thursday'], ['शुक्रवासरः', 'śukravāsaraḥ', 'Friday'], ['शनिवासरः', 'śanivāsaraḥ', 'Saturday'], ['अद्य', 'adya', 'today'],
            ['प्रातः', 'prātaḥ', 'in the morning'], ['सायम्', 'sāyam', 'in the evening'], ['दिनम्', 'dinam', 'day'], ['रात्रिः', 'rātriḥ', 'night'], ['सप्ताहः', 'saptāhaḥ', 'week']
          ],
          quiz: [
            { t: 'mc', q: 'If अद्य is सोमवासरः, tomorrow is…', o: ['मङ्गलवासरः', 'रविवासरः', 'बुधवासरः', 'शनिवासरः'], a: 0 },
            { t: 'build', en: 'Today is Friday.', a: 'अद्य शुक्रवासरः', d: ['श्वः', 'शनिवासरः'] },
            { t: 'mc', q: 'प्रातः means…', o: ['in the morning', 'in the evening', 'at night', 'yesterday'], a: 0 }
          ]
        },
        {
          id: 'a2-4-4', kind: 'words', title: 'Colours and describing words', sa: 'विशेषणानि', ia: 'viśeṣaṇāni',
          goal: 'Make adjectives agree with nouns.',
          teach: [
            'An adjective takes the <b>same gender, number and case</b> as its noun. Adjectives in ‑a follow बालक, बाला and फल.',
            { table: [['', 'Masculine', 'Feminine', 'Neuter'], ['one', 'श्वेतः अश्वः', 'श्वेता माला', 'श्वेतं पुष्पम्'], ['many', 'श्वेताः अश्वाः', 'श्वेताः मालाः', 'श्वेतानि पुष्पाणि']], cap: 'white horse, white garland, white flower' },
            { ex: [['हरिताः वृक्षाः', 'haritāḥ vṛkṣāḥ', 'green trees'], ['नीलः आकाशः', 'nīlaḥ ākāśaḥ', 'the blue sky'], ['रक्तानि पुष्पाणि', 'raktāni puṣpāṇi', 'red flowers'], ['सुन्दरी बाला', 'sundarī bālā', 'a beautiful girl']] },
            { tip: 'A few adjectives form the feminine with ‑ī: सुन्दरः → सुन्दरी.' }
          ],
          vocab: [
            ['श्वेत', 'śveta', 'white'], ['कृष्ण', 'kṛṣṇa', 'black, dark'], ['रक्त', 'rakta', 'red'], ['नील', 'nīla', 'blue'], ['पीत', 'pīta', 'yellow'],
            ['हरित', 'harita', 'green'], ['नूतन', 'nūtana', 'new'], ['प्राचीन', 'prācīna', 'old, ancient'], ['सुन्दर', 'sundara', 'beautiful'], ['मधुर', 'madhura', 'sweet'], ['दीर्घ', 'dīrgha', 'long']
          ],
          quiz: [
            { t: 'mc', q: '“a red flower” =', o: ['रक्तं पुष्पम्', 'रक्तः पुष्पम्', 'रक्ता पुष्पम्', 'रक्तानि पुष्पम्'], a: 0 },
            { t: 'mc', q: '“a beautiful girl” =', o: ['सुन्दरी बाला', 'सुन्दरः बाला', 'सुन्दरम् बाला', 'सुन्दराः बाला'], a: 0 },
            { t: 'build', en: 'green trees', a: 'हरिताः वृक्षाः', d: ['हरितः', 'वृक्षः'] },
            { t: 'mc', q: 'आकाशः is masculine. “the blue sky” =', o: ['नीलः आकाशः', 'नीला आकाशः', 'नीलम् आकाशः', 'नीलानि आकाशः'], a: 0 }
          ]
        }
      ]
    },
    {
      id: 'a2-5', title: 'Sandhi and reading', sa: 'सन्धिः पठनं च', ia: 'sandhiḥ paṭhanaṃ ca',
      lessons: [
        {
          id: 'a2-5-1', kind: 'words', title: 'Sounds that join: sandhi', sa: 'सन्धिः', ia: 'sandhiḥ',
          goal: 'Recognise the most common sound changes between words.',
          teach: [
            'In real texts, sounds at the edges of words change and merge. This is <b>sandhi</b> (“joining”). To read texts you must learn to undo it.',
            { table: [['Rule', 'Example', 'Result'], ['a / ā + a / ā → ā', 'विद्या + आलयः', 'विद्यालयः'], ['a + i / ī → e', 'गण + ईशः', 'गणेशः'], ['a / ā + u → o', 'सूर्य + उदयः', 'सूर्योदयः'], ['a + e → ai', 'सदा + एव', 'सदैव'], ['i + a → ya', 'इति + अत्र', 'इत्यत्र']], cap: 'Vowel sandhi' },
            { table: [['Rule', 'Example', 'Result'], ['‑aḥ + voiced consonant → ‑o', 'रामः + गच्छति', 'रामो गच्छति'], ['‑aḥ + a → ‑o ’', 'रामः + अस्ति', 'रामोऽस्ति'], ['‑m + consonant → ं', 'फलम् + खादति', 'फलं खादति']], cap: 'Consonant and visarga sandhi' },
            { tip: 'The mark ऽ (avagraha) shows where an a has disappeared: रामोऽस्ति = रामः + अस्ति.' }
          ],
          vocab: [
            ['विद्यालयः', 'vidyālayaḥ', 'school (vidyā + ālaya, “house of learning”)'], ['हिमालयः', 'himālayaḥ', 'Himalaya (hima + ālaya, “abode of snow”)'], ['सूर्योदयः', 'sūryodayaḥ', 'sunrise (sūrya + udaya)'],
            ['गणेशः', 'gaṇeśaḥ', 'Ganesha (gaṇa + īśa, “lord of the hosts”)'], ['महोत्सवः', 'mahotsavaḥ', 'great festival (mahā + utsava)'], ['सदैव', 'sadaiva', 'always (sadā + eva)'], ['इत्यत्र', 'ityatra', 'thus here (iti + atra)']
          ],
          quiz: [
            { t: 'mc', q: 'देव + इन्द्रः =', o: ['देवेन्द्रः', 'देवैन्द्रः', 'देविन्द्रः', 'देवोन्द्रः'], a: 0 },
            { t: 'mc', q: 'सूर्य + उदयः =', o: ['सूर्योदयः', 'सूर्यौदयः', 'सूर्युदयः', 'सूर्यादयः'], a: 0 },
            { t: 'mc', q: 'रामः + गच्छति =', o: ['रामो गच्छति', 'रामा गच्छति', 'रामं गच्छति', 'रामे गच्छति'], a: 0 },
            { t: 'mc', q: 'फलम् + खादति =', o: ['फलं खादति', 'फलो खादति', 'फलम्खादति', 'फले खादति'], a: 0 },
            { t: 'mc', q: 'Split हिमालयः:', o: ['हिम + आलयः', 'हि + मालयः', 'हिमा + लयः', 'हिम + लयः'], a: 0 }
          ]
        },
        {
          id: 'a2-5-2', kind: 'words', title: 'Story: the clever crow', sa: 'चतुरः काकः', ia: 'caturaḥ kākaḥ',
          goal: 'Read a complete short story.',
          teach: [
            'Read each line aloud. Tap a line to hear it, then check the meaning.',
            { ex: [
              ['एकदा एकः काकः आसीत्।', 'ekadā ekaḥ kākaḥ āsīt.', 'Once there was a crow.'],
              ['सः बहु पिपासितः आसीत्।', 'saḥ bahu pipāsitaḥ āsīt.', 'He was very thirsty.'],
              ['सः जलम् अन्विष्यति।', 'saḥ jalam anviṣyati.', 'He searches for water.'],
              ['सः एकं घटं पश्यति।', 'saḥ ekaṃ ghaṭaṃ paśyati.', 'He sees a pot.'],
              ['घटे अल्पं जलम् अस्ति।', 'ghaṭe alpaṃ jalam asti.', 'There is a little water in the pot.'],
              ['काकः पाषाणान् आनयति, घटे च क्षिपति।', 'kākaḥ pāṣāṇān ānayati, ghaṭe ca kṣipati.', 'The crow brings stones and drops them into the pot.'],
              ['जलम् उपरि आगच्छति।', 'jalam upari āgacchati.', 'The water rises up.'],
              ['काकः जलं पिबति, सन्तुष्टः च भवति।', 'kākaḥ jalaṃ pibati, santuṣṭaḥ ca bhavati.', 'The crow drinks the water and is content.'],
              ['उपायेन सर्वं सिध्यति।', 'upāyena sarvaṃ sidhyati.', 'With a clever plan, everything succeeds.']
            ] },
            { tip: 'Stories often tell past events in the present tense, as English does in “So he walks in and says…”.' }
          ],
          vocab: [
            ['एकदा', 'ekadā', 'once, one day'], ['काकः', 'kākaḥ', 'crow'], ['पिपासितः', 'pipāsitaḥ', 'thirsty'], ['अन्विष्यति', 'anviṣyati', 'searches for'], ['घटः', 'ghaṭaḥ', 'pot, jar'],
            ['अल्पम्', 'alpam', 'a little'], ['पाषाणः', 'pāṣāṇaḥ', 'stone'], ['आनयति', 'ānayati', 'brings'], ['क्षिपति', 'kṣipati', 'throws'], ['सन्तुष्टः', 'santuṣṭaḥ', 'content, satisfied'], ['उपायः', 'upāyaḥ', 'means, clever plan']
          ],
          quiz: [
            { t: 'mc', q: 'Why does the crow put stones in the pot?', o: ['To raise the water level', 'To break the pot', 'To scare other birds', 'To build a nest'], a: 0 },
            { t: 'mc', q: 'In घटे अल्पं जलम् अस्ति, घटे is which case?', o: ['locative (in the pot)', 'nominative', 'dative', 'vocative'], a: 0 },
            { t: 'mc', q: 'पिपासितः means…', o: ['thirsty', 'hungry', 'clever', 'tired'], a: 0 },
            { t: 'build', en: 'The crow drinks water.', a: 'काकः जलं पिबति', d: ['काकाः', 'पिबन्ति'] }
          ]
        },
        {
          id: 'a2-5-3', kind: 'words', title: 'Famous sayings', sa: 'सुभाषितानि', ia: 'subhāṣitāni',
          goal: 'Read and take apart well‑known Sanskrit sayings.',
          teach: [
            'Short sayings (सुभाषितानि, “well‑spoken words”) are a perfect way to practise sandhi and vocabulary.',
            { ex: [
              ['सत्यमेव जयते।', 'satyam eva jayate.', 'Truth alone triumphs. (Muṇḍaka Upaniṣad; India’s national motto)'],
              ['अहिंसा परमो धर्मः।', 'ahiṃsā paramo dharmaḥ.', 'Non‑violence is the highest duty. (Mahābhārata)'],
              ['वसुधैव कुटुम्बकम्।', 'vasudhaiva kuṭumbakam.', 'The whole world is one family. (Mahā Upaniṣad)'],
              ['विद्या ददाति विनयम्।', 'vidyā dadāti vinayam.', 'Knowledge gives humility. (Hitopadeśa)'],
              ['उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः।', 'udyamena hi sidhyanti kāryāṇi na manorathaiḥ.', 'Tasks are accomplished by effort, not by wishes. (Hitopadeśa)']
            ] },
            { table: [['Saying', 'Split', 'Rule'], ['सत्यमेव', 'सत्यम् + एव', 'm before a vowel stays m and joins'], ['परमो धर्मः', 'परमः + धर्मः', '‑aḥ before a voiced consonant → ‑o'], ['वसुधैव', 'वसुधा + एव', 'ā + e → ai']], cap: 'Undoing the sandhi' }
          ],
          vocab: [
            ['एव', 'eva', 'only, indeed'], ['जयते', 'jayate', 'wins, triumphs'], ['अहिंसा', 'ahiṃsā', 'non‑violence'], ['परमः', 'paramaḥ', 'highest, supreme'], ['वसुधा', 'vasudhā', 'the earth'],
            ['कुटुम्बकम्', 'kuṭumbakam', 'family'], ['विनयः', 'vinayaḥ', 'humility, good conduct'], ['उद्यमः', 'udyamaḥ', 'effort'], ['मनोरथः', 'manorathaḥ', 'wish, daydream'], ['हि', 'hi', 'indeed, for']
          ],
          quiz: [
            { t: 'mc', q: 'Why is it परमो धर्मः and not परमः धर्मः?', o: ['‑aḥ before a voiced consonant becomes ‑o', 'Because धर्म is feminine', 'It is a plural form', 'It is a spelling variant'], a: 0 },
            { t: 'mc', q: 'Which saying means “the whole world is one family”?', o: ['वसुधैव कुटुम्बकम्', 'सत्यमेव जयते', 'अहिंसा परमो धर्मः', 'विद्या ददाति विनयम्'], a: 0 },
            { t: 'mc', q: 'Split वसुधैव:', o: ['वसुधा + एव', 'वसु + धैव', 'वसुध + ऐव', 'वसुधा + इव'], a: 0 },
            { t: 'build', en: 'Speak the truth.', a: 'सत्यं वद', d: ['वदति', 'धर्मं'] }
          ]
        }
      ]
    }
  ]
});
