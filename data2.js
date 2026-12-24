// Copyright © 2026 hammadashraf96. All rights reserved. Original content, not covered by the AGPL; see COPYRIGHT.md.
// Questions for the newer task types. All original, written for this site.

// Fill in the Blanks: complete one word in a sentence. "show" = letters given.
DATA.fillBlank = [
  { s: "The museum was so {} that we had to wait an hour to get in.", w: "crowded", show: 2 },
  { s: "Please {} the form carefully before you sign it.", w: "read", show: 1 },
  { s: "She felt {} after running ten kilometers in the heat.", w: "exhausted", show: 3 },
  { s: "The company plans to {} fifty new workers next year.", w: "hire", show: 1 },
  { s: "It is {} to wear a seatbelt in most countries.", w: "required", show: 3 },
  { s: "He made a {} to call his grandmother every Sunday.", w: "promise", show: 3 },
  { s: "The bridge was closed because of the strong {}.", w: "winds", show: 2 },
  { s: "Our teacher gave us an {} to finish by Friday.", w: "assignment", show: 3 },
  { s: "Fresh fruit is {} for your health.", w: "good", show: 1 },
  { s: "They had a long {} about where to go on holiday.", w: "discussion", show: 3 },
  { s: "The new phone is much {} than the old one.", w: "lighter", show: 2 },
  { s: "I can't {} what time the store opens.", w: "remember", show: 3 },
  { s: "The children were {} to see the snow for the first time.", w: "excited", show: 2 },
  { s: "Prices have {} sharply over the past year.", w: "increased", show: 3 },
  { s: "He apologized for being {} to the meeting.", w: "late", show: 1 },
  { s: "Doctors {} drinking plenty of water every day.", w: "recommend", show: 3 },
  { s: "The city is famous for its old {} and narrow streets.", w: "buildings", show: 3 },
  { s: "She was {} because she couldn't find her keys.", w: "worried", show: 2 },
  { s: "The flight was {} because of the storm.", w: "canceled", show: 3 },
  { s: "We need to {} a decision before the end of the day.", w: "make", show: 1 },
  { s: "This bag is too {} for me to carry alone.", w: "heavy", show: 2 },
  { s: "The library has a large {} of children's books.", w: "collection", show: 3 },
  { s: "He is very {} at fixing computers.", w: "skilled", show: 2 },
  { s: "The results of the study were quite {}.", w: "surprising", show: 3 },
  { s: "Please turn {} your phone during the film.", w: "off", show: 1 },
  { s: "She works as a {} at the local hospital.", w: "nurse", show: 2 },
  { s: "The garden looks beautiful in the {}.", w: "spring", show: 2 },
  { s: "Can you {} me how to get to the station?", w: "tell", show: 1 },
  { s: "Many people {} to work by bus or train.", w: "travel", show: 2 },
  { s: "The meeting has been {} until next week.", w: "postponed", show: 3 },
];

