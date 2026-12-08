/* Planned levels. Each has an outline but no lessons yet.
   To build one out, move it to its own file (e.g. data/b1.js), add `units`
   in the same format as data/a1.js, and load that file in index.html. */
(function () {
  const S = (window.SKT = window.SKT || { levels: [] });
  const planned = [
    {
      id: 'B1', order: 3, name: 'Intermediate', sa: 'तृतीयः सोपानः', ia: 'tṛtīyaḥ sopānaḥ',
      blurb: 'Every common noun and verb class, participles and connected sentences, with simplified Pañcatantra stories.',
      outline: [
        'Nouns in ‑i, ‑u, ‑ṛ and consonant stems (मुनि, गुरु, पितृ, राजन्, जगत्)',
        'Ātmanepada (middle) verbs and the ten verb classes',
        'Participles: ‑ta (गतः), ‑tavat (गतवान्), ‑at (गच्छन्)',
        'Absolutives (‑tvā, ‑ya) and the infinitive (‑tum)',
        'Optative mood (पठेत्): should, would, may',
        'Relative clauses with यः … सः',
        'Reading: simplified Pañcatantra stories'
      ]
    },
    {
      id: 'B2', order: 4, name: 'Upper intermediate', short: 'Upper int.', sa: 'चतुर्थः सोपानः', ia: 'caturthaḥ sopānaḥ',
      blurb: 'Passive and causative, compounds, the full sandhi system and unsimplified prose.',
      outline: [
        'Passive voice (पठ्यते) and impersonal constructions',
        'Causatives (पाठयति) and an introduction to desideratives',
        'Compounds (समासः): tatpuruṣa, dvandva, bahuvrīhi, avyayībhāva',
        'Perfect and aorist: recognising them in texts',
        'The complete sandhi system',
        'Reading: Hitopadeśa and Rāmāyaṇa selections'
      ]
    },
    {
      id: 'C1', order: 5, name: 'Advanced', sa: 'पञ्चमः सोपानः', ia: 'pañcamaḥ sopānaḥ',
      blurb: 'Classical texts in the original: the Gītā, poetry, metre and commentaries.',
      outline: [
        'Bhagavad Gītā: selected chapters with full grammatical analysis',
        'Metre (छन्दः): anuṣṭubh, upajāti, vasantatilakā, mandākrāntā',
        'Figures of speech (अलङ्काराः)',
        'Reading commentaries (टीका) and their style',
        'Kālidāsa: Raghuvaṃśa and Meghadūta selections'
      ]
    },
    {
      id: 'C2', order: 6, name: 'Mastery', sa: 'षष्ठः सोपानः', ia: 'ṣaṣṭhaḥ sopānaḥ',
      blurb: 'Pāṇinian grammar, śāstric prose, Vedic Sanskrit and composition.',
      outline: [
        'Pāṇini’s Aṣṭādhyāyī through the Siddhānta‑kaumudī',
        'Śāstric prose: Nyāya and Vedānta texts',
        'Vedic Sanskrit and accents',
        'Ornate court poetry: Bhāravi and Māgha',
        'Composition: writing your own prose and verse'
      ]
    }
  ];
  planned.forEach(p => { if (!S.levels.some(l => l.id === p.id)) S.levels.push(p); });
})();
