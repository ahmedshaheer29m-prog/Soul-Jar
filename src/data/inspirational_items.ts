import { EmotionType } from './verses';

export type ItemType = 'QURAN' | 'HADITH';

export interface InspirationalItem {
  id: string;
  type: ItemType;
  arabic?: string;
  english: string;
  reference: string;
  emotions: EmotionType[];
  examples: string[];
  context?: {
    before: { arabic: string; english: string; ref: string }[];
    after: { arabic: string; english: string; ref: string }[];
    tafsir: string;
  };
}

export const INSPIRATIONAL_ITEMS: InspirationalItem[] = [
  // Quran Verses (Migrated from verses.ts)
  {
    id: 'q-3-173',
    type: 'QURAN',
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
    id: 'q-2-186',
    type: 'QURAN',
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
    id: 'q-94-5',
    type: 'QURAN',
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

  // Hadiths of Hope
  {
    id: 'h-bukhari-6464',
    type: 'HADITH',
    arabic: 'أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي',
    english: 'The Prophet (ﷺ) said: "Allah says: \'I am as My servant thinks I am, and I am with him when he remembers Me.\'"',
    reference: 'Sahih al-Bukhari 7405 – sunnah.com/bukhari:7405',
    emotions: ['Sad', 'Lonely', 'Anxious', 'Hopeless', 'Weak'],
    examples: [
      'When you feel like you are failing, try to think better of Allah. He is ready to forgive and help you if you simply believe He will.',
      'In moments of deep loneliness, remember that just by thinking of Allah, He is already with you, closer than anyone else could be.',
      'When anxiety about the future grips you, remind yourself that Allah is as you expect Him to be. Expect mercy, and you will find it.',
      'If you feel hopeless, this Hadith is a reminder that your perspective changes your reality. Trust in His kindness, and He will manifest it for you.',
      'When you feel too weak to even pray perfectly, just remember Him in your heart. He is with you in that very moment of remembrance.'
    ]
  },
  {
    id: 'h-muslim-2699',
    type: 'HADITH',
    arabic: 'لَوْ لَمْ تُذْنِبُوا لَذَهَبَ اللَّهُ بِكُمْ وَلَجَاءَ بِقَوْمٍ يُذْنِبُونَ فَيَسْتَغْفِرُونَ اللَّهَ فَيَغْفِرُ لَهُمْ',
    english: 'The Messenger of Allah (ﷺ) said: "By Him in Whose Hand is my life, if you were not to commit sin, Allah would sweep you out of existence and He would replace (you by) those people who would commit sin and seek forgiveness from Allah, and He would have pardoned them."',
    reference: 'Sahih Muslim 2749 – sunnah.com/muslim:2749',
    emotions: ['Sad', 'Discouraged', 'Hopeless', 'Weak'],
    examples: [
      'When you feel like a "bad Muslim" because you keep making mistakes, remember that Allah created you with the capacity to err so you can experience His forgiveness.',
      'Don\'t let guilt turn into despair. Your mistakes are an invitation to return to Allah and witness His infinite mercy.',
      'If you feel like giving up because you can\'t be perfect, this Hadith reminds you that perfection isn\'t the goal—sincere repentance is.',
      'When you feel fragile after a moral failure, know that Allah loves the sound of your "Astaghfirullah" more than your pride in being sinless.',
      'Allah\'s love for you isn\'t based on your perfection, but on your willingness to turn back to Him every single time you fall.'
    ]
  },
  {
    id: 'h-tirmidhi-2344',
    type: 'HADITH',
    arabic: 'لَوْ أَنَّكُمْ تَتَوَكَّلُونَ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ، تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا',
    english: 'The Prophet (ﷺ) said: "If you were to rely upon Allah with the reliance He is due, He would provide for you as He provides for the birds; they go out in the morning hungry and return in the evening full."',
    reference: 'Jami` at-Tirmidhi 2344 – sunnah.com/tirmidhi:2344',
    emotions: ['Anxious', 'Fearful', 'Discouraged', 'Insecure'],
    examples: [
      'When you are worried about your finances or job security, remember the birds. They don\'t have storehouses, yet they are fed daily by the Provider.',
      'Anxiety about the future often stems from trying to control everything. This Hadith teaches us to do our part (fly out) and trust the result to Allah.',
      'If you feel insecure about your future, look at nature. The same God who feeds the smallest creature is looking after your needs too.',
      'When you feel discouraged by a lack of resources, remember that provision comes from places you can\'t even imagine when you trust Him.',
      'True peace comes when you realize that your "hunger" in the morning is just a temporary state before Allah\'s "fullness" in the evening.'
    ]
  },
  {
    id: 'h-bukhari-6114',
    type: 'HADITH',
    arabic: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
    english: 'The Prophet (ﷺ) said: "The strong is not the one who overcomes the people by his strength, but the strong is the one who controls himself while in anger."',
    reference: 'Sahih al-Bukhari 6114 – sunnah.com/bukhari:6114',
    emotions: ['Angry', 'Arrogant', 'Weak'],
    examples: [
      'When someone insults you and your first instinct is to snap back, remember that true strength is the silence you choose instead.',
      'If you feel like you are losing control during an argument, take a deep breath. Controlling your tongue is a greater victory than winning the debate.',
      'Arrogance often leads to explosive anger. This Hadith humbles us by redefining what it means to be a "strong" person.',
      'When you feel weak because you didn\'t "stand up for yourself" aggressively, know that Allah sees your self-restraint as the ultimate power.',
      'Healing a relationship starts with the strength to stay calm when things get heated. Your patience is your superpower.'
    ]
  },
  {
    id: 'h-muslim-2564',
    type: 'HADITH',
    arabic: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ',
    english: 'The Messenger of Allah (ﷺ) said: "Fear Allah wherever you are, follow a bad deed with a good deed and it will wipe it out, and behave with good character towards people."',
    reference: 'Jami` at-Tirmidhi 1987 – sunnah.com/tirmidhi:1987',
    emotions: ['Sad', 'Discouraged', 'Angry', 'Jealous', 'Arrogant'],
    examples: [
      'If you feel bad about a mistake you made today, don\'t just sit in sadness. Go do something good—give charity or help someone—and feel the weight lift.',
      'When you\'ve been harsh with someone, follow it up with kindness. It heals the relationship and cleanses your own heart.',
      'Jealousy can lead us to act poorly. Counter it by doing something nice for the person you are jealous of; it kills the envy inside.',
      'Arrogance is cured by serving others. Following a moment of pride with an act of humble service wipes out the spiritual stain.',
      'Allah\'s system is designed for recovery. You are never stuck in your "bad deeds" as long as you are willing to move toward the good.'
    ]
  },
  {
    id: 'h-muslim-2675',
    type: 'HADITH',
    arabic: 'إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ، وَيُعْطِي عَلَى الرِّفْقِ مَا لاَ يُعْطِي عَلَى الْعُنْفِ',
    english: 'The Prophet (ﷺ) said: "Allah is Gentle and He loves gentleness, and He grants to gentleness that which He does not grant to harshness."',
    reference: 'Sahih Muslim 2593 – sunnah.com/muslim:2593',
    emotions: ['Angry', 'Arrogant', 'Weak', 'Sad'],
    examples: [
      'When you are being too hard on yourself for your flaws, remember that Allah loves gentleness. Be gentle with your own soul.',
      'If you are trying to change someone else, remember that harshness only builds walls. Gentleness is the key that opens hearts.',
      'When you feel weak and fragile, know that Allah\'s gentleness is wrapped around you. He doesn\'t expect you to be "tough" all the time.',
      'Arrogance is often a mask for harshness. Softening your tone and your heart is the most beloved way to approach Allah.',
      'In a world that values "hustle" and "grind", this Hadith is a reminder that Allah rewards the soft, consistent, and gentle approach.'
    ]
  },
  {
    id: 'h-bukhari-6469',
    type: 'HADITH',
    arabic: 'كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ',
    english: 'The Messenger of Allah (ﷺ) took me by my shoulder and said: "Be in this world as if you were a stranger or a traveler."',
    reference: 'Sahih al-Bukhari 6416 – sunnah.com/bukhari:6416',
    emotions: ['Lonely', 'Sad', 'Anxious', 'Purpose'],
    examples: [
      'When you feel like you don\'t "fit in" or feel lonely in your community, remember that you are a traveler. Your true home is Jannah.',
      'Anxiety about worldly status fades when you realize this life is just a temporary stop. Don\'t pack too much baggage of worry.',
      'If you are grieving a loss, this Hadith reminds us that everything here is transient. The traveler doesn\'t cry over a hotel room they are leaving.',
      'Finding purpose becomes easier when you view your life as a journey toward a destination, rather than a permanent settlement.',
      'When you feel isolated, take comfort in knowing that every stranger on a journey feels the same. You are in good company with the righteous.'
    ]
  },
  {
    id: 'h-muslim-2664',
    type: 'HADITH',
    arabic: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ',
    english: 'The Prophet (ﷺ) said: "The strong believer is better and more beloved to Allah than the weak believer, although there is good in both. Guard over that which benefits you, and seek help from Allah and do not feel helpless."',
    reference: 'Sahih Muslim 2664 – sunnah.com/muslim:2664',
    emotions: ['Weak', 'Discouraged', 'Demotivated', 'Hopeless'],
    examples: [
      'When you feel too weak to face your challenges, this Hadith is a call to action. Seek Allah\'s help and take the first small step.',
      'Don\'t let "helplessness" become your identity. Even if you feel weak, Allah says there is "good" in you. Build on that good.',
      'If you are demotivated, remember that striving for strength—mental, physical, or spiritual—is an act of love for Allah.',
      'When you feel like giving up, recite "seek help from Allah and do not feel helpless." It is a divine command to keep going.',
      'Strength isn\'t about never falling; it\'s about the resilience to get back up with Allah\'s help every time you do.'
    ]
  },
  {
    id: 'h-bukhari-33',
    type: 'HADITH',
    arabic: 'إِيَّاكُمْ وَالْحَسَدَ، فَإِنَّ الْحَسَدَ يَأْكُلُ الْحَسَنَاتِ كَمَا تَأْكُلُ النَّارُ الْحَطَبَ',
    english: 'The Prophet (ﷺ) said: "Beware of envy, for envy consumes good deeds just as fire consumes wood."',
    reference: 'Sunan Abi Dawud 4903 – sunnah.com/abudawud:4903',
    emotions: ['Jealous', 'Arrogant', 'Insecure'],
    examples: [
      'When you see someone else getting what you wanted, celebrate for them. It protects your own heart from the fire of envy.',
      'Envy is a thief that steals your joy and your rewards. Don\'t let someone else\'s blessing become your spiritual curse.',
      'If you feel insecure about your own life, remember that envy only makes it worse. Focus on your own garden, and it will bloom.',
      'Arrogance often hides behind envy. Humbly accepting Allah\'s distribution of blessings is the only cure for a restless heart.',
      'When you feel that "sting" of jealousy, immediately make Dua for the person. It turns the fire into a cooling breeze of mercy.'
    ]
  },
  {
    id: 'q-2-152',
    type: 'QURAN',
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
    id: 'q-2-286',
    type: 'QURAN',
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
    id: 'q-8-30',
    type: 'QURAN',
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
    id: 'q-13-28',
    type: 'QURAN',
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
    id: 'q-39-53',
    type: 'QURAN',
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
    id: 'h-muslim-2674',
    type: 'HADITH',
    arabic: 'إِنَّ اللَّهَ كَتَبَ كِتَابًا قَبْلَ أَنْ يَخْلُقَ الْخَلْقَ إِنَّ رَحْمَتِي سَبَقَتْ غَضَبِي',
    english: 'The Prophet (ﷺ) said: "When Allah created the creation, He wrote in His Book—and He is with Him above His Throne—\'My Mercy prevails over My Wrath.\'"',
    reference: 'Sahih al-Bukhari 7404 – sunnah.com/bukhari:7404',
    emotions: ['Sad', 'Fearful', 'Discouraged', 'Hopeless'],
    examples: [
      'When you are afraid of Allah\'s punishment, remember that His default state is Mercy. He wants to forgive you more than He wants to punish you.',
      'If you feel like you\'ve messed up too many times, look at this divine guarantee. Mercy is the foundation of everything He does.',
      'In moments of deep despair, let this Hadith be your anchor. His kindness is the first and final word in your story.',
      'When you feel fragile, know that you are held by a Creator whose mercy is faster and stronger than His anger.',
      'Healing begins when you realize that Allah\'s love is the primary force in the universe, always ready to embrace the repentant soul.'
    ]
  },
  {
    id: 'h-bukhari-6011',
    type: 'HADITH',
    arabic: 'مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلاَ وَصَبٍ وَلاَ هَمٍّ وَلاَ حُزْنٍ وَلاَ أَذًى وَلاَ غَمٍّ حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلاَّ كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ',
    english: 'The Prophet (ﷺ) said: "No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim, even if it were the prick he receives from a thorn, but that Allah expiates some of his sins for that."',
    reference: 'Sahih al-Bukhari 5641 – sunnah.com/bukhari:5641',
    emotions: ['Sad', 'Weak', 'Discouraged', 'Anxious'],
    examples: [
      'When you are having a long, exhausting day at work, remember that every minute of that fatigue is cleaning your soul.',
      'If you are dealing with a chronic illness, know that even the smallest "thorn" of pain is being turned into a spiritual reward.',
      'Sadness isn\'t wasted in Islam. Every tear and every heavy heart is a means of getting closer to Allah and being purified.',
      'When you feel overwhelmed by life\'s small annoyances, reframe them as divine gifts of expiation. Nothing is for nothing.',
      'Your struggle has value. Even the anxiety that keeps you up at night is recognized by Allah and used to elevate your station.'
    ]
  },
  {
    id: 'h-muslim-2577',
    type: 'HADITH',
    arabic: 'الْمُسْلِمُ أَخُو الْمُسْلِمِ، لاَ يَظْلِمُهُ وَلاَ يَخْذُلُهُ وَلاَ يَحْقِرُهُ',
    english: 'The Messenger of Allah (ﷺ) said: "A Muslim is the brother of a Muslim. He neither oppresses him nor humiliates him nor looks down upon him. Piety is here (and he pointed to his chest three times)."',
    reference: 'Sahih Muslim 2564 – sunnah.com/muslim:2564',
    emotions: ['Lonely', 'Arrogant', 'Jealous', 'Insecure'],
    examples: [
      'When you feel lonely, remember that you have a global family of brothers and sisters in faith. You are never truly alone.',
      'If you find yourself looking down on someone, remember the Prophet\'s gesture. Piety is in the heart, not in outward status.',
      'Insecurity often comes from comparing ourselves to others. This Hadith reminds us that our true value is internal and known only to Allah.',
      'Jealousy fades when you view others as your own brothers. Their success is your success, and their pain is your pain.',
      'Building a community of hope starts with the simple act of never humiliating another person. Kindness is the highest form of piety.'
    ]
  },
  {
    id: 'h-muslim-2691',
    type: 'HADITH',
    arabic: 'إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',
    english: 'The Prophet (ﷺ) said: "Allah does not look at your appearance or your wealth, but He looks at your hearts and your deeds."',
    reference: 'Sahih Muslim 2564 – sunnah.com/muslim:2564',
    emotions: ['Insecure', 'Arrogant', 'Jealous', 'Purpose'],
    examples: [
      'When you feel insecure about your looks or your clothes, remember that the only "look" that matters is the state of your heart.',
      'If you feel arrogant because of your wealth, this Hadith is a reminder that Allah values your character far more than your bank account.',
      'Jealousy often comes from comparing outward blessings. Shift your focus to what Allah sees—your sincerity and your kindness.',
      'Finding purpose means investing in your heart. A clean heart is the most beautiful thing you can present to your Creator.',
      'Don\'t waste your life trying to impress people with your appearance. Spend it trying to please the One who sees your soul.'
    ]
  },
  {
    id: 'h-bukhari-6407',
    type: 'HADITH',
    arabic: 'مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لاَ يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ',
    english: 'The Prophet (ﷺ) said: "The example of the one who remembers his Lord in comparison to the one who does not remember his Lord, is that of a living creature to a dead one."',
    reference: 'Sahih al-Bukhari 6407 – sunnah.com/bukhari:6407',
    emotions: ['Lonely', 'Sad', 'Purpose', 'Weak'],
    examples: [
      'When you feel spiritually "dead" or empty, start with Dhikr. It is the breath that brings your soul back to life.',
      'If you feel lonely, remember that the living heart is never alone. It is constantly in the company of its Creator.',
      'Finding purpose starts with the realization that a life without remembrance is a life without true vitality.',
      'When you feel weak, let the names of Allah be your strength. Remembrance is the heartbeat of the believer.',
      'Healing a sad heart begins with the realization that you are connected to the Source of all life and joy.'
    ]
  },
  {
    id: 'q-2-155',
    type: 'QURAN',
    arabic: 'وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ',
    english: 'And We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits, but give good tidings to the patient.',
    reference: 'Al-Baqarah 2:155',
    emotions: ['Sad', 'Fearful', 'Anxious', 'Hopeless'],
    examples: [
      'Losing a job or a source of income is a test mentioned in the Quran. The "good tidings" are for those who stay patient through it.',
      'When you lose a loved one, the pain is immense. This verse acknowledges that loss is part of the human experience, but patience brings Divine rewards.',
      'Fear of the unknown is a natural test. Use this verse to validate your feelings while aiming for the Sabr that brings peace.',
      'Every struggle you face is a "test" designed to elevate you, not to break you. Look for the good tidings hidden in the patience.',
      'When you feel hopeless about your situation, remember that the "good tidings" are promised specifically for those in your position.'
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
    id: 'h-muslim-2586',
    type: 'HADITH',
    arabic: 'الْبِرُّ حُسْنُ الْخُلُقِ، وَالإِثْمُ مَا حَاكَ فِي صَدْرِكَ وَكَرِهْتَ أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ',
    english: 'The Prophet (ﷺ) said: "Righteousness is good character, and sin is that which wavers in your heart and which you do not want people to know about."',
    reference: 'Sahih Muslim 2553 – sunnah.com/muslim:2553',
    emotions: ['Anxious', 'Purpose', 'Insecure'],
    examples: [
      'When you feel anxious about a decision, check your heart. If it feels "heavy" or you want to hide it, it might not be the right path.',
      'Finding purpose means aligning your actions with "good character." Righteousness is the simplest and most effective life strategy.',
      'If you feel insecure about your actions, aim for the transparency of a clean heart. Goodness doesn\'t need to be hidden.',
      'Healing your character is the highest form of worship. It brings a peace that no worldly success can match.',
      'When you are confused about what to do, ask yourself: "Would I be comfortable if everyone knew I did this?"'
    ]
  },
  {
    id: 'h-bukhari-6021',
    type: 'HADITH',
    arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    english: 'The Prophet (ﷺ) said: "Whoever believes in Allah and the Last Day should speak what is good or keep silent."',
    reference: 'Sahih al-Bukhari 6018 – sunnah.com/bukhari:6018',
    emotions: ['Angry', 'Arrogant', 'Jealous', 'Purpose'],
    examples: [
      'When you are angry and want to say something hurtful, remember that silence is a sign of your faith.',
      'If you are tempted to gossip or speak out of jealousy, choose the "good" of silence instead. It protects your soul.',
      'Arrogance often speaks too much. Humility is found in the wisdom of knowing when to be quiet.',
      'Finding purpose means using your words to build, not to destroy. If you can\'t build, stay silent.',
      'Healing a relationship often starts with the things you *don\'t* say. Silence is a powerful tool for peace.'
    ]
  },
  {
    id: 'q-65-3',
    type: 'QURAN',
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    english: 'And whoever relies upon Allah - then He is sufficient for him.',
    reference: 'At-Talaq 65:3',
    emotions: ['Anxious', 'Fearful', 'Insecure', 'Weak'],
    examples: [
      'When you are worried about how you will pay your bills this month, remember that Allah is sufficient for you if you trust Him.',
      'Anxiety about your children\'s future can be overwhelming. Trust that the One who created them is sufficient to guide them.',
      'If you feel insecure about your abilities at a new job, rely on Allah. He is the source of all strength and success.',
      'When you feel weak and alone in a struggle, this verse is a reminder that Allah\'s support is all you truly need.',
      'True peace comes from the realization that you don\'t have to carry the world on your shoulders. Allah is enough.'
    ],
    context: {
      before: [
        { arabic: 'وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ', english: 'And will provide for him from where he does not expect.', ref: '65:3' }
      ],
      after: [
        { arabic: 'إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا', english: 'Indeed, Allah will accomplish His purpose. Allah has already set for everything a [decreed] extent.', ref: '65:3' }
      ],
      tafsir: 'This verse emphasizes the power of Tawakkul (reliance). It teaches us that while we must take action, our hearts should be at peace knowing that the outcome is in the hands of the Most Sufficient.'
    }
  },
  {
    id: 'h-muslim-2672',
    type: 'HADITH',
    arabic: 'عَجَبًا لأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ وَلَيْسَ ذَاكَ لأَحَدٍ إِلاَّ لِلْمُؤْمِنِ إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ',
    english: 'The Prophet (ﷺ) said: "How wonderful is the case of a believer; there is good for him in everything and this applies only to a believer. If prosperity attends him, he expresses gratitude to Allah and that is good for him; and if adversity befalls him, he endures it patiently and that is better for him."',
    reference: 'Sahih Muslim 2999 – sunnah.com/muslim:2999',
    emotions: ['Sad', 'Happy', 'Discouraged', 'Thankful'],
    examples: [
      'When things go your way, your gratitude turns that success into a spiritual reward. You win either way.',
      'In times of hardship, your patience turns the pain into a means of purification. You are never truly losing.',
      'This Hadith is the ultimate formula for a peaceful life. No matter what happens, you can find the "good" in it.',
      'If you feel discouraged, remember that your current struggle is being recorded as an act of worship if you stay patient.',
      'Happiness is more than just a feeling; it\'s a state of being where you are content with Allah\'s decree in all circumstances.'
    ]
  },
  {
    id: 'q-2-153',
    type: 'QURAN',
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    english: 'O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.',
    reference: 'Al-Baqarah 2:153',
    emotions: ['Sad', 'Weak', 'Anxious', 'Discouraged'],
    examples: [
      'When you feel like you can\'t go on, turn to your prayer mat. It is the direct line to the help you need.',
      'Patience isn\'t just waiting; it\'s waiting with a good attitude while relying on Allah through Salah.',
      'If you are feeling anxious, the physical acts of prayer can ground you and remind you of the One who is in control.',
      'Knowing that Allah is "with" you during your struggle provides a strength that nothing else can.',
      'When you feel discouraged by a slow recovery or a long trial, remember that your Sabr is bringing you into the company of Allah.'
    ],
    context: {
      before: [
        { arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', english: 'So remember Me; I will remember you...', ref: '2:152' }
      ],
      after: [
        { arabic: 'وَلَا تَقُولُوا لِمَن يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ', english: 'And do not say about those who are killed in the way of Allah, "They are dead."', ref: '2:154' }
      ],
      tafsir: 'This verse teaches us the two primary tools for navigating life\'s difficulties: internal resilience (patience) and external connection (prayer). It promises the greatest reward: the presence of Allah.'
    }
  },
  {
    id: 'h-bukhari-6405',
    type: 'HADITH',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحُزْنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    english: 'The Prophet (ﷺ) used to say: "O Allah! I seek refuge with You from worry and grief, from incapacity and laziness, from cowardice and miserliness, from being heavily in debt and from being overpowered by (other) men."',
    reference: 'Sahih al-Bukhari 6363 – sunnah.com/bukhari:6363',
    emotions: ['Anxious', 'Sad', 'Weak', 'Demotivated', 'Fearful'],
    examples: [
      'When worry about the future keeps you awake, recite this Dua. It is a direct plea for mental and emotional protection.',
      'If you feel lazy or demotivated to do good, ask Allah for refuge from "incapacity and laziness."',
      'Financial stress can be crushing. This Dua specifically asks for help with being "heavily in debt."',
      'When you feel overpowered by the opinions or actions of others, find strength in this prophetic prayer.',
      'Grief is a natural part of life, but we ask Allah not to let it consume us or lead us to despair.'
    ]
  },
  {
    id: 'q-3-159',
    type: 'QURAN',
    arabic: 'فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ',
    english: 'And when you have decided, then rely upon Allah. Indeed, Allah loves those who rely [upon Him].',
    reference: 'Al-Imran 3:159',
    emotions: ['Anxious', 'Insecure', 'Purpose', 'Weak'],
    examples: [
      'Struggling with indecision? Do your research, make a choice, and then leave the rest to Allah. He loves your trust.',
      'When you start a new venture, don\'t let "what ifs" paralyze you. Trust in the One who loves those who rely on Him.',
      'Finding purpose means taking action while knowing that the ultimate success comes from Allah alone.',
      'If you feel insecure about a big life change, remember that your reliance on Allah is a beloved act of worship.',
      'True confidence comes from knowing that once you\'ve done your part, the Best of Planners has your back.'
    ],
    context: {
      before: [
        { arabic: 'فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ', english: 'So by mercy from Allah, [O Muhammad], you were lenient with them.', ref: '3:159' }
      ],
      after: [
        { arabic: 'إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ', english: 'If Allah should aid you, no one can overcome you...', ref: '3:160' }
      ],
      tafsir: 'Revealed in the context of leadership and consultation, this verse teaches us that while we must consult and plan, the final step is always trust in Allah. It balances human agency with divine reliance.'
    }
  },
  {
    id: 'h-muslim-2664-2',
    type: 'HADITH',
    arabic: 'احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِينُ بِاللَّهِ وَلاَ تَعْجِزْ',
    english: 'The Prophet (ﷺ) said: "Cherish that which gives you benefit (in the Hereafter) and seek help from Allah and do not lose heart."',
    reference: 'Sahih Muslim 2664 – sunnah.com/muslim:2664',
    emotions: ['Demotivated', 'Weak', 'Discouraged', 'Purpose'],
    examples: [
      'When you feel like giving up on a good habit, remember this command: "do not lose heart."',
      'Finding purpose means focusing on what truly benefits your soul, not just what is easy or popular.',
      'If you are discouraged by your progress, seek Allah\'s help. He can make the difficult path easy for you.',
      'Don\'t let "helplessness" be your default state. You have the Creator of the Universe to help you.',
      'Every small effort you make toward something beneficial is recognized and supported by Allah.'
    ]
  },
  {
    id: 'q-2-216',
    type: 'QURAN',
    arabic: 'وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ ۖ وَعَسَىٰ أَن تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَّكُمْ',
    english: 'But perhaps you hate a thing and it is good for you; and perhaps you love a thing and it is bad for you. And Allah Knows, while you know not.',
    reference: 'Al-Baqarah 2:216',
    emotions: ['Sad', 'Angry', 'Jealous', 'Anxious'],
    examples: [
      'Did you miss out on an opportunity you really wanted? Trust that Allah might be protecting you from something harmful.',
      'When life takes a turn you didn\'t expect, remember that your limited vision can\'t see the long-term goodness Allah has planned.',
      'Jealousy of others\' blessings fades when you realize that what you "love" might not actually be good for your soul.',
      'If you are angry about a setback, find peace in the fact that Allah\'s knowledge is perfect and His timing is flawless.',
      'This verse is the ultimate cure for "if only" thinking. It anchors us in the wisdom of the Present Moment.'
    ],
    context: {
      before: [
        { arabic: 'كُتِبَ عَلَيْكُمُ الْقِتَالُ وَهُوَ كُرْهٌ لَّكُمْ', english: 'Fighting has been enjoined upon you while it is hateful to you.', ref: '2:216' }
      ],
      after: [
        { arabic: 'يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ', english: 'They ask you about the sacred month - about fighting therein.', ref: '2:217' }
      ],
      tafsir: 'This verse teaches us humility. It reminds us that our desires are often based on incomplete information, while Allah\'s decrees are based on absolute wisdom and love for His servants.'
    }
  },
  {
    id: 'h-bukhari-6470',
    type: 'HADITH',
    arabic: 'إِذَا أَصْبَحْتَ فَلاَ تَنْتَظِرِ الْمَسَاءَ، وَإِذَا أَمْسَيْتَ فَلاَ تَنْتَظِرِ الصَّبَاحَ',
    english: 'Ibn Umar used to say: "If you survive till the evening, do not expect to be alive in the morning, and if you survive till the morning, do not expect to be alive in the evening."',
    reference: 'Sahih al-Bukhari 6416 – sunnah.com/bukhari:6416',
    emotions: ['Anxious', 'Purpose', 'Demotivated'],
    examples: [
      'Anxiety about the distant future is cured by focusing on the "now." You only have this morning or this evening.',
      'If you are demotivated, remember that you might not have tomorrow. Do one small good deed right now.',
      'Finding purpose means making the most of the present moment. Don\'t delay your kindness or your worship.',
      'This Hadith teaches us to live with intention and urgency, but also with the peace of letting go of the far-off future.',
      'Every breath is a gift. Don\'t waste it worrying about a "morning" that hasn\'t arrived yet.'
    ]
  },
  {
    id: 'q-40-60',
    type: 'QURAN',
    arabic: 'وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ',
    english: 'And your Lord says, "Call upon Me; I will respond to you."',
    reference: 'Ghafir 40:60',
    emotions: ['Lonely', 'Sad', 'Anxious', 'Weak'],
    examples: [
      'When you feel like no one is listening, remember this direct promise from your Creator. He is waiting for your call.',
      'Dua is the most powerful tool you have. It is a direct conversation with the One who can change any situation.',
      'If you feel weak, ask for strength. If you feel sad, ask for comfort. The response is guaranteed in the way that is best for you.',
      'When you are lonely, talk to Allah. He is the most loyal friend and the most attentive listener.',
      'Never think your request is too small or too big for the One who created the heavens and the earth.'
    ],
    context: {
      before: [
        { arabic: 'إِنَّ الَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِي سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ', english: 'Indeed, those who disdain My worship will enter Hell [rendered] contemptible.', ref: '40:60' }
      ],
      after: [
        { arabic: 'اللَّهُ الَّذِي جَعَلَ لَكُمُ اللَّيْلَ لِتَسْكُنُوا فِيهِ', english: 'It is Allah who made for you the night that you may rest therein...', ref: '40:61' }
      ],
      tafsir: 'Allah commands us to make Dua, making it an act of worship itself. The "response" might be exactly what we asked for, something better, or protection from a harm we didn\'t see.'
    }
  },
  {
    id: 'h-muslim-2675-2',
    type: 'HADITH',
    arabic: 'إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الأَمْرِ كُلِّهِ',
    english: 'The Prophet (ﷺ) said: "Allah is Gentle and He loves gentleness in all matters."',
    reference: 'Sahih al-Bukhari 6927 – sunnah.com/bukhari:6927',
    emotions: ['Angry', 'Arrogant', 'Weak', 'Sad'],
    examples: [
      'When you are angry with your family, choose gentleness. It is more beloved to Allah than being "right" in a harsh way.',
      'If you are struggling with a difficult task, approach it with a gentle, patient spirit. Harshness only adds stress.',
      'Arrogance is often loud and harsh. Humility is quiet and gentle. Aim for the character that Allah loves.',
      'When you are sad, be gentle with yourself. Don\'t beat yourself up for feeling human emotions.',
      'Gentleness is a sign of a strong heart, not a weak one. It takes more power to be soft than to be hard.'
    ]
  },
  {
    id: 'q-2-255',
    type: 'QURAN',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
    english: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of [all] existence. Neither drowsiness overtakes Him nor sleep.',
    reference: 'Al-Baqarah 2:255 (Ayatul Kursi)',
    emotions: ['Fearful', 'Anxious', 'Lonely', 'Weak'],
    examples: [
      'When you are afraid at night, remember that the One who protects you never sleeps. You are in the safest hands.',
      'Anxiety about the world\'s chaos fades when you realize that the Sustainer of all existence is perfectly in control.',
      'If you feel lonely, remember that the Ever-Living is always with you, watching over every detail of your life.',
      'When you feel weak, lean on the strength of the One who never tires and never falters.',
      'Reciting this verse is like putting on a spiritual armor. It reminds you of the absolute power and care of your Creator.'
    ],
    context: {
      before: [
        { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا أَنفِقُوا مِمَّا رَزَقْنَاكُم', english: 'O you who have believed, spend from that which We have provided for you...', ref: '2:254' }
      ],
      after: [
        { arabic: 'لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ', english: 'There shall be no compulsion in [acceptance of] the religion...', ref: '2:256' }
      ],
      tafsir: 'Ayatul Kursi is the greatest verse in the Quran. it describes Allah\'s attributes of life, self-subsistence, knowledge, and power, providing the ultimate sense of security to the believer.'
    }
  },
  {
    id: 'h-bukhari-6408',
    type: 'HADITH',
    arabic: 'يَسِّرُوا وَلاَ تُعَسِّرُوا، وَبَشِّرُوا وَلاَ تُنَفِّرُوا',
    english: 'The Prophet (ﷺ) said: "Make things easy and do not make them difficult, and give good tidings and do not make people run away."',
    reference: 'Sahih al-Bukhari 6125 – sunnah.com/bukhari:6125',
    emotions: ['Angry', 'Discouraged', 'Purpose', 'Weak'],
    examples: [
      'When you are teaching someone about Islam, focus on the "good tidings." Make the path feel welcoming and easy.',
      'If you are being too hard on yourself, remember this prophetic command. Allah wants ease for you, not hardship.',
      'Finding purpose means being a source of ease for others. A kind word or a helpful hand is a great act of worship.',
      'When you feel discouraged by complex rules, return to the simplicity of faith. It is designed to be a source of peace.',
      'Anger often makes things difficult. Choose the path of ease and watch how it transforms your relationships.'
    ]
  },
  {
    id: 'q-9-129',
    type: 'QURAN',
    arabic: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    english: 'Sufficient for me is Allah; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.',
    reference: 'At-Tawbah 9:129',
    emotions: ['Lonely', 'Fearful', 'Anxious', 'Weak'],
    examples: [
      'When you feel like the whole world is against you, recite this. Allah alone is enough to protect and guide you.',
      'Fear of people or situations disappears when you truly believe that Allah is "Sufficient" for you.',
      'If you are feeling lonely, remember that the Lord of the Great Throne is your guardian and your friend.',
      'Anxiety about your needs is cured by relying on the One who sustains the entire universe.',
      'This verse is a powerful declaration of independence from worldly fears. Your strength comes from the Highest source.'
    ],
    context: {
      before: [
        { arabic: 'لَقَدْ جَاءَكُمْ رَسُولٌ مِّنْ أَنفُسِكُمْ عَزِيزٌ عَلَيْهِ مَا عَنِتُّمْ', english: 'There has certainly come to you a Messenger from among yourselves...', ref: '9:128' }
      ],
      after: [],
      tafsir: 'This is the final verse of Surah At-Tawbah. It was the Prophet\'s ﷺ source of strength when he faced opposition. It teaches us that no matter how small we feel, we are connected to the Great Throne.'
    }
  },
  {
    id: 'h-muslim-2577-2',
    type: 'HADITH',
    arabic: 'لاَ تَحَاقَرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ',
    english: 'The Prophet (ﷺ) said: "Do not underestimate any good deed, even if it is just meeting your brother with a cheerful face."',
    reference: 'Sahih Muslim 2626 – sunnah.com/muslim:2626',
    emotions: ['Sad', 'Demotivated', 'Purpose', 'Lonely'],
    examples: [
      'When you feel like you can\'t do "big" things for Allah, remember that a smile is a charity. It has immense value.',
      'If you are demotivated, start with a small act of kindness. It can change someone\'s day and lift your own spirit.',
      'Finding purpose doesn\'t always mean grand gestures. It\'s found in the consistent, small goodness of daily life.',
      'When you feel lonely, try making someone else smile. It breaks the isolation and connects you to others through kindness.',
      'Every small "good" is a seed. You never know which one will grow into a forest of rewards in the Hereafter.'
    ]
  },
  {
    id: 'q-33-3',
    type: 'QURAN',
    arabic: 'وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا',
    english: 'And rely upon Allah; and sufficient is Allah as Disposer of affairs.',
    reference: 'Al-Ahzab 33:3',
    emotions: ['Anxious', 'Fearful', 'Insecure', 'Weak'],
    examples: [
      'When you are worried about a legal matter or a complex problem, trust that Allah is the best Disposer of affairs.',
      'Anxiety about the "how" of your future is cured by trusting the "Who" who manages everything.',
      'If you feel insecure about your choices, rely on Allah. He will guide the outcome to what is best for you.',
      'When you feel weak and unable to handle your responsibilities, remember that Allah is your "Wakil" (Guardian).',
      'True peace is found in the "Kafa" (Sufficiency) of Allah. You don\'t need anyone else if you have Him.'
    ],
    context: {
      before: [
        { arabic: 'وَلَا تُطِعِ الْكَافِرِينَ وَالْمُنَافِقِينَ', english: 'And do not obey the disbelievers and the hypocrites...', ref: '33:1' }
      ],
      after: [
        { arabic: 'مَّا جَعَلَ اللَّهُ لِرَجُلٍ مِّن قَلْبَيْنِ فِي جَوْفِهِ', english: 'Allah has not made for a man two hearts in his interior...', ref: '33:4' }
      ],
      tafsir: 'This verse encourages the Prophet ﷺ and the believers to remain steadfast in the face of social and political pressure, reminding them that Allah\'s guardianship is superior to all human support.'
    }
  },
  {
    id: 'h-bukhari-6475',
    type: 'HADITH',
    arabic: 'اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي',
    english: 'The Prophet (ﷺ) used to supplicate: "O Allah, set right for me my religion which is the safeguard of my affairs, and set right for me my world in which is my livelihood."',
    reference: 'Sahih Muslim 2720 – sunnah.com/muslim:2720',
    emotions: ['Anxious', 'Purpose', 'Demotivated', 'Weak'],
    examples: [
      'When you feel like your life is out of balance, use this Dua. It asks for success in both the spiritual and material worlds.',
      'Anxiety about your career or livelihood is addressed in this prophetic prayer. Ask the Provider to "set right" your world.',
      'Finding purpose means having a "safeguard" for your affairs—your faith. This Dua keeps you focused on what matters.',
      'If you feel demotivated in your daily tasks, ask Allah to bring Barakah (blessing) into your livelihood.',
      'True success is the harmony of a sound heart and a stable life. This Dua is the key to that balance.'
    ]
  },
  {
    id: 'q-48-4',
    type: 'QURAN',
    arabic: 'هُوَ الَّذِي أَنزَلَ السَّكِينَةَ فِي قُلُوبِ الْمُؤْمِنِينَ لِيَزْدَادُوا إِيمَانًا مَّعَ إِيمَانِهِمْ',
    english: 'It is He who sent down tranquility into the hearts of the believers that they would increase in faith along with their [present] faith.',
    reference: 'Al-Fath 48:4',
    emotions: ['Anxious', 'Fearful', 'Sad', 'Insecure'],
    examples: [
      'When your heart is in turmoil, ask Allah for "Sakinah" (Tranquility). It is a divine gift that only He can bestow.',
      'Anxiety is the absence of Sakinah. This verse reminds us that peace is something that is "sent down" from above.',
      'If you feel insecure about your faith, know that tranquility is the soil in which faith grows stronger.',
      'In times of fear, Sakinah is the cooling breeze that calms the storm inside your soul.',
      'Healing a sad heart begins with the quiet, steady peace that Allah places in the hearts of those who trust Him.'
    ],
    context: {
      before: [
        { arabic: 'إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا', english: 'Indeed, We have granted you a clear triumph.', ref: '48:1' }
      ],
      after: [
        { arabic: 'وَلِلَّهِ جُنُودُ السَّمَاوَاتِ وَالْأَرْضِ', english: 'And to Allah belong the soldiers of the heavens and the earth...', ref: '48:4' }
      ],
      tafsir: 'Revealed after the Treaty of Hudaybiyyah, which initially seemed like a setback, this verse explains that the true victory was the peace and certainty Allah gave the believers during a time of great tension.'
    }
  },
  {
    id: 'h-muslim-2699-2',
    type: 'HADITH',
    arabic: 'كُلُّ ابْنِ آدَمَ خَطَّاءٌ وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ',
    english: 'The Prophet (ﷺ) said: "Every son of Adam is a sinner, and the best of sinners are those who repent."',
    reference: 'Jami` at-Tirmidhi 2499 – sunnah.com/tirmidhi:2499',
    emotions: ['Sad', 'Discouraged', 'Hopeless', 'Weak'],
    examples: [
      'Don\'t let your mistakes make you feel like a "failure." You are simply human. The "best" version of you is the one who returns to Allah.',
      'If you feel discouraged by your spiritual slips, remember that repentance is the path to greatness.',
      'Hopelessness is a trap from Shaytan. Allah says the "best" people are those who keep turning back to Him.',
      'When you feel weak after a sin, use that weakness to fuel your Tawbah. It is the most beloved sound to Allah.',
      'Your value isn\'t in being perfect, but in being honest about your flaws and sincere in your return to the Divine.'
    ]
  },
  {
    id: 'q-50-16',
    type: 'QURAN',
    arabic: 'وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ',
    english: 'And We are closer to him than [his] jugular vein.',
    reference: 'Qaf 50:16',
    emotions: ['Lonely', 'Sad', 'Fearful', 'Anxious'],
    examples: [
      'When you feel like no one understands your pain, remember that He is closer to you than your own lifeblood.',
      'Loneliness disappears when you realize that the Creator is more present with you than you are with yourself.',
      'If you are afraid, find comfort in His absolute proximity. You are never, ever alone.',
      'Anxiety often stems from feeling unsupported. This verse is the ultimate guarantee of Divine presence.',
      'In moments of silent grief, know that He hears the thoughts you haven\'t even formed into words yet.'
    ],
    context: {
      before: [
        { arabic: 'وَلَقَدْ خَلَقْنَا الْإِنسَانَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ', english: 'And We have already created man and know what his soul whispers to him...', ref: '50:16' }
      ],
      after: [
        { arabic: 'إِذْ يَتَلَقَّى الْمُتَلَقِّيَانِ عَنِ الْيَمِينِ وَعَنِ الشِّمَالِ قَعِيدٌ', english: 'When the two receivers receive, seated on the right and on the left.', ref: '50:17' }
      ],
      tafsir: 'This verse emphasizes Allah\'s absolute knowledge and proximity. It is both a warning to be mindful and a profound comfort to the soul, reminding us of our intimate connection to our Creator.'
    }
  },
  {
    id: 'h-bukhari-6407-2',
    type: 'HADITH',
    arabic: 'مَنْ ذَكَرَنِي فِي نَفْسِهِ ذَكَرْتُهُ فِي نَفْسِي، وَمَنْ ذَكَرَنِي فِي مَلأٍ ذَكَرْتُهُ فِي مَلأٍ خَيْرٍ مِنْهُمْ',
    english: 'Allah says: "If he remembers Me in himself, I remember him in Myself; and if he remembers Me in a group, I remember him in a group better than them."',
    reference: 'Sahih al-Bukhari 7405 – sunnah.com/bukhari:7405',
    emotions: ['Lonely', 'Sad', 'Purpose', 'Insecure'],
    examples: [
      'When you feel ignored by people, remember that by mentioning Allah, you are being mentioned by Him in the highest assembly.',
      'Loneliness is cured by the realization that you are the subject of Divine conversation when you remember Him.',
      'Finding purpose means seeking the "remembrance" of Allah. It is the highest honor a human can achieve.',
      'If you feel insecure about your social standing, take comfort in knowing that your standing with Allah is what truly matters.',
      'Every silent "SubhanAllah" in your heart is echoed by the Creator in His Majesty. You are never insignificant.'
    ]
  },
  {
    id: 'q-2-214',
    type: 'QURAN',
    arabic: 'أَلَا إِنَّ نَصْرَ اللَّهِ قَرِيبٌ',
    english: 'Unquestionably, the help of Allah is near.',
    reference: 'Al-Baqarah 2:214',
    emotions: ['Sad', 'Discouraged', 'Hopeless', 'Weak'],
    examples: [
      'When you feel like you\'ve reached your breaking point, remember this promise. The help is closer than you think.',
      'If you are discouraged by a long struggle, know that the "nearness" of Allah\'s help is a divine certainty.',
      'Hopelessness is a lie. This verse is the truth. Relief is already on its way to you.',
      'When you feel too weak to continue, lean on the fact that Divine intervention is imminent.',
      'Every dark night is followed by a dawn. Allah\'s help is the light that is about to break through your darkness.'
    ],
    context: {
      before: [
        { arabic: 'أَمْ حَسِبْتُمْ أَن تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَأْتِكُم مَّثَلُ الَّذِينَ خَلَوْا مِن قَبْلِكُم', english: 'Or do you think that you will enter Paradise while such [trial] has not yet come to you...', ref: '2:214' }
      ],
      after: [
        { arabic: 'يَسْأَلُونَكَ مَاذَا يُنفِقُونَ', english: 'They ask you what they should spend...', ref: '2:215' }
      ],
      tafsir: 'Revealed during a time of intense hardship for the early Muslims, this verse validates their pain while providing the ultimate reassurance. It teaches us that the greatest trials often precede the greatest victories.'
    }
  },
  {
    id: 'h-muslim-2564-2',
    type: 'HADITH',
    arabic: 'الدِّينُ النَّصِيحَةُ',
    english: 'The Prophet (ﷺ) said: "The religion is sincere advice (Nasihah)."',
    reference: 'Sahih Muslim 55 – sunnah.com/muslim:55',
    emotions: ['Angry', 'Arrogant', 'Purpose', 'Lonely'],
    examples: [
      'When you are angry with someone, try to offer sincere advice with love rather than harsh criticism.',
      'Arrogance is cured by being open to the Nasihah of others. None of us is above needing a reminder.',
      'Finding purpose means being a source of sincere goodness for those around you. Nasihah is an act of love.',
      'If you feel lonely, seek out a community where sincere advice is shared. It builds deep, meaningful connections.',
      'Nasihah isn\'t about being "right"; it\'s about wanting the best for your brother or sister in faith.'
    ]
  },
  {
    id: 'q-14-7',
    type: 'QURAN',
    arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    english: 'If you are grateful, I will surely increase you [in favor].',
    reference: 'Ibrahim 14:7',
    emotions: ['Thankful', 'Grateful', 'Happy', 'Discouraged'],
    examples: [
      'When you feel like you don\'t have enough, start thanking Allah for what you *do* have. Watch how your blessings multiply.',
      'Gratitude is the magnet for more favor. A "Grateful" heart is a "Growing" heart.',
      'If you are discouraged, shift your focus to the small mercies in your life. Gratitude changes your perspective and your reality.',
      'Happiness isn\'t having what you want; it\'s wanting what you have and being grateful for it.',
      'This verse is a divine law: the more you appreciate, the more you are given to appreciate.'
    ],
    context: {
      before: [
        { arabic: 'وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', english: 'And [remember] when your Lord proclaimed, "If you are grateful..."', ref: '14:7' }
      ],
      after: [
        { arabic: 'وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ', english: 'But if you deny, indeed, My punishment is severe.', ref: '14:7' }
      ],
      tafsir: 'Gratitude (Shukr) is not just a feeling, but an active recognition of Allah\'s favors. This verse promises that the act of thanking Allah is the key to unlocking even greater abundance.'
    }
  },
  {
    id: 'h-bukhari-6019',
    type: 'HADITH',
    arabic: 'مَنْ لاَ يَرْحَمِ النَّاسَ لاَ يَرْحَمْهُ اللَّهُ',
    english: 'The Prophet (ﷺ) said: "Allah will not be merciful to those who are not merciful to mankind."',
    reference: 'Sahih al-Bukhari 7376 – sunnah.com/bukhari:7376',
    emotions: ['Angry', 'Arrogant', 'Jealous', 'Purpose'],
    examples: [
      'When you are tempted to be harsh or unforgiving, remember that your own mercy from Allah depends on how you treat others.',
      'Arrogance often leads to a lack of empathy. Humility is found in being merciful to every soul you meet.',
      'Jealousy can make us cold toward others. Counter it with mercy and kindness; it heals your own heart too.',
      'Finding purpose means being a channel for Allah\'s mercy on earth. Be the reason someone believes in goodness today.',
      'Mercy is the language of the heart. Speak it fluently, and you will find the doors of Jannah opening for you.'
    ]
  },
  {
    id: 'q-57-4',
    type: 'QURAN',
    arabic: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
    english: 'And He is with you wherever you are.',
    reference: 'Al-Hadid 57:4',
    emotions: ['Lonely', 'Sad', 'Fearful', 'Anxious'],
    examples: [
      'In a crowded room or a silent house, you are never alone. He is with you, seeing your heart and hearing your thoughts.',
      'When you travel to a new place and feel like a stranger, remember that your Best Friend is already there with you.',
      'Fear of the unknown is calmed by the knowledge of His constant presence. He is the companion who never leaves.',
      'Anxiety about being "lost" is cured by the realization that you are always in His sight and under His care.',
      'In moments of deep sadness, feel His presence like a warm embrace. He is with you in your tears and in your joy.'
    ],
    context: {
      before: [
        { arabic: 'يَعْلَمُ مَا يَلِجُ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا', english: 'He knows what penetrates into the earth and what emerges from it...', ref: '57:4' }
      ],
      after: [
        { arabic: 'وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ', english: 'And Allah is Seeing of what you do.', ref: '57:4' }
      ],
      tafsir: 'This verse emphasizes Allah\'s omnipresence and omniscience. It is a reminder of His constant support and a call to be mindful of our actions, knowing that nothing is hidden from Him.'
    }
  },
  {
    id: 'h-muslim-2675-3',
    type: 'HADITH',
    arabic: 'إِنَّ الرِّفْقَ لاَ يَكُونُ فِي شَيْءٍ إِلاَّ زَانَهُ وَلاَ يُنْزَعُ مِنْ شَيْءٍ إِلاَّ شَانَهُ',
    english: 'The Prophet (ﷺ) said: "Gentleness is not found in anything except that it beautifies it, and it is not removed from anything except that it disgraces it."',
    reference: 'Sahih Muslim 2594 – sunnah.com/muslim:2594',
    emotions: ['Angry', 'Arrogant', 'Purpose', 'Weak'],
    examples: [
      'When you are trying to solve a conflict, use gentleness. It will "beautify" the solution and heal the hearts involved.',
      'Arrogance is ugly; gentleness is beautiful. Choose the character that reflects the beauty of your faith.',
      'Finding purpose means bringing beauty into the world. Gentleness is the brush with which you paint your life\'s work.',
      'If you feel weak, don\'t think you need to be "tough" or "harsh." Gentleness is a more powerful and beautiful strength.',
      'Every interaction is an opportunity to add beauty. A gentle word or a soft response is a masterpiece of character.'
    ]
  },
  {
    id: 'q-2-156',
    type: 'QURAN',
    arabic: 'الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
    english: 'Who, when disaster strikes them, say, "Indeed we belong to Allah, and indeed to Him we will return."',
    reference: 'Al-Baqarah 2:156',
    emotions: ['Sad', 'Hopeless', 'Discouraged', 'Fearful'],
    examples: [
      'When you lose something precious, reciting this reminds you that nothing in this world is truly ours. We are all just passing through.',
      'In the face of a major disaster, these words anchor your soul in the reality of the Hereafter. It provides an immediate perspective shift.',
      'Hopelessness fades when you realize that your destination is Allah. The journey might be tough, but the end is with the Most Merciful.',
      'If you are discouraged by a setback, remember that you "belong to Allah." He will never lose what belongs to Him.',
      'This verse is the ultimate statement of resilience. It acknowledges the pain while affirming our eternal connection to the Divine.'
    ],
    context: {
      before: [
        { arabic: 'وَبَشِّرِ الصَّابِرِينَ', english: '...but give good tidings to the patient.', ref: '2:155' }
      ],
      after: [
        { arabic: 'أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِّن رَّبِّهِمْ وَرَحْمَةٌ', english: 'Those are the ones upon whom are blessings from their Lord and mercy...', ref: '2:157' }
      ],
      tafsir: 'This is the "Istirja". It is more than just a phrase for death; it is a philosophy of life. It teaches us to detach from the temporary and attach to the Eternal, finding peace in our ultimate return.'
    }
  },
  {
    id: 'h-bukhari-6011-2',
    type: 'HADITH',
    arabic: 'مَا مِنْ مُسْلِمٍ يُصِيبُهُ أَذًى مِنْ مَرَضٍ فَمَا سِوَاهُ إِلاَّ حَطَّ اللَّهُ بِهِ سَيِّئَاتِهِ كَمَا تَحُطُّ الشَّجَرَةُ وَرَقَهَا',
    english: 'The Prophet (ﷺ) said: "No Muslim is afflicted with any harm, even if it were the prick of a thorn, but that Allah expiates his sins because of that, as a tree sheds its leaves."',
    reference: 'Sahih al-Bukhari 5660 – sunnah.com/bukhari:5660',
    emotions: ['Sad', 'Weak', 'Discouraged', 'Anxious'],
    examples: [
      'When you are feeling sick and miserable, visualize your sins falling away like autumn leaves. Your pain is your purification.',
      'If you are discouraged by a long recovery, remember that every moment of that struggle is making you spiritually lighter.',
      'Sadness and "harm" are not signs of Allah\'s anger, but often signs of His cleaning process for your soul.',
      'When you feel weak, know that Allah is using that very weakness to strengthen your spiritual standing.',
      'Nothing you endure is wasted. Even the smallest "thorn" of anxiety is recognized and rewarded by the Most Appreciative.'
    ]
  },
  {
    id: 'q-6-162',
    type: 'QURAN',
    arabic: 'قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ',
    english: 'Say, "Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds."',
    reference: 'Al-An\'am 6:162',
    emotions: ['Purpose', 'Lonely', 'Sad', 'Arrogant'],
    examples: [
      'Finding purpose becomes simple when you dedicate every act—even your daily chores—to Allah. Everything becomes worship.',
      'When you feel lonely, remember that your whole life is "for Allah." He is the only audience that truly matters.',
      'If you are sad about worldly losses, this verse reminds you that your life\'s true value is in its connection to the Lord of the worlds.',
      'Arrogance is cured by the realization that your life and death are not your own. You are a servant of the Almighty.',
      'This verse is the ultimate mission statement for a believer. It unifies every aspect of existence under a single, divine purpose.'
    ],
    context: {
      before: [
        { arabic: 'قُلْ إِنَّنِي هَدَانِي رَبِّي إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ', english: 'Say, "Indeed, my Lord has guided me to a straight path..."', ref: '6:161' }
      ],
      after: [
        { arabic: 'لَا شَرِيكَ لَهُ ۖ وَبِذَٰلِكَ أُمِرْتُ وَأَنَا أَوَّلُ الْمُسْلِمِينَ', english: 'No partner has He. And this I have been commanded...', ref: '6:163' }
      ],
      tafsir: 'This verse is a declaration of total devotion (Ikhlas). It teaches us that the goal of a believer is to align their entire existence—both spiritual and material—with the pleasure of Allah.'
    }
  },
  {
    id: 'h-muslim-2586-2',
    type: 'HADITH',
    arabic: 'الْبِرُّ مَا اطْمَأَنَّتْ إِلَيْهِ النَّفْسُ وَاطْمَأَنَّ إِلَيْهِ الْقَلْبُ',
    english: 'The Prophet (ﷺ) said: "Righteousness is that which the soul feels at ease with and the heart feels at ease with."',
    reference: 'Musnad Ahmad 18028 – sunnah.com/ahmad:18028',
    emotions: ['Anxious', 'Purpose', 'Insecure', 'Weak'],
    examples: [
      'When you are anxious about a choice, listen to your heart. If it feels "at ease," it is likely the path of righteousness.',
      'Finding purpose means seeking the "ease" of a clean conscience. Righteousness is the most comfortable way to live.',
      'If you feel insecure about your actions, aim for the peace that comes from doing what is right. Goodness is its own reward.',
      'Healing your soul begins with aligning your actions with the natural "fit" of your heart\'s innate goodness.',
      'When you are confused, remember that Allah has placed a compass in your heart. Follow the path that brings true tranquility.'
    ]
  },
  {
    id: 'q-2-186',
    type: 'QURAN',
    arabic: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',
    english: 'And when My servants ask you, [O Muhammad], concerning Me - indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.',
    reference: 'Al-Baqarah 2:186',
    emotions: ['Lonely', 'Sad', 'Weak', 'Anxious'],
    examples: [
      'When you feel like your prayers are hitting a ceiling, remember this promise. He is near and He is listening.',
      'Loneliness is a feeling, but the reality is that Allah is closer to you than anyone else.',
      'If you are anxious about a problem, talk to Him. The very act of calling upon Him brings peace to the heart.',
      'You don\'t need a middleman to talk to your Creator. He is waiting for *your* voice.',
      'Every sincere Dua is a seed of hope planted in the garden of Divine response.'
    ],
    context: {
      before: [
        { arabic: 'شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ', english: 'The month of Ramadhan [is that] in which was revealed the Qur\'an...', ref: '2:185' }
      ],
      after: [
        { arabic: 'فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ', english: 'So let them respond to Me [by obedience] and believe in Me that they may be [rightly] guided.', ref: '2:186' }
      ],
      tafsir: 'This verse is unique because it doesn\'t start with "Say" (Qul). It is a direct response from Allah to His servants, emphasizing His immediate proximity and His readiness to answer our calls.'
    }
  },
  {
    id: 'h-bukhari-6407-3',
    type: 'HADITH',
    arabic: 'أَنَا عِنْدَ ظَنِّ عَبْدِي بِي',
    english: 'Allah says: "I am as My servant thinks I am."',
    reference: 'Sahih al-Bukhari 7405 – sunnah.com/bukhari:7405',
    emotions: ['Hopeless', 'Discouraged', 'Anxious', 'Fearful'],
    examples: [
      'If you expect mercy from Allah, you will find it. If you expect help, it will come. Your mindset matters.',
      'When you feel hopeless, remind yourself that Allah is more Merciful than you can imagine. Think well of Him.',
      'Anxiety is often a result of thinking the worst. Shift your thoughts to the infinite goodness of your Creator.',
      'This Hadith is an invitation to optimism. Allah is ready to be whatever source of hope you need Him to be.',
      'Don\'t let your sins make you think poorly of Allah\'s willingness to forgive. He is the Most Forgiving.'
    ]
  },
  {
    id: 'q-94-5',
    type: 'QURAN',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
    english: 'For indeed, with hardship [will be] ease.',
    reference: 'Ash-Sharh 94:5',
    emotions: ['Sad', 'Weak', 'Discouraged', 'Hopeless'],
    examples: [
      'The ease isn\'t coming *after* the hardship; it is often hidden right *inside* it. Look for the small mercies.',
      'When you feel overwhelmed, remember that the One who sent the trial also sent the strength to endure it.',
      'If you are discouraged by a long struggle, know that the "ease" is a divine promise that cannot be broken.',
      'Every difficulty is a doorway to a new level of growth and understanding. The ease is in the transformation.',
      'This verse is a rhythmic reminder that life is a balance. No matter how heavy the burden, the relief is already present.'
    ],
    context: {
      before: [
        { arabic: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ', english: 'Did We not expand for you, [O Muhammad], your breast?', ref: '94:1' }
      ],
      after: [
        { arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', english: 'Indeed, with hardship [will be] ease.', ref: '94:6' }
      ],
      tafsir: 'By repeating the phrase, Allah emphasizes the certainty of relief. Scholars note that the "hardship" is mentioned with a definite article, while "ease" is indefinite, suggesting that one hardship is always accompanied by multiple forms of ease.'
    }
  },
  {
    id: 'h-muslim-2699-3',
    type: 'HADITH',
    arabic: 'لَوْ لَمْ تُذْنِبُوا لَذَهَبَ اللَّهُ بِكُمْ وَلَجَاءَ بِقَوْمٍ يُذْنِبُونَ فَيَسْتَغْفِرُونَ اللَّهَ فَيَغْفِرُ لَهُمْ',
    english: 'The Prophet (ﷺ) said: "If you were not to commit sins, Allah would have swept you out of existence and would have replaced you by another people who have committed sin, and then asked forgiveness from Allah, and He would have granted it to them."',
    reference: 'Sahih Muslim 2749 – sunnah.com/muslim:2749',
    emotions: ['Sad', 'Hopeless', 'Discouraged', 'Weak'],
    examples: [
      'Allah doesn\'t want you to be perfect; He wants you to be sincere. Your return to Him is what He loves most.',
      'If you feel like a "bad Muslim" because you struggle, remember that your struggle is part of the human design.',
      'Hopelessness is a trap from Shaytan. Allah says the "best" people are those who keep turning back to Him.',
      'When you feel weak, don\'t run away from Allah. Run *to* Him. He created you knowing you would need His mercy.',
      'This Hadith is a profound reminder that our flaws are the very things that connect us to the infinite ocean of Divine forgiveness.'
    ]
  },
  {
    id: 'q-39-53',
    type: 'QURAN',
    arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',
    english: 'Say, "O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah."',
    reference: 'Az-Zumar 39:53',
    emotions: ['Hopeless', 'Sad', 'Discouraged', 'Weak'],
    examples: [
      'No matter how far you\'ve wandered, the road back to Allah is always open. Despair is not an option.',
      'If you feel like you\'ve "messed up" too much, this verse is a direct call from your Creator to come home.',
      'Allah calls the sinners "My servants." He still claims you as His own, even when you feel unworthy.',
      'Despair is a wall that Shaytan builds. This verse is the light that shatters that wall.',
      'Your past does not define your future with Allah. His mercy is greater than any mistake you could ever make.'
    ],
    context: {
      before: [
        { arabic: 'وَأَنِيبُوا إِلَىٰ رَبِّكُمْ وَأَسْلِمُوا لَهُ', english: 'And return [in repentance] to your Lord and submit to Him...', ref: '39:54' }
      ],
      after: [
        { arabic: 'إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ', english: 'Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.', ref: '39:53' }
      ],
      tafsir: 'This is considered the most hopeful verse in the Quran. It was revealed to reassure those who felt their past sins were too great to be forgiven, emphasizing that Allah\'s mercy is absolute and all-encompassing.'
    }
  },
  {
    id: 'h-bukhari-6407-4',
    type: 'HADITH',
    arabic: 'إِنَّ رَحْمَتِي سَبَقَتْ غَضَبِي',
    english: 'Allah says: "My Mercy prevails over My Wrath."',
    reference: 'Sahih al-Bukhari 7404 – sunnah.com/bukhari:7404',
    emotions: ['Fearful', 'Sad', 'Hopeless', 'Discouraged'],
    examples: [
      'When you are afraid of Allah\'s judgment, remember that His default state toward you is one of infinite mercy.',
      'If you feel hopeless, anchor yourself in this divine law. Mercy is the leading force in the universe.',
      'Sadness often comes from feeling unloved. This Hadith is a reminder that you are surrounded by a mercy that is faster and stronger than anything else.',
      'Don\'t let your fears overshadow the reality of Allah\'s kindness. He wants to forgive you more than He wants to punish you.',
      'This is the ultimate safety net for the soul. No matter what happens, you are falling into the arms of the Most Merciful.'
    ]
  },
  {
    id: 'q-2-286',
    type: 'QURAN',
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    english: 'Allah does not charge a soul except [with that within] its capacity.',
    reference: 'Al-Baqarah 2:286',
    emotions: ['Weak', 'Anxious', 'Discouraged', 'Sad'],
    examples: [
      'When you feel like you can\'t handle another day, remember that Allah knows your strength better than you do. You *can* do this.',
      'If you are anxious about a heavy responsibility, trust that you were chosen for it because you have the capacity to carry it.',
      'Discouragement is a feeling, but this verse is a fact. You are not being tested beyond what you can endure.',
      'When life feels too heavy, it\'s a sign that you are growing. Your capacity is expanding, and Allah is with you.',
      'This verse is a divine vote of confidence in your resilience. You are stronger than you think.'
    ],
    context: {
      before: [
        { arabic: 'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ', english: 'The Messenger has believed in what was revealed to him from his Lord...', ref: '2:285' }
      ],
      after: [
        { arabic: 'رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا', english: 'Our Lord, do not impose blame upon us if we have forgotten or erred...', ref: '2:286' }
      ],
      tafsir: 'The final verse of Al-Baqarah is a profound prayer and a statement of Divine justice. It reassures us that Allah is not a harsh taskmaster, but a Merciful Creator who understands our limits.'
    }
  },
  {
    id: 'h-muslim-2675-4',
    type: 'HADITH',
    arabic: 'إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلاً أَنْ يُتْقِنَهُ',
    english: 'The Prophet (ﷺ) said: "Allah loves that when one of you does a job, he does it with proficiency (Itqan)."',
    reference: 'Al-Mu\'jam al-Awsat 897 – sunnah.com/ahmad:18028',
    emotions: ['Purpose', 'Demotivated', 'Weak', 'Arrogant'],
    examples: [
      'Finding purpose in your work means doing it for the love of Allah. Excellence is an act of worship.',
      'If you are demotivated, focus on doing just one small task perfectly. It will lift your spirit and please your Creator.',
      'Proficiency isn\'t about being the "best" in the world; it\'s about doing *your* best with what you have.',
      'When you feel weak, don\'t worry about doing "everything." Just do what you can, and do it with care.',
      'Itqan is a form of gratitude. It shows that you value the talents and opportunities Allah has given you.'
    ]
  }
];