// Interactive Reading: 5 parts per passage.
// {0}{1}{2} = word gaps (part 1), {S} = missing sentence (part 2).
DATA.interactive = [
  {
    passage: "In the middle of the twentieth century, many cities were designed mainly for cars. Wide roads and parking lots took up space that had once been used by people on foot or on bicycles. In recent years, however, this trend has started to {0}. City planners have begun adding protected bike lanes, and some have even closed busy streets to traffic on weekends. {S} Supporters say these changes make cities quieter and {1}, and that they help reduce air pollution. Critics, on the other hand, worry that shop owners will lose customers who arrive by car. Early studies suggest the opposite: in several cities, local businesses actually {2} more visitors after bike lanes were built. Cyclists stop more often and spend money in small shops.",
    blanks: [
      { options: ["reverse", "continue", "repeat", "explode"], answer: 0 },
      { options: ["safer", "louder", "older", "wider"], answer: 0 },
      { options: ["received", "refused", "removed", "reduced"], answer: 0 },
    ],
    sentence: { options: [
      "The goal is to give public space back to people rather than vehicles.",
      "Most modern bicycles are made from aluminum or carbon fiber.",
      "Car sales reached a record high in the middle of the century.",
      "Some cyclists prefer riding in the mountains instead.",
    ], answer: 0 },
    highlight: { q: "Why are some critics worried about bike lanes?", a: "shop owners will lose customers who arrive by car" },
    mainIdea: { options: [
      "Cities are making more room for cyclists, and early evidence suggests this helps local shops.",
      "Bike lanes are dangerous and should be removed from busy streets.",
      "Cars were invented in the middle of the twentieth century.",
      "Shop owners prefer customers who arrive by bicycle.",
    ], answer: 0 },
    titles: { options: ["Cities Rethink Space for Cyclists", "The History of the Car", "Why Shops Are Closing", "How to Repair a Bicycle"], answer: 0 },
  },
  {
    passage: "Most people think of forgetting as a failure of memory. Psychologists, however, increasingly see it as a {0} part of how the brain works. Every day we take in far more information than we could ever store. If we remembered every detail, it would be {1} to find the information we actually need. Forgetting helps the brain clear away details that are no longer useful. {S} Interestingly, the act of trying to remember something can make the memory stronger. This is why testing yourself is often more {2} than simply reading your notes again. Each time a memory is recalled, the brain treats it as important and makes it easier to find in the future.",
    blanks: [
      { options: ["necessary", "dangerous", "rare", "recent"], answer: 0 },
      { options: ["difficult", "pleasant", "cheap", "quiet"], answer: 0 },
      { options: ["effective", "expensive", "boring", "careless"], answer: 0 },
    ],
    sentence: { options: [
      "In this way, it works like a filter that keeps what matters most.",
      "Scientists first studied memory more than a hundred years ago.",
      "Some animals have much better memories than humans.",
      "Many people lose their keys at least once a week.",
    ], answer: 0 },
    highlight: { q: "What happens each time a memory is recalled?", a: "the brain treats it as important and makes it easier to find in the future" },
    mainIdea: { options: [
      "Forgetting is a useful process, and recalling information makes memories stronger.",
      "People with good memories never forget anything.",
      "Reading notes many times is the best way to study.",
      "Psychologists cannot agree on how memory works.",
    ], answer: 0 },
    titles: { options: ["Why Forgetting Is Useful", "The Danger of Memory Loss", "Sleep and Dreams", "How Computers Store Data"], answer: 0 },
  },
  {
    passage: "As cities grow, the amount of land available for farming near them gets smaller. One creative {0} has been to grow food on the roofs of buildings. Rooftop farms can produce vegetables, herbs and even honey from beehives. Because the food is grown so close to where it is sold, it does not need to be {1} long distances, which saves fuel. The plants also help keep buildings cool in summer. {S} Still, rooftop farming is not without problems. Roofs must be strong enough to hold heavy soil and water, and building the farms can be {2}. For now, these farms supply only a small part of a city's food.",
    blanks: [
      { options: ["solution", "accident", "argument", "holiday"], answer: 0 },
      { options: ["transported", "translated", "transformed", "transferred"], answer: 0 },
      { options: ["costly", "silent", "brief", "gentle"], answer: 0 },
    ],
    sentence: { options: [
      "Some rooftop farms even sell their vegetables to restaurants in the same building.",
      "Honey has been used as a medicine for thousands of years.",
      "Farmers in the countryside usually wake up very early.",
      "Many people dislike the taste of fresh herbs.",
    ], answer: 0 },
    highlight: { q: "What must be true of a roof before a farm can be built on it?", a: "Roofs must be strong enough to hold heavy soil and water" },
    mainIdea: { options: [
      "Rooftop farms bring food production into cities, but they have limits.",
      "Cities should stop building new houses to save farmland.",
      "Beehives are the most important part of a rooftop farm.",
      "Rooftop farms now supply most of the food in big cities.",
    ], answer: 0 },
    titles: { options: ["Farming on City Roofs", "The End of Farming", "Keeping Bees at Home", "Building Taller Towers"], answer: 0 },
  },
  {
    passage: "For more than a century, the standard working week in many countries has been five days long. Recently, a number of companies have tested a four-day week, in which employees work fewer hours for the same pay. The results have {0} many managers. In several trials, workers reported feeling less stressed and more {1} about their jobs. {S} Surprisingly, the amount of work completed often stayed the same, because people wasted less time in long meetings and focused better on important tasks. However, the idea does not suit every business. Hospitals, shops and other services that must stay open every day would need to hire more staff, which could {2} their costs.",
    blanks: [
      { options: ["surprised", "punished", "ignored", "frightened"], answer: 0 },
      { options: ["positive", "nervous", "careless", "silent"], answer: 0 },
      { options: ["raise", "lower", "hide", "share"], answer: 0 },
    ],
    sentence: { options: [
      "Many also said they had more time for family, exercise and hobbies.",
      "The first factories were built near rivers for their power.",
      "Some workers prefer to drive to the office instead of taking the bus.",
      "Managers usually earn more money than other employees.",
    ], answer: 0 },
    highlight: { q: "Why did the amount of work often stay the same?", a: "people wasted less time in long meetings and focused better on important tasks" },
    mainIdea: { options: [
      "Trials of a four-day week show benefits, though it may not work for every business.",
      "The five-day week was invented by hospitals and shops.",
      "Workers in four-day trials completed much less work.",
      "All companies should switch to a four-day week immediately.",
    ], answer: 0 },
    titles: { options: ["Testing a Shorter Working Week", "How to Run a Good Meeting", "The History of Factories", "Why Hospitals Need More Staff"], answer: 0 },
  },
];

