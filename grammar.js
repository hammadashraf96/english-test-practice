// Grammar exercises adapted from "English-exercises" by Areso
// https://github.com/Areso/English-exercises
// Licensed under the GNU Affero General Public License v3.0 (see LICENSE).
// Converted to a single data file for this site. The synonyms deck was left out
// because the original project lists it as needing fixes.
const GRAMMAR = [
 {
  "id": "adjectives",
  "topic": "Superlative and Comparative Adjectives",
  "notes": "If one syllable, then +er / +est<br>E.g. old->older, old->oldest.<br>If one syllable and ends with -e, add +r / +st.<br>E.g. nice->nicer, nice->nicest.<br>If one syllable and ends with a vovel and a consonant (g,t,l,p)<br>then double the consonant +er / +est.<br>E.g. fat->fatter, fat->fattest.<br>If ends in a conosonant and -y, change -y to -i and add -er/est<br>E.g. silly->sillier-silliest, happy->happier->happiest<br>Two or more syllables with 'more' and 'the most'<br>E.g. More colorful, the most delightful<br>But you need to be careful with exceptions<br>Good-better-the best, bad-worse-the worst)<br>Also, these words could be used wit +er/est or more/most:<br>common/cruel/gentle/handsome/likely/narrow<br>pleasant/polite/simple/stupid<br>The is not used with superlatives in predicative position,<br>when we compare the same person or thing in different situations.<br>",
  "cards": [
   {
    "q": "My car is ... (big) car than his",
    "a": "bigger"
   },
   {
    "q": "It is ... (big) building in the town",
    "a": [
     "the biggest",
     "biggest"
    ]
   },
   {
    "q": "This is ...  (small) I have ever seen",
    "a": [
     "the smallest",
     "smallest"
    ]
   },
   {
    "q": "She is ... (cruel) than Cruela!",
    "a": [
     "more cruel",
     "crueler"
    ]
   },
   {
    "q": "He is ... (gentle) than most",
    "a": [
     "more gentle",
     "gentler"
    ]
   },
   {
    "q": "It was ... (bad) day ever!",
    "a": [
     "the worst",
     "worst"
    ]
   },
   {
    "q": "He is ... (good) team member",
    "a": [
     "the best",
     "best"
    ]
   },
   {
    "q": "He is ... (good), whe he works alone",
    "a": [
     "best",
     "the best"
    ]
   }
  ]
 },
 {
  "id": "articles_p1",
  "topic": "Basic usage of articles",
  "notes": "a/an use with a jobs, e.g. he is a doctor, an ambulance driver<br>a/an used with singular, countable nouns. e.g. a potato, an umbrella<br>be careful with _an hour_, _an university_, an user and so on<br>We use the the definite article when a person already knows which thing we are talking about<br>because it was mentioned before or because there's only one of them.<br>When we talk about a particular group of things, we use the.<br>",
  "cards": [
   {
    "q": "I have ... apple",
    "a": "an",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I have ... apples",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I saw some apples back home. Did you bring ... apples?",
    "a": "the",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "Do you like ... children?",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "Could you pickup ... children from school?",
    "a": "the",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "Right not I am not a developer, I am ... user",
    "a": "a",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "Could you add ... sugar to my cofee ... %arg1",
    "a": [
     "",
     "no article",
     "-",
     "some"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I was there for ... hour or two",
    "a": "an",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I was there for ... hour or two",
    "a": "an",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   }
  ]
 },
 {
  "id": "articles_p2",
  "topic": "Basic usage of articles (p2)",
  "notes": "We don't use articles with (move to, or be at) bed, work, home<br>We usually don't the ariticles with school, university, prison and hospital.<br>However, with visiting not as a student/prisoner/patient - the article is needed.<br>",
  "cards": [
   {
    "q": "I am going to ... bed",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I am running to ... work",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I am at ... bed",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I am at ... work",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I start ... work at 9 o'clock",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I finish ... work at 9 o'clock",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "My work? ... work is hard",
    "a": "the",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I go to ... home",
    "a": [
     "",
     "no article",
     "-",
     "some"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "Where am I? I am ... home, dude",
    "a": [
     "",
     "no article",
     "-",
     "some"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "You need to get ... home",
    "a": [
     "",
     "no article",
     "-",
     "some"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I have ... home",
    "a": "a",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I have ... home",
    "a": "a",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "Now we have ... school in our village",
    "a": "a",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "My son %arg1 ... school this year",
    "a": [
     "",
     "no article",
     "-",
     "some"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ],
    "arg1": [
     "started",
     "finished",
     "went to"
    ]
   },
   {
    "q": "I visited ... school to talk with my son's teacher",
    "a": "the",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "My son should be at ... school right now",
    "a": [
     "",
     "no article",
     "-",
     "some"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   }
  ]
 },
 {
  "id": "articles_p3",
  "topic": "Articles and countries",
  "notes": "Usually we don't need articles with countries<br>However, some countries require def. article: the USA(US), the UK, etc<br>Be careful, though: I live in Great Britain<br>Rule of _the_ article: if country has special word, such as Kingdom/Federation/Republic/<br>",
  "cards": [
   {
    "q": "I live in ... Spain",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I am from ... US",
    "a": [
     "the"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I live in ... Great Britain",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "Who is the Ruler of ... Kingdom of Spain?",
    "a": "the",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I am from ... Russia",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I am represent ... Russian Federation",
    "a": "the",
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "I live in ... Cyprus",
    "a": [
     "",
     "no article",
     "-"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   },
   {
    "q": "... Republic of Cyprus has doubled tourists' visits this year",
    "a": [
     "the"
    ],
    "opts": [
     "a",
     "an",
     "the",
     "no article"
    ]
   }
  ]
 },
 {
  "id": "do_or_make",
  "topic": "Usage of verbs Do and Make.",
  "notes": "Use 'make' when you create or produce something<br>Use 'do' for actions: jobs, work, general activities you repeat often<br>",
  "cards": [
   {
    "q": "I ... a %arg1 for you",
    "a": "made",
    "opts": [
     "made",
     "did"
    ],
    "arg1": [
     "cake",
     "coctail",
     "present"
    ]
   },
   {
    "q": "You ... too much noise",
    "a": "make",
    "opts": [
     "make",
     "do"
    ]
   },
   {
    "q": "Could you ... %arg1?",
    "a": "make",
    "opts": [
     "make",
     "do"
    ],
    "arg1": [
     "a comment",
     "a speech",
     "a suggestion"
    ]
   },
   {
    "q": "Could you not ... %arg1?",
    "a": "make",
    "opts": [
     "make",
     "do"
    ],
    "arg1": [
     "this noise"
    ]
   },
   {
    "q": "I ... my %arg1",
    "a": "did",
    "opts": [
     "did",
     "made"
    ],
    "arg1": [
     "homework",
     "housework",
     "chores",
     "job"
    ]
   },
   {
    "q": "I ... %arg1",
    "a": "did",
    "opts": [
     "did",
     "made"
    ],
    "arg1": [
     "something",
     "nothing",
     "everything"
    ]
   },
   {
    "q": "I will ... %arg1 for you",
    "a": "do",
    "opts": [
     "do",
     "make"
    ],
    "arg1": [
     "anything"
    ]
   },
   {
    "q": "I have already ... plans for the upcoming weekend",
    "a": "made",
    "opts": [
     "made",
     "did"
    ]
   },
   {
    "q": "I ... a %arg1",
    "a": "made",
    "opts": [
     "made",
     "did"
    ],
    "arg1": [
     "decision",
     "plan",
     "choice"
    ]
   },
   {
    "q": "We ... %arg1",
    "a": "made",
    "opts": [
     "made",
     "did"
    ],
    "arg1": [
     "an arrangement"
    ]
   },
   {
    "q": "Have you ... the dishes yet?",
    "a": "done",
    "opts": [
     "done",
     "made"
    ]
   },
   {
    "q": "I'll ... the lawns, if you ... the kitchen",
    "a": "do",
    "opts": [
     "make",
     "do"
    ]
   },
   {
    "q": "This building is ... of concrete",
    "a": "made",
    "opts": [
     "made",
     "did"
    ]
   },
   {
    "q": "This watchtower is ... from wood",
    "a": "made",
    "opts": [
     "made",
     "did"
    ]
   },
   {
    "q": "This PC ... in PRC",
    "a": "made",
    "opts": [
     "made",
     "did"
    ]
   },
   {
    "q": "This present is ... by me",
    "a": "made",
    "opts": [
     "made",
     "did"
    ]
   },
   {
    "q": "She ... me happy",
    "a": "made",
    "opts": [
     "made",
     "did"
    ]
   },
   {
    "q": "Onions always ... your eyes water",
    "a": "make",
    "opts": [
     "make",
     "do"
    ]
   },
   {
    "q": "You always ... me happy",
    "a": "make",
    "opts": [
     "do",
     "make"
    ]
   },
   {
    "q": "It's not his fault. I ... him do it!",
    "a": "made",
    "opts": [
     "made",
     "did"
    ]
   },
   {
    "q": "Have you ... your homework?",
    "a": "done",
    "opts": [
     "made",
     "done"
    ]
   },
   {
    "q": "I %arg1 ... this job",
    "a": "do",
    "opts": [
     "do",
     "make"
    ],
    "arg1": [
     "won't",
     "wouldn't like to"
    ]
   },
   {
    "q": "Don't just stare -- ... something!",
    "a": "do",
    "opts": [
     "do",
     "make"
    ]
   },
   {
    "q": "Is there anything I could ... to help you?",
    "a": "do",
    "opts": [
     "do",
     "make"
    ]
   },
   {
    "q": "Can you ... %arg1?",
    "a": "make",
    "opts": [
     "do",
     "make"
    ],
    "arg1": [
     "a call",
     "a promise"
    ]
   },
   {
    "q": "I ... %arg1?",
    "a": "made",
    "opts": [
     "did",
     "made"
    ],
    "arg1": [
     "dinner",
     "a cocktail",
     "a cup of tea"
    ]
   },
   {
    "q": "Can you ... %arg1?",
    "a": "do",
    "opts": [
     "do",
     "make"
    ],
    "arg1": [
     "a course",
     "a crossword",
     "a dance",
     "a drawing of this house",
     "a fart",
     "a favour",
     "a favor",
     "a painting",
     "a project",
     "a service",
     "an assignment",
     "anything",
     "business",
     "chores",
     "damage to the boss",
     "harm to yourself",
     "exercises",
     "good",
     "badly",
     "nothing",
     "research",
     "right",
     "the right thing",
     "something",
     "the dishes",
     "the gardening",
     "the housework",
     "the ironing",
     "the laundry",
     "the rest",
     "the shopping",
     "the wasshing",
     "well",
     "wrong",
     "the wrong thing",
     "your best",
     "your homework",
     "your nails",
     "your work"
    ]
   },
   {
    "q": "Can you ... %arg1?",
    "a": "make",
    "opts": [
     "do",
     "make"
    ],
    "arg1": [
     "a cake",
     "a bet",
     "a call",
     "a change",
     "a choice",
     "a comment",
     "a complaint",
     "a confession",
     "a connection",
     "a cup of tea",
     "a cup of coffee",
     "a date",
     "a decision",
     "a demand",
     "a difference",
     "a discovery",
     "a face",
     "a fool of yourself",
     "a fortune",
     "a friend",
     " a fuss",
     "a joke",
     "a line",
     "a list",
     "a loss",
     " a mess",
     " a mistake",
     "a noise",
     "a pass at someone (to do or say something that clearly shows one wants to begin a romantic or sexual relationship with (someone))",
     "a phone call",
     "a plan",
     "a point",
     "a prediction",
     "a profit",
     "a promise",
     "a reservation",
     "a sandwich",
     "a scene",
     "a sound",
     "a speech",
     "a statement",
     "a suggestion",
     "advances",
     "alterations",
     "an appointment",
     "an announecement",
     "an attempt",
     "an effort",
     "an error",
     "an escape",
     "an exception",
     "an excuse",
     "an impression",
     "an observation",
     "an offer",
     "amends",
     "arrangements",
     "breakfast",
     "certain",
     "clear",
     "dinner",
     "faces",
     "famous",
     "fun of someone",
     "love",
     "lunch",
     "inquiries",
     "peace",
     "possible",
     "progress",
     "money",
     "room",
     "sales",
     "sense",
     "someone rich",
     "someone smile",
     "sure",
     "trouble",
     "war",
     "your bed",
     "your mind up",
     "your way"
    ]
   }
  ]
 },
 {
  "id": "irregular_verbs",
  "topic": "Irregular verbs. Write 2nd and 3rd forms of a verb.",
  "notes": "",
  "cards": [
   {
    "q": "be",
    "a": [
     "was been",
     "were been"
    ]
   },
   {
    "q": "bear",
    "a": "bore borne"
   },
   {
    "q": "beat",
    "a": "beat beaten"
   },
   {
    "q": "become",
    "a": "became become"
   },
   {
    "q": "begin",
    "a": "began begun"
   },
   {
    "q": "bend",
    "a": "bent bent"
   },
   {
    "q": "bet",
    "a": "bet bet"
   },
   {
    "q": "bind",
    "a": "bound bound"
   },
   {
    "q": "bite",
    "a": "bit bitten"
   },
   {
    "q": "bleed",
    "a": "bled bled"
   },
   {
    "q": "blow",
    "a": "blew blown"
   },
   {
    "q": "break",
    "a": "broke broken"
   },
   {
    "q": "bring",
    "a": "brought brought"
   },
   {
    "q": "build",
    "a": "built built"
   },
   {
    "q": "burn",
    "a": [
     "burnt burnt",
     "burned burned"
    ]
   },
   {
    "q": "burst",
    "a": "burst burst"
   },
   {
    "q": "buy",
    "a": "bought bought"
   },
   {
    "q": "cast",
    "a": "cast cast"
   },
   {
    "q": "catch",
    "a": "caught caught"
   },
   {
    "q": "choose",
    "a": "chose chosen"
   },
   {
    "q": "come",
    "a": "came come"
   },
   {
    "q": "cost",
    "a": "cost cost"
   },
   {
    "q": "cut",
    "a": "cut cut"
   },
   {
    "q": "deal",
    "a": "dealt dealt"
   },
   {
    "q": "dig",
    "a": "dug dug"
   },
   {
    "q": "do",
    "a": "did done"
   },
   {
    "q": "draw",
    "a": "drew drawn"
   },
   {
    "q": "dream",
    "a": [
     "dreamt dreamt",
     "dream dream"
    ]
   },
   {
    "q": "drink",
    "a": "drank drunk"
   },
   {
    "q": "drive",
    "a": "drove driven"
   },
   {
    "q": "eat",
    "a": "ate eaten"
   },
   {
    "q": "fall",
    "a": "fell fallen"
   },
   {
    "q": "feed",
    "a": "fed fed"
   },
   {
    "q": "feel",
    "a": "felt felt"
   },
   {
    "q": "fight",
    "a": "fought fought"
   },
   {
    "q": "find",
    "a": "found found"
   },
   {
    "q": "fly",
    "a": "flew flown"
   },
   {
    "q": "forbid",
    "a": "forbade forbidden"
   },
   {
    "q": "forget",
    "a": "forgot forgotten"
   },
   {
    "q": "forgive",
    "a": "forgave forgiven"
   },
   {
    "q": "get",
    "a": "got got"
   },
   {
    "q": "give",
    "a": "gave given"
   },
   {
    "q": "go",
    "a": "went gone"
   },
   {
    "q": "grow",
    "a": "grew grown"
   },
   {
    "q": "hang",
    "a": "hung hung"
   },
   {
    "q": "have",
    "a": "had had"
   },
   {
    "q": "hear",
    "a": "heard heard"
   },
   {
    "q": "hide",
    "a": "hid hidden"
   },
   {
    "q": "hit",
    "a": "hit hit"
   },
   {
    "q": "hold",
    "a": "held held"
   },
   {
    "q": "hurt",
    "a": "hurt hurt"
   },
   {
    "q": "keep",
    "a": "kept kept"
   },
   {
    "q": "know",
    "a": "knew known"
   },
   {
    "q": "lay (put something on something)",
    "a": "laid laid"
   },
   {
    "q": "lead",
    "a": "led led"
   },
   {
    "q": "learn",
    "a": [
     "learnt learnt",
     "learned learned"
    ]
   },
   {
    "q": "leave",
    "a": "left left"
   },
   {
    "q": "lend",
    "a": "lent lent"
   },
   {
    "q": "let",
    "a": "let let"
   },
   {
    "q": "lie (on a bed)",
    "a": "lay lain"
   },
   {
    "q": "lose",
    "a": "lost lost"
   },
   {
    "q": "make",
    "a": "made made"
   },
   {
    "q": "mean",
    "a": "meant meant"
   },
   {
    "q": "meet",
    "a": "met met"
   },
   {
    "q": "mislead",
    "a": "misled misled"
   },
   {
    "q": "overcome",
    "a": "overcame overcome"
   },
   {
    "q": "overhear",
    "a": "overheard overheard"
   },
   {
    "q": "oversleep",
    "a": "overslept overslept"
   },
   {
    "q": "pay",
    "a": "paid paid"
   },
   {
    "q": "put",
    "a": "put put"
   },
   {
    "q": "read",
    "a": "read read"
   },
   {
    "q": "rid",
    "a": "rid rid"
   },
   {
    "q": "ride",
    "a": "rode ridden"
   },
   {
    "q": "ring",
    "a": "rang rung"
   },
   {
    "q": "rise",
    "a": "rose risen"
   },
   {
    "q": "run",
    "a": "ran run"
   },
   {
    "q": "say",
    "a": "said said"
   },
   {
    "q": "see",
    "a": "saw seen"
   },
   {
    "q": "seek",
    "a": "sought sought"
   },
   {
    "q": "sell",
    "a": "sold sold"
   },
   {
    "q": "send",
    "a": "sent sent"
   },
   {
    "q": "set",
    "a": "set set"
   },
   {
    "q": "shake",
    "a": "shook shaken"
   },
   {
    "q": "shine",
    "a": "shone shone"
   },
   {
    "q": "shoot",
    "a": "shot shot"
   },
   {
    "q": "show",
    "a": "showed shown"
   },
   {
    "q": "shut",
    "a": "shut shut"
   },
   {
    "q": "sing",
    "a": "sang sung"
   },
   {
    "q": "sink",
    "a": "sank sunk"
   },
   {
    "q": "sit",
    "a": "sat sat"
   },
   {
    "q": "sleep",
    "a": "slept slept"
   },
   {
    "q": "slide",
    "a": "slid slid"
   },
   {
    "q": "smell",
    "a": "smelt smelt"
   },
   {
    "q": "speak",
    "a": "spoke spoken"
   },
   {
    "q": "spell",
    "a": "spelt spelt"
   },
   {
    "q": "spend",
    "a": "spent spent"
   },
   {
    "q": "spin",
    "a": "spun spun"
   },
   {
    "q": "split",
    "a": "split split"
   },
   {
    "q": "spread",
    "a": "spread spread"
   },
   {
    "q": "stand",
    "a": "stood stood"
   },
   {
    "q": "steal",
    "a": "stole stolen"
   },
   {
    "q": "stick",
    "a": "stuck stuck"
   },
   {
    "q": "sting",
    "a": "stung stung"
   },
   {
    "q": "strike",
    "a": "struck struck"
   },
   {
    "q": "swear",
    "a": "swore sworn"
   },
   {
    "q": "sweep",
    "a": "swept swept"
   },
   {
    "q": "swim",
    "a": "swam swum"
   },
   {
    "q": "swing",
    "a": "swung swung"
   },
   {
    "q": "take",
    "a": "took taken"
   },
   {
    "q": "teach",
    "a": "taught taught"
   },
   {
    "q": "tear",
    "a": "tore torn"
   },
   {
    "q": "tell",
    "a": "told told"
   },
   {
    "q": "think",
    "a": "thought thought"
   },
   {
    "q": "throw",
    "a": "threw thrown"
   },
   {
    "q": "understand",
    "a": "understood understood"
   },
   {
    "q": "undertake",
    "a": "undertook undertaken"
   },
   {
    "q": "wake",
    "a": "woke woken"
   },
   {
    "q": "wear",
    "a": "wore worn"
   },
   {
    "q": "win",
    "a": "won won"
   },
   {
    "q": "wind",
    "a": "wound wound"
   },
   {
    "q": "withdraw",
    "a": "withdrew withdrawn"
   },
   {
    "q": "write",
    "a": "wrote written"
   }
  ]
 },
 {
  "id": "negative_prefixes",
  "topic": "Usage of negative prefixes.",
  "notes": "Use in-, im-, il-, ir- with Latin-derived roots, e.g. 'intolerant'<br>Use il- before l, im before b,m,p, -ir before r<br>Use un- with word of Latin origin with -ed ending, e.g. 'unfounded'<br>Use non. Use as you like, no hyphen needed<br>De- is affixed to denote reversal of an action.<br>Dis- could be used as de-, or as un- affixes<br>A-, ab- used with adjectives ending in -al<br>Anti- means against<br>Mis- used with Old English and some French words, means bad, wrong(ly)<br>",
  "cards": [
   {
    "q": "It is ... (not possible) to do that",
    "a": "impossible"
   },
   {
    "q": "Your homework is ... (not adequate) - you'll have to do it again",
    "a": "inadeqaute"
   },
   {
    "q": "It was ... (not responsible) to leave younger brother alone",
    "a": "irresposible"
   },
   {
    "q": "It was totally ... (not believable)",
    "a": "unbelievable"
   },
   {
    "q": "It is ... (not immigrant) visa. You can't apply for the resident card",
    "a": "nonimmigrant"
   },
   {
    "q": "We need to ... (undo hydrate) it before starts rottening",
    "a": "dehydrate"
   },
   {
    "q": "... (stop regulating) it and you will see this sector blooming",
    "a": "deregulate"
   },
   {
    "q": "You need to ...(undo toxicating) in order to feel better",
    "a": [
     "detoxify",
     "detox"
    ]
   },
   {
    "q": "You need to ... (revert assemble) it first",
    "a": "disassemble"
   },
   {
    "q": "This is 100% ... (not normal)",
    "a": "abnormal"
   },
   {
    "q": "This ... (working against graviation) engine still works fine. But you need to tune it",
    "a": [
     "antigraviation",
     "antrigrav"
    ]
   },
   {
    "q": "Why you rebooted the server? I was ... (have wrong guide) about the plan",
    "a": "misguided"
   },
   {
    "q": "I made wrong decision, because I was ... (informed wrongly)",
    "a": "misinformed"
   },
   {
    "q": "You need to ... (undo activating) the countdown timer now!",
    "a": "deactivate"
   },
   {
    "q": "You need to ... (code) the message before reading",
    "a": "decode"
   },
   {
    "q": "You need to ... (undo composing) the task to smaller tasks",
    "a": "decompose"
   },
   {
    "q": "You need to ... (undo construcsion) this thing to the ground",
    "a": "deconstruct"
   },
   {
    "q": "Antibiotics wiil help you to ... (undo constaminate)",
    "a": "decontaminate"
   },
   {
    "q": "You need to ... (undo inflate) this balloon",
    "a": "deflate"
   },
   {
    "q": "You need to ... (v. flect) all these attacks",
    "a": "deflect"
   },
   {
    "q": "You need to ... (undo form) this ugly mask",
    "a": "deform"
   },
   {
    "q": "You need to ... (undo mythologize) this weapon",
    "a": "demythologize"
   },
   {
    "q": "This train ... (rails off) yesterday",
    "a": "derailed"
   },
   {
    "q": "She ... (v. track) from her achievement",
    "a": [
     "detracts",
     "detrackted"
    ]
   },
   {
    "q": "She ... (not agrees) on that with him",
    "a": "disagrees"
   },
   {
    "q": "We agree to ... (not agree) on that",
    "a": "disagree"
   },
   {
    "q": "Military plot ...(affected) group with the current government",
    "a": "disaffected"
   },
   {
    "q": "... (void of belief) will collapse this society one day",
    "a": "disbelief"
   },
   {
    "q": "... (void of honor) you braught shall be paid off with your blood!",
    "a": "dishonor"
   },
   {
    "q": "... (negative verb of infect) your wound ASAP",
    "a": "disinfect"
   },
   {
    "q": "... (non infection) is in order!",
    "a": "disinfection"
   },
   {
    "q": "You should ... (verb of inherit) your son because of his dishonor",
    "a": "disinherit"
   },
   {
    "q": "... (non loyalty) to your liege is punished by death",
    "a": "disloyalty"
   },
   {
    "q": "Being ... (non loyal) to your superior is somewhat common nowadays",
    "a": "disloyal"
   },
   {
    "q": "... (non please) him once and he will hate you forever",
    "a": "displease"
   },
   {
    "q": "... (non trust) is very common nowadays",
    "a": "distrust"
   },
   {
    "q": "It is ... (non illegal) to be here without proper docs.",
    "a": "illegal"
   },
   {
    "q": "... (non conduct) is a first step toward imprisonment",
    "a": "misconduct"
   }
  ]
 },
 {
  "id": "phrasal_verbs",
  "topic": "Phrasal verbs",
  "notes": "",
  "cards": [
   {
    "q": "We going ... to a restaurant tonight",
    "a": "out"
   },
   {
    "q": "We are moving ... to this new apartment, finally",
    "a": "in"
   },
   {
    "q": "Look ...! (Be careful//watch for smth)",
    "a": "out"
   },
   {
    "q": "I usually get ... at 7 am in the morning",
    "a": "up"
   },
   {
    "q": "Could you wake me ... at 6 am? I have an important meeting",
    "a": "up"
   },
   {
    "q": "This work is not good enough, you need to do it ...",
    "a": "over"
   },
   {
    "q": "I need to log ... and check my email",
    "a": "in"
   },
   {
    "q": "Don't forget to log ... after finishing your work",
    "a": "out"
   },
   {
    "q": "The thieves tried to break ... the house last night",
    "a": "into"
   },
   {
    "q": "I came ... an old friend in the supermarket yesterday",
    "a": "across"
   },
   {
    "q": "I'm busy now, can I call you ... later?",
    "a": "back"
   },
   {
    "q": "We need to check ... at the hotel before 3 pm",
    "a": "in"
   },
   {
    "q": "Please write ... this important information",
    "a": "down"
   },
   {
    "q": "I'm looking ... my keys, have you seen them?",
    "a": "for"
   },
   {
    "q": "She gets ... well with her colleagues",
    "a": "on"
   },
   {
    "q": "Please get ... the bus carefully",
    "a": "on"
   },
   {
    "q": "When will you come ... from your trip?",
    "a": "back"
   },
   {
    "q": "It's cold outside, put ... your warm coat",
    "a": "on"
   },
   {
    "q": "You need to take ... your shoes before entering",
    "a": "off"
   },
   {
    "q": "Please come ... and have a seat",
    "a": "in"
   },
   {
    "q": "Prices are going ... because of inflation",
    "a": "up"
   },
   {
    "q": "Children grow ... so fast these days",
    "a": "up"
   },
   {
    "q": "Can you turn ... the lights? It's too dark",
    "a": "on"
   },
   {
    "q": "Please turn ... the music, it's too loud",
    "a": "down"
   },
   {
    "q": "Can you speak ...? I can't hear you",
    "a": "up"
   },
   {
    "q": "Sorry, John is ... at the moment",
    "a": "out"
   },
   {
    "q": "We need to do ... the old house",
    "a": "up"
   },
   {
    "q": "They decided to call ... the meeting due to bad weather",
    "a": "off"
   },
   {
    "q": "We have to put ... the meeting until next week",
    "a": "off"
   },
   {
    "q": "Hurry ... or we'll be late!",
    "a": "up"
   },
   {
    "q": "The child tried to run ... from home",
    "a": "away"
   },
   {
    "q": "I decided to give ... smoking last year",
    "a": "up"
   },
   {
    "q": "I'm really looking forward ... seeing you again",
    "a": "to"
   },
   {
    "q": "Please look ... this document carefully",
    "a": "at"
   },
   {
    "q": "The police will look ... this matter",
    "a": "into"
   },
   {
    "q": "Can you help me wash ... after dinner?",
    "a": "up"
   },
   {
    "q": "Please go ... with your story, it's interesting",
    "a": "on"
   },
   {
    "q": "We need to carry ... more research on this topic",
    "a": "out"
   },
   {
    "q": "The car began to speed ... when we reached the highway",
    "a": "up"
   },
   {
    "q": "Please slow ... in this area, there are children playing",
    "a": "down"
   },
   {
    "q": "Can you look ... the cat? I'll be back tomorrow",
    "a": "after"
   },
   {
    "q": "She takes ... her mother in appearance",
    "a": "after"
   },
   {
    "q": "Don't look ..., focus on the future",
    "a": "back"
   },
   {
    "q": "I need to look ... this report before the meeting",
    "a": "through"
   },
   {
    "q": "How did you get ... such trouble?",
    "a": "into"
   },
   {
    "q": "You need to focus ... your studies",
    "a": "on"
   },
   {
    "q": "I'm saving ... for a new car",
    "a": "up"
   },
   {
    "q": "My car broke ... on the way to work",
    "a": "down"
   },
   {
    "q": "They decided to break ... after three years together",
    "a": "up"
   },
   {
    "q": "We're running ... of milk, can you buy some?",
    "a": "out"
   },
   {
    "q": "Please stand ... when the teacher enters",
    "a": "up"
   },
   {
    "q": "You can sit ... and relax here",
    "a": "down"
   },
   {
    "q": "I'm fed up ... your constant complaints",
    "a": "with"
   },
   {
    "q": "You should lie ... and rest for a while",
    "a": "down"
   },
   {
    "q": "If you don't know the word, look it ... in the dictionary",
    "a": "up"
   },
   {
    "q": "Many people look up ... their parents",
    "a": "to"
   },
   {
    "q": "She looks down ... people who are less educated",
    "a": "on"
   },
   {
    "q": "The product didn't live up ... our expectations",
    "a": "to"
   },
   {
    "q": "Can you help me ... with this project?",
    "a": "out"
   },
   {
    "q": "You need to dress ... for the formal event",
    "a": "up"
   },
   {
    "q": "What are you trying to get ...?",
    "a": "at"
   },
   {
    "q": "I bumped ... an old friend in the city center",
    "a": "into"
   },
   {
    "q": "We plan to set ... early in the morning",
    "a": "off"
   },
   {
    "q": "I'd like to point ... several important issues",
    "a": "out"
   },
   {
    "q": "I can't figure ... how this machine works",
    "a": "out"
   },
   {
    "q": "Children often make ... stories about monsters",
    "a": "up"
   },
   {
    "q": "I've made ... my mind to learn Spanish this year",
    "a": "up"
   },
   {
    "q": "Let's meet ... for coffee next week",
    "a": "up"
   },
   {
    "q": "To sum ..., we need to work harder",
    "a": "up"
   },
   {
    "q": "I need to catch up ... the latest news",
    "a": "with"
   },
   {
    "q": "Come ...! We're going to be late",
    "a": "on"
   },
   {
    "q": "They often fall ... about small things",
    "a": "out"
   },
   {
    "q": "He always tries to show ... with his knowledge",
    "a": "off"
   },
   {
    "q": "Why didn't you show ... at the party?",
    "a": "up"
   },
   {
    "q": "I know I can count ... you for help",
    "a": "on"
   },
   {
    "q": "Don't let them take you ...",
    "a": "in"
   },
   {
    "q": "I'll see you ... at the airport",
    "a": "off"
   },
   {
    "q": "The flowers give ... a pleasant fragrance",
    "a": "off"
   },
   {
    "q": "He passed ... from exhaustion",
    "a": "out"
   },
   {
    "q": "Hold ... a minute, I'll check",
    "a": "on"
   },
   {
    "q": "We managed to get ... the whole museum in one day",
    "a": "round"
   },
   {
    "q": "It's hard to get ... complex ideas to beginners",
    "a": "across"
   },
   {
    "q": "We ended up ... having dinner together",
    "a": "with"
   },
   {
    "q": "The car almost ran ... a dog",
    "a": "over"
   },
   {
    "q": "The teacher read ... the instructions to the class",
    "a": "out"
   },
   {
    "q": "I'll drop in ... you on my way home",
    "a": "on"
   },
   {
    "q": "This theory is based ... extensive research",
    "a": "on"
   },
   {
    "q": "Can you print ... this document for me?",
    "a": "out"
   },
   {
    "q": "Don't mix ... the dates, they're important",
    "a": "up"
   },
   {
    "q": "I think I'll stay ... tonight and watch a movie",
    "a": "in"
   },
   {
    "q": "Let's eat ... tonight, I don't want to cook",
    "a": "out"
   },
   {
    "q": "They often stay ... late on weekends",
    "a": "up"
   },
   {
    "q": "Can you pick me ... from the station?",
    "a": "up"
   },
   {
    "q": "We need to sort ... this problem quickly",
    "a": "out"
   },
   {
    "q": "Breathe ... deeply and relax",
    "a": "in"
   },
   {
    "q": "Don't forget to back ... your files regularly",
    "a": "up"
   },
   {
    "q": "I work ... three times a week at the gym",
    "a": "out"
   },
   {
    "q": "You should try ... the new software before buying",
    "a": "out"
   },
   {
    "q": "I finally got ... to the manager after many attempts",
    "a": "through"
   },
   {
    "q": "They decided to set ... their own business",
    "a": "up"
   },
   {
    "q": "We might come up ... some difficulties",
    "a": "against"
   },
   {
    "q": "The publisher will come ... the book next month",
    "a": "out"
   },
   {
    "q": "The milk has gone ..., don't drink it",
    "a": "off"
   },
   {
    "q": "The company had to close ... due to financial problems",
    "a": "down"
   },
   {
    "q": "He nodded ... during the boring lecture",
    "a": "off"
   },
   {
    "q": "Let's put ... this poster in the living room",
    "a": "up"
   },
   {
    "q": "I can't put up ... his bad behavior anymore",
    "a": "with"
   },
   {
    "q": "We're moving ... to our new apartment next week",
    "a": "in"
   },
   {
    "q": "Look ...! There's a car coming!",
    "a": "out"
   },
   {
    "q": "I need to find ... when the store opens",
    "a": "out"
   },
   {
    "q": "The concert tickets sold ... in one hour",
    "a": "out"
   },
   {
    "q": "I need to think ... this proposal carefully",
    "a": "over"
   },
   {
    "q": "Cheer ...! Things will get better",
    "a": "up"
   },
   {
    "q": "I've used ... all the paper for printing",
    "a": "up"
   },
   {
    "q": "Please fill ... your personal details here",
    "a": "in"
   },
   {
    "q": "We need to do something ... this situation",
    "a": "about"
   },
   {
    "q": "The big company wants to take ... our small business",
    "a": "over"
   },
   {
    "q": "Don't hold ... your emotions",
    "a": "back"
   },
   {
    "q": "Let's put ... some money for our vacation",
    "a": "aside"
   },
   {
    "q": "Quick, put ... the fire!",
    "a": "out"
   },
   {
    "q": "Cross ... the wrong answer and write the correct one",
    "a": "out"
   },
   {
    "q": "He decided to drop out ... college and start working",
    "a": "of"
   },
   {
    "q": "You need to face up ... your responsibilities",
    "a": "to"
   },
   {
    "q": "All our efforts finally paid ...",
    "a": "off"
   },
   {
    "q": "Water consists ... hydrogen and oxygen",
    "a": "of"
   },
   {
    "q": "The teacher gave ... the exam papers",
    "a": "out"
   },
   {
    "q": "Calm ...! Everything will be fine",
    "a": "down"
   },
   {
    "q": "We have to deal ... this problem immediately",
    "a": "with"
   },
   {
    "q": "It took me weeks to get ... the flu",
    "a": "over"
   },
   {
    "q": "This song brings ... childhood memories",
    "a": "back"
   },
   {
    "q": "I need to brush up ... my French before the trip",
    "a": "on"
   },
   {
    "q": "Don't leave ... any important details",
    "a": "out"
   },
   {
    "q": "We've gone ... a lot of difficulties recently",
    "a": "through"
   },
   {
    "q": "They decided to settle ... and buy a house",
    "a": "down"
   },
   {
    "q": "Can I try ... this dress before buying it?",
    "a": "on"
   },
   {
    "q": "The old book fell ... in my hands",
    "a": "apart"
   },
   {
    "q": "I need to cut down ... smoking",
    "a": "on"
   },
   {
    "q": "It turned ... that he was right all along",
    "a": "out"
   },
   {
    "q": "I was taken aback ... the news",
    "a": "by"
   },
   {
    "q": "Let's get down ... business",
    "a": "to"
   },
   {
    "q": "The old building burned ... in the fire",
    "a": "down"
   },
   {
    "q": "I'm shopping around ... a new laptop",
    "a": "for"
   },
   {
    "q": "The product doesn't measure up ... our standards",
    "a": "to"
   },
   {
    "q": "It's up ... you to decide",
    "a": "to"
   },
   {
    "q": "Can you wrap ... this gift for me?",
    "a": "up"
   },
   {
    "q": "I stick ... my original plan",
    "a": "to"
   },
   {
    "q": "His grandfather passed ... last year",
    "a": "away"
   },
   {
    "q": "Don't hang ... on me, I need to tell you something important",
    "a": "up"
   },
   {
    "q": "The soldiers had to blow ... the bridge",
    "a": "up"
   },
   {
    "q": "I need to get rid ... these old clothes",
    "a": "of"
   },
   {
    "q": "Be careful, they might rip you ... in that market",
    "a": "off"
   },
   {
    "q": "Please keep ... the grass",
    "a": "off"
   },
   {
    "q": "Sorry I'm late, I was held ... in traffic",
    "a": "up"
   },
   {
    "q": "The medicine made me throw ...",
    "a": "up"
   },
   {
    "q": "My computer is acting ... again",
    "a": "up"
   },
   {
    "q": "The government had to bail ... the bank",
    "a": "out"
   },
   {
    "q": "Don't answer ... to your parents",
    "a": "back"
   },
   {
    "q": "I need to take ... some money from the ATM",
    "a": "out"
   },
   {
    "q": "The war broke ... in 1939",
    "a": "out"
   },
   {
    "q": "Her talent stood ... among other candidates",
    "a": "out"
   },
   {
    "q": "The government will clamp down ... illegal activities",
    "a": "on"
   },
   {
    "q": "We need to take ... two new employees",
    "a": "on"
   },
   {
    "q": "He wants to ask her ... for dinner",
    "a": "out"
   },
   {
    "q": "He got away ... cheating on the exam",
    "a": "with"
   },
   {
    "q": "She burst ... laughing when she saw the costume",
    "a": "out"
   },
   {
    "q": "The noise gradually died ...",
    "a": "down"
   },
   {
    "q": "He tore ... the letter in anger",
    "a": "up"
   },
   {
    "q": "He finally owned up ... breaking the window",
    "a": "to"
   }
  ]
 },
 {
  "id": "prepositions_by",
  "topic": "Usage of 'by' preposition.",
  "notes": "We use 'by' to answer 'how' it happened<br>With a few exceptions: 'pay in cash',<br>'done on purpose', 'on foot'.<br>By a margin, i.e. 'by 100 meters', 'by $100 increase'.<br>Means of transportation (e.g. I came by taxi)",
  "cards": [
   {
    "q": "I sent %arg2 mail ... %arg1",
    "a": "by",
    "opts": [
     "by",
     "at",
     "in",
     "with"
    ],
    "arg1": [
     "post",
     "courier",
     "DHL Express",
     "FedEx"
    ],
    "arg2": [
     "",
     "the"
    ]
   },
   {
    "q": "I did that ... %arg1",
    "a": "by",
    "opts": [
     "by",
     "at",
     "in",
     "with"
    ],
    "arg1": [
     "hand"
    ]
   },
   {
    "q": "Do you accept payments ... %arg1?",
    "a": "by",
    "opts": [
     "by",
     "at",
     "in",
     "with"
    ],
    "arg1": [
     "cheque",
     "credit card"
    ]
   },
   {
    "q": "Could you pay ... %arg1?",
    "a": "in",
    "opts": [
     "by",
     "at",
     "in",
     "with"
    ],
    "arg1": [
     "cash"
    ]
   },
   {
    "q": "I did that ... %arg1",
    "a": "by",
    "opts": [
     "by",
     "at",
     "in",
     "with"
    ],
    "arg1": [
     "mistake",
     "accident",
     "chance"
    ]
   },
   {
    "q": "I did that ... %arg1",
    "a": "by",
    "opts": [
     "by",
     "on",
     "in",
     "with"
    ],
    "arg1": [
     "mistake",
     "accident",
     "chance"
    ]
   },
   {
    "q": "I did that ... purpose",
    "a": "on",
    "opts": [
     "by",
     "on",
     "in",
     "with"
    ]
   },
   {
    "q": "I came here ... %arg1",
    "a": "by",
    "opts": [
     "by",
     "on",
     "in",
     "with"
    ],
    "arg1": [
     "car",
     "train",
     "plane",
     "boat",
     "ship",
     "ferrow",
     "bus",
     "bicycle",
     "road",
     "rail",
     "air",
     "sea",
     "underground"
    ]
   },
   {
    "q": "I came here ... %arg1",
    "a": "by",
    "opts": [
     "by",
     "on",
     "in",
     "with"
    ],
    "arg1": [
     "a taxi",
     "car"
    ]
   },
   {
    "q": "I came here ... the 6.45 %arg1",
    "a": "on",
    "opts": [
     "by",
     "on",
     "in",
     "with"
    ],
    "arg1": [
     "train",
     "bus"
    ]
   },
   {
    "q": "Have you ever been bitten ... %arg1?",
    "a": "by",
    "opts": [
     "by",
     "on",
     "in",
     "with"
    ],
    "arg1": [
     "a dog",
     "a horse"
    ]
   },
   {
    "q": "The football game was watched ... millions of people",
    "a": "by",
    "opts": [
     "by",
     "on",
     "in",
     "with"
    ]
   },
   {
    "q": "I cracked it ... a hammer",
    "a": "with",
    "opts": [
     "by",
     "on",
     "in",
     "with"
    ]
   },
   {
    "q": "Last book I read was ... Agatha Christie",
    "a": "by",
    "opts": [
     "by",
     "of",
     "from"
    ]
   },
   {
    "q": "Last play I visited was ... Anton Checkhov",
    "a": "by",
    "opts": [
     "by",
     "of",
     "from"
    ]
   },
   {
    "q": "Your place is ... my side",
    "a": "by",
    "opts": [
     "by",
     "at"
    ]
   },
   {
    "q": "The light switch is ... the fridge",
    "a": "by",
    "opts": [
     "by",
     "at"
    ]
   },
   {
    "q": "He won in the race ... %arg1",
    "a": "by",
    "opts": [
     "by",
     "with"
    ],
    "arg1": [
     "five metres",
     "0.2 second"
    ]
   },
   {
    "q": "Over the year, I increased my salary ... %arg1",
    "a": "by",
    "opts": [
     "by",
     "with",
     "on"
    ],
    "arg1": [
     "$300",
     "20 per cent"
    ]
   }
  ]
 },
 {
  "id": "prepositions_in_on_time_at_in_the_end",
  "topic": "In/on time, at/in the end/beginning.",
  "notes": "",
  "cards": [
   {
    "q": "The 11:30 %arg1 left ... time",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "bus",
     "train",
     "flight"
    ]
   },
   {
    "q": "Let's meet at 21:30. Ok, please be ... time",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ]
   },
   {
    "q": "We %arg1 ... time",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "started",
     "finished"
    ]
   },
   {
    "q": "Will you be home ... time for %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "dinner",
     "Christmas Eve"
    ]
   },
   {
    "q": "I sent her a present. I hope it arrives ... time",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ]
   },
   {
    "q": "I want to get home ... time to %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "watch the footbal"
    ]
   },
   {
    "q": "We got here just ... time %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "to catch the train",
     "to catch the bus"
    ]
   },
   {
    "q": "I'm going away ... the end of %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "my contract",
     "May",
     "Summer"
    ]
   },
   {
    "q": "... the end of performance, there was %arg1 applause",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "long",
     "great",
     "loud"
    ]
   },
   {
    "q": "Contesters shook hands ... the end of the match",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ]
   },
   {
    "q": "He came here ... the beginning of %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "January",
     "Febrary",
     "March",
     "April",
     "May",
     "June",
     "July",
     "August",
     "September",
     "October",
     "November",
     "December",
     "winter",
     "spring",
     "summer",
     "autumn",
     "fall"
    ]
   },
   {
    "q": "... the end we %arg1 it",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "sold",
     "bought",
     "made"
    ]
   }
  ]
 },
 {
  "id": "prepositions_of_place",
  "topic": "Prepositions of place.",
  "notes": "",
  "cards": [
   {
    "q": "She is ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "school",
     "university",
     "college",
     "a church",
     "work",
     "home"
    ]
   },
   {
    "q": "She is ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "prison",
     "bed"
    ]
   },
   {
    "q": "She is ... %arg1",
    "a": [
     "at",
     "in"
    ],
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the hospital"
    ]
   },
   {
    "q": "I was %arg1 ... a church",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "confessed",
     "married",
     "working"
    ]
   },
   {
    "q": "... a church I saw a beautiful mosaic, early 15th century",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ]
   },
   {
    "q": "We should wait ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the corner",
     "the bus stop",
     "the door",
     "the entrance",
     "the crossroads"
    ]
   },
   {
    "q": "He stopped ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the top of the page",
     "the end of the page"
    ]
   },
   {
    "q": "He sat ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the front desk",
     "the rear desk"
    ]
   },
   {
    "q": "She was reading ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the garden",
     "the house"
    ]
   },
   {
    "q": "The statue of Petr the Great is located ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Moscow",
     "Saint-Petersburg",
     "Nizhnii Novgorod"
    ]
   },
   {
    "q": "French language is official ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "France",
     "Tunisia",
     "Mali"
    ]
   },
   {
    "q": "There is something ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "my pocket"
    ]
   },
   {
    "q": "The money was ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "my wallet",
     "my pocket"
    ]
   },
   {
    "q": "I lost my keys ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "a building",
     "my car"
    ]
   },
   {
    "q": "There is a painting ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the wall",
     "the door",
     "the ceiling"
    ]
   },
   {
    "q": "There is a picture ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the cover",
     "the carpet",
     "a page"
    ]
   },
   {
    "q": "There is a puddle ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the floor"
    ]
   },
   {
    "q": "He is ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the top",
     "the bottom",
     "the reception"
    ]
   },
   {
    "q": "We both were ... %arg1 this day",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "a car",
     "a taxi",
     "a helicopter",
     "a boat"
    ]
   },
   {
    "q": "We talked ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "a lift",
     "an elevator"
    ]
   },
   {
    "q": "There is the Moon ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the sky"
    ]
   },
   {
    "q": "The interview was published ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the newspaper"
    ]
   },
   {
    "q": "They killed a few people ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "a row"
    ]
   },
   {
    "q": "We met each other ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Oxford Street"
    ]
   },
   {
    "q": "We came here ... %arg1",
    "a": "by",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "a bus",
     "a train",
     "a plane",
     "a ship"
    ]
   },
   {
    "q": "This time I came ... %arg1",
    "a": "by",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "an elephant",
     "a motorcycle",
     "a bike",
     "a horse"
    ]
   },
   {
    "q": "I heard her interview ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the radio",
     "TV"
    ]
   },
   {
    "q": "... the way here he made %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "a mistake",
     "a prototype"
    ]
   }
  ]
 },
 {
  "id": "prepositions_of_time",
  "topic": "Prepositions of time.",
  "notes": "",
  "cards": [
   {
    "q": "We are gonna have a party ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Monday",
     "Tuesday",
     "Wednesday",
     "Thursday",
     "Friday",
     "Saturday",
     "Sunday"
    ]
   },
   {
    "q": "We play cards ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Saturday evenings",
     "Sunday evenings",
     "Friday evenings",
     "Fridays"
    ]
   },
   {
    "q": "We have English lessons ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Monday evenings",
     "Wednesday evenings"
    ]
   },
   {
    "q": "We play basketball ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Saturday afternoons",
     "Sunday afternoons"
    ]
   },
   {
    "q": "We make pancakes ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Saturday mornings",
     "Sunday mornings"
    ]
   },
   {
    "q": "We play basketball ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Saturday afternoons",
     "Sunday afternoons"
    ]
   },
   {
    "q": "Pushkin was born ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "June 6, 1799"
    ]
   },
   {
    "q": "We are going home ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Christmas day",
     "Christmas eve",
     "Thanksgiving day",
     "Independence Day"
    ]
   },
   {
    "q": "We are going home ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "Christmas",
     "Thanksgiving",
     "Easter"
    ]
   },
   {
    "q": "We are going to aqua park ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "my birthday"
    ]
   },
   {
    "q": "We were called to arms ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "24 February",
     "22 September",
     "22 Sep. 2022",
     "24 Feb. 2022"
    ]
   },
   {
    "q": "I got a new lego ... %arg1",
    "a": "on",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "my birthday",
     "New Year's Eve",
     "Christmas' Eve"
    ]
   },
   {
    "q": "We got married ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "January",
     "Febrary",
     "March",
     "April",
     "May",
     "June",
     "July",
     "August",
     "September",
     "October",
     "November",
     "December"
    ]
   },
   {
    "q": "We did it ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the morning",
     "the afternoon",
     "the evening"
    ]
   },
   {
    "q": "We do that ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the mornings",
     "the afternoons",
     "the evenings"
    ]
   },
   {
    "q": "We made this ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in",
     "no preposition"
    ],
    "arg1": [
     "the 2010s",
     "the 19th century"
    ]
   },
   {
    "q": "Humankind invented this ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in",
     "no preposition"
    ],
    "arg1": [
     "the Ice Age",
     "the Bronze Age"
    ]
   },
   {
    "q": "Humankind ... %arg1",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "on",
     "at",
     "in",
     "no preposition"
    ],
    "arg1": [
     "has invented it last century",
     "will invent it next century",
     "has invented it this century",
     "invented it every century"
    ]
   },
   {
    "q": "We made it ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the past"
    ]
   },
   {
    "q": "We hope to achieve it ... %arg1",
    "a": "in",
    "opts": [
     "on",
     "at",
     "in",
     "no preposition"
    ],
    "arg1": [
     "the future"
    ]
   },
   {
    "q": "We hope to achieve it ... %arg1",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "on",
     "at",
     "in",
     "no preposition"
    ],
    "arg1": [
     "next century"
    ]
   },
   {
    "q": "We usually drink tea ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "3 o'clock",
     "5 o'clock"
    ]
   },
   {
    "q": "We have a daily meeting ... %arg1. Don't be late!",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "11 o'clock",
     "10:30am"
    ]
   },
   {
    "q": "I like to take a nap ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "dinnertime",
     "lunchtime"
    ]
   },
   {
    "q": "We are gonna ride a bike today ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "noon",
     "sunrise",
     "sunset",
     "midnight"
    ]
   },
   {
    "q": "We are gonna drive a car today ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "noon",
     "sunrise",
     "sunset",
     "midnight"
    ]
   },
   {
    "q": "I read fairytales to my children ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "bedtime"
    ]
   },
   {
    "q": "I can't help you ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the moment"
    ]
   },
   {
    "q": "I usually write articles ... weekends",
    "a": [
     "at",
     "on"
    ],
    "opts": [
     "on",
     "at",
     "in"
    ]
   },
   {
    "q": "Stars shine ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "night"
    ]
   },
   {
    "q": "Knock-knock. Who is there? The Wolf. Is The Pig at home ... %arg1?",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the present moment",
     "present"
    ]
   },
   {
    "q": "We finished ... %arg1",
    "a": "at",
    "opts": [
     "on",
     "at",
     "in"
    ],
    "arg1": [
     "the same time"
    ]
   }
  ]
 },
 {
  "id": "prepositions_on_in_at",
  "topic": "On/in/at (other uses).",
  "notes": "We say 'be/go on holiday/business/a trip/a tour/a cruise'<br>Also can say 'for a holiday/ for my holiday'<br>On TV, and on the radio<br>On the phone/telephone<br>be/go on strike/a diet<br>be on fire<br>on the whole (=in general)<br>on purpose(=intentionally)<br>but: by mistake/by chance/by accident<br>in the rain/sun (sunshine)/the shade/dark/bad weather<br>write in ink/biro/pencil<br>in words/figures/in letters; in love; in opinion<br>in cash, but by cheque / by credit card<br>at the age of/at a speed of/at a temp of<br>",
  "cards": [
   {
    "q": "I am %arg1 ... holiday in %arg2",
    "a": "on",
    "opts": [
     "on",
     "in",
     "at",
     "for"
    ],
    "arg1": [
     "",
     "going"
    ],
    "arg2": [
     "Europe",
     "America"
    ]
   },
   {
    "q": "I am leaving ... a holiday in %arg1",
    "a": "for",
    "opts": [
     "on",
     "in",
     "at",
     "for"
    ],
    "arg1": [
     "Europe",
     "America"
    ]
   },
   {
    "q": "I am not available ... the %arg1",
    "a": "on",
    "opts": [
     "on",
     "in",
     "at",
     "for"
    ],
    "arg1": [
     "phone",
     "telephone"
    ]
   },
   {
    "q": "Delivery is not working. Wolt couriers are ... strike",
    "a": "on",
    "opts": [
     "on",
     "in",
     "at",
     "for"
    ]
   },
   {
    "q": "She doesn't eat ice-cream. She's ... a diet",
    "a": "on",
    "opts": [
     "on",
     "in",
     "at",
     "for"
    ]
   },
   {
    "q": "%arg1 is ... fire!",
    "a": "on",
    "opts": [
     "on",
     "in",
     "at",
     "for"
    ],
    "arg1": [
     "The police car",
     "The train",
     "The bus"
    ]
   },
   {
    "q": "... the whole I %arg1 %arg2",
    "a": "on",
    "opts": [
     "on",
     "in",
     "at",
     "for"
    ],
    "arg1": [
     "prefer",
     "like",
     "dislike"
    ],
    "arg2": [
     "Western music",
     "meat",
     "wine"
    ]
   },
   {
    "q": "He did that ... purpose!",
    "a": "on",
    "opts": [
     "on",
     "in",
     "at",
     "with",
     "by"
    ]
   },
   {
    "q": "We often walk ... the %arg1",
    "a": "in",
    "opts": [
     "on",
     "in",
     "at",
     "with"
    ],
    "arg1": [
     "rain",
     "sun",
     "shade",
     "dark"
    ]
   },
   {
    "q": "We often walk ... bad weather",
    "a": "in",
    "opts": [
     "on",
     "in",
     "at",
     "with"
    ]
   },
   {
    "q": "You are not allowed to sign ... pencil",
    "a": "in",
    "opts": [
     "on",
     "in",
     "by",
     "with"
    ]
   },
   {
    "q": "Fill in the form ... block letters, please",
    "a": "in",
    "opts": [
     "on",
     "in",
     "by",
     "with"
    ]
   },
   {
    "q": "I want to pay ... cash",
    "a": "in",
    "opts": [
     "in",
     "by",
     "with"
    ]
   },
   {
    "q": "I fall ... love with every beautiful girl",
    "a": "in",
    "opts": [
     "in",
     "by",
     "with",
     "at"
    ]
   },
   {
    "q": "... my opinion, that smells bad",
    "a": "in",
    "opts": [
     "in",
     "by",
     "with",
     "at"
    ]
   },
   {
    "q": "A girl laughted ... a clown in the circus",
    "a": "at",
    "opts": [
     "at",
     "on",
     "on"
    ]
   },
   {
    "q": "I left %arg1 ... %arg2",
    "a": "at",
    "opts": [
     "in",
     "by",
     "with",
     "at"
    ],
    "arg1": [
     "school",
     "university",
     "school",
     "university"
    ],
    "arg2": [
     17,
     22,
     "the age of 17",
     "the age of 21"
    ],
    "tied": true
   },
   {
    "q": "I graduated %arg1 ... %arg2",
    "a": "in",
    "opts": [
     "in",
     "by",
     "with",
     "at"
    ],
    "arg1": [
     "school",
     "university"
    ],
    "arg2": [
     2008,
     2013
    ],
    "tied": true
   },
   {
    "q": "I graduated from MIT %arg1 ... %arg2",
    "a": "in",
    "opts": [
     "in",
     "by",
     "with",
     "at"
    ],
    "arg1": [
     "school",
     "university"
    ],
    "arg2": [
     2008,
     2013
    ],
    "tied": true
   },
   {
    "q": "... that speed he could get a fee",
    "a": "at",
    "opts": [
     "in",
     "by",
     "with",
     "at"
    ]
   },
   {
    "q": "... the speed of 90 km/h he would be fined",
    "a": "at",
    "opts": [
     "in",
     "by",
     "with",
     "at"
    ]
   },
   {
    "q": "Water freezes ... 0 degrees celsius",
    "a": "at",
    "opts": [
     "in",
     "by",
     "with",
     "at"
    ]
   }
  ]
 },
 {
  "id": "prepositions_to_at_in_into",
  "topic": "To/at/in/into.",
  "notes": "We say 'go/come/travel to a place or event'<br>We say 'on my way to/a journey(trip) to'<br>We say 'Going to, come to a place'<br>We say 'Get to city/building/event'<br>We say 'I'have been to a place'<br>But arrive in a country or town/city<br>But arrive at places or events<br>Go/come/get/arrive/on the way home doesn't require prep<br>But 'be/stay/do smth at home'<br>Go into, get into = 'enter'<br>Acceptable: Come in(to) house<br>Enter doesnt req prep! eg Enter a house<br>The opp: ouf of smth<br>Get on/off a bus/train/plane<br>",
  "cards": [
   {
    "q": "I want to go ... %arg1",
    "a": "to",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "Europe",
     "America"
    ]
   },
   {
    "q": "I need to go ... %arg1",
    "a": "to",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "bed",
     "the bank",
     "hospital"
    ]
   },
   {
    "q": "We are going ... %arg1",
    "a": "to",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "a concert",
     "a party"
    ]
   },
   {
    "q": "Are you coming ... %arg1",
    "a": "to",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "a concert",
     "a party"
    ]
   },
   {
    "q": "A person was sent ... %arg1",
    "a": "to",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "prison",
     "jail"
    ]
   },
   {
    "q": "Injured people were taken ... hospital",
    "a": "to",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ]
   },
   {
    "q": "I've [never] been ... %arg1",
    "a": "to",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "Italy",
     "Rome",
     "a hockey match",
     "the dealership"
    ]
   },
   {
    "q": "How did they get ... %arg1?",
    "a": "to",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "Paris",
     "work",
     "the party"
    ]
   },
   {
    "q": "When did you arrive ... %arg1?",
    "a": "in",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "Madrid",
     "Spain",
     "Columbia"
    ]
   },
   {
    "q": "When did you arrive ... %arg1?",
    "a": "at",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "the hotel",
     "the party",
     "work"
    ]
   },
   {
    "q": "It's late. We should %arg1 ... home",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "to",
     "at",
     "in",
     "into",
     "no preposition"
    ],
    "arg1": [
     "go",
     "come",
     "be on the way"
    ]
   },
   {
    "q": "We arrive ... home late",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "to",
     "at",
     "in",
     "into",
     "no preposition"
    ]
   },
   {
    "q": "How did you arrive ... %arg1?",
    "a": "at",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "the hotel",
     "the party",
     "work"
    ]
   },
   {
    "q": "%arg1 ... home today",
    "a": "at",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "Be",
     "Stay",
     "Just do something"
    ]
   },
   {
    "q": "He got ... the car and drove away",
    "a": "into",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ]
   },
   {
    "q": "%arg1 flew ... the kitchen through the window",
    "a": "into",
    "opts": [
     "to",
     "at",
     "in",
     "into"
    ],
    "arg1": [
     "A bat",
     "A bird",
     "An owl"
    ]
   },
   {
    "q": "He got out ... the %arg1 and went into a shop",
    "a": "of",
    "opts": [
     "to",
     "at",
     "in",
     "into",
     "of"
    ],
    "arg1": [
     "car",
     "taxi"
    ]
   },
   {
    "q": "He got ... the bus and the bus carried him away",
    "a": "into",
    "opts": [
     "to",
     "at",
     "in",
     "into",
     "on"
    ]
   },
   {
    "q": "He got ... the bus and went into a building",
    "a": "off",
    "opts": [
     "to",
     "at",
     "in",
     "into",
     "off"
    ]
   }
  ]
 },
 {
  "id": "prepositions_with_adjectives",
  "topic": "Prepositions with adjectives.",
  "notes": "Nice/kind/good/generous/polite/silly/stupid OF smbd (to do smth)<br>But! be nice/kind/friendly/cruel TO smbd<br>Angry/annoyed/furious ABOUT smth<br>Angry/annoyed/furious WITH smbd FOR doing smth<br>Excited/worried/upset/nervous ABOUT smth<br>Delighted/pleased/satisfied/disappointed WITH smth<br>Surprised/shocked/amazed/astonished AT/BY smth<br>Impressed WITH/BY smbd/smth<br>fed up/bored WITH smth<br>Sorry ABOUT smth<br>Sorry FOR doing smth<br>Acceptable: 'I'm sorry I did smth<br>Feel/to be sorry FOR smbd<br>",
  "cards": [
   {
    "q": "It was %arg1 ... you to help me with that",
    "a": "of",
    "opts": [
     "of",
     "from",
     "by",
     "to"
    ],
    "arg1": [
     "nice",
     "kind"
    ]
   },
   {
    "q": "It was %arg1 ... him to go out in such weather",
    "a": "of",
    "opts": [
     "of",
     "from",
     "by",
     "to"
    ],
    "arg1": [
     "stupid",
     "relentless"
    ]
   },
   {
    "q": "She was always %arg1 ... me",
    "a": "to",
    "opts": [
     "of",
     "by",
     "at",
     "to"
    ],
    "arg1": [
     "kind",
     "good",
     "friendly"
    ]
   },
   {
    "q": "It's stupid to be %arg1 ... %arg2",
    "a": "about",
    "opts": [
     "about",
     "of",
     "by",
     "at",
     "with"
    ],
    "arg1": [
     "angry",
     "annoyed",
     "furious"
    ],
    "arg2": [
     "bad weather",
     "injustice"
    ]
   },
   {
    "q": "I'm %arg1 ... her for being late to the lesson",
    "a": "with",
    "opts": [
     "about",
     "of",
     "by",
     "at",
     "with"
    ],
    "arg1": [
     "angry",
     "annoyed",
     "furious"
    ]
   },
   {
    "q": "I'm %arg1 ... my next speech",
    "a": "about",
    "opts": [
     "about",
     "of",
     "by",
     "at",
     "with"
    ],
    "arg1": [
     "excited",
     "worried",
     "upset",
     "nervous",
     "happy"
    ]
   },
   {
    "q": "I'm %arg1 ... the gift I got at Xmas",
    "a": "with",
    "opts": [
     "about",
     "of",
     "by",
     "at",
     "with"
    ],
    "arg1": [
     "delighted",
     "pleased",
     "satisfied",
     "disappointed"
    ]
   },
   {
    "q": "I'm %arg1 ... news",
    "a": [
     "at",
     "by"
    ],
    "opts": [
     "about",
     "of",
     "by",
     "at",
     "with"
    ],
    "arg1": [
     "suprpised",
     "shocked",
     "amazed",
     "astonished"
    ]
   },
   {
    "q": "I'm impressed ... his productivity",
    "a": [
     "with",
     "by"
    ],
    "opts": [
     "about",
     "of",
     "by",
     "at",
     "with"
    ]
   },
   {
    "q": "I'm impressed ... her",
    "a": [
     "with",
     "by"
    ],
    "opts": [
     "about",
     "of",
     "by",
     "at",
     "with"
    ]
   },
   {
    "q": "I'm %arg1 ... his behaviour",
    "a": "with",
    "opts": [
     "about",
     "of",
     "by",
     "at",
     "with"
    ],
    "arg1": [
     "fed up",
     "bored"
    ]
   },
   {
    "q": "Hey, neighbor! I'm sorry ... the party last night. It was noisy",
    "a": "for",
    "opts": [
     "about",
     "for",
     "by",
     "at",
     "with"
    ]
   },
   {
    "q": "I'm sorry ... shooting you last night",
    "a": "for",
    "opts": [
     "about",
     "for",
     "by",
     "at",
     "with"
    ]
   },
   {
    "q": "I'm sorry ... I shot you last night",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "about",
     "for",
     "by",
     "at",
     "no preposition"
    ]
   },
   {
    "q": "I feel sorry ... my colleague. He was fired",
    "a": "for",
    "opts": [
     "about",
     "for",
     "by",
     "at",
     "no preposition"
    ]
   }
  ]
 },
 {
  "id": "prepositions_with_adjectives2",
  "topic": "Prepositions with adjectives (p2)",
  "notes": "Afraid/frightened/terrified/scared OF<br>Fond/proud/ashamed/jealous/envious OF<br>Suspicious/critical/(in)tolerant OF<br>Aware/conscious OF<br>Capable/incapable OF<br>Full/Short OF<br>Typical/Tired OF<br>Certain/sure OF/ABOUT<br>Good/bad/excellent/hopeless/etc AT<br>Married/engaged TO<br>Similar TO, but different FROM/TO<br>Interested IN, keen ON<br>Dependent ON, but independent OF<br>Crowded WITH<br>Famous/well known FOR, responsible FOR<br>",
  "cards": [
   {
    "q": "I am %arg1 ... %arg2",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to"
    ],
    "arg1": [
     "afraid",
     "frightened",
     "terrified",
     "scared"
    ],
    "arg2": [
     "spiders",
     "height",
     "fire"
    ]
   },
   {
    "q": "I am %arg1 ... %arg2",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to"
    ],
    "arg1": [
     "fond",
     "proud",
     "ashamed"
    ],
    "arg2": [
     "my game",
     "my article"
    ]
   },
   {
    "q": "I am %arg1 ... %arg2",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ],
    "arg1": [
     "jelaous",
     "envious"
    ],
    "arg2": [
     "other people's success"
    ]
   },
   {
    "q": "I am %arg1 ... %arg2",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ],
    "arg1": [
     "suspicious",
     "critical",
     "tolerant",
     "intolerant"
    ],
    "arg2": [
     "everything new"
    ]
   },
   {
    "q": "I am %arg1 ... %arg2",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ],
    "arg1": [
     "aware",
     "conscious"
    ],
    "arg2": [
     "the vulnerability"
    ]
   },
   {
    "q": "I am %arg1 ... %arg2",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ],
    "arg1": [
     "capable",
     "incapable"
    ],
    "arg2": [
     "killing a person"
    ]
   },
   {
    "q": "The shop is %arg1 ... %arg2",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ],
    "arg1": [
     "full",
     "short"
    ],
    "arg2": [
     "goods",
     "merchandise"
    ]
   },
   {
    "q": "I am tired ... %arg1",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ],
    "arg1": [
     "her being late"
    ]
   },
   {
    "q": "It's typical ... me not to do my homework",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ]
   },
   {
    "q": "I am %arg1 ... %arg2",
    "a": "of",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ],
    "arg1": [
     "certain",
     "sure"
    ],
    "arg2": [
     "that fact",
     "I could do that"
    ]
   },
   {
    "q": "I am %arg1 ... %arg2",
    "a": "at",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ],
    "arg1": [
     "good",
     "bad",
     "excellent",
     "brilliant",
     "hopeless"
    ],
    "arg2": [
     "English grammar",
     "writing",
     "storytelling",
     "public speechs"
    ]
   },
   {
    "q": "I have never been %arg1 ... a woman",
    "a": "to",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ],
    "arg1": [
     "married",
     "engaged"
    ]
   },
   {
    "q": "You have a bike similar ... mine",
    "a": "to",
    "opts": [
     "of",
     "with",
     "by",
     "to",
     "at"
    ]
   },
   {
    "q": "You have a bike different ... mine",
    "a": [
     "to",
     "from"
    ],
    "opts": [
     "of",
     "with",
     "from",
     "to",
     "at"
    ]
   },
   {
    "q": "I am keen ... gamedev",
    "a": "on",
    "opts": [
     "of",
     "with",
     "on",
     "to",
     "in"
    ]
   },
   {
    "q": "I am interested ... gamedev",
    "a": "in",
    "opts": [
     "of",
     "with",
     "on",
     "to",
     "in"
    ]
   },
   {
    "q": "I am dependent ... salary",
    "a": "on",
    "opts": [
     "of",
     "with",
     "on",
     "to",
     "in"
    ]
   },
   {
    "q": "I am independent ... anybody's opinion",
    "a": "of",
    "opts": [
     "of",
     "with",
     "on",
     "to",
     "in"
    ]
   },
   {
    "q": "The bar was crowded ... people",
    "a": "with",
    "opts": [
     "of",
     "with",
     "by"
    ]
   },
   {
    "q": "I am %arg1 ... %arg2",
    "a": "for",
    "opts": [
     "of",
     "with",
     "by",
     "for"
    ],
    "arg1": [
     "well known",
     "famous",
     "responsible"
    ],
    "arg2": [
     "the game about Teutons",
     "article about Ekb"
    ]
   }
  ]
 },
 {
  "id": "prepositions_with_nouns",
  "topic": "Prepositions with nouns.",
  "notes": "Cheque, demand, need, reason FOR<br>[Dis]advantage of, cause of, photo/map/picture of<br>",
  "cards": [
   {
    "q": "I got a %arg1 cheque ... %arg2",
    "a": "for",
    "opts": [
     "for",
     "with",
     "by",
     "on"
    ],
    "arg1": [
     "$750"
    ],
    "arg2": [
     "for my game"
    ],
    "tied": true
   },
   {
    "q": "I got a cheque for %arg1 ... %arg2",
    "a": "for",
    "opts": [
     "for",
     "with",
     "by",
     "on"
    ],
    "arg1": [
     "$750"
    ],
    "arg2": [
     "for my game"
    ],
    "tied": true
   },
   {
    "q": "We got a great demand ... the product",
    "a": "for",
    "opts": [
     "for",
     "of",
     "by",
     "on"
    ]
   },
   {
    "q": "Plastic bag? There is no need ... it",
    "a": "for",
    "opts": [
     "for",
     "of",
     "by",
     "on"
    ]
   },
   {
    "q": "I don't have a reason ... it",
    "a": "for",
    "opts": [
     "for",
     "of",
     "by",
     "on"
    ]
   },
   {
    "q": "I don't have any reason ... it",
    "a": "for",
    "opts": [
     "for",
     "of",
     "by",
     "on"
    ]
   },
   {
    "q": "The advantage ... %arg1 over Nintendo Switch 2 is 'free' games",
    "a": [
     "of",
     "in"
    ],
    "opts": [
     "of",
     "in",
     "to",
     "by"
    ],
    "arg1": [
     "Steamdeck",
     "GPD Win"
    ]
   },
   {
    "q": "The advantage ... having Steamdeck is 'free' PC games",
    "a": [
     "of",
     "in",
     "to"
    ],
    "opts": [
     "of",
     "in",
     "to",
     "by"
    ]
   },
   {
    "q": "The cause ... death is the blood loss",
    "a": "of",
    "opts": [
     "of",
     "in",
     "to",
     "by"
    ]
   },
   {
    "q": "A map ... the castle was made in the XIX century",
    "a": "of",
    "opts": [
     "of",
     "in",
     "to",
     "by"
    ]
   },
   {
    "q": "%arg1 ... the number of players was significant last year",
    "a": "in",
    "opts": [
     "of",
     "in",
     "to",
     "by"
    ],
    "arg1": [
     "An increase",
     "a decrease",
     "a rise",
     "a fall"
    ]
   },
   {
    "q": "Damage ... the car is significant",
    "a": "to",
    "opts": [
     "of",
     "in",
     "to",
     "by"
    ]
   },
   {
    "q": "Invitation ... the party is still valid",
    "a": "to",
    "opts": [
     "of",
     "in",
     "to",
     "by"
    ]
   },
   {
    "q": "A solution ... the problem is killing them all",
    "a": "to",
    "opts": [
     "of",
     "to",
     "for"
    ]
   },
   {
    "q": "A key ... the problem is killing them all",
    "a": "to",
    "opts": [
     "of",
     "to",
     "for"
    ]
   },
   {
    "q": "An answer ... the question is the year of 1255",
    "a": "to",
    "opts": [
     "of",
     "to",
     "for"
    ]
   },
   {
    "q": "A reply ... the letter was sent last week",
    "a": "to",
    "opts": [
     "of",
     "to",
     "for"
    ]
   },
   {
    "q": "The reaction ... a light was checked",
    "a": "to",
    "opts": [
     "of",
     "to",
     "for"
    ]
   },
   {
    "q": "His attitude ... lessons is inappropriate",
    "a": [
     "to",
     "towards"
    ],
    "opts": [
     "of",
     "to",
     "for"
    ]
   },
   {
    "q": "A %arg1 ... his subordeenee was drawn to the light",
    "a": "with",
    "opts": [
     "with",
     "to",
     "for"
    ],
    "arg1": [
     "relationship",
     "contact",
     "connection"
    ]
   },
   {
    "q": "There is no difference ... Evil and Good",
    "a": "between",
    "opts": [
     "with",
     "to",
     "for",
     "between"
    ],
    "arg1": [
     "relationship",
     "contact",
     "connection"
    ]
   }
  ]
 },
 {
  "id": "prepositions_with_verbs",
  "topic": "Prepositions with verbs.",
  "notes": "(Have a ) look/stare/glance AT<br>Laugh/smile AT<br>Aim/point (smth) AT, shoot/fire (smth) AT<br>Talk/speak TO (WITH possible) smb<br>Listen/write TO, invite TO<br>But: phone/telephone/telegramm(?) smb (no article!)<br>Shout AT smb, when you angry<br>Shout TO smb, when you trying attract/signal/communicate with them<br>Throw smth AT smd (to hit), throw smth TO smbd (to catch)<br>Explain/describe/apologise TO smb<br>But: thank smb (no article!), ask smb (no article!)<br>",
  "cards": [
   {
    "q": "Look ... her! She is so gorgeous",
    "a": "at",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "A cat stared ... food until I fed the cat",
    "a": "at",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "I glanced ... the question and shouted the answer",
    "a": "at",
    "opts": [
     "at",
     "to",
     "on",
     "over"
    ]
   },
   {
    "q": "She never came. She laughted ... the weirdo",
    "a": "at",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "He %arg1 the gun ... him",
    "a": "at",
    "opts": [
     "at",
     "to",
     "on"
    ],
    "arg1": [
     "aimed",
     "pointed"
    ]
   },
   {
    "q": "He %arg1 ... ducks",
    "a": "at",
    "opts": [
     "at",
     "to",
     "on"
    ],
    "arg1": [
     "shot",
     "fired"
    ]
   },
   {
    "q": "I talked ... my father yesterday",
    "a": [
     "to",
     "with"
    ],
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "A baby listened ... the lullaby",
    "a": "to",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "I wrote an enquery ... the company",
    "a": "to",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "Dell? I work ... the company",
    "a": "at",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "I invited them ... the party",
    "a": "to",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "You need to %arg1 ... him now!",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "at",
     "to",
     "on",
     "no preposition"
    ],
    "arg1": [
     "phone",
     "telephone",
     "call",
     "telegramm"
    ]
   },
   {
    "q": "She shouted... him with angry face",
    "a": "at",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "She shouted ... him: 'faster'",
    "a": "to",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "I threw a knife ... the target, and hit 10",
    "a": "at",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "I threw a hook ... the friends' supboard",
    "a": "to",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "Explain ... the guest how to use the boiler",
    "a": "to",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "Describe the look of the thief ... the officer ",
    "a": "to",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "Describe ... the officer how the thief looks",
    "a": "to",
    "opts": [
     "at",
     "to",
     "on"
    ]
   },
   {
    "q": "Thanks ... God, I survived",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "at",
     "to",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "Ask ... him about the game",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "at",
     "from",
     "on",
     "no preposition"
    ]
   }
  ]
 },
 {
  "id": "prepositions_with_verbs2",
  "topic": "Prepositions with verbs (p2).",
  "notes": "Talk/read/tell/have a discussion ABOUT<br>But: discuss smth (no prep)<br>Care about smb/smt (think smb/smt is important)<br>Care what/where/how/question<br>Care FOR (questions/negative answers)<br>Care FOR smb  / Take care OF smb<br>Ask smb FOR or !no prep!<br>I asked the HR for more info about the job<br>She asked me the way to the bus station<br>Aply TO (a person, a company) FOR (a job)<br>Wait FOR, search FOR, leave (a place) FOR (another place)<br>Look FOR (search smth), look AFTER (smbd)<br>",
  "cards": [
   {
    "q": "She %arg1 ... her neighbors",
    "a": "about",
    "opts": [
     "about",
     "to",
     "on",
     "no preposition"
    ],
    "arg1": [
     "talks",
     "reads",
     "tells",
     "has a discussion"
    ]
   },
   {
    "q": "We discussed ... the war",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "about",
     "to",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "I don't care ... people",
    "a": "about",
    "opts": [
     "about",
     "for",
     "of",
     "no preposition"
    ]
   },
   {
    "q": "I don't care what ... you're saying",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "about",
     "for",
     "of",
     "no preposition"
    ]
   },
   {
    "q": "Do you care ... a cup of coffee?",
    "a": "for",
    "opts": [
     "about",
     "for",
     "of",
     "no preposition"
    ]
   },
   {
    "q": "I don't care ... cold. I am used to it",
    "a": "for",
    "opts": [
     "about",
     "for",
     "of",
     "no preposition"
    ]
   },
   {
    "q": "He is old and need a person to care ... him",
    "a": "for",
    "opts": [
     "about",
     "for",
     "of",
     "no preposition"
    ]
   },
   {
    "q": "Are you aon a moto? Take care ... yourself!",
    "a": "of",
    "opts": [
     "about",
     "for",
     "of",
     "no preposition"
    ]
   },
   {
    "q": "I asked her ... go out",
    "a": "for",
    "opts": [
     "about",
     "for",
     "of",
     "to"
    ]
   },
   {
    "q": "Are you on a moto again? Take care ... yourself!",
    "a": "of",
    "opts": [
     "about",
     "for",
     "of",
     "no preposition"
    ]
   },
   {
    "q": "I applied to MegfaFon ... a job",
    "a": "for",
    "opts": [
     "about",
     "for",
     "of",
     "no preposition"
    ]
   },
   {
    "q": "I'm looking ... keys!",
    "a": "for",
    "opts": [
     "about",
     "for",
     "of",
     "after"
    ]
   },
   {
    "q": "I'm looking ... him. He is my younger bro",
    "a": "after",
    "opts": [
     "about",
     "for",
     "of",
     "after"
    ]
   },
   {
    "q": "I'm looking ... the cat. It's my treasure!",
    "a": "after",
    "opts": [
     "about",
     "for",
     "of",
     "after"
    ]
   }
  ]
 },
 {
  "id": "prepositions_with_verbs3",
  "topic": "Prepositions with verbs (p3).",
  "notes": "Dream ABOUT (while sleeping), OF (while imaginating)<br>Hear ABOUT (be told about smth)<br>Hear OF (know thath smd/smth exists<br>Hear FROM (receive letter/call from smb)<br>Think ABOUT smth (consider/concentrate)<br>Think OF smth (idea popping)<br>Sometimes you could use both<br>Remind ABOUT (not to forget)<br>Remind OF (cause smbd to remember)<br>Complain TO smbd ABOUT smth (being not satisfied)<br>Complain TO smdd OF pain/illness<br>Warn smb OF/ABOUT danger/bad to happen<br>Warn smb about dangerous/unusual<br>",
  "cards": [
   {
    "q": "Last night I was dreaming ... taking an exam. Terrific experience!",
    "a": "about",
    "opts": [
     "about",
     "of",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "Sometimes I'm daydreaming ... moving to Mexico",
    "a": "of",
    "opts": [
     "about",
     "of",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "I heard ... of the last competition",
    "a": "about",
    "opts": [
     "about",
     "of",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "I heard ... those spiders. Their venom is the best!",
    "a": "of",
    "opts": [
     "about",
     "of",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "I have never heard ... of her. Who is she?",
    "a": "of",
    "opts": [
     "about",
     "of",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "I thought ... writing a book for 2 weeks",
    "a": "about",
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   },
   {
    "q": "I thought ... going there for a moment",
    "a": "of",
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   },
   {
    "q": "I am thinking ... moving to Mexico",
    "a": [
     "about",
     "of"
    ],
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   },
   {
    "q": "Could you remind me ... our agreement 2 days in advance",
    "a": "about",
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   },
   {
    "q": "This photo reminded me ... my hometown",
    "a": "of",
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   },
   {
    "q": "I'm always complaining to Sonya ... girls freezing out",
    "a": "about",
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   },
   {
    "q": "I'm always complaining to Sonya ... my spine aching",
    "a": "of",
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   },
   {
    "q": "Everybody has been warned ... the dangers of smoking",
    "a": [
     "of",
     "about"
    ],
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   },
   {
    "q": "I was warned ... her. She is an ex-sniper",
    "a": "about",
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   },
   {
    "q": "Google Maps warned me ... a traffic jam",
    "a": "about",
    "opts": [
     "about",
     "of",
     "for",
     "no preposition"
    ]
   }
  ]
 },
 {
  "id": "prepositions_with_verbs4",
  "topic": "Prepositions with verbs (p4).",
  "notes": "Accuse/suspect/approve OF<br>Die OF (reason); consist OF<br>Pay (smb) FOR<br>But: pay a bill/fine/tax/fare/rent/sum of money<br>Thank/forgive smb FOR<br>Apologise FOR<br>blame FOR smth, <b>BUT</b> blame smth ON smbd<br>Suffer FROM, protect FROM/AGAINST<br>Depend/rely ON<br>Depend what/where/... ON/NO_PREP smth<br>Live ON (money/food)<br>Congratulate/compliment ON smth<br>",
  "cards": [
   {
    "q": "I accused girls ... being cruel",
    "a": "of",
    "opts": [
     "about",
     "of",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "I suspect ... they tried to cheat me with prices",
    "a": "of",
    "opts": [
     "about",
     "of",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "I appove ... how he loves to create games",
    "a": "of",
    "opts": [
     "about",
     "of",
     "on",
     "no preposition"
    ]
   },
   {
    "q": "He died ... %arg1",
    "a": "of",
    "opts": [
     "by",
     "of",
     "on",
     "no preposition"
    ],
    "arg1": [
     "suffocation",
     "asphyxiation",
     "three bullets in chest"
    ]
   },
   {
    "q": "A human body consists ... flesh and 200 bones",
    "a": "of",
    "opts": [
     "by",
     "of",
     "from"
    ]
   },
   {
    "q": "I will pay ... this meal",
    "a": "for",
    "opts": [
     "for",
     "on",
     "by",
     "no preposition"
    ]
   },
   {
    "q": "I need to pay ... the unitilities bill",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "for",
     "on",
     "by",
     "no preposition"
    ]
   },
   {
    "q": "I need to pay ... %arg1",
    "a": [
     "",
     "no preposition"
    ],
    "opts": [
     "for",
     "on",
     "by",
     "no preposition"
    ],
    "arg1": [
     "an unitilities bill",
     "a fine",
     "a speed ticket",
     "a travel fare",
     "rent for the flat",
     "money for a new image for my game"
    ]
   },
   {
    "q": "I thank you ... the invitation",
    "a": "for",
    "opts": [
     "for",
     "on",
     "by",
     "no preposition"
    ]
   },
   {
    "q": "I forgive her ... a cruel joke",
    "a": "for",
    "opts": [
     "for",
     "on",
     "by",
     "no preposition"
    ]
   },
   {
    "q": "She never apologised ... that",
    "a": "for",
    "opts": [
     "for",
     "on",
     "by",
     "no preposition"
    ]
   },
   {
    "q": "You could blame me ... that",
    "a": "for",
    "opts": [
     "for",
     "on",
     "by",
     "no preposition"
    ]
   },
   {
    "q": "All blamed the incident ... me",
    "a": "on",
    "opts": [
     "for",
     "on",
     "by",
     "no preposition"
    ]
   },
   {
    "q": "I suffer ... backache",
    "a": "from",
    "opts": [
     "from",
     "on",
     "by",
     "for"
    ]
   },
   {
    "q": "I wanna something to protect my skin ... the sun",
    "a": [
     "from",
     "against"
    ],
    "opts": [
     "from",
     "on",
     "against",
     "for"
    ]
   },
   {
    "q": "It depends ...  how good the article is",
    "a": "on",
    "opts": [
     "from",
     "on",
     "by",
     "for"
    ]
   },
   {
    "q": "My success relies ... whether I could complete the task",
    "a": "on",
    "opts": [
     "from",
     "on",
     "by",
     "for"
    ]
   },
   {
    "q": "The tunnel relies ... SSH connection",
    "a": "on",
    "opts": [
     "from",
     "on",
     "by",
     "for"
    ]
   },
   {
    "q": "The author barely lives ... donations",
    "a": "on",
    "opts": [
     "from",
     "on",
     "by",
     "for"
    ]
   },
   {
    "q": "I live ... pastry from Zorpas and Papantoniou",
    "a": "on",
    "opts": [
     "from",
     "on",
     "by",
     "for"
    ]
   },
   {
    "q": "I congratulated him ... his promotion",
    "a": "on",
    "opts": [
     "from",
     "on",
     "by",
     "for"
    ]
   },
   {
    "q": "She complimented me ... being smart.<br>Well, I said, it was pleasant",
    "a": "on",
    "opts": [
     "from",
     "on",
     "by",
     "for"
    ]
   }
  ]
 },
 {
  "id": "prepositions_with_verbs5",
  "topic": "Prepositions with verbs (p5).",
  "notes": "Believe/specialise/succeed IN<br>Break INTO<br>Crash/drive/bump/run INTO<br>Divide/cut/split INTO<br>Translate INTO<br>Collide WITH; Fill smth WITH, <b>BUT</b> full OF<br>Provide/supply smb WITH<br>Happen TO, prefer one thing TO another<br>Concentrate/insist/spend ON<br>",
  "cards": [
   {
    "q": "Do you believe ... God?",
    "a": "in",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "I could admin anything and code anything,<br>but I do specialise ... databases",
    "a": "in",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "I kinda succeed ... failures. I do it regularly and with a pleasure",
    "a": "in",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "Somebody broke ... a shop in Uralmash",
    "a": "into",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "I %arg1 a car ... barrier arm",
    "a": "into",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ],
    "arg1": [
     "crashed",
     "drived",
     "bumped",
     "ran"
    ]
   },
   {
    "q": "I %arg1 an apple ... two pieces",
    "a": "into",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ],
    "arg1": [
     "cut",
     "divided",
     "split"
    ]
   },
   {
    "q": "I translated my game ... Turkish",
    "a": "into",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "A school bus collided ... a car",
    "a": "with",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "A school bus crahsed ... a car",
    "a": "into",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "Did you fill the glass ... a wine?",
    "a": "with",
    "opts": [
     "with",
     "by",
     "of"
    ]
   },
   {
    "q": "Is your glass full ... wine?",
    "a": "of",
    "opts": [
     "with",
     "by",
     "of"
    ]
   },
   {
    "q": "Could you %arg1 us ... fuel?",
    "a": "with",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ],
    "arg1": [
     "provide",
     "supply"
    ]
   },
   {
    "q": "What happened ... you? You look bad",
    "a": "to",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "I prefer flavoured tea ... coffee",
    "a": "to",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "I didn't visit last game,<br>because I wanted to concentrate ... my work",
    "a": "on",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "I insisted ... visiting the shooting range",
    "a": "on",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   },
   {
    "q": "I spend a lot ... gadgets and Lego",
    "a": "on",
    "opts": [
     "in",
     "into",
     "with",
     "to",
     "on"
    ]
   }
  ]
 }
];
