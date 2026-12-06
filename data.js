// SpeakDaily - Curriculum Data, Challenges, Role-plays & Vocabulary

window.SPEAK_DATA = {
  LEVELS: [
    {
      id: 'beginner',
      name: 'Beginner (A1 - A2)',
      tagline: 'Foundations & Clear Articulation',
      badge: 'Starter',
      color: 'blue',
      description: 'Build confidence with everyday phrases, clear vowel sounds, and simple conversation flows.',
      dailyTargetMinutes: 10,
      xpMultiplier: 1.0,
      recommendedVoiceRate: 0.85
    },
    {
      id: 'intermediate',
      name: 'Intermediate (B1 - B2)',
      tagline: 'Fluency & Conversational Flow',
      badge: 'Flow',
      color: 'purple',
      description: 'Expand your vocabulary with idioms, transition words, and impromptu opinions in everyday and work situations.',
      dailyTargetMinutes: 15,
      xpMultiplier: 1.2,
      recommendedVoiceRate: 0.95
    },
    {
      id: 'advanced',
      name: 'Advanced (C1 - C2)',
      tagline: 'Nuance & Executive Communication',
      badge: 'Mastery',
      color: 'indigo',
      description: 'Master persuasive rhetoric, concise executive communication, subtle humor, and sophisticated vocabulary.',
      dailyTargetMinutes: 20,
      xpMultiplier: 1.5,
      recommendedVoiceRate: 1.0
    }
  ],

  DAILY_CHALLENGES: [
    {
      id: 'challenge-1',
      level: 'beginner',
      title: 'My Morning Energy Booster',
      category: 'Daily Routine',
      tagline: 'Describe the first hour of your day with vivid sensory words.',
      prompt: 'Describe what you do within the first 60 minutes after waking up. What wakes you up, what do you eat or drink, and how do you prepare mentally for the day?',
      targetTimeSeconds: 45,
      bonusXP: 60,
      prepPoints: [
        'Start with: "As soon as my alarm rings at..."',
        'Mention your favorite beverage (tea, coffee, or lemon water)',
        'Use at least 3 sequence words: first, then, after that, finally'
      ],
      targetVocabulary: ['routine', 'refreshing', 'cappuccino', 'stretch', 'energized'],
      sampleResponse: 'As soon as my alarm rings at 7 AM, I stretch and drink a glass of fresh water. Then, I prepare a warm cappuccino. The aroma is very refreshing. After that, I spend ten minutes planning my day, which makes me feel organized and energized.'
    },
    {
      id: 'challenge-2',
      level: 'intermediate',
      title: 'Turning a Bad Day Around',
      category: 'Mindset & Fluency',
      tagline: 'Express empathy and constructive problem-solving.',
      prompt: 'Talk about a time when unexpected news or a mistake ruined your plans. How did you react initially, and what did you do to turn the situation around?',
      targetTimeSeconds: 60,
      bonusXP: 80,
      prepPoints: [
        'Set the scene with context: where were you and what went wrong?',
        'Use contrasting connectors: "However", "Even though", "On the bright side"',
        'Conclude with the lesson you took away'
      ],
      targetVocabulary: ['unforeseen', 'perspective', 'resilient', 'pivoted', 'silver lining'],
      sampleResponse: 'A few months ago, a client canceled a key meeting at the last minute after I spent days preparing. Initially, I felt frustrated. However, I decided to look for a silver lining. I used that freed-up time to refine our proposal and conduct more research. When we finally met, the presentation was ten times better, and we closed the deal. It taught me the power of staying resilient.'
    },
    {
      id: 'challenge-3',
      level: 'advanced',
      title: 'The AI Paradox: Human Creativity vs Automation',
      category: 'Thought Leadership',
      tagline: 'Deliver an impromptu persuasive 90-second perspective.',
      prompt: 'Will AI enhance or erode genuine human creativity? Take a clear stance and defend your viewpoint using concrete examples and nuanced vocabulary.',
      targetTimeSeconds: 90,
      bonusXP: 100,
      prepPoints: [
        'Open with a thought-provoking thesis statement',
        'Acknowledge the counter-argument before dismantling it ("While critics argue...")',
        'Highlight the irreplaceable human element: emotional resonance and lived experience'
      ],
      targetVocabulary: ['catalyst', 'indispensable', 'homogenize', 'nuance', 'authenticity'],
      sampleResponse: 'Rather than eroding human creativity, artificial intelligence functions as a formidable catalyst for it. While skeptics worry that algorithms will homogenize art and writing, AI merely automates repetitive synthesis. What remains truly indispensable is lived experience, vulnerability, and intentional nuance—qualities an algorithm cannot experience. The future belongs not to machines alone, but to visionaries who harness technology to amplify genuine human authenticity.'
    },
    {
      id: 'challenge-4',
      level: 'beginner',
      title: 'My Favorite Local Spot',
      category: 'Description & Places',
      tagline: 'Practice adjectives of place, atmosphere, and feeling.',
      prompt: 'Tell a friend about your favorite cafe, park, or corner in your city. Why is it special to you, and what makes the atmosphere memorable?',
      targetTimeSeconds: 45,
      bonusXP: 60,
      prepPoints: [
        'Name the location and where it is situated',
        'Describe the sights, sounds, or smells',
        'Say who you like going there with'
      ],
      targetVocabulary: ['cozy', 'bustling', 'atmosphere', 'peaceful', 'favorite'],
      sampleResponse: 'My favorite spot is a small cozy bookshop cafe tucked behind Main Street. Unlike the bustling downtown avenues, this place is remarkably peaceful. Soft jazz plays in the background, and the scent of roasted coffee beans is comforting. I love going there on Sunday afternoons to read and unwind.'
    },
    {
      id: 'challenge-5',
      level: 'intermediate',
      title: 'A Hobby That Taught Me Patience',
      category: 'Storytelling',
      tagline: 'Combine past tenses and reflective vocabulary.',
      prompt: 'Share a hobby or skill you picked up that tested your patience. How did you push past the initial frustration of being a beginner?',
      targetTimeSeconds: 60,
      bonusXP: 80,
      prepPoints: [
        'Describe the early hurdle or steep learning curve',
        'Explain the moment things started clicking',
        'Share how this skill affects your daily life today'
      ],
      targetVocabulary: ['steep learning curve', 'perseverance', 'breakthrough', 'gratifying', 'consistency'],
      sampleResponse: 'When I first started learning the guitar, my fingertips hurt and switching chords felt painfully slow. There was definitely a steep learning curve. But with ten minutes of daily consistency, I experienced a breakthrough in the third week. Finally hearing smooth melody lines was incredibly gratifying. It taught me that perseverance always beats fleeting motivation.'
    }
  ],

  TONGUE_TWISTERS: [
    {
      id: 'tt-1',
      title: 'The Sibilant Seashore',
      targetSound: 'Distinguishing /s/ and /ʃ/ (sh vs s)',
      phrase: 'She sells seashells by the seashore, and the shells she sells are seashells for sure.',
      phonetic: '/ʃiː sɛlz ˈsiːˌʃɛlz baɪ ðə ˈsiːˌʃɔːr/',
      difficulty: 'Medium',
      tip: 'Keep tongue tip back for "sh" with rounded lips; slide tongue forward near top teeth for crisp "s".'
    },
    {
      id: 'tt-2',
      title: 'Plosive Perfection',
      targetSound: 'Crisp /p/ plosive aspiration',
      phrase: 'Peter Piper picked a peck of pickled peppers. How many pickled peppers did Peter Piper pick?',
      phonetic: '/ˈpiːtər ˈpaɪpər pɪkt ə pɛk əv ˈpɪkəld ˈpɛpərz/',
      difficulty: 'Challenging',
      tip: 'Feel a gentle puff of air released from your lips on each "P" sound.'
    },
    {
      id: 'tt-3',
      title: 'Liquid Consonants: R vs L',
      targetSound: 'Clean contrast between /r/ and /l/',
      phrase: 'Red lorry, yellow lorry, red lorry, yellow lorry.',
      phonetic: '/rɛd ˈlɔːri, ˈjɛloʊ ˈlɔːri/',
      difficulty: 'Hard',
      tip: 'On /l/, tap the tip of your tongue against the roof behind your teeth. On /r/, pull the tongue back without touching the roof.'
    },
    {
      id: 'tt-4',
      title: 'The Voiceless Dental Fricative',
      targetSound: 'Targeting the /θ/ "th" sound',
      phrase: 'The thirty-three thieves thought that they thrilled the throne throughout Thursday.',
      phonetic: '/ðə ˈθɜːrti θriː θiːvz θɔːt ðæt ðeɪ θrɪld ðə θroʊn θruːˈaʊt ˈθɜːrzdeɪ/',
      difficulty: 'Expert',
      tip: 'Place the tip of your tongue lightly between your upper and lower teeth, releasing a gentle stream of air.'
    }
  ],

  WORDS_OF_THE_DAY: [
    {
      word: 'Eloquent',
      phonetic: '/ˈel.ə.kwənt/',
      partOfSpeech: 'adjective',
      level: 'intermediate',
      definition: 'Fluent or persuasive in speaking or writing; expressing oneself clearly and effectively.',
      exampleSentence: 'Her eloquent defense of the project convinced even the most skeptical executives.',
      synonyms: ['articulate', 'expressive', 'persuasive', 'fluent'],
      antonyms: ['inarticulate', 'hesitant', 'unclear'],
      collocations: ['an eloquent speaker', 'eloquent speech', 'eloquent silence'],
      dailyChallengePrompt: 'Use "eloquent" to describe someone you admire whose public speaking captivated an audience.'
    },
    {
      word: 'Resilience',
      phonetic: '/rɪˈzɪl.jəns/',
      partOfSpeech: 'noun',
      level: 'intermediate',
      definition: 'The capacity to recover quickly from difficulties; toughness and mental fortitude.',
      exampleSentence: 'Throughout the pandemic, the team displayed remarkable resilience under high pressure.',
      synonyms: ['perseverance', 'grit', 'tenacity', 'adaptability'],
      antonyms: ['fragility', 'vulnerability', 'weakness'],
      collocations: ['show remarkable resilience', 'emotional resilience', 'test one\'s resilience'],
      dailyChallengePrompt: 'Speak for 30 seconds about a challenge that tested your personal resilience.'
    },
    {
      word: 'Meticulous',
      phonetic: '/məˈtɪk.jə.ləs/',
      partOfSpeech: 'adjective',
      level: 'advanced',
      definition: 'Showing great attention to detail; very careful and precise.',
      exampleSentence: 'Thanks to her meticulous research, our product launch occurred without a single flaw.',
      synonyms: ['thorough', 'diligent', 'scrupulous', 'painstaking'],
      antonyms: ['careless', 'sloppy', 'negligent'],
      collocations: ['meticulous attention to detail', 'meticulous planning', 'meticulous records'],
      dailyChallengePrompt: 'Describe a project where meticulous planning proved crucial to success.'
    },
    {
      word: 'Articulate',
      phonetic: '/ɑːrˈtɪk.jə.leɪt/',
      partOfSpeech: 'verb & adjective',
      level: 'intermediate',
      definition: 'Able to express thoughts and ideas clearly and effectively; to enunciate words distinctly.',
      exampleSentence: 'He was able to articulate complex technical ideas in simple, compelling terms.',
      synonyms: ['express', 'convey', 'enunciate', 'communicate'],
      antonyms: ['mumble', 'garble', 'suppress'],
      collocations: ['clearly articulate', 'articulate an argument', 'an articulate spokesperson'],
      dailyChallengePrompt: 'Articulate three personal goals you want to accomplish over the next six months.'
    }
  ],

  PRONUNCIATION_PHRASES: [
    {
      id: 'p-1',
      phrase: 'Specifically, I would appreciate your perspective.',
      level: 'intermediate',
      phonetic: '/spəˈsɪf.ɪ.kli, aɪ wʊd əˈpriː.ʃi.eɪt jɔːr pərˈspek.tɪv/',
      targetWords: ['Specifically', 'appreciate', 'perspective'],
      tip: 'Do not drop the first syllable in "spe-cif-i-cal-ly". Blend "would appreciate" smoothly without a harsh pause.',
      words: [
        { text: 'Specifically,', ipa: '/spəˈsɪf.ɪ.kli/', keySound: 'short /ɪ/ and clean /k/' },
        { text: 'I', ipa: '/aɪ/', keySound: 'open diphthong' },
        { text: 'would', ipa: '/wʊd/', keySound: 'silent l, soft /ʊ/' },
        { text: 'appreciate', ipa: '/əˈpriː.ʃi.eɪt/', keySound: 'middle /ʃi/ glide' },
        { text: 'your', ipa: '/jɔːr/', keySound: 'relaxed liquid' },
        { text: 'perspective.', ipa: '/pərˈspek.tɪv/', keySound: 'stress on /spek/' }
      ]
    },
    {
      id: 'p-2',
      phrase: 'Could you elaborate on the schedule for tomorrow?',
      level: 'beginner',
      phonetic: '/kʊd juː iˈlæb.ə.reɪt ɑːn ðə ˈskedʒ.uːl fɔːr təˈmɑːr.oʊ/',
      targetWords: ['elaborate', 'schedule', 'tomorrow'],
      tip: 'Notice how "Could you" links naturally into /kʊd-ju/ or /kʊdʒu/. Stress the second syllable in "e-LAB-o-rate".',
      words: [
        { text: 'Could', ipa: '/kʊd/', keySound: 'soft plosive, silent l' },
        { text: 'you', ipa: '/juː/', keySound: 'connected link' },
        { text: 'elaborate', ipa: '/iˈlæb.ə.reɪt/', keySound: 'stress on /læb/' },
        { text: 'on', ipa: '/ɑːn/', keySound: 'short vowel' },
        { text: 'the', ipa: '/ðə/', keySound: 'soft voiced th' },
        { text: 'schedule', ipa: '/ˈskedʒ.uːl/', keySound: '/sk/ cluster and /dʒ/' },
        { text: 'for', ipa: '/fɔːr/', keySound: 'reduced preposition' },
        { text: 'tomorrow?', ipa: '/təˈmɑːr.oʊ/', keySound: 'schwa /tə/ start' }
      ]
    },
    {
      id: 'p-3',
      phrase: 'We must balance innovative technology with human empathy.',
      level: 'advanced',
      phonetic: '/wiː mʌst ˈbæl.əns ˈɪn.ə.veɪ.tɪv tekˈnɑː.lə.dʒi wɪð ˈhjuː.mən ˈem.pə.θi/',
      targetWords: ['innovative', 'technology', 'empathy'],
      tip: 'Keep "technology" stress on the second syllable: tek-NOL-uh-jee. Finish "empathy" with a crisp voiceless /θ/.',
      words: [
        { text: 'We', ipa: '/wiː/', keySound: 'clear vowel' },
        { text: 'must', ipa: '/mʌst/', keySound: 'central vowel' },
        { text: 'balance', ipa: '/ˈbæl.əns/', keySound: 'flat a sound' },
        { text: 'innovative', ipa: '/ˈɪn.ə.veɪ.tɪv/', keySound: 'stress on first in-' },
        { text: 'technology', ipa: '/tekˈnɑː.lə.dʒi/', keySound: 'stress on -nol-' },
        { text: 'with', ipa: '/wɪð/', keySound: 'voiced th glide' },
        { text: 'human', ipa: '/ˈhjuː.mən/', keySound: 'aspirated /h/' },
        { text: 'empathy.', ipa: '/ˈem.pə.θi/', keySound: 'soft /θ/ sound' }
      ]
    },
    {
      id: 'p-4',
      phrase: 'I am thoroughly comfortable with these responsibilities.',
      level: 'intermediate',
      phonetic: '/aɪ æm ˈθɝː.oʊ.li ˈkʌmft.ə.bəl wɪð ðiːz rɪˌspɑːn.səˈbɪl.ə.t̬iz/',
      targetWords: ['thoroughly', 'comfortable', 'responsibilities'],
      tip: 'Native speakers say "comfortable" with 3 syllables: "KUMF-ter-bul". Avoid saying "com-for-ta-ble".',
      words: [
        { text: 'I', ipa: '/aɪ/', keySound: 'diphthong' },
        { text: 'am', ipa: '/æm/', keySound: 'short a' },
        { text: 'thoroughly', ipa: '/ˈθɝː.oʊ.li/', keySound: 'unvoiced th /θ/' },
        { text: 'comfortable', ipa: '/ˈkʌmft.ə.bəl/', keySound: '3 syllables: KUMF-ter-bul' },
        { text: 'with', ipa: '/wɪð/', keySound: 'soft th' },
        { text: 'these', ipa: '/ðiːz/', keySound: 'voiced th /ð/' },
        { text: 'responsibilities.', ipa: '/rɪˌspɑːn.səˈbɪl.ə.t̬iz/', keySound: 'melody & rhythm' }
      ]
    }
  ],

  ROLEPLAY_SCENARIOS: [
    {
      id: 'tech_interview',
      title: 'The Tech Job Interview',
      level: 'intermediate',
      role: 'Candidate interviewing for a Software / Product role',
      partnerName: 'Liam Chen',
      partnerTitle: 'Engineering Director & Hiring Lead',
      avatar: '👨‍💼',
      scenarioBrief: 'You are interviewing for your dream role. Liam will ask about your problem-solving process, how you resolve disagreements, and your vision.',
      objectives: [
        { id: 'obj-1', text: 'Introduce yourself with a concise elevator pitch', completed: false },
        { id: 'obj-2', text: 'Share a concrete example using the STAR method (Situation, Task, Action, Result)', completed: false },
        { id: 'obj-3', text: 'Ask an insightful question about engineering culture or team goals', completed: false }
      ],
      initialGreeting: "Welcome to the interview! We were genuinely impressed with your background. To kick things off, could you tell me a little bit about yourself and what drove you to apply for this position?",
      starterPills: [
        "Thanks for having me, Liam. Over the past few years, I've focused on...",
        "I'm excited to be here. My background is in solving complex problems...",
        "It's a pleasure to meet you. What drew me specifically to your team is..."
      ],
      vocabHints: ['collaborative', 'streamlined', 'milestone', 'initiative', 'scalability']
    },
    {
      id: 'coffee_shop',
      title: 'Ordering at a Specialty Cafe',
      level: 'beginner',
      role: 'Customer ordering morning drinks & breakfast',
      partnerName: 'Sophia Miller',
      partnerTitle: 'Friendly Barista',
      avatar: '☕',
      scenarioBrief: 'You just walked into a popular neighborhood espresso bar. Practice polite ordering, customizing milk and sweetness, and asking for pastry warming.',
      objectives: [
        { id: 'obj-1', text: 'Greet politely and order a beverage with custom milk choice', completed: false },
        { id: 'obj-2', text: 'Inquire if they have fresh almond croissants or pastries', completed: false },
        { id: 'obj-3', text: 'Confirm payment method and ask for the guest Wi-Fi code', completed: false }
      ],
      initialGreeting: "Good morning! Welcome to Roasters & Beans. How's your day going so far, and what can I brew up for you today?",
      starterPills: [
        "Good morning! I'd love a medium iced oat vanilla latte, please.",
        "Hi! Could you make me a flat white with whole milk, extra hot?",
        "Hello! What roast do you recommend for a pour-over this morning?"
      ],
      vocabHints: ['decaf', 'oat milk', 'warmed up', 'tap to pay', 'to-go cup']
    },
    {
      id: 'salary_negotiation',
      title: 'Salary & Role Promotion Discussion',
      level: 'advanced',
      role: 'Team Lead meeting with Department VP',
      partnerName: 'Marcus Vance',
      partnerTitle: 'Vice President of Global Operations',
      avatar: '💼',
      scenarioBrief: 'It is your annual review meeting. You want to present your quantifiable achievements, reference market compensation benchmarks, and propose a senior title promotion.',
      objectives: [
        { id: 'obj-1', text: 'Highlight at least two measurable wins delivered over the past year', completed: false },
        { id: 'obj-2', text: 'Present your salary adjustment request professionally with market data', completed: false },
        { id: 'obj-3', text: 'Establish clear next steps and follow-up timeline', completed: false }
      ],
      initialGreeting: "Thanks for coming in. You've had quite a busy year with the global rollout. I'd love to hear your reflection on performance and where you'd like to steer your career next.",
      starterPills: [
        "Thank you, Marcus. Looking back at this year, our team beat our delivery target by 22%...",
        "I appreciate the opportunity to talk. I wanted to review our key outcomes and discuss expanding my scope...",
        "Thanks for setting time aside. Given the expansion of my responsibilities, I've prepared market research..."
      ],
      vocabHints: ['quantifiable metrics', 'market alignment', 'strategic oversight', 'value proposition', 'comp package']
    },
    {
      id: 'doctor_consultation',
      title: 'Doctor & Clinic Consultation',
      level: 'intermediate',
      role: 'Patient describing persistent symptoms',
      partnerName: 'Dr. Emma Watson',
      partnerTitle: 'General Physician',
      avatar: '👩‍⚕️',
      scenarioBrief: 'You have had recurring headaches and fatigue for the past two weeks. Practice describing physical sensations, duration, and asking about treatment side effects.',
      objectives: [
        { id: 'obj-1', text: 'Accurately describe your symptoms and when they began', completed: false },
        { id: 'obj-2', text: 'Mention your lifestyle habits (screen time, sleep, hydration)', completed: false },
        { id: 'obj-3', text: 'Ask about prescription dosage and possible side effects', completed: false }
      ],
      initialGreeting: "Hello there, come on in and take a seat. What brings you into the clinic today? Tell me how you've been feeling lately.",
      starterPills: [
        "Hello Doctor. For the past two weeks, I've had persistent dull headaches...",
        "Thank you. Lately I've been experiencing severe fatigue and neck tension...",
        "Hi Doctor Watson. I've noticed a throbbing sensation behind my eyes, especially after work."
      ],
      vocabHints: ['throbbing pain', 'intermittent', 'fatigue', 'prescription', 'drowsiness']
    },
    {
      id: 'airport_assistance',
      title: 'Airport Check-in & Gate Assistance',
      level: 'beginner',
      role: 'Passenger with a connecting flight inquiry',
      partnerName: 'Alex Rivera',
      partnerTitle: 'Senior Gate Agent',
      avatar: '✈️',
      scenarioBrief: 'Your inbound flight arrived 30 minutes late, leaving you with only 25 minutes to catch your connecting international flight. Practice urgent yet polite inquiry.',
      objectives: [
        { id: 'obj-1', text: 'Explain your connecting flight situation and flight number', completed: false },
        { id: 'obj-2', text: 'Inquire if your checked luggage will transfer automatically', completed: false },
        { id: 'obj-3', text: 'Ask for the fastest terminal transit route or airport shuttle', completed: false }
      ],
      initialGreeting: "Next passenger in line, please! Hello, how can I assist you with your flight connection today?",
      starterPills: [
        "Excuse me, our flight landed late and my connection to London departs in 25 minutes!",
        "Hello! Could you tell me which terminal Gate B42 is located in?",
        "Hi, will my checked bags make it onto flight BA-249 automatically?"
      ],
      vocabHints: ['connecting flight', 'boarding pass', 'terminal shuttle', 'checked baggage', 'priority lane']
    },
    {
      id: 'networking_dinner',
      title: 'International Conference Networking',
      level: 'intermediate',
      role: 'Attendee breaking the ice during evening reception',
      partnerName: 'Olivia Sterling',
      partnerTitle: 'Product Strategy Lead & Speaker',
      avatar: '🥂',
      scenarioBrief: 'You are attending the welcome reception of an international conference. Approach someone standing near the appetizers, start a natural conversation, and exchange contact details.',
      objectives: [
        { id: 'obj-1', text: 'Make a casual opening comment about the keynote speech or venue', completed: false },
        { id: 'obj-2', text: 'Share your background and current project in 2 sentences', completed: false },
        { id: 'obj-3', text: 'Gracefully transition into connecting on LinkedIn before parting', completed: false }
      ],
      initialGreeting: "Hi there! Quite a crowded reception tonight, isn't it? Did you happen to catch the afternoon keynote on global design systems?",
      starterPills: [
        "Yes, absolutely! I thought the speaker's point about user psychology was brilliant.",
        "Hi! Yes I did. The visual case studies were so practical. Are you enjoying the conference?",
        "It really is lively! I was just admiring the venue. What kind of work brings you here?"
      ],
      vocabHints: ['keynote', 'fascinating insight', 'collaborate', 'stay in touch', 'LinkedIn']
    }
  ],

  AI_PERSONAS: [
    {
      id: 'emma',
      name: 'Emma',
      role: 'Friendly English Coach',
      tagline: 'Warm, encouraging, corrects grammar gently',
      avatar: '👩‍🏫',
      accent: 'British English (en-GB)',
      voiceLang: 'en-GB',
      pitch: 1.05,
      rate: 0.9,
      style: 'Tutor',
      description: 'Perfect for beginners. Emma speaks clearly, celebrates every effort, and gives you instant gentle tips to rephrase your sentences more naturally.'
    },
    {
      id: 'liam',
      name: 'Liam',
      role: 'Tech & Career Interviewer',
      tagline: 'Professional, sharp, behavioral questions',
      avatar: '👨‍💼',
      accent: 'American English (en-US)',
      voiceLang: 'en-US',
      pitch: 0.95,
      rate: 1.0,
      style: 'Interviewer',
      description: 'Ideal for job seekers. Liam challenges you with STAR-method inquiries, assesses clarity, and suggests high-impact corporate vocabulary.'
    },
    {
      id: 'sophia',
      name: 'Sophia',
      role: 'Casual Conversationalist',
      tagline: 'Lively, idiomatic, everyday topics',
      avatar: '🎨',
      accent: 'American English (en-US)',
      voiceLang: 'en-US',
      pitch: 1.1,
      rate: 1.02,
      style: 'Friend',
      description: 'Great for casual fluency. Sophia shares pop culture, travel stories, modern slang, and helps you sound like a genuine native speaker.'
    },
    {
      id: 'marcus',
      name: 'Marcus',
      role: 'Executive & Debate Partner',
      tagline: 'Analytical, thought-provoking, rhetoric',
      avatar: '👔',
      accent: 'Canadian English (en-CA)',
      voiceLang: 'en-US',
      pitch: 0.9,
      rate: 0.98,
      style: 'Debater',
      description: 'For advanced learners. Marcus challenges assumptions, asks for evidence, and refines your persuasive articulation and debate poise.'
    }
  ],

  VOCABULARY_CARDS: [
    {
      id: 'v-1',
      word: 'Spontaneous',
      phonetic: '/spɑːnˈteɪ.ni.əs/',
      level: 'intermediate',
      category: 'Personality & Action',
      partOfSpeech: 'adjective',
      definition: 'Happening or done in a natural, often sudden way, without being planned.',
      exampleSentence: 'We took a spontaneous weekend road trip to the coast without even booking a hotel.',
      synonyms: ['unplanned', 'impromptu', 'instinctive', 'natural'],
      antonyms: ['premeditated', 'calculated', 'deliberate'],
      collocations: ['spontaneous decision', 'spontaneous applause', 'a spontaneous laugh'],
      quiz: {
        question: 'Which of the following describes a "spontaneous" action?',
        options: [
          'Scheduling a meeting three weeks in advance',
          'Deciding on impulse to visit an old friend right now',
          'Following a strict written recipe step-by-step',
          'Writing a 10-page project timeline report'
        ],
        correctIndex: 1,
        explanation: 'Spontaneous means doing something natural on a sudden impulse rather than following a strict pre-plan.'
      }
    },
    {
      id: 'v-2',
      word: 'Comprehend',
      phonetic: '/ˌkɑːm.prəˈhend/',
      level: 'beginner',
      category: 'Learning & Mind',
      partOfSpeech: 'verb',
      definition: 'To understand something completely.',
      exampleSentence: 'After reading the explanation twice, I was able to comprehend the entire diagram.',
      synonyms: ['grasp', 'understand', 'fathom', 'perceive'],
      antonyms: ['misunderstand', 'confuse', 'miss'],
      collocations: ['fully comprehend', 'fail to comprehend', 'comprehend the significance'],
      quiz: {
        question: 'What is the closest synonym for "comprehend"?',
        options: [
          'Forget',
          'Argue',
          'Grasp / Understand',
          'Repeat aloud'
        ],
        correctIndex: 2,
        explanation: 'To comprehend is to grasp the meaning or mentally absorb information.'
      }
    },
    {
      id: 'v-3',
      word: 'Meticulous',
      phonetic: '/məˈtɪk.jə.ləs/',
      level: 'advanced',
      category: 'Work & Quality',
      partOfSpeech: 'adjective',
      definition: 'Showing great attention to detail; very careful and precise.',
      exampleSentence: 'His meticulous review of the contract saved the firm from an expensive oversight.',
      synonyms: ['thorough', 'diligent', 'scrupulous', 'exact'],
      antonyms: ['careless', 'sloppy', 'hasty'],
      collocations: ['meticulous attention to detail', 'meticulous preparation', 'meticulous craftsmanship'],
      quiz: {
        question: 'A "meticulous" worker is someone who:',
        options: [
          'Finishes work quickly without checking details',
          'Pays extremely careful attention to every small detail',
          'Frequently arrives late to team meetings',
          'Prefers guessing rather than gathering data'
        ],
        correctIndex: 1,
        explanation: 'Meticulous refers to someone very attentive, thorough, and careful with every single detail.'
      }
    },
    {
      id: 'v-4',
      word: 'Pivotal',
      phonetic: '/ˈpɪv.ə.t̬əl/',
      level: 'intermediate',
      category: 'Strategy & Impact',
      partOfSpeech: 'adjective',
      definition: 'Of crucial importance in relation to the development or success of something else.',
      exampleSentence: 'Securing this partnership played a pivotal role in the startup’s global growth.',
      synonyms: ['crucial', 'vital', 'critical', 'decisive'],
      antonyms: ['insignificant', 'minor', 'trivial'],
      collocations: ['pivotal moment', 'pivotal role', 'pivotal turning point'],
      quiz: {
        question: 'If a decision is "pivotal", it means it is:',
        options: [
          'Unimportant and easily ignored',
          'Critically decisive and has a major impact',
          'Extremely expensive and wasteful',
          'Completely accidental'
        ],
        correctIndex: 1,
        explanation: 'Pivotal comes from the idea of a pivot—a crucial turning point upon which everything else turns.'
      }
    },
    {
      id: 'v-5',
      word: 'Subtle',
      phonetic: '/ˈsʌt.əl/',
      level: 'intermediate',
      category: 'Perception',
      partOfSpeech: 'adjective',
      definition: 'So delicate or precise as to be difficult to analyze, describe, or notice at first.',
      exampleSentence: 'There was a subtle hint of cinnamon in the hot apple cider.',
      synonyms: ['delicate', 'understated', 'nuanced', 'faint'],
      antonyms: ['obvious', 'blatant', 'overbearing'],
      collocations: ['subtle difference', 'subtle hint', 'subtle flavor'],
      quiz: {
        question: 'Remember: The "b" in "subtle" is silent. What does a "subtle change" mean?',
        options: [
          'A loud and dramatic change',
          'A slight, delicate change that might be easily missed',
          'A change that causes immediate disaster',
          'A change that takes ten years to finish'
        ],
        correctIndex: 1,
        explanation: 'Subtle describes something understated, delicate, or slight rather than loud and obvious.'
      }
    },
    {
      id: 'v-6',
      word: 'Ubiquitous',
      phonetic: '/juːˈbɪk.wə.t̬əs/',
      level: 'advanced',
      category: 'Modern World',
      partOfSpeech: 'adjective',
      definition: 'Present, appearing, or found everywhere at the same time.',
      exampleSentence: 'Smartphones have become ubiquitous across virtually every age demographic.',
      synonyms: ['omnipresent', 'everywhere', 'pervasive', 'universal'],
      antonyms: ['rare', 'scarce', 'isolated'],
      collocations: ['ubiquitous presence', 'become ubiquitous', 'almost ubiquitous'],
      quiz: {
        question: 'Which of the following is considered "ubiquitous" in modern cities?',
        options: [
          'Carrier pigeons delivering mail',
          'Smartphones and cellular Wi-Fi',
          'Horse-drawn carriages on highways',
          'Medieval stone castle moats'
        ],
        correctIndex: 1,
        explanation: 'Ubiquitous means found everywhere. Smartphones are present everywhere today.'
      }
    },
    {
      id: 'v-7',
      word: 'Cordial',
      phonetic: '/ˈkɔːr.dʒəl/',
      level: 'beginner',
      category: 'Social Etiquette',
      partOfSpeech: 'adjective',
      definition: 'Warm, friendly, and polite in a pleasant manner.',
      exampleSentence: 'The host extended a cordial welcome to every guest arriving at the reception.',
      synonyms: ['warm', 'genial', 'gracious', 'friendly'],
      antonyms: ['hostile', 'cold', 'aloof'],
      collocations: ['cordial invitation', 'cordial relations', 'cordial smile'],
      quiz: {
        question: 'If you receive a "cordial greeting", how do you feel treated?',
        options: [
          'Ignored and brushed aside',
          'Welcomed warmly and politely',
          'Insulted and judged',
          'Confused and frightened'
        ],
        correctIndex: 1,
        explanation: 'Cordial means warm, friendly, and courteous.'
      }
    },
    {
      id: 'v-8',
      word: 'Pragmatic',
      phonetic: '/præɡˈmæt̬.ɪk/',
      level: 'advanced',
      category: 'Philosophy & Decision Making',
      partOfSpeech: 'adjective',
      definition: 'Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.',
      exampleSentence: 'We adopted a pragmatic approach to meet our product deadline within budget.',
      synonyms: ['practical', 'realistic', 'sensible', 'down-to-earth'],
      antonyms: ['idealistic', 'impractical', 'utopian'],
      collocations: ['pragmatic solution', 'pragmatic approach', 'pragmatic decision'],
      quiz: {
        question: 'A "pragmatic" leader is someone who:',
        options: [
          'Chases impossible theories regardless of cost',
          'Makes sensible decisions based on what works in reality',
          'Refuses to listen to any new ideas',
          'Procrastinates until the last minute'
        ],
        correctIndex: 1,
        explanation: 'Pragmatic means practical, grounded in reality and focusing on what works.'
      }
    }
  ],

  ACHIEVEMENTS: [
    {
      id: 'first_speech',
      title: 'First Words',
      description: 'Record and submit your first spoken response.',
      icon: '🎙️',
      xpReward: 50,
      unlocked: false
    },
    {
      id: 'streak_3',
      title: 'Ignite the Flame',
      description: 'Maintain an active speaking streak for 3 days.',
      icon: '🔥',
      xpReward: 100,
      unlocked: false
    },
    {
      id: 'streak_7',
      title: 'Unstoppable Habit',
      description: 'Reach a full 7-day speaking streak.',
      icon: '⚡',
      xpReward: 250,
      unlocked: false
    },
    {
      id: 'pronunciation_ace',
      title: 'Crystal Clear',
      description: 'Score 90% or higher on any pronunciation drill.',
      icon: '💎',
      xpReward: 80,
      unlocked: false
    },
    {
      id: 'roleplay_master',
      title: 'Method Actor',
      description: 'Complete all 3 mission objectives in a roleplay scenario.',
      icon: '🎭',
      xpReward: 120,
      unlocked: false
    },
    {
      id: 'vocab_wizard',
      title: 'Lexicon Legend',
      description: 'Achieve a perfect score on a 5-question vocabulary quiz.',
      icon: '📚',
      xpReward: 90,
      unlocked: false
    },
    {
      id: 'fluency_hero',
      title: 'Silver Tongue',
      description: 'Speak for a cumulative total of 15 minutes.',
      icon: '🏆',
      xpReward: 200,
      unlocked: false
    },
    {
      id: 'ai_besties',
      title: 'Dynamic Conversationalist',
      description: 'Exchange 6 or more conversational turns with an AI coach.',
      icon: '🤖',
      xpReward: 100,
      unlocked: false
    }
  ],

  PERSONALIZED_PLANS: {
    'career': {
      title: 'Career & Executive Fluency',
      tagline: 'Master interviews, standups, negotiations & boardrooms',
      icon: '💼',
      steps: [
        { title: 'Tech Job Interview Simulation', type: 'roleplay', id: 'tech_interview', duration: '8 min' },
        { title: 'Corporate Vocabulary Drill (Meticulous & Pragmatic)', type: 'vocab', id: 'v-3', duration: '4 min' },
        { title: 'Impromptu Persuasive Challenge: AI Paradox', type: 'challenge', id: 'challenge-3', duration: '3 min' }
      ]
    },
    'everyday': {
      title: 'Everyday Conversational Flow',
      tagline: 'Sound natural, spontaneous, and friendly in any circle',
      icon: '☕',
      steps: [
        { title: 'Morning Energy Booster Prompt', type: 'challenge', id: 'challenge-1', duration: '5 min' },
        { title: 'Casual Chat with Sophia', type: 'chat', id: 'sophia', duration: '6 min' },
        { title: 'Pronunciation: Specifically & Perspective', type: 'pronunciation', id: 'p-1', duration: '4 min' }
      ]
    },
    'accent': {
      title: 'Pronunciation & Accent Polish',
      tagline: 'Articulate tricky sounds with clarity and rhythm',
      icon: '🎯',
      steps: [
        { title: 'Warmup: The Sibilant Seashore Twister', type: 'twister', id: 'tt-1', duration: '3 min' },
        { title: 'Target Phrase: Comfortable & Responsibilities', type: 'pronunciation', id: 'p-4', duration: '6 min' },
        { title: 'Plosive Perfection: Peter Piper', type: 'twister', id: 'tt-2', duration: '4 min' }
      ]
    },
    'travel': {
      title: 'Global Travel & Situational English',
      tagline: 'Navigate airports, cafes, clinics, and hotel lobbies',
      icon: '✈️',
      steps: [
        { title: 'Coffee Shop Ordering Roleplay', type: 'roleplay', id: 'coffee_shop', duration: '5 min' },
        { title: 'Airport Gate & Connection Assistance', type: 'roleplay', id: 'airport_assistance', duration: '6 min' },
        { title: 'Doctor & Clinic Consultation', type: 'roleplay', id: 'doctor_consultation', duration: '5 min' }
      ]
    }
  }
};