// Interactive Listening: pick the best reply at each turn, then summarize.
DATA.listening = [
  {
    context: "You are a student. You go to the library to ask for help with a class project.",
    role: "Librarian",
    turns: [
      { say: "Hi there, how can I help you today?", options: [
        "I'm looking for sources about climate change for a class project.",
        "I already returned that book yesterday.",
        "The cafeteria closes at three o'clock.",
        "Yes, it was a very long movie." ], answer: 0 },
      { say: "Sure. Do you need recent research, or is general background information enough?", options: [
        "Recent research would be best. My teacher wants sources from the last five years.",
        "I prefer books with a blue cover.",
        "No, I have never been to this library.",
        "Background music helps me study." ], answer: 0 },
      { say: "In that case, our online journal database might be more useful than printed books. Have you used it before?", options: [
        "No, I haven't. Could you show me how to log in?",
        "Yes, I bought it at a shop last week.",
        "I think it will rain tomorrow.",
        "Printed books are always heavier." ], answer: 0 },
      { say: "Of course. You log in with your student ID number and the password you got when you registered. Do you have your ID with you?", options: [
        "Yes, here it is.",
        "My password is my favorite color.",
        "I registered for a dance class instead.",
        "No, I don't like numbers." ], answer: 0 },
      { say: "Great, you're in. You can save articles to a folder, and they'll stay there all semester. Is there anything else?", options: [
        "No, that's everything. Thank you so much for your help.",
        "Yes, the semester starts in winter.",
        "I'll save the folder in my bag.",
        "Could you write my project for me?" ], answer: 0 },
    ],
    keywords: ["librarian", "library", "project", "climate", "research", "database", "online", "log", "id", "password", "articles", "save", "folder"],
  },
  {
    context: "You recently started a new job. Your manager stops by your desk to talk about your first week.",
    role: "Manager",
    turns: [
      { say: "Hi! How has your first week been so far?", options: [
        "It's been busy, but I'm enjoying it. Everyone has been very welcoming.",
        "I usually take the train on weekends.",
        "My desk is next to the window.",
        "Last year I visited three countries." ], answer: 0 },
      { say: "Glad to hear it. Have you had a chance to learn the new booking system yet?", options: [
        "A little. I understand the basics, but I still find the reports confusing.",
        "Yes, I booked a table for dinner.",
        "No, I don't have a system at home.",
        "The weather has been lovely this week." ], answer: 0 },
      { say: "That's normal. Sara in the next office runs a short training session every Thursday morning. Would that help?", options: [
        "Yes, definitely. What time does it start?",
        "Sara is a beautiful name.",
        "I don't work on Mondays.",
        "No, my office has enough chairs." ], answer: 0 },
      { say: "It starts at nine thirty and takes about an hour. I'll add you to the list. Is there anything else you need?", options: [
        "Could I get a second screen? It would make the reports easier to read.",
        "I need to leave at nine thirty every day.",
        "An hour is sixty minutes.",
        "Please add me to the football team." ], answer: 0 },
      { say: "Good idea. I'll ask the IT team today. Let me know if anything else comes up.", options: [
        "I will. Thanks for checking in.",
        "The IT team is very tall.",
        "Nothing came up from the floor.",
        "Today is not a good day for shopping." ], answer: 0 },
    ],
    keywords: ["manager", "first", "week", "job", "booking", "system", "reports", "training", "sara", "thursday", "screen", "it", "monitor"],
  },
  {
    context: "You are working on a group project with a classmate. They call you to plan the presentation.",
    role: "Classmate",
    turns: [
      { say: "Hey, do you have a few minutes to talk about our presentation?", options: [
        "Sure, now is a good time. What do we need to decide?",
        "I presented my passport at the airport.",
        "A few minutes ago I was asleep.",
        "No, I have never seen a presentation." ], answer: 0 },
      { say: "We need to split the topics. I was thinking I could do the history of the city and you could cover the transport system. What do you think?", options: [
        "That works for me. I already found some information about the buses and trains.",
        "My city has a very old history museum.",
        "I think trains are faster than history.",
        "Could you split the pizza instead?" ], answer: 0 },
      { say: "Perfect. The presentation should be ten minutes in total. How many slides do you think you'll need?", options: [
        "Probably five or six, so I can talk for about five minutes.",
        "Ten minutes is too long for lunch.",
        "I need slides for the playground.",
        "My laptop is made of metal." ], answer: 0 },
      { say: "Sounds good. Should we meet before Friday to practice together?", options: [
        "Yes, how about Wednesday afternoon in the library?",
        "Friday comes after Thursday.",
        "I practice the piano every day.",
        "No, I have never met you before." ], answer: 0 },
      { say: "Wednesday at three works for me. I'll book a study room.", options: [
        "Great, see you then. I'll bring my slides.",
        "The room is too small for my car.",
        "Three is my lucky number.",
        "Please book a flight to Paris." ], answer: 0 },
    ],
    keywords: ["presentation", "classmate", "project", "history", "transport", "buses", "trains", "slides", "ten", "minutes", "wednesday", "library", "practice", "study", "room"],
  },
];

