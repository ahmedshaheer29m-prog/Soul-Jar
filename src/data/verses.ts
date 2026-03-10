export interface Verse {
  id: string;
  arabic: string;
  english: string;
  reference: string;
  emotions: EmotionType[];
  examples: string[];
  context: {
    before: { arabic: string; english: string; ref: string }[];
    after: { arabic: string; english: string; ref: string }[];
    tafsir: string;
  };
}

export type EmotionType = 
  | 'Happy' 
  | 'Sad' 
  | 'Thankful' 
  | 'Lonely' 
  | 'Anxious' 
  | 'Angry' 
  | 'Discouraged' 
  | 'Demotivated' 
  | 'Fearful' 
  | 'Grateful'
  | 'Weak'
  | 'Hopeless'
  | 'Insecure'
  | 'Purpose'
  | 'Jealous'
  | 'Arrogant';

export const EMOTIONS: { type: EmotionType; label: string; emoji: string; color: string }[] = [
  { type: 'Happy', label: 'Happy', emoji: '😊', color: 'bg-yellow-100' },
  { type: 'Sad', label: 'Sad', emoji: '😢', color: 'bg-blue-100' },
  { type: 'Thankful', label: 'Thankful', emoji: '🙏', color: 'bg-green-100' },
  { type: 'Lonely', label: 'Lonely', emoji: '🥺', color: 'bg-purple-100' },
  { type: 'Anxious', label: 'Anxious', emoji: '😟', color: 'bg-orange-100' },
  { type: 'Angry', label: 'Angry', emoji: '😠', color: 'bg-red-100' },
  { type: 'Discouraged', label: 'Discouraged', emoji: '😔', color: 'bg-slate-200' },
  { type: 'Demotivated', label: 'Demotivated', emoji: '💪', color: 'bg-emerald-100' },
  { type: 'Fearful', label: 'Fearful', emoji: '😨', color: 'bg-indigo-100' },
  { type: 'Grateful', label: 'Grateful', emoji: '🌟', color: 'bg-amber-100' },
  { type: 'Weak', label: 'Weak / Fragile', emoji: '😥', color: 'bg-rose-100' },
  { type: 'Hopeless', label: 'Giving Up', emoji: '🥀', color: 'bg-stone-200' },
  { type: 'Insecure', label: 'Insecure', emoji: '😟', color: 'bg-zinc-100' },
  { type: 'Purpose', label: 'No Purpose', emoji: '❓', color: 'bg-sky-100' },
  { type: 'Jealous', label: 'Jealous', emoji: '😣', color: 'bg-lime-100' },
  { type: 'Arrogant', label: 'Arrogant', emoji: '🏛️', color: 'bg-orange-200' },
];

export const VERSES: Verse[] = [
  {
    id: '3-173',
    arabic: 'الَّذِينَ قَالَ لَهُمُ النَّاسُ إِنَّ النَّاسَ قَدْ جَمَعُوا لَكُمْ فَاخْشَوْهُمْ فَزَادَهُمْ إِيمَانًا وَقَالُوا حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    english: 'Those to whom hypocrites said, "Indeed, the people have gathered against you, so fear them." But it [merely] increased them in faith, and they said, "Sufficient for us is Allah, and [He is] the best Disposer of affairs."',
    reference: 'Al-Imran 3:173',
    emotions: ['Fearful', 'Anxious', 'Discouraged', 'Weak'],
    examples: [
      'When you feel overwhelmed by a massive project at work and everyone says it\'s impossible, remember that Allah is your partner. He is sufficient for you.',
      'Facing a health scare can make the world feel small and scary. This verse reminds us that even when the news is tough, Allah\'s protection is greater than any diagnosis.',
      'If you are being judged or gossiped about in your community, don\'t let their words shrink your spirit. Allah knows your truth and He is the only guardian you truly need.',
      'When financial pressures mount and it feels like the walls are closing in, recite this. It shifts your focus from the "gathering people" to the "Sufficient Allah".',
      'When you feel physically or emotionally weak, this verse reminds you that your strength doesn\'t come from yourself, but from your reliance on the Best Disposer.',
      'In moments of social anxiety where you feel like everyone is watching and judging, remember that Allah\'s opinion is the only one that truly matters.'
    ],
    context: {
      before: [
        { arabic: 'فَانقَلَبُوا بِنِعْمَةٍ مِّنَ اللَّهِ وَفَضْلٍ لَّمْ يَمْسَسْهُمْ سُوءٌ', english: 'So they returned with favor from Allah and bounty, no harm having touched them.', ref: '3:174' }
      ],
      after: [
        { arabic: 'إِنَّمَا ذَٰلِكُمُ الشَّيْطَانُ يُخَوِّفُ أَوْلِيَاءَهُ فَلَا تَخَافُوهُمْ وَخَافُونِ إِن كُنتُم مُّؤْمِنِينَ', english: 'That is only Satan who frightens [you] of his supporters. So fear them not, but fear Me, if you are [indeed] believers.', ref: '3:175' }
      ],
      tafsir: 'This verse was revealed during the aftermath of the Battle of Uhud. It highlights the unwavering faith of the believers who, despite being threatened by a superior force, turned to Allah with total trust. It teaches us that true peace comes from acknowledging Allah as our ultimate protector.'
    }
  },
  {
    id: '2-186',
    arabic: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',
    english: 'And when My servants ask you, [O Muhammad], concerning Me - indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.',
    reference: 'Al-Baqarah 2:186',
    emotions: ['Lonely', 'Sad', 'Anxious', 'Weak'],
    examples: [
      'In the middle of a sleepless night when you feel like no one understands your pain, remember He is closer than your jugular vein.',
      'When you feel your prayers aren\'t being heard, this verse is a direct reassurance. He is near, and He is listening to every whisper.',
      'Moving to a new city where you know no one can be isolating. Use this verse to remind yourself that your best friend, Allah, is always with you.',
      'When you\'ve made a mistake and feel too ashamed to talk to anyone, turn to Him. He is near and ready to respond to your call for help.',
      'When you feel fragile and small in a big world, knowing the Creator is "Near" provides an immediate sense of safety.',
      'During moments of deep grief where words fail you, remember that He hears the silent prayers of your heart.'
    ],
    context: {
      before: [
        { arabic: 'شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ', english: 'The month of Ramadhan [is that] in which was revealed the Qur\'an...', ref: '2:185' }
      ],
      after: [
        { arabic: 'أُحِلَّ لَكُمْ لَيْلَةَ الصِّيَامِ الرَّفَثُ إِلَىٰ نِسَائِكُمْ', english: 'It has been made permissible for you the night preceding fasting to go to your wives...', ref: '2:187' }
      ],
      tafsir: 'Placed between the verses of fasting, this ayah reminds us that the purpose of all worship is to build a personal, intimate relationship with Allah. He doesn\'t need an intermediary; He is directly accessible to every soul that calls upon Him.'
    }
  },
  {
    id: '94-5',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
    english: 'For indeed, with hardship [will be] ease.',
    reference: 'Ash-Sharh 94:5',
    emotions: ['Sad', 'Discouraged', 'Demotivated', 'Hopeless'],
    examples: [
      'Struggling through a difficult exam season? The ease isn\'t just coming after; it\'s hidden within the struggle itself.',
      'Going through a painful breakup? This verse promises that the healing and ease are already being prepared for you.',
      'If you\'re working a job that drains you, remember that this period of hardship is temporary and is building the strength for your next ease.',
      'When parenting feels like an endless cycle of exhaustion, look for the small moments of ease—a child\'s smile—that Allah provides alongside the toil.',
      'When you feel like giving up on a dream, remember that the "ease" is a companion to the "hardship", not just a reward at the end.',
      'In times of chronic illness, the "ease" might be the spiritual growth and the closeness to Allah that only such a trial can bring.'
    ],
    context: {
      before: [
        { arabic: 'وَرَفَعْنَا لَكَ ذِكْرَكَ', english: 'And raised high for you your repute.', ref: '94:4' }
      ],
      after: [
        { arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', english: 'Indeed, with hardship [will be] ease.', ref: '94:6' }
      ],
      tafsir: 'Allah repeats this promise twice to emphasize its certainty. The word "Ma\'a" (with) suggests that ease is not something that follows hardship, but something that exists simultaneously with it, if we have the eyes of faith to see it.'
    }
  },
  {
    id: '2-152',
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    english: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    reference: 'Al-Baqarah 2:152',
    emotions: ['Thankful', 'Grateful', 'Happy', 'Purpose'],
    examples: [
      'When you land that dream job, don\'t just celebrate the success—remember the One who gave it to you, and He will increase your blessings.',
      'On a beautiful day when everything goes right, a simple "Alhamdulillah" connects your heart to the Divine source of that joy.',
      'Even in small victories, like finishing a workout or a good meal, remembering Allah turns a mundane act into a spiritual connection.',
      'When you feel forgotten by people, remember that by mentioning Allah, the Creator of the Universe mentions you in return.',
      'If you feel lost and without purpose, start with Dhikr. Remembering Allah is the primary purpose for which we were created.',
      'In moments of deep gratitude, expressing thanks to Allah anchors your happiness and prevents it from becoming arrogance.'
    ],
    context: {
      before: [
        { arabic: 'كَمَا أَرْسَلْنَا فِيكُمْ رَسُولًا مِّنكُمْ يَتْلُو عَلَيْكُمْ آيَاتِنَا', english: 'Just as We have sent among you a messenger from yourselves...', ref: '2:151' }
      ],
      after: [
        { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ', english: 'O you who have believed, seek help through patience and prayer...', ref: '2:153' }
      ],
      tafsir: 'This verse establishes a beautiful reciprocity. Our remembrance of Allah is a small act, but His remembrance of us is a magnificent honor. It teaches us that gratitude is the key to unlocking more of His favor.'
    }
  },
  {
    id: '2-286',
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    english: 'Allah does not charge a soul except [with that within] its capacity.',
    reference: 'Al-Baqarah 2:286',
    emotions: ['Anxious', 'Discouraged', 'Fearful', 'Weak'],
    examples: [
      'When you feel like you can\'t handle another day of stress, know that Allah has already equipped you with the strength to survive it.',
      'Facing a difficult family situation? This verse is your divine "You got this." Allah knows your limits better than you do.',
      'If you\'re feeling burnt out, remember that the burden you carry is precisely measured for your growth, not your destruction.',
      'When anxiety tells you "I can\'t do this," let this verse answer back: "My Creator says I can."',
      'When you feel fragile and close to breaking, trust that the pressure you feel is within your capacity to endure and overcome.',
      'In times of overwhelming responsibility, remember that Allah doesn\'t expect more from you than what He has given you the ability to do.'
    ],
    context: {
      before: [
        { arabic: 'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ', english: 'The Messenger has believed in what was revealed to him from his Lord...', ref: '2:285' }
      ],
      after: [
        { arabic: 'رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا', english: 'Our Lord, do not impose blame upon us if we have forgotten or erred...', ref: '2:286 (cont.)' }
      ],
      tafsir: 'This is the final verse of Surah Al-Baqarah. It is a profound mercy, assuring us that Allah is not a harsh taskmaster. He understands our human limitations and only tests us to bring out our latent strengths.'
    }
  },
  {
    id: '8-30',
    arabic: 'وَيَمْكُرُونَ وَيَمْكُرُ اللَّهُ ۖ وَاللَّهُ خَيْرُ الْمَاكِرِينَ',
    english: 'But they plan, and Allah plans. And Allah is the best of planners.',
    reference: 'Al-Anfal 8:30',
    emotions: ['Anxious', 'Fearful', 'Angry', 'Jealous'],
    examples: [
      'Did a business deal fall through at the last minute? Trust that Allah has a better plan that you can\'t see yet.',
      'When people try to sabotage your reputation, stay calm. Their plans are small compared to the Divine plan protecting you.',
      'If you didn\'t get into the university you wanted, remember that Allah might be redirecting you toward a path that is better for your soul.',
      'When life feels chaotic and out of control, find peace in knowing that the Best of Planners is in charge.',
      'If you feel jealous of someone else\'s plan working out, remember that Allah has a unique, perfect plan specifically for you.',
      'When you feel like a victim of someone\'s malice, take comfort in knowing that Allah\'s plan overrides all human schemes.'
    ],
    context: {
      before: [
        { arabic: 'وَإِذْ يَمْكُرُ بِكَ الَّذِينَ كَفَرُوا لِيُثْبِتُوكَ أَوْ يَقْتُلُوكَ أَوْ يُخْرِجُوكَ', english: 'And [remember, O Muhammad], when those who disbelieved plotted against you...', ref: '8:30' }
      ],
      after: [
        { arabic: 'وَإِذَا تُتْلَىٰ عَلَيْهِمْ آيَاتُنَا قَالُوا قَدْ سَمِعْنَا', english: 'And when Our verses are recited to them, they say, "We have heard..."', ref: '8:31' }
      ],
      tafsir: 'This verse refers to the plot of the Quraish to assassinate the Prophet ﷺ. It serves as a timeless reminder that no human scheme can succeed against the will of Allah. It encourages us to do our part but ultimately rely on His wisdom.'
    }
  },
  {
    id: '13-28',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    english: 'Unquestionably, by the remembrance of Allah hearts are assured.',
    reference: 'Ar-Ra\'d 13:28',
    emotions: ['Anxious', 'Sad', 'Lonely', 'Insecure'],
    examples: [
      'When your heart is racing with anxiety about the future, stop and say "SubhanAllah". Feel the immediate calm it brings.',
      'In the middle of a noisy, stressful day, taking five minutes for Dhikr is like giving your soul a cool drink of water.',
      'If you feel a void in your heart that worldly things can\'t fill, try filling it with the names of Allah.',
      'Remembrance isn\'t just words; it\'s the realization that He is with you, which is the ultimate cure for a restless heart.',
      'When you feel insecure about your worth, remember that your value comes from your connection to the Divine.',
      'In times of deep loneliness, the remembrance of Allah is the only company that truly satisfies the heart\'s longing.'
    ],
    context: {
      before: [
        { arabic: 'الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ', english: 'Those who have believed and whose hearts are assured by the remembrance of Allah.', ref: '13:28' }
      ],
      after: [
        { arabic: 'الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ طُوبَىٰ لَهُمْ وَحُسْنُ مَآبٍ', english: 'Those who have believed and done righteous deeds - a good state is theirs...', ref: '13:29' }
      ],
      tafsir: 'True peace (Itmi\'nan) is not the absence of trouble, but the presence of Allah in the heart. This verse teaches us that the heart was designed to find its rest only in its Creator.'
    }
  },
  {
    id: '39-53',
    arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا',
    english: 'Say, "O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins."',
    reference: 'Az-Zumar 39:53',
    emotions: ['Sad', 'Discouraged', 'Lonely', 'Hopeless'],
    examples: [
      'Feeling like you\'ve strayed too far to ever come back? This is your invitation home. His mercy is wider than your mistakes.',
      'When guilt feels like a heavy weight on your chest, remember that Allah\'s forgiveness is a fresh start waiting for you.',
      'Don\'t let Shaytan convince you that you\'re "too bad" for Allah. He calls you "My servant" even after you\'ve transgressed.',
      'Every morning is a new chance. If you fell yesterday, Allah is ready to forgive everything today if you just turn back.',
      'When you feel hopeless about your spiritual state, remember that Allah forbids despair. His mercy is the ultimate hope.',
      'If you feel isolated by your past mistakes, know that Allah is waiting with open arms to welcome you back.'
    ],
    context: {
      before: [
        { arabic: 'وَأَنِيبُوا إِلَىٰ رَبِّكُمْ وَأَسْلِمُوا لَهُ', english: 'And return [in repentance] to your Lord and submit to Him...', ref: '39:54' }
      ],
      after: [
        { arabic: 'وَاتَّبِعُوا أَحْسَنَ مَا أُنزِلَ إِلَيْكُم مِّن رَّبِّكُم', english: 'And follow the best of what was revealed to you from your Lord...', ref: '39:55' }
      ],
      tafsir: 'Often called the most hopeful verse in the Quran, it addresses those who feel they have ruined their lives. It emphasizes that no sin is too great for Allah\'s mercy, provided one turns back to Him.'
    }
  },
  {
    id: '65-3',
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    english: 'And whoever relies upon Allah - then He is sufficient for him.',
    reference: 'At-Talaq 65:3',
    emotions: ['Anxious', 'Fearful', 'Demotivated', 'Weak'],
    examples: [
      'Stressed about a job interview? Do your best, then leave the rest to Him. He is sufficient for your career path.',
      'When you\'re worried about your children\'s future, place them in Allah\'s trust. He is the best of guardians.',
      'Tawakkul isn\'t passive; it\'s active trust. It\'s doing the work and then sleeping peacefully knowing the outcome is in the best hands.',
      'If you feel unsupported by people, remember that having Allah on your side means you have everything you need.',
      'When you feel weak and unable to cope with life\'s demands, your reliance on Allah becomes your greatest strength.',
      'In moments of demotivation, remember that your effort is for Allah, and He is sufficient to reward and guide you.'
    ],
    context: {
      before: [
        { arabic: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا', english: 'And whoever fears Allah - He will make for him a way out.', ref: '65:2' }
      ],
      after: [
        { arabic: 'إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا', english: 'Indeed, Allah will accomplish His purpose. Allah has already set for everything a [decreed] extent.', ref: '65:3 (cont.)' }
      ],
      tafsir: 'Revealed in the context of difficult family situations (divorce), this verse teaches that even in the most constrained circumstances, Allah can provide a way out from where we least expect it.'
    }
  },
  {
    id: '2-155',
    arabic: 'وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ',
    english: 'And We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits, but give good tidings to the patient.',
    reference: 'Al-Baqarah 2:155',
    emotions: ['Sad', 'Fearful', 'Anxious', 'Hopeless'],
    examples: [
      'Losing a job or a source of income is a test mentioned in the Quran. The "good tidings" are for those who stay patient through it.',
      'When you lose a loved one, the pain is immense. This verse acknowledges that loss is part of the human experience, but patience brings Divine rewards.',
      'Fear of the unknown is a natural test. Use this verse to validate your feelings while aiming for the Sabr that brings peace.',
      'Every struggle you face is a "test" designed to elevate you, not to break you. Look for the good tidings hidden in the patience.',
      'When you feel hopeless about your situation, remember that the "good tidings" are promised specifically for those in your position.',
      'In times of hunger or scarcity, this verse reminds us that these are temporary trials meant to refine our character.'
    ],
    context: {
      before: [
        { arabic: 'وَلَا تَقُولُوا لِمَن يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ', english: 'And do not say about those who are killed in the way of Allah, "They are dead."', ref: '2:154' }
      ],
      after: [
        { arabic: 'الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ', english: 'Who, when disaster strikes them, say, "Indeed we belong to Allah, and indeed to Him we will return."', ref: '2:156' }
      ],
      tafsir: 'Allah pre-warns us that life will contain tests. This isn\'t to scare us, but to prepare us. The verse shifts our focus from the pain of the test to the beauty of the reward for patience.'
    }
  },
  {
    id: '4-28',
    arabic: 'يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ ۚ وَخُلِقَ الْإِنسَانُ ضَعِيفًا',
    english: 'Allah wants to lighten for you [your difficulties]; and mankind was created weak.',
    reference: 'An-Nisa 4:28',
    emotions: ['Anxious', 'Discouraged', 'Demotivated', 'Weak'],
    examples: [
      'When you feel like you\'re failing at everything, remember that Allah knows your weakness. He isn\'t looking for perfection, but for your effort.',
      'If you\'re struggling with a habit you can\'t seem to break, take comfort in knowing that Allah wants to make things easier for you, not harder.',
      'Feeling overwhelmed by religious obligations? Start small. Allah knows we were created weak and He appreciates every small step toward Him.',
      'This verse is a reminder to be kind to yourself. If the Creator of the Universe acknowledges our weakness, we should too.',
      'When you feel fragile and unable to keep up with life\'s pace, remember that Allah designed you with these limitations for a reason.',
      'In moments of discouragement, let this verse be a hug for your soul. He knows you\'re struggling and He wants to lighten your load.'
    ],
    context: {
      before: [
        { arabic: 'يُرِيدُ اللَّهُ لِيُبَيِّنَ لَكُمْ وَيَهْدِيَكُمْ سُنَنَ الَّذِينَ مِن قَبْلِكُمْ', english: 'Allah admits to make clear to you and to guide you to the good practices of those before you...', ref: '4:26' }
      ],
      after: [
        { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ', english: 'O you who have believed, do not consume one another\'s wealth unjustly...', ref: '4:29' }
      ],
      tafsir: 'This verse follows a series of laws regarding marriage and family. It reminds us that Divine laws are not meant to burden us, but to provide a framework that accommodates our inherent human weaknesses.'
    }
  },
  {
    id: '40-60',
    arabic: 'وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ',
    english: 'And your Lord says, "Call upon Me; I will respond to you."',
    reference: 'Ghafir 40:60',
    emotions: ['Lonely', 'Sad', 'Anxious', 'Grateful', 'Purpose'],
    examples: [
      'When you feel like no one is listening, remember this open invitation. Your Lord is waiting for your call.',
      'Dua is the weapon of the believer. No matter how big the problem, the Solution-Giver is just a prayer away.',
      'Don\'t think your needs are too small for Allah. He wants you to call upon Him for the big things and the tiny details of your life.',
      'Even if you don\'t see the answer immediately, trust that the "response" promised in this verse is already in motion.',
      'If you feel lost and without purpose, ask Him for guidance. He has promised to respond to your sincere call.',
      'In moments of gratitude, call upon Him to thank Him. This is also a form of response that strengthens your bond.'
    ],
    context: {
      before: [
        { arabic: 'إِنَّ الَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِي سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ', english: 'Indeed, those who disdain My worship will enter Hell [rendered] contemptible.', ref: '40:60 (cont.)' }
      ],
      after: [
        { arabic: 'اللَّهُ الَّذِي جَعَلَ لَكُمُ اللَّيْلَ لِتَسْكُنُوا فِيهِ وَالنَّهَارَ مُبْصِرًا', english: 'It is Allah who made for you the night that you may rest therein and the day giving sight.', ref: '40:61' }
      ],
      tafsir: 'Dua is described here as the essence of worship. Allah loves to be asked, and He considers it a sign of humility to call upon Him. It is a direct line of communication that is never busy.'
    }
  },
  {
    id: '31-18',
    arabic: 'وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا ۖ إِنَّ اللَّهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ',
    english: 'And do not turn your cheek [in contempt] toward people and do not walk through the earth exultantly. Indeed, Allah does not like everyone self-deluded and boastful.',
    reference: 'Luqman 31:18',
    emotions: ['Arrogant', 'Jealous', 'Purpose'],
    examples: [
      'When you feel superior to others because of your achievements, remember that everything you have is a gift from Allah.',
      'If you find yourself looking down on someone, use this verse to check your heart. Humility is the path to Allah\'s love.',
      'Social media can make us "walk exultantly" through our digital feeds. This verse reminds us to stay grounded and humble.',
      'When you feel jealous of someone else\'s status, remember that being "self-deluded and boastful" is a trap that leads away from peace.',
      'True purpose is found in serving others with humility, not in elevating oneself above them.',
      'If you\'re tempted to show off your blessings, remember that Allah loves the quiet, humble heart over the loud, boastful one.'
    ],
    context: {
      before: [
        { arabic: 'يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ', english: 'O my son, establish prayer, enjoin what is right, forbid what is wrong...', ref: '31:17' }
      ],
      after: [
        { arabic: 'وَاقْصِدْ فِي مَشْيِكَ وَاغْضُضْ مِن صَوْتِكَ', english: 'And be moderate in your pace and lower your voice...', ref: '31:19' }
      ],
      tafsir: 'Part of the wise Luqman\'s advice to his son, these verses teach us the etiquette of a believer. Humility is not just a feeling, but a way of interacting with the world and its people.'
    }
  },
  {
    id: '28-77',
    arabic: 'وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ ۖ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا',
    english: 'But seek, through that which Allah has given you, the home of the Hereafter; and [yet], do not forget your share of the world.',
    reference: 'Al-Qasas 28:77',
    emotions: ['Purpose', 'Grateful', 'Arrogant'],
    examples: [
      'Struggling to balance work and worship? This verse gives you the perfect formula: use your work to build your Jannah.',
      'When you feel guilty for enjoying life\'s blessings, remember that Allah tells you "do not forget your share of the world."',
      'If you\'re feeling lost in your career, ask yourself: how can I use this position to please Allah?',
      'Success in this world is a tool, not the end goal. Use it to build an eternal home.',
      'When you feel arrogant about your wealth, remember it was given to you as a means to seek the Hereafter.',
      'Finding purpose means aligning your worldly ambitions with your spiritual destination.'
    ],
    context: {
      before: [
        { arabic: 'إِنَّ قَارُونَ كَانَ مِن قَوْمِ مُوسَىٰ فَبَغَىٰ عَلَيْهِمْ', english: 'Indeed, Qarun was from the people of Moses, but he tyrannized them...', ref: '28:76' }
      ],
      after: [
        { arabic: 'قَالَ إِنَّمَا أُوتِيتُهُ عَلَىٰ عِلْمٍ عِندِي', english: 'He said, "I was only given it because of knowledge I have."', ref: '28:78' }
      ],
      tafsir: 'This advice was given to Qarun, who was immensely wealthy but arrogant. It teaches us the "Middle Path" of Islam: being spiritually focused without neglecting our worldly responsibilities.'
    }
  },
  {
    id: '12-87',
    arabic: 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ',
    english: 'And despair not of relief from Allah. Indeed, no one despairs of relief from Allah except the disbelieving people.',
    reference: 'Yusuf 12:87',
    emotions: ['Hopeless', 'Sad', 'Discouraged', 'Weak'],
    examples: [
      'When you\'ve been searching for a job for months and feel like giving up, remember that Allah\'s relief can come in a single moment.',
      'If you\'re struggling with a long-term illness, don\'t let despair take root. His healing is always a possibility.',
      'In a difficult marriage where you feel there\'s no way out, keep your heart open to the "relief" Allah can provide.',
      'Despair is a shadow that hides the light of faith. This verse is a command to keep looking for that light.',
      'When you feel too weak to continue your journey, remember that the relief of Allah is closer than you think.',
      'If you feel hopeless about the state of the world, remember that the ultimate relief belongs to Allah alone.'
    ],
    context: {
      before: [
        { arabic: 'يَا بَنِيَّ اذْهَبُوا فَتَحَسَّسُوا مِن يُوسُفَ وَأَخِيهِ', english: 'O my sons, go and find out about Joseph and his brother...', ref: '12:87' }
      ],
      after: [
        { arabic: 'فَلَمَّا دَخَلُوا عَلَيْهِ قَالُوا يَا أَيُّهَا الْعَزِيزُ مَسَّنَا وَأَهْلَنَا الضُّرُّ', english: 'So when they entered upon Joseph, they said, "O exalted one, adversity has touched us..."', ref: '12:88' }
      ],
      tafsir: 'Prophet Yaqub (AS) said this to his sons after years of searching for Yusuf (AS). It teaches us that even when all logic suggests hope is gone, the believer remains certain of Allah\'s relief.'
    }
  },
  {
    id: '3-139',
    arabic: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
    english: 'So do not weaken and do not grieve, and you will be superior if you are [true] believers.',
    reference: 'Al-Imran 3:139',
    emotions: ['Weak', 'Sad', 'Discouraged', 'Insecure'],
    examples: [
      'When you feel "less than" others because of your social status or income, remember that your faith is your true elevation.',
      'If you\'ve faced a setback in your studies, don\'t let it weaken your resolve. Your value isn\'t tied to a grade.',
      'In moments of insecurity about your appearance or personality, remember that being a believer makes you beautiful to Allah.',
      'Grief can be paralyzing. This verse is a gentle push to stand up and remember your high station with your Creator.',
      'When you feel physically weak or emotionally drained, find strength in the fact that your faith is your greatest asset.',
      'If you feel discouraged by the success of those who don\'t care about faith, remember that your "superiority" is eternal.'
    ],
    context: {
      before: [
        { arabic: 'هَٰذَا بَيَانٌ لِّلنَّاسِ وَهُدًى وَمَوْعِظَةٌ لِّلْمُتَّقِينَ', english: 'This [Qur\'an] is a clear statement to [all] people and a guidance...', ref: '3:138' }
      ],
      after: [
        { arabic: 'إِن يَمْسَسْكُمْ قَرْحٌ فَقَدْ مَسَّ الْقَوْمَ قَرْحٌ مِّثْلُهُ', english: 'If a wound should touch you - there has already touched the [opposing] people a wound similar to it...', ref: '3:140' }
      ],
      tafsir: 'Revealed after the loss at Uhud, this verse was meant to boost the morale of the companions. It teaches us that our worth is defined by our relationship with Allah, not by worldly wins or losses.'
    }
  },
  {
    id: '2-216',
    arabic: 'وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ ۖ وَعَسَىٰ أَن تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَّكُمْ',
    english: 'But perhaps you hate a thing and it is good for you; and perhaps you love a thing and it is bad for you.',
    reference: 'Al-Baqarah 2:216',
    emotions: ['Sad', 'Anxious', 'Discouraged', 'Jealous'],
    examples: [
      'Didn\'t get that promotion you worked so hard for? It might be a protection from a stress that would have harmed your health.',
      'If a relationship ended painfully, trust that Allah knows what you don\'t. He might be clearing space for something better.',
      'When you\'re forced to move away from your friends, remember that your new environment might hold the growth you need.',
      'We often chase things that would eventually break us. This verse is a reminder to trust the Divine filter of our lives.',
      'If you\'re jealous of someone else\'s "good fortune", remember that you don\'t know the "bad" that might be hidden within it.',
      'In moments of deep disappointment, say "Alhamdulillah" for the hidden "Khayr" (good) that you can\'t see yet.'
    ],
    context: {
      before: [
        { arabic: 'كُتِبَ عَلَيْكُمُ الْقِتَالُ وَهُوَ كُرْهٌ لَّكُمْ', english: 'Fighting has been enjoined upon you while it is hateful to you...', ref: '2:216' }
      ],
      after: [
        { arabic: 'يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ', english: 'They ask you about the sacred month - about fighting therein...', ref: '2:217' }
      ],
      tafsir: 'This verse acknowledges that human beings have limited perspective. We judge based on immediate feelings, but Allah judges based on ultimate outcomes. It is a call to surrender our preferences to His wisdom.'
    }
  },
  {
    id: '57-20',
    arabic: 'وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ',
    english: 'And what is the worldly life except the enjoyment of delusion.',
    reference: 'Al-Hadid 57:20',
    emotions: ['Arrogant', 'Jealous', 'Purpose', 'Sad'],
    examples: [
      'When you\'re obsessed with getting more likes or followers, remember that digital fame is part of the "delusion".',
      'If you feel arrogant about your new car or house, this verse brings you back to reality. It\'s all temporary.',
      'Losing a worldly possession feels less painful when you realize it was never truly yours to keep.',
      'When you feel jealous of someone\'s luxury lifestyle, remember that it\'s a fleeting enjoyment that doesn\'t define their soul.',
      'Finding purpose means looking beyond the "delusion" of this world and investing in what lasts forever.',
      'In moments of deep sadness over worldly loss, let this verse remind you that the real life is yet to come.'
    ],
    context: {
      before: [
        { arabic: 'اعْلَمُوا أَنَّمَا الْحَيَاةُ الدُّنْيَا لَعِبٌ وَلَهْوٌ وَزِينَةٌ', english: 'Know that the life of this world is but amusement and diversion...', ref: '57:20' }
      ],
      after: [
        { arabic: 'سَابِقُوا إِلَىٰ مَغْفِرَةٍ مِّن رَّبِّكُمْ وَجَنَّةٍ', english: 'Race with one another towards forgiveness from your Lord and a Garden...', ref: '57:21' }
      ],
      tafsir: 'This verse uses powerful imagery to describe the stages of life and how they can distract us. It isn\'t saying the world is evil, but that it is deceptive if we take it as our final destination.'
    }
  },
  {
    id: '4-32',
    arabic: 'وَلَا تَتَمَنَّوْا مَا فَضَّلَ اللَّهُ بِهِ بَعْضَكُمْ عَلَىٰ بَعْضٍ',
    english: 'And do not wish for that by which Allah has made some of you exceed others.',
    reference: 'An-Nisa 4:32',
    emotions: ['Jealous', 'Insecure', 'Purpose', 'Arrogant'],
    examples: [
      'When you see someone else\'s success and feel a sting of envy, remember that Allah has given you your own unique blessings.',
      'Wishing you had someone else\'s family or health? This verse is a direct command to stop and focus on your own path.',
      'Social media "envy" is a modern trap. This verse is the cure: be content with what Allah has decreed for you.',
      'If you feel insecure about your talents, remember that Allah has distributed "Fadl" (favor) in different ways to everyone.',
      'Don\'t waste your energy wishing for another life. Use it to excel in the one you have.',
      'Arrogance often comes from comparing our "exceeding" traits to others. This verse humbles us by reminding us it\'s all from Allah.'
    ],
    context: {
      before: [
        { arabic: 'وَاسْأَلُوا اللَّهَ مِن فَضْلِهِ', english: 'And ask Allah of His bounty.', ref: '4:32 (cont.)' }
      ],
      after: [
        { arabic: 'وَلِكُلٍّ جَعَلْنَا مَوَالِيَ مِمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ', english: 'And for all, We have made heirs to what is left by parents and relatives...', ref: '4:33' }
      ],
      tafsir: 'This verse was revealed when some women wished for the same inheritance and roles as men. It teaches us that equality in value doesn\'t mean identity in roles, and that we should ask Allah for our own share of His bounty.'
    }
  },
  {
    id: '18-46',
    arabic: 'الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا ۖ وَالْبَاقِيَاتُ الصَّالِحَاتُ خَيْرٌ عِندَ رَبِّكَ ثَوَابًا وَخَيْرٌ أَمَلًا',
    english: 'Wealth and children are [but] adornment of the worldly life. But the enduring good deeds are better to your Lord for reward and better for [one\'s] hope.',
    reference: 'Al-Kahf 18:46',
    emotions: ['Purpose', 'Grateful', 'Arrogant', 'Jealous'],
    examples: [
      'If you\'re feeling stressed about your finances, remember that money is just "adornment". Your prayers are your true wealth.',
      'When you feel arrogant about your family\'s status, this verse reminds you that only your good deeds will endure.',
      'Feeling jealous of someone\'s large family or inheritance? Focus on the "enduring good deeds" that you can do right now.',
      'Finding purpose means shifting your focus from what you "have" to what you "do" for the sake of Allah.',
      'In moments of deep gratitude for your children, remember to also invest in the deeds that will benefit them in the Hereafter.',
      'When worldly hopes fail you, the "enduring good deeds" are the only reliable source of hope.'
    ],
    context: {
      before: [
        { arabic: 'وَاضْرِبْ لَهُم مَّثَلَ الْحَيَاةِ الدُّنْيَا كَمَاءٍ أَنزَلْنَاهُ مِنَ السَّمَاءِ', english: 'And present to them the example of the life of this world, [its being] like rain...', ref: '18:45' }
      ],
      after: [
        { arabic: 'وَيَوْمَ نُسَيِّرُ الْجِبَالَ وَتَرَى الْأَرْضَ بَارِزَةً', english: 'And [warn of] the Day when We will remove the mountains...', ref: '18:47' }
      ],
      tafsir: 'This verse provides a clear hierarchy of values. While it acknowledges the beauty of wealth and family, it warns against making them our ultimate goal. The "enduring good deeds" (Al-Baqiyat as-Salihat) are the only things that survive death.'
    }
  },
  {
    id: '2-153',
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    english: 'O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.',
    reference: 'Al-Baqarah 2:153',
    emotions: ['Sad', 'Anxious', 'Discouraged', 'Weak'],
    examples: [
      'When you\'re feeling overwhelmed by a difficult situation, turn to your prayer mat. It\'s where your help is waiting.',
      'Patience isn\'t just waiting; it\'s waiting with a good attitude. This verse tells you how to achieve that: through Salah.',
      'If you feel too weak to handle your trials, remember that Allah\'s "with-ness" is the ultimate source of strength.',
      'In moments of deep anxiety, the physical acts of Salah can ground your soul and connect you to Divine help.',
      'When you\'re discouraged by how long a trial is lasting, remember that every moment of Sabr is a moment Allah is with you.',
      'Seeking help through prayer isn\'t a sign of weakness; it\'s a sign of the highest intelligence.'
    ],
    context: {
      before: [
        { arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', english: 'So remember Me; I will remember you...', ref: '2:152' }
      ],
      after: [
        { arabic: 'وَلَا تَقُولُوا لِمَن يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ', english: 'And do not say about those who are killed in the way of Allah, "They are dead."', ref: '2:154' }
      ],
      tafsir: 'This verse provides the two primary tools for navigating life\'s difficulties. Patience (Sabr) is the internal state, and Prayer (Salah) is the external action. Together, they invite the special company and support of Allah.'
    }
  },
  {
    id: '3-160',
    arabic: 'إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ ۖ وَإِن يَخْذُلْكُمْ فَمَن ذَا الَّذِي يَنصُرُكُم مِّن بَعْدِهِ',
    english: 'If Allah should aid you, no one can overcome you; but if He should forsake you, who is there that can aid you after Him?',
    reference: 'Al-Imran 3:160',
    emotions: ['Fearful', 'Anxious', 'Insecure', 'Weak'],
    examples: [
      'When you\'re facing a "David vs. Goliath" situation in your life, remember that the only factor that matters is Allah\'s aid.',
      'If you feel insecure about your abilities, shift your focus to earning Allah\'s support. That\'s where true victory lies.',
      'When people are working against you, don\'t fear them. Fear losing the support of the One who controls them.',
      'In moments of weakness, this verse is a powerful reminder that your strength is entirely dependent on your connection to Allah.',
      'If you feel like you\'re losing a battle, check your relationship with the One who gives victory.',
      'True confidence comes from knowing that if Allah is with you, it doesn\'t matter who is against you.'
    ],
    context: {
      before: [
        { arabic: 'فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ', english: 'And when you have decided, then rely upon Allah...', ref: '3:159' }
      ],
      after: [
        { arabic: 'وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ', english: 'And upon Allah let the believers rely.', ref: '3:160 (cont.)' }
      ],
      tafsir: 'This verse emphasizes the absolute sovereignty of Allah. It teaches us that all human efforts are secondary to Divine decree. It is a call to total reliance (Tawakkul) on the only One who can truly help.'
    }
  },
  {
    id: '25-58',
    arabic: 'وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ',
    english: 'And rely upon the Ever-Living who does not die.',
    reference: 'Al-Furqan 25:58',
    emotions: ['Lonely', 'Fearful', 'Anxious', 'Weak'],
    examples: [
      'When a loved one passes away and you feel lost, remember that the "Ever-Living" is still with you.',
      'If you\'ve been let down by people you trusted, shift your reliance to the One who will never leave you.',
      'In moments of deep loneliness, find comfort in the fact that your ultimate Guardian is eternal.',
      'When you feel weak and fragile, lean on the strength of the One who is beyond death and decay.',
      'If you\'re anxious about the future, remember that the One in charge of it is the Ever-Living.',
      'Relying on mortals will always lead to disappointment; relying on the Ever-Living leads to peace.'
    ],
    context: {
      before: [
        { arabic: 'وَمَا أَرْسَلْنَاكَ إِلَّا مُبَشِّرًا وَنَذِيرًا', english: 'And We have not sent you, [O Muhammad], except as a bringer of good tidings...', ref: '25:56' }
      ],
      after: [
        { arabic: 'وَسَبِّحْ بِحَمْدِهِ ۚ وَكَفَىٰ بِهِ بِذُنُوبِ عِبَادِهِ خَبِيرًا', english: 'And exalt [Allah] with His praise. And sufficient is He, with the sins of His servants, as Acquainted.', ref: '25:58 (cont.)' }
      ],
      tafsir: 'This verse contrasts the fleeting nature of human support with the eternal nature of Divine support. It encourages us to anchor our hearts in the only Reality that is permanent.'
    }
  },
  {
    id: '3-191',
    arabic: 'رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ',
    english: 'Our Lord, You did not create this aimlessly; exalted are You [above such a thing].',
    reference: 'Al-Imran 3:191',
    emotions: ['Purpose', 'Grateful', 'Discouraged', 'Sad'],
    examples: [
      'When you feel like your life is a series of random, meaningless events, remember that nothing Allah creates is aimless.',
      'If you\'re struggling to find your purpose, look at the perfection of the universe and know that you too have a role to play.',
      'In moments of deep sadness, find comfort in the fact that even your pain has a purpose in your spiritual growth.',
      'When you\'re discouraged by your lack of progress, remember that Allah\'s timing is perfect and purposeful.',
      'Gratitude comes from seeing the "purpose" in every blessing and every trial.',
      'A life lived with the awareness of Divine purpose is a life lived with meaning and peace.'
    ],
    context: {
      before: [
        { arabic: 'الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ', english: 'Who remember Allah while standing or sitting or [lying] on their sides...', ref: '3:191' }
      ],
      after: [
        { arabic: 'فَقِنَا عَذَابَ النَّارِ', english: 'So protect us from the punishment of the Fire.', ref: '3:191 (cont.)' }
      ],
      tafsir: 'This verse describes the "people of understanding" (Ulul-Albab) who reflect on the creation of the heavens and the earth. It teaches us that the entire universe is a sign pointing toward a purposeful Creator.'
    }
  },
  {
    id: '2-156',
    arabic: 'الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
    english: 'Who, when disaster strikes them, say, "Indeed we belong to Allah, and indeed to Him we will return."',
    reference: 'Al-Baqarah 2:156',
    emotions: ['Sad', 'Hopeless', 'Discouraged', 'Weak'],
    examples: [
      'When you lose something valuable, saying "Inna lillahi..." is a powerful way to reclaim your peace.',
      'In moments of deep grief, these words are a reminder that our loved ones—and we ourselves—are only on loan from Allah.',
      'If you\'ve faced a major setback, remember that your ultimate destination is back to your Creator.',
      'This verse is the ultimate perspective-shifter. It takes the focus off the "disaster" and puts it on the "Return".',
      'When you feel weak and unable to cope with a loss, these words anchor your soul in the Divine reality.',
      'If you feel hopeless about a situation, remember that everything in this world is temporary and returning to its Source.'
    ],
    context: {
      before: [
        { arabic: 'وَبَشِّرِ الصَّابِرِينَ', english: 'And give good tidings to the patient.', ref: '2:155' }
      ],
      after: [
        { arabic: 'أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِّن رَّبِّهِمْ وَرَحْمَةٌ', english: 'Those are the ones upon whom are blessings from their Lord and mercy...', ref: '2:157' }
      ],
      tafsir: 'This is the hallmark of a believer\'s response to trial. It is an acknowledgment of Allah\'s ownership of all things and a declaration of our ultimate journey back to Him. It is the key to receiving Divine blessings and mercy.'
    }
  },
  {
    id: '14-7',
    arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    english: 'If you are grateful, I will surely increase you [in favor].',
    reference: 'Ibrahim 14:7',
    emotions: ['Thankful', 'Grateful', 'Happy', 'Purpose'],
    examples: [
      'When you\'re feeling happy about a small blessing, say "Alhamdulillah" and watch how Allah opens more doors for you.',
      'Gratitude is the fastest way to abundance. If you want more peace, be grateful for the peace you have.',
      'In moments of deep gratitude, remember that your thanks is an investment in your future blessings.',
      'If you feel lost in your purpose, start by being grateful for the guidance you\'ve already received.',
      'When you land a new opportunity, expressing thanks to Allah ensures that the blessing will be fruitful.',
      'Gratitude shifts your mindset from "scarcity" to "abundance", which is where true happiness resides.'
    ],
    context: {
      before: [
        { arabic: 'وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', english: 'And [remember] when your Lord proclaimed, "If you are grateful..."', ref: '14:7' }
      ],
      after: [
        { arabic: 'وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ', english: 'But if you deny, indeed, My punishment is severe.', ref: '14:7 (cont.)' }
      ],
      tafsir: 'This is a divine law of reciprocity. Gratitude is not just a polite gesture; it is a spiritual state that attracts more of Allah\'s favor. It is the secret to a life of continuous growth and blessing.'
    }
  },
  {
    id: '42-30',
    arabic: 'وَمَا أَصَابَكُم مِّن مُّصِيبَةٍ فَبِمَا كَسَبَتْ أَيْدِيكُمْ وَيَعْفُو عَن كَثِيرٍ',
    english: 'And whatever strikes you of disaster - it is for what your hands have earned; but He pardons much.',
    reference: 'Ash-Shura 42:30',
    emotions: ['Sad', 'Discouraged', 'Angry', 'Weak'],
    examples: [
      'When you\'re facing the consequences of a mistake, use this verse to take accountability and turn back to Allah.',
      'If you feel angry about a trial, remember that Allah\'s pardon is far greater than His punishment.',
      'In moments of discouragement, find hope in the fact that Allah pardons so much of our shortcomings.',
      'This verse is a call to self-reflection, not self-blame. It\'s an invitation to clean our hearts and actions.',
      'When you feel weak and burdened by your past, remember that Allah is the Most Pardoning.',
      'Every trial is an opportunity to wash away our sins and return to a state of purity.'
    ],
    context: {
      before: [
        { arabic: 'وَمِنْ آيَاتِهِ الْجَوَارِ فِي الْبَحْرِ كَالْأَعْلَامِ', english: 'And of His signs are the ships in the sea, like mountains.', ref: '42:32' }
      ],
      after: [
        { arabic: 'وَيَعْلَمَ الَّذِينَ يُجَادِلُونَ فِي آيَاتِنَا مَا لَهُم مِّن مَّحِيصٍ', english: 'And those who dispute concerning Our signs may know that for them there is no place of escape.', ref: '42:35' }
      ],
      tafsir: 'This verse teaches us the connection between our actions and our circumstances. However, it is immediately followed by a reminder of Allah\'s immense pardon, showing that His mercy always outweighs His justice.'
    }
  },
  {
    id: '2-214',
    arabic: 'أَلَا إِنَّ نَصْرَ اللَّهِ قَرِيبٌ',
    english: 'Unquestionably, the help of Allah is near.',
    reference: 'Al-Baqarah 2:214',
    emotions: ['Hopeless', 'Sad', 'Discouraged', 'Weak'],
    examples: [
      'When you\'ve reached your breaking point and feel like help will never come, let this verse be your lifeline.',
      'If you\'re struggling through a long, dark night of the soul, remember that the dawn of Allah\'s help is near.',
      'In moments of deep discouragement, find strength in the certainty of this Divine promise.',
      'When you feel too weak to take another step, remember that Allah\'s aid is already on its way.',
      'If you feel hopeless about a difficult situation, repeat these words until your heart finds its rest.',
      'The "nearness" of Allah\'s help is a reality that only the heart of faith can truly perceive.'
    ],
    context: {
      before: [
        { arabic: 'أَمْ حَسِبْتُمْ أَن تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَأْتِكُم مَّثَلُ الَّذِينَ خَلَوْا مِن قَبْلِكُم', english: 'Or do you think that you will enter Paradise while such [trial] has not yet come to you...', ref: '2:214' }
      ],
      after: [
        { arabic: 'يَسْأَلُونَكَ مَاذَا يُنفِقُونَ', english: 'They ask you, [O Muhammad], what they should spend...', ref: '2:215' }
      ],
      tafsir: 'Revealed when the companions were facing extreme hardship, this verse validates their struggle while providing the ultimate reassurance. It teaches us that the greatest trials often precede the greatest victories.'
    }
  },
  {
    id: '3-159',
    arabic: 'فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ',
    english: 'And when you have decided, then rely upon Allah. Indeed, Allah loves those who rely [upon Him].',
    reference: 'Al-Imran 3:159',
    emotions: ['Anxious', 'Fearful', 'Purpose', 'Weak'],
    examples: [
      'When you\'ve done your research and made a decision, let go of the anxiety and trust Allah with the outcome.',
      'If you\'re starting a new project and feel fearful of failure, remember that Allah loves your reliance on Him.',
      'Finding purpose means making firm decisions and then leaving the results to the Best of Planners.',
      'In moments of weakness, your Tawakkul becomes your greatest source of courage and stability.',
      'Don\'t let "analysis paralysis" stop you. Make your move, then trust the One who controls all moves.',
      'Being loved by Allah is the ultimate goal; and He has promised His love to those who rely on Him.'
    ],
    context: {
      before: [
        { arabic: 'فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ', english: 'So by mercy from Allah, [O Muhammad], you were lenient with them...', ref: '3:159' }
      ],
      after: [
        { arabic: 'إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ', english: 'If Allah should aid you, no one can overcome you...', ref: '3:160' }
      ],
      tafsir: 'This verse was addressed to the Prophet ﷺ regarding consultation with his companions. It teaches us the balance between human agency (making a decision) and Divine reliance (Tawakkul).'
    }
  },
  {
    id: '6-162',
    arabic: 'قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ',
    english: 'Say, "Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds."',
    reference: 'Al-An\'am 6:162',
    emotions: ['Purpose', 'Grateful', 'Happy', 'Arrogant'],
    examples: [
      'When you\'re feeling lost in the daily grind, use this verse to re-center your life around its true purpose.',
      'If you feel arrogant about your achievements, remember that your very life is "for Allah".',
      'In moments of deep gratitude, dedicate your actions and your breath to the Lord of the worlds.',
      'Finding purpose means realizing that every act, no matter how small, can be an act of worship if done for Him.',
      'When you\'re happy and successful, anchor your joy in the fact that it\'s all part of your journey to Allah.',
      'Living for Allah is the only way to find a peace that survives the "dying" mentioned in this verse.'
    ],
    context: {
      before: [
        { arabic: 'قُلْ إِنَّنِي هَدَانِي رَبِّي إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ', english: 'Say, "Indeed, my Lord has guided me to a straight path..."', ref: '6:161' }
      ],
      after: [
        { arabic: 'لَا شَرِيكَ لَهُ ۖ وَبِذَٰلِكَ أُمِرْتُ وَأَنَا أَوَّلُ الْمُسْلِمِينَ', english: 'No partner has He. And this I have been commanded, and I am the first of the Muslims.', ref: '6:163' }
      ],
      tafsir: 'This is the ultimate declaration of monotheism (Tawhid). It teaches us that a believer\'s entire existence is integrated and directed toward a single, Divine purpose.'
    }
  },
  {
    id: '2-157',
    arabic: 'أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِّن رَّبِّهِمْ وَرَحْمَةٌ ۖ وَأُولَٰئِكَ هُمُ الْمُهْتَدُونَ',
    english: 'Those are the ones upon whom are blessings from their Lord and mercy. And it is those who are the [rightly] guided.',
    reference: 'Al-Baqarah 2:157',
    emotions: ['Sad', 'Discouraged', 'Grateful', 'Purpose'],
    examples: [
      'When you\'ve stayed patient through a trial, know that Allah\'s blessings and mercy are already descending upon you.',
      'If you\'re feeling discouraged, remember that the path of patience is the path of true guidance.',
      'In moments of deep gratitude, recognize that your ability to stay patient was itself a blessing from your Lord.',
      'Finding purpose means seeking the "Salawat" (blessings) of Allah through every difficulty you face.',
      'When you feel lost, remember that those who turn to Allah in trial are the ones who are truly guided.',
      'The reward for patience is not just relief, but a special closeness to Allah\'s mercy.'
    ],
    context: {
      before: [
        { arabic: 'الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ', english: 'Who, when disaster strikes them, say, "Indeed we belong to Allah..."', ref: '2:156' }
      ],
      after: [
        { arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ', english: 'Indeed, as-Safa and al-Marwah are among the symbols of Allah.', ref: '2:158' }
      ],
      tafsir: 'This verse describes the magnificent reward for those who respond to trials with the words "Inna lillahi...". It promises them not just mercy, but a special kind of Divine attention and guidance.'
    }
  },
  {
    id: '4-110',
    arabic: 'وَمَن يَعْمَلْ سُوءًا أَوْ يَظْلِمْ نَفْسَهُ ثُمَّ يَسْتَغْفِرِ اللَّهَ يَجِدِ اللَّهَ غَفُورًا رَّحِيمًا',
    english: 'And whoever does a wrong or wrongs himself but then seeks forgiveness of Allah will find Allah Forgiving and Merciful.',
    reference: 'An-Nisa 4:110',
    emotions: ['Sad', 'Discouraged', 'Lonely', 'Weak'],
    examples: [
      'If you\'ve made a mistake that you regret, don\'t let it define you. Turn to Allah and find His forgiveness.',
      'When you feel like you\'ve "wronged yourself" by wasting time or potential, start fresh with Istighfar.',
      'In moments of deep discouragement over your sins, remember that Allah is waiting to be Forgiving and Merciful.',
      'Seeking forgiveness is a sign of strength, not weakness. It\'s the first step toward healing your soul.',
      'If you feel lonely in your guilt, remember that Allah is closer to you than anyone else when you ask for His pardon.',
      'Every "wrong" is an opportunity to experience the "Mercy" of Allah in a deeper way.'
    ],
    context: {
      before: [
        { arabic: 'وَلَا تُجَادِلْ عَنِ الَّذِينَ يَخْتَانُونَ أَنفُسَهُمْ', english: 'And do not argue on behalf of those who deceive themselves...', ref: '4:107' }
      ],
      after: [
        { arabic: 'وَمَن يَكْسِبْ إِثْمًا فَإِنَّمَا يَكْسِبُهُ عَلَىٰ نَفْسِهِ', english: 'And whoever earns a sin only earns it against himself...', ref: '4:111' }
      ],
      tafsir: 'This verse is a wide-open door for anyone who has erred. It emphasizes that the act of seeking forgiveness (Istighfar) is immediately met with the Divine attributes of Ghafur (Forgiving) and Rahim (Merciful).'
    }
  },
  {
    id: '33-3',
    arabic: 'وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا',
    english: 'And rely upon Allah; and sufficient is Allah as Disposer of affairs.',
    reference: 'Al-Ahzab 33:3',
    emotions: ['Anxious', 'Fearful', 'Weak', 'Insecure'],
    examples: [
      'When you\'re worried about a legal matter or a complex problem, hand it over to the Best Disposer of affairs.',
      'If you feel insecure about your ability to handle a situation, remember that Allah is sufficient for you.',
      'In moments of deep anxiety, repeat "Hasbunallahu wa ni\'mal wakil" to anchor your heart in this verse.',
      'When you feel weak and unsupported, find strength in the fact that Allah is your ultimate Guardian.',
      'Don\'t try to control everything. Do your part, then let the "Wakil" (Disposer) take care of the rest.',
      'Sufficiency in Allah is the cure for every fear and every insecurity.'
    ],
    context: {
      before: [
        { arabic: 'وَاتَّبِعْ مَا يُوحَىٰ إِلَيْكَ مِن رَّبِّكَ', english: 'And follow that which is revealed to you from your Lord...', ref: '33:2' }
      ],
      after: [
        { arabic: 'مَّا جَعَلَ اللَّهُ لِرَجُلٍ مِّن قَلْبَيْنِ فِي جَوْفِهِ', english: 'Allah has not made for a man two hearts in his interior...', ref: '33:4' }
      ],
      tafsir: 'This verse was addressed to the Prophet ﷺ during a time of intense social and political pressure. It reminds us that when we have Allah as our Wakil, we don\'t need to fear any human power or circumstance.'
    }
  },
  {
    id: '6-160',
    arabic: 'مَن جَاءَ بِالْحَسَنَةِ فَلَهُ عَشْرُ أَمْثَالِهَا',
    english: 'Whoever comes [on the Day of Judgement] with a good deed will have ten times the like thereof [to his credit].',
    reference: 'Al-An\'am 6:160',
    emotions: ['Purpose', 'Grateful', 'Happy', 'Demotivated'],
    examples: [
      'When you feel like your small acts of kindness don\'t matter, remember that Allah multiplies them by ten.',
      'If you\'re demotivated to do good, let this verse be your incentive. The return on investment is massive.',
      'Finding purpose means realizing that every good word and every smile is being recorded and multiplied.',
      'In moments of deep gratitude, use your blessings to do good, knowing that Allah will increase you even more.',
      'When you\'re happy, share that joy through charity. Allah will return it to you tenfold.',
      'A life of purpose is a life of "Hasanat" (good deeds) that grow exponentially in the Divine record.'
    ],
    context: {
      before: [
        { arabic: 'هَلْ يَنظُرُونَ إِلَّا أَن تَأْتِيَهُمُ الْمَلَائِكَةُ', english: 'Do they [then] wait for anything except that the angels should come to them...', ref: '6:158' }
      ],
      after: [
        { arabic: 'وَمَن جَاءَ بِالسَّيِّئَةِ فَلَا يُجْزَىٰ إِلَّا مِثْلَهَا', english: 'And whoever comes with an evil deed will not be recompensed except the like thereof...', ref: '6:160 (cont.)' }
      ],
      tafsir: 'This verse highlights the extreme generosity of Allah. While evil is only punished once, good is rewarded at least ten times over. It is a powerful motivation for believers to constantly seek opportunities for goodness.'
    }
  },
  {
    id: '11-115',
    arabic: 'وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ',
    english: 'And be patient, for indeed, Allah does not allow to be lost the reward of those who do good.',
    reference: 'Hud 11:115',
    emotions: ['Discouraged', 'Sad', 'Demotivated', 'Weak'],
    examples: [
      'If you\'re working hard and no one seems to notice, take comfort in knowing that Allah sees and records everything.',
      'When you\'re discouraged by the lack of results, remember that your "reward" is safe with the One who never loses anything.',
      'In moments of weakness, find strength in the fact that your patience is a form of "Ihsan" (doing good).',
      'If you feel demotivated because of a setback, remember that Allah is the most appreciative of your efforts.',
      'Patience through a trial is a good deed that will never be lost or forgotten by your Creator.',
      'A life of Ihsan is a life of certainty that every struggle has a Divine reward attached to it.'
    ],
    context: {
      before: [
        { arabic: 'وَأَقِمِ الصَّلَاةَ طَرَفَيِ النَّهَارِ وَزُلَفًا مِّنَ اللَّيْلِ', english: 'And establish prayer at the two ends of the day and at the approach of the night...', ref: '11:114' }
      ],
      after: [
        { arabic: 'فَلَوْلَا كَانَ مِنَ الْقُرُونِ مِن قَبْلِكُمْ أُولُو بَقِيَّةٍ', english: 'So why were there not among the generations before you those of enduring virtue...', ref: '11:116' }
      ],
      tafsir: 'This verse connects patience with "Ihsan" (excellence/doing good). It teaches us that staying patient during trials is one of the highest forms of goodness, and that Allah\'s justice ensures no such effort goes unrewarded.'
    }
  },
  {
    id: '39-10',
    arabic: 'إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ',
    english: 'Indeed, the patient will be given their reward without account [i.e., limit].',
    reference: 'Az-Zumar 39:10',
    emotions: ['Sad', 'Discouraged', 'Hopeless', 'Weak'],
    examples: [
      'When your trial feels endless, remember that your reward is also "without limit".',
      'If you feel hopeless about your situation, look at the "blank check" Allah has promised for your patience.',
      'In moments of deep discouragement, find peace in the fact that your Sabr is earning you an immeasurable treasure.',
      'When you feel too weak to continue, remember that the reward for this very moment of struggle is beyond calculation.',
      'Patience is the only deed for which Allah hasn\'t specified a fixed reward—it\'s simply "without account".',
      'The harder the trial, the more "limitless" the reward for the one who stays patient for His sake.'
    ],
    context: {
      before: [
        { arabic: 'قُلْ يَا عِبَادِ الَّذِينَ آمَنُوا اتَّقُوا رَبَّكُمْ', english: 'Say, "O My servants who have believed, fear your Lord..."', ref: '39:10' }
      ],
      after: [
        { arabic: 'قُلْ إِنِّي أُمِرْتُ أَنْ أَعْبُدَ اللَّهَ مُخْلِصًا لَّهُ الدِّينَ', english: 'Say, [O Muhammad], "Indeed, I have been commanded to worship Allah..."', ref: '39:11' }
      ],
      tafsir: 'Most deeds have a specific multiplier (10x, 700x), but Sabr is unique. This verse teaches us that the value of patience is so high that it cannot be measured by standard accounting. It is a special mercy for those in difficulty.'
    }
  },
  {
    id: '2-25',
    arabic: 'وَبَشِّرِ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أَنَّ لَهُمْ جَنَّاتٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ',
    english: 'And give good tidings to those who believe and do righteous deeds that they will have gardens [in Paradise] beneath which rivers flow.',
    reference: 'Al-Baqarah 2:25',
    emotions: ['Happy', 'Grateful', 'Purpose', 'Hopeless'],
    examples: [
      'When you\'re feeling happy, let that joy be a preview of the eternal happiness waiting for you in Jannah.',
      'If you feel hopeless about this world, remember that your true home is a garden of peace and beauty.',
      'Finding purpose means working for the "gardens" that will never fade or be taken away.',
      'In moments of deep gratitude, thank Allah for the promise of an eternal reward for your small efforts.',
      'When you\'re successful in this world, use that success to plant more seeds for your Jannah.',
      'The "good tidings" in this verse are the ultimate cure for every worldly sorrow.'
    ],
    context: {
      before: [
        { arabic: 'فَإِن لَّمْ تَفْعَلُوا وَلَن تَفْعَلُوا فَاتَّقُوا النَّارَ', english: 'But if you do not - and you will never be able to - then fear the Fire...', ref: '2:24' }
      ],
      after: [
        { arabic: 'كُلَّمَا رُزِقُوا مِنْهَا مِن ثَمَرَةٍ رِّزْقًا قَالُوا هَٰذَا الَّذِي رُزِقْنَا مِن قَبْلُ', english: 'Whenever they are provided with a provision of fruit therefrom, they will say, "This is what we were provided with before..."', ref: '2:25 (cont.)' }
      ],
      tafsir: 'This verse provides the ultimate motivation for the believer. It contrasts the temporary nature of this world with the eternal, perfect nature of the Hereafter. It is a call to focus on the long-term goal of Jannah.'
    }
  },
  {
    id: '67-2',
    arabic: 'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا',
    english: '[He] who created death and life to test you [as to] which of you is best in deed.',
    reference: 'Al-Mulk 67:2',
    emotions: ['Purpose', 'Discouraged', 'Arrogant', 'Weak'],
    examples: [
      'When you\'re feeling lost, remember that your entire life is a "test" of your character and actions.',
      'If you feel arrogant about your success, remember that it\'s just a part of the test to see how you handle it.',
      'In moments of weakness, find strength in the fact that Allah is looking for your "best" effort, not perfection.',
      'Finding purpose means realizing that every day is a new opportunity to excel in your deeds for His sake.',
      'When you\'re discouraged by failure, remember that the "test" is about your response, not just the outcome.',
      'A life lived with the awareness of this verse is a life lived with focus, humility, and constant growth.'
    ],
    context: {
      before: [
        { arabic: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', english: 'Blessed is He in whose hand is dominion, and He is over all things competent.', ref: '67:1' }
      ],
      after: [
        { arabic: 'وَهُوَ الْعَزِيزُ الْغَفُورُ', english: 'And He is the Exalted in Might, the Forgiving.', ref: '67:2 (cont.)' }
      ],
      tafsir: 'This verse establishes the existential framework of our lives. It teaches us that life and death are not random, but purposeful stages of a Divine evaluation. The goal is "Ihsan" (excellence) in our conduct.'
    }
  },
  {
    id: '2-45',
    arabic: 'وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ',
    english: 'And seek help through patience and prayer, and indeed, it is difficult except for the humbly submissive [to Allah].',
    reference: 'Al-Baqarah 2:45',
    emotions: ['Anxious', 'Discouraged', 'Weak', 'Arrogant'],
    examples: [
      'When you find it hard to pray or be patient, ask Allah for "Khushu" (humility). It makes the difficult easy.',
      'If you\'re feeling arrogant and self-reliant, remember that true help only comes through submission to the Divine.',
      'In moments of deep anxiety, the "difficulty" of prayer is a sign that your heart needs to soften and surrender.',
      'When you feel too weak to handle your trials, seek help through the very things that feel "big" or "difficult".',
      'Patience and prayer are the anchors of the soul. If they feel heavy, it\'s because your soul is trying to carry them without Him.',
      'True strength is found in the humility of bowing down and asking for help.'
    ],
    context: {
      before: [
        { arabic: 'أَتَأْمُرُونَ النَّاسَ بِالْبِرِّ وَتَنسَوْنَ أَنفُسَكُمْ', english: 'Do you order righteousness of the people and forget yourselves...', ref: '2:44' }
      ],
      after: [
        { arabic: 'الَّذِينَ يَظُنُّونَ أَنَّهُم مُّلَاقُو رَبِّهِمْ', english: 'Who are certain that they will meet their Lord...', ref: '2:46' }
      ],
      tafsir: 'This verse repeats the command to seek help through Sabr and Salah, but adds a crucial detail: it is difficult for the arrogant heart. Humility (Khushu) is the key that unlocks the power of these two spiritual tools.'
    }
  },
  {
    id: '3-103',
    arabic: 'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا',
    english: 'And hold firmly to the rope of Allah all together and do not become divided.',
    reference: 'Al-Imran 3:103',
    emotions: ['Lonely', 'Angry', 'Purpose', 'Insecure'],
    examples: [
      'When you feel lonely and isolated, remember that you are part of a global Ummah connected by the "rope of Allah".',
      'If you\'re feeling angry at another Muslim, remember that unity is a Divine command that overrides our personal disputes.',
      'Finding purpose means working for the unity and strength of your community, not just your own success.',
      'In moments of insecurity about your identity, find strength in being part of the "best nation produced for mankind".',
      'The "rope of Allah" is the Quran and the Sunnah. Holding firmly to them is the only way to stay safe in a chaotic world.',
      'Unity is a blessing from Allah; division is a trap from Shaytan. Choose the rope.'
    ],
    context: {
      before: [
        { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ', english: 'O you who have believed, fear Allah as He should be feared...', ref: '3:102' }
      ],
      after: [
        { arabic: 'وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ كُنتُمْ أَعْدَاءً فَأَلَّفَ بَيْنَ قُلُوبِكُمْ', english: 'And remember the favor of Allah upon you - when you were enemies and He brought your hearts together...', ref: '3:103 (cont.)' }
      ],
      tafsir: 'This verse was revealed to the tribes of Aws and Khazraj who were long-time enemies before Islam. It teaches us that faith is the only force capable of truly uniting human hearts and that division is a spiritual danger.'
    }
  },
  {
    id: '16-128',
    arabic: 'إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَّالَّذِينَ هُم مُّحْسِنُونَ',
    english: 'Indeed, Allah is with those who fear Him and those who are doers of good.',
    reference: 'An-Nahl 16:128',
    emotions: ['Lonely', 'Fearful', 'Purpose', 'Weak'],
    examples: [
      'When you feel lonely, remember that Allah\'s special "with-ness" is earned through Taqwa and Ihsan.',
      'If you\'re fearful of people, focus on fearing Allah alone. His company is the ultimate protection.',
      'Finding purpose means striving to be a "Muhsin" (doer of good) in every situation, no matter how small.',
      'In moments of weakness, your commitment to doing good becomes your direct line to Divine support.',
      'Taqwa isn\'t just about rules; it\'s about being mindful of Allah\'s presence in every moment.',
      'To have the Lord of the worlds "with you" is the greatest success a human soul can achieve.'
    ],
    context: {
      before: [
        { arabic: 'وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ', english: 'And be patient, [O Muhammad], and your patience is not but through Allah...', ref: '16:127' }
      ],
      after: [
        { arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا', english: 'Exalted is He who took His Servant by night from al-Masjid al-Haram...', ref: '17:1' }
      ],
      tafsir: 'This is the final verse of Surah An-Nahl. It summarizes the path to Divine support: Taqwa (mindfulness/fear of Allah) and Ihsan (excellence in deeds). It is a promise of companionship for those who strive for spiritual quality.'
    }
  },
  {
    id: '2-154',
    arabic: 'وَلَا تَقُولُوا لِمَن يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ ۚ بَلْ أَحْيَاءٌ وَلَٰكِن لَّا تَشْعُرُونَ',
    english: 'And do not say about those who are killed in the way of Allah, "They are dead." Rather, they are alive, but you perceive [it] not.',
    reference: 'Al-Baqarah 2:154',
    emotions: ['Sad', 'Hopeless', 'Discouraged', 'Weak'],
    examples: [
      'When you lose a loved one who lived a life of faith, find comfort in the fact that they are "alive" in a way we can\'t understand.',
      'If you feel hopeless about the sacrifices you\'ve made, remember that nothing given for Allah is ever truly "dead" or lost.',
      'In moments of deep grief, this verse is a window into the unseen reality of the Hereafter.',
      'When you feel weak and discouraged by the trials of this world, remember the eternal life waiting for the righteous.',
      'Death is not the end, but a transition. This verse humbles our limited perception of reality.',
      'Sacrifice for the sake of Allah is the ultimate investment in a life that never ends.'
    ],
    context: {
      before: [
        { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ', english: 'O you who have believed, seek help through patience and prayer...', ref: '2:153' }
      ],
      after: [
        { arabic: 'وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ', english: 'And We will surely test you with something of fear and hunger...', ref: '2:155' }
      ],
      tafsir: 'Revealed after the Battle of Badr, this verse corrected the common perception of death. It teaches us that those who sacrifice for Allah enter a state of "Barzakh" (intermediate life) that is full of honor and provision.'
    }
  },
  {
    id: '4-34',
    arabic: 'فَالصَّالِحَاتُ قَانِتَاتٌ حَافِظَاتٌ لِّلْغَيْبِ بِمَا حَفِظَ اللَّهُ',
    english: 'So righteous women are devoutly obedient, guarding in [the husband\'s] absence what Allah would have them guard.',
    reference: 'An-Nisa 4:34',
    emotions: ['Purpose', 'Grateful', 'Insecure', 'Arrogant'],
    examples: [
      'Finding purpose as a woman means seeking the pleasure of Allah through devotion and integrity in your private life.',
      'When you feel insecure about your role, remember that Allah has given you a high station of "guarding" what is sacred.',
      'If you feel arrogant about your independence, remember that true strength lies in "Qunut" (devout obedience) to Allah.',
      'In moments of gratitude for your family, strive to be the "Salihat" (righteous) who anchors the home in faith.',
      'Integrity is what you do when no one is watching. This verse is a call to that higher level of character.',
      'A righteous woman is a pillar of the Ummah, and her "guarding" is a Divine trust.'
    ],
    context: {
      before: [
        { arabic: 'الرِّجَالُ قَوَّامُونَ عَلَى النِّسَاءِ بِمَا فَضَّلَ اللَّهُ بَعْضَهُمْ عَلَىٰ بَعْضٍ', english: 'Men are in charge of women by [right of] what Allah has given one over the other...', ref: '4:34' }
      ],
      after: [
        { arabic: 'وَاللَّاتِي تَخَافُونَ نُشُوزَهُنَّ فَعِظُوهُنَّ', english: 'But those [wives] from whom you fear arrogance - [first] advise them...', ref: '4:34 (cont.)' }
      ],
      tafsir: 'This verse defines the qualities of a righteous woman within the framework of a Muslim family. It emphasizes devotion to Allah and the preservation of the sanctity of the home as key spiritual goals.'
    }
  },
  {
    id: '2-197',
    arabic: 'وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ',
    english: 'And take provisions, but indeed, the best provision is fear of Allah [Taqwa].',
    reference: 'Al-Baqarah 2:197',
    emotions: ['Purpose', 'Anxious', 'Insecure', 'Arrogant'],
    examples: [
      'When you\'re anxious about your future, remember that your "Taqwa" is the only provision that truly matters.',
      'If you feel insecure about your worldly status, focus on building your "Taqwa". It is the ultimate equalizer.',
      'Finding purpose means realizing that every experience is an opportunity to pack your "bags" for the Hereafter with Taqwa.',
      'When you feel arrogant about your wealth or knowledge, remember that without Taqwa, they are empty provisions.',
      'Taqwa is the "best provision" because it guides you in this world and saves you in the next.',
      'A life lived with Taqwa is a life that is always prepared, no matter what happens.'
    ],
    context: {
      before: [
        { arabic: 'الْحَجُّ أَشْهُرٌ مَّعْلُومَاتٌ', english: 'Hajj is [during] well-known months...', ref: '2:197' }
      ],
      after: [
        { arabic: 'وَاتَّقُونِ يَا أُولِي الْأَلْبَابِ', english: 'And fear Me, O you of understanding.', ref: '2:197 (cont.)' }
      ],
      tafsir: 'Revealed regarding people who would go for Hajj without enough food or money, this verse teaches that while physical preparation is necessary, spiritual preparation (Taqwa) is the ultimate necessity for any journey, especially the journey of life.'
    }
  },
  {
    id: '3-185',
    arabic: 'كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ',
    english: 'Every soul will taste death, and you will only be given your [full] compensation on the Day of Resurrection.',
    reference: 'Al-Imran 3:185',
    emotions: ['Sad', 'Discouraged', 'Arrogant', 'Purpose'],
    examples: [
      'When you\'re feeling discouraged by the lack of justice in this world, remember that the "full compensation" is coming.',
      'If you feel arrogant about your power, remember that you too will "taste death" and stand before your Creator.',
      'In moments of deep sadness over a loss, find comfort in the fact that death is a door to our true reward.',
      'Finding purpose means working for the Day when every small deed will be fully compensated by the Most Just.',
      'Don\'t let worldly success or failure distract you. The "full" account is yet to be settled.',
      'Death is the ultimate reality check that keeps our hearts focused on what truly matters.'
    ],
    context: {
      before: [
        { arabic: 'لَّقَدْ سَمِعَ اللَّهُ قَوْلَ الَّذِينَ قَالُوا إِنَّ اللَّهَ فَقِيرٌ', english: 'Allah has certainly heard the statement of those who said, "Indeed, Allah is poor..."', ref: '3:181' }
      ],
      after: [
        { arabic: 'فَمَن زُحْزِحَ عَنِ النَّارِ وَأُدْخِلَ الْجَنَّةَ فَقَدْ فَازَ', english: 'So he who is drawn away from the Fire and admitted to Paradise has attained [his desire].', ref: '3:185 (cont.)' }
      ],
      tafsir: 'This verse provides a sobering but necessary perspective. It teaches us that this world is not the place of final settlement. True success is not measured by what we have here, but by our state when we meet Allah.'
    }
  },
  {
    id: '4-1',
    arabic: 'يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ',
    english: 'O mankind, fear your Lord, who created you from one soul.',
    reference: 'An-Nisa 4:1',
    emotions: ['Lonely', 'Angry', 'Insecure', 'Arrogant'],
    examples: [
      'When you feel lonely, remember that you are part of a massive human family created from a single soul.',
      'If you\'re feeling arrogant about your race or lineage, this verse humbles you: we all have the same origin.',
      'In moments of anger toward another person, remember that they are your brother or sister in humanity.',
      'If you feel insecure about your place in the world, find strength in the fact that you were intentionally created by your Lord.',
      'Taqwa (fear of Allah) is the foundation of all healthy relationships, starting with the awareness of our shared origin.',
      'Unity is not just a goal; it\'s a return to our original state of being "one soul".'
    ],
    context: {
      before: [
        { arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', english: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.', ref: '4:0' }
      ],
      after: [
        { arabic: 'وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ', english: 'And fear Allah, through whom you ask one another, and the wombs...', ref: '4:1 (cont.)' }
      ],
      tafsir: 'The opening verse of Surah An-Nisa establishes the principle of human equality and the importance of family ties (Arham). It teaches us that our relationship with Allah is the basis for our relationship with others.'
    }
  },
  {
    id: '2-185',
    arabic: 'يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ',
    english: 'Allah intends for you ease and does not intend for you hardship.',
    reference: 'Al-Baqarah 2:185',
    emotions: ['Anxious', 'Discouraged', 'Weak', 'Fearful'],
    examples: [
      'When you feel overwhelmed by religious rules, remember that Allah\'s intention is always "ease".',
      'If you\'re struggling with a difficult trial, trust that the "hardship" is not the end goal, but a means to a greater ease.',
      'In moments of deep anxiety, let this verse be a reminder of Allah\'s kindness and mercy toward you.',
      'When you feel too weak to handle your responsibilities, remember that Allah doesn\'t want to break you.',
      'Religion is meant to be a source of comfort, not a source of stress. Look for the "ease" in your practice.',
      'Allah\'s will is for your success and well-being, both in this world and the next.'
    ],
    context: {
      before: [
        { arabic: 'شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ', english: 'The month of Ramadhan [is that] in which was revealed the Qur\'an...', ref: '2:185' }
      ],
      after: [
        { arabic: 'وَلِتُكْمِلُوا الْعِدَّةَ وَلِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ', english: 'And [He wants] for you to complete the period and to glorify Allah for that [to] which He has guided you...', ref: '2:185 (cont.)' }
      ],
      tafsir: 'Revealed in the context of the rules of fasting, this verse provides a general principle of Islamic law (Sharia): it is designed to be practical and accommodating of human needs. It reflects the "Rahmah" (mercy) of the Lawgiver.'
    }
  },
  {
    id: '3-174',
    arabic: 'فَانقَلَبُوا بِنِعْمَةٍ مِّنَ اللَّهِ وَفَضْلٍ لَّمْ يَمْسَسْهُمْ سُوءٌ',
    english: 'So they returned with favor from Allah and bounty, no harm having touched them.',
    reference: 'Al-Imran 3:174',
    emotions: ['Fearful', 'Anxious', 'Grateful', 'Happy'],
    examples: [
      'When you\'ve faced a scary situation and come out safe, recognize it as a "favor from Allah".',
      'If you were worried about a negative outcome that never happened, say "Alhamdulillah" for His protection.',
      'In moments of deep gratitude, remember the times Allah shielded you from harm you didn\'t even see.',
      'When you\'re happy and successful, anchor your joy in the "bounty" of your Lord.',
      'Fear of the future is often replaced by the "favor" of the present if we have faith.',
      'Allah\'s protection is the ultimate security that no human power can breach.'
    ],
    context: {
      before: [
        { arabic: 'وَقَالُوا حَسْبُنَا اللَّهُ وَنِعْمَ الْوَالِي', english: 'And they said, "Sufficient for us is Allah, and [He is] the best Disposer of affairs."', ref: '3:173' }
      ],
      after: [
        { arabic: 'وَاتَّبَعُوا رِضْوَانَ اللَّهِ ۗ وَاللَّهُ ذُو فَضْلٍ عَظِيمٍ', english: 'And they pursued the pleasure of Allah, and Allah is the possessor of great bounty.', ref: '3:174 (cont.)' }
      ],
      tafsir: 'This verse describes the outcome for the believers who trusted in Allah during the Hamra al-Asad expedition. It teaches us that sincere reliance (Tawakkul) is always met with Divine favor and protection.'
    }
  },
  {
    id: '4-147',
    arabic: 'مَّا يَفْعَلُ اللَّهُ بِعَذَابِكُمْ إِن شَكَرْتُمْ وَآمَنتُمْ',
    english: 'What would Allah do with [i.e., gain from] your punishment if you are grateful and believe?',
    reference: 'An-Nisa 4:147',
    emotions: ['Fearful', 'Sad', 'Grateful', 'Purpose'],
    examples: [
      'When you\'re afraid of Allah\'s punishment, remember that He doesn\'t "gain" anything from it. He wants your gratitude and faith.',
      'If you\'re feeling sad about your mistakes, turn to gratitude for His mercy. That\'s what He truly desires from you.',
      'In moments of deep gratitude, realize that you are fulfilling the very purpose for which you were created.',
      'Finding purpose means living a life of "Shukr" (gratitude) and "Iman" (faith), which are the ultimate shields against harm.',
      'Allah is "Ash-Shakir" (The Appreciative). He values your smallest efforts to be grateful.',
      'A heart full of gratitude has no room for the fear of a harsh Creator.'
    ],
    context: {
      before: [
        { arabic: 'إِنَّ الْمُنَافِقِينَ فِي الدَّرْكِ الْأَسْفَلِ مِنَ النَّارِ', english: 'Indeed, the hypocrites will be in the lowest depths of the Fire...', ref: '4:145' }
      ],
      after: [
        { arabic: 'وَكَانَ اللَّهُ شَاكِرًا عَلِيمًا', english: 'And ever is Allah Appreciative and Knowing.', ref: '4:147 (cont.)' }
      ],
      tafsir: 'This verse is a powerful rebuttal to the idea of a vengeful God. It teaches us that Allah\'s mercy is His default state, and that our own conduct (gratitude and faith) is what determines our experience of His attributes.'
    }
  },
  {
    id: '2-222',
    arabic: 'إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ',
    english: 'Indeed, Allah loves those who are constantly repentant and loves those who purify themselves.',
    reference: 'Al-Baqarah 2:222',
    emotions: ['Sad', 'Discouraged', 'Arrogant', 'Purpose'],
    examples: [
      'When you\'ve made a mistake, don\'t just feel bad—repent. Allah "loves" the act of you coming back to Him.',
      'If you feel arrogant about your purity, remember that "constant repentance" is the hallmark of the truly righteous.',
      'In moments of deep discouragement over your habits, find hope in the fact that Allah loves your struggle to purify yourself.',
      'Finding purpose means making "Tawbah" (repentance) a daily habit that cleanses your soul and attracts Divine love.',
      'Purity is not just physical; it\'s spiritual. Strive for both to earn the love of your Creator.',
      'Every time you turn back to Allah, you are entering the circle of His special love.'
    ],
    context: {
      before: [
        { arabic: 'وَيَسْأَلُونَكَ عَنِ الْمَحِيضِ', english: 'And they ask you about menstruation...', ref: '2:222' }
      ],
      after: [
        { arabic: 'نِسَاؤُكُمْ حَرْثٌ لَّكُمْ', english: 'Your wives are a place of sowing for you...', ref: '2:223' }
      ],
      tafsir: 'This verse follows a discussion on physical purity. It teaches us that spiritual purity (Tawbah) is just as important, and that Allah\'s love is the ultimate reward for those who strive for both.'
    }
  },
  {
    id: '3-146',
    arabic: 'وَاللَّهُ يُحِبُّ الصَّابِرِينَ',
    english: 'And Allah loves the patient.',
    reference: 'Al-Imran 3:146',
    emotions: ['Sad', 'Discouraged', 'Weak', 'Hopeless'],
    examples: [
      'When your trial is hard, remember the prize: the love of Allah. It makes every moment of Sabr worth it.',
      'If you feel too weak to continue, find strength in the fact that your struggle is earning you Divine love.',
      'In moments of deep discouragement, repeat "Allah loves the patient" until it settles in your heart.',
      'Patience is not just a duty; it\'s a path to the highest form of intimacy with your Creator.',
      'When you feel hopeless, remember that the "patient" are those who keep going despite the hopelessness.',
      'To be loved by the Lord of the worlds is the ultimate relief for every worldly pain.'
    ],
    context: {
      before: [
        { arabic: 'وَكَأَيِّن مِّن نَّبِيٍّ قَاتَلَ مَعَهُ رِبِّيُّونَ كَثِيرٌ', english: 'And how many a prophet [fought and] with him fought many religious scholars...', ref: '3:146' }
      ],
      after: [
        { arabic: 'وَمَا كَانَ قَوْلَهُمْ إِلَّا أَن قَالُوا رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا', english: 'And their only utterance was that they said, "Our Lord, forgive us our sins..."', ref: '3:147' }
      ],
      tafsir: 'This verse describes the resilience of the followers of previous prophets. It teaches us that patience (Sabr) is a heroic quality that attracts the special love and attention of Allah.'
    }
  },
  {
    id: '4-40',
    arabic: 'إِنَّ اللَّهَ لَا يَظْلِمُ مِثْقَالَ ذَرَّةٍ',
    english: 'Indeed, Allah does not do injustice, [even] as much as an atom\'s weight.',
    reference: 'An-Nisa 4:40',
    emotions: ['Angry', 'Discouraged', 'Sad', 'Purpose'],
    examples: [
      'When you feel like life is unfair, remember that Allah\'s justice is perfect down to the "atom\'s weight".',
      'If you\'re angry about being wronged by people, take comfort in knowing that Allah will settle every account.',
      'In moments of deep discouragement, find peace in the fact that your smallest good deed is being recorded and valued.',
      'Finding purpose means realizing that every effort you make, no matter how tiny, is seen and appreciated by your Lord.',
      'Justice in this world is flawed; justice with Allah is absolute. Trust His timing.',
      'A life lived with the awareness of this verse is a life lived with integrity and hope.'
    ],
    context: {
      before: [
        { arabic: 'وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا', english: 'Worship Allah and associate nothing with Him...', ref: '4:36' }
      ],
      after: [
        { arabic: 'وَإِن تَكُ حَسَنَةً يُضَاعِفْهَا وَيُؤْتِ مِن لَّدُنْهُ أَجْرًا عَظِيمًا', english: 'And if there is a good deed, He multiplies it and gives from Himself a great reward.', ref: '4:40 (cont.)' }
      ],
      tafsir: 'This verse is a profound assurance of Divine justice. It teaches us that Allah is above any form of unfairness, and that His system of reward and punishment is perfectly calibrated to our actions.'
    }
  }
];