// Interactive Speaking: a short spoken conversation on one theme.
DATA.convo = [
  { theme: "travel", questions: [
    "Let's talk about travel. Tell me about a place you have visited and enjoyed.",
    "What did you do while you were there?",
    "Would you recommend it to a friend? Why or why not?",
    "Do you prefer traveling alone or with other people? Why?",
    "How has the way people travel changed in recent years?",
    "If you could travel anywhere next year, where would you go, and why?" ] },
  { theme: "work and study", questions: [
    "Let's talk about work and study. What are you studying, or what do you do for work?",
    "What do you enjoy most about it?",
    "What is the most difficult part, and how do you deal with it?",
    "Do you prefer working alone or in a team? Why?",
    "How do you think your field will change in the next ten years?",
    "What advice would you give to someone starting in your field?" ] },
  { theme: "technology", questions: [
    "Let's talk about technology. Which app or device do you use most every day?",
    "How does it make your life easier?",
    "Are there any disadvantages to using it so much?",
    "Do you think young people spend too much time on their phones? Why?",
    "How did people do the same things before this technology existed?",
    "What new technology would you most like to see invented, and why?" ] },
];

// Interactive Writing: answer a question, then a follow-up on the same topic.
DATA.interactiveWriting = [
  { first: "Some people believe that university education should be free for everyone. Do you agree or disagree? Explain your reasons.",
    follow: "Who do you think should pay for universities if students do not? Explain your answer." },
  { first: "Describe a hobby or activity you enjoy in your free time. Why do you enjoy it?",
    follow: "Would you recommend this activity to a friend who is very busy? Why or why not?" },
  { first: "Many cities are trying to reduce the number of cars on their roads. What are the benefits of this?",
    follow: "What problems might people face if cars were banned from city centers? How could these problems be solved?" },
  { first: "Is it better to learn a new skill from a teacher or by yourself using online resources? Explain your view.",
    follow: "Describe a skill you learned on your own. What helped you the most?" },
  { first: "Describe the best piece of advice you have ever received. Who gave it to you?",
    follow: "How has this advice changed the way you make decisions?" },
];

// Read, Then Speak: a prompt with points to cover.
DATA.readSpeak = [
  { prompt: "Talk about a time you helped someone.", bullets: ["who you helped", "what you did", "how you felt afterwards"] },
  { prompt: "Describe a meal that is special to you.", bullets: ["what the meal is", "when you usually eat it", "why it is special"] },
  { prompt: "Talk about a goal you want to reach in the next five years.", bullets: ["what the goal is", "why it matters to you", "what steps you will take"] },
  { prompt: "Describe a place where you like to relax.", bullets: ["where it is", "what you do there", "why it helps you relax"] },
  { prompt: "Talk about a mistake you learned from.", bullets: ["what happened", "what you did next", "what you learned"] },
  { prompt: "Describe a person you admire.", bullets: ["who the person is", "what they have done", "why you admire them"] },
];
