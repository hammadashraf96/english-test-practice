// More original questions, so daily practice repeats less. Same formats as the other data files.
DATA.realWords.push(...("adjacent allege blunt brisk cease clumsy coarse compel comply confine contempt convene crave cunning dazzle decay deem deter devour dismal dwell elicit endure erode exempt feasible flaw foster furnish futile grim hasty hinder imminent indulge inherit keen lavish lenient merge negligible novel outweigh peculiar perish plausible prevail prone reckless refrain resent retain roam sibling sturdy subtle surpass tedious unearth whereabouts").split(" "));
DATA.fakeWords.push(...("abrent blustrate brimsel candorous concurt cruvel dapline decrative disverge drassel embrant evocant faltrous fervage frandle garbent glimper gravish harvent impervent inclore insipant jorble kindrance lamentrous langient lurble malignous marvent moltery nestrous obliverate ordent outbristle pelicious platement plausent preclimb quandle quarient recendant redulge refrend resolant rustible scornage serenible skirple slumbrate sombrant spindrel staggerly tarnel thrattle torbent undrift vagrish velocent vindle wexter").split(" "));

DATA.listenLevels.test.push(
  "The manager suggested that we postpone the launch.",
  "There used to be a bakery on this corner.",
  "Make sure you've saved your work before you log out.",
  "I wish I'd listened to your advice.",
  "The neighbors invited us over for dinner last weekend.",
  "Would you mind turning the music down a little?",
  "Her latest novel is far more ambitious than her first.",
  "By the time we arrived, the film had already started.",
  "Not everyone was convinced by the mayor's explanation.",
  "It takes years of practice to master an instrument.",
  "The bridge was closed after engineers found several cracks.",
  "You're coming with us tomorrow, aren't you?",
  "He apologized for the delay and offered us a refund.",
  "The experiment failed, but it taught us something valuable.",
  "Unless we hurry, we'll miss the last bus home.",
  "Most of the furniture was made by local carpenters.",
  "I'm not used to getting up this early.",
  "The museum offers free admission on the first Sunday of the month.",
  "She reluctantly admitted that she'd forgotten the password.",
  "Who's responsible for watering the plants while you're away?",
  "The new policy affects both teachers and students.",
  "Contrary to popular belief, bats aren't actually blind.",
  "We ought to book our tickets before the prices go up.",
  "The speaker's argument was simple, clear and persuasive.",
  "Despite the heavy rain, thousands of people attended the festival.",
  "They've been arguing about the same thing for hours.",
  "The river flooded the valley twice in the last century.",
  "Nobody expected the youngest player to win the tournament.",
  "Rising temperatures are forcing many species to move farther north.",
  "If I were you, I'd ask for a second opinion."
);

DATA.convo.push(
  { topic: "music", questions: ["Tell me about the kind of music you enjoy listening to.", "Talk about how music can change the way people feel.", "Do you think every child should learn to play an instrument? Why or why not?"] },
  { topic: "your neighborhood", questions: ["Describe the area where you live.", "Tell me what makes people feel that they belong to a community.", "How does the design of a neighborhood affect the lives of the people in it?"] },
  { topic: "shopping", questions: ["Tell me about something you bought recently that you were pleased with.", "Do you prefer shopping online or in stores? Why?", "Talk about how advertising influences what people decide to buy."] },
  { topic: "stress", questions: ["Describe what you do to relax after a difficult day.", "Why do you think many students feel under pressure today?", "How can schools and employers help people deal with stress?"] },
  { topic: "sports", questions: ["Tell me about a sport that is popular in your country.", "What can people learn from playing in a team?", "Do you think professional athletes are paid too much? Explain your opinion."] },
  { topic: "news and media", questions: ["How do you usually find out what is happening in the world?", "Talk about why some people have stopped following the news.", "What impact has social media had on the way information spreads?"] },
  { topic: "time management", questions: ["Describe how you usually plan your week.", "Talk about a time when you had too much to do.", "Is it better to do one task at a time or several at once? Why?"] },
  { topic: "animals", questions: ["Tell me about an animal that you find interesting.", "Why do so many people choose to keep pets?", "What responsibility do people have to protect wild animals?"] },
  { topic: "languages", questions: ["Tell me about your experience of learning English.", "What are the benefits of speaking more than one language?", "Talk about how a language can be lost, and whether that matters."] },
  { topic: "art and museums", questions: ["Describe a work of art, a building or a design that you like.", "Why do you think people enjoy visiting museums?", "Should governments spend public money on the arts? Why or why not?"] }
);

DATA.interactiveWriting.push(
  { first: "Describe a place that has had a strong influence on you. What makes it important to you?", follow: "How has this place changed over time, and how do you feel about those changes?" },
  { first: "Some companies allow employees to choose their own working hours. Is this a good idea? Give reasons for your opinion.", follow: "What could a company do to make sure that a team with different working hours still works well together?" },
  { first: "Describe a time when you had to work with other people to reach a goal. What was your role?", follow: "What did this experience teach you about what makes a team succeed or fail?" },
  { first: "Do you think people rely too much on their phones? Support your view with reasons and examples.", follow: "Describe one rule you would suggest to help people use their phones in a healthier way." },
  { first: "Should museums and galleries be free for all visitors? Explain your opinion.", follow: "If a museum cannot charge visitors, how else could it raise the money it needs?" },
  { first: "Describe a book, film or series that changed the way you think about something.", follow: "Do you think stories can teach people as well as facts can? Why or why not?" },
  { first: "Many young people move away from small towns to live in cities. Why do you think this happens?", follow: "What could small towns do to encourage young people to stay or come back?" }
);

DATA.readSpeak.push(
  { prompt: "Talk about a gift you gave to someone.", bullets: ["what the gift was", "who you gave it to", "why you chose it", "how the person reacted"] },
  { prompt: "Describe a journey that did not go as planned.", bullets: ["where you were going", "what went wrong", "how you dealt with it"] },
  { prompt: "Talk about a piece of technology you could not live without.", bullets: ["what it is", "how often you use it", "what you would do if you lost it"] },
  { prompt: "Describe an event that brought people in your community together.", bullets: ["what the event was", "who took part", "why it was successful"] },
  { prompt: "Talk about whether volunteering helps people develop useful skills.", bullets: ["which skills people can gain", "an example from your own life or someone else's", "whether there are better ways to learn these skills"] },
  { prompt: "Describe something you own that is old but important to you.", bullets: ["what it is", "where it came from", "why you have kept it"] },
  { prompt: "Talk about a habit you would like to change.", bullets: ["what the habit is", "how it started", "what makes it hard to change", "how your life would improve"] },
  { prompt: "Describe a class or course that you enjoyed.", bullets: ["what you studied", "how it was taught", "what you still remember from it"] }
);

DATA.writing.push(
  "Describe a place in nature that you find beautiful. What are its special features, and how does it make you feel?",
  "Some people think that failure is a necessary part of success. Do you agree? Use examples to support your opinion.",
  "Should children be given money for helping with housework? Explain your view.",
  "Describe a change in your life that turned out to be positive. How did you adapt to it?",
  "Is it better to have a few close friends or many friends? Give reasons for your answer.",
  "Tourism brings money to a region, but it can also cause problems. Do the benefits outweigh the disadvantages?"
);
DATA.speaking.push(
  "Talk about a place that you feel a strong connection to. Why do places become meaningful to people?",
  "Describe a story you enjoyed. How do you think it could have been even better?",
  "Do you think schools should require students to study a foreign language? Why or why not?",
  "Talk about a person who makes you laugh. Why is humor important in life?",
  "Describe a time when you changed your mind about something. What made you change it?",
  "Is it better to plan your life carefully or to take each day as it comes? Explain your view."
);

DATA.cloze.push(
  { title: "The Smell of Rain", text: "Many people enjoy the fresh smell that follows a summer storm. Scientists have discovered that it comes mainly from the soil. During dry weather, plants release oils that collect on rocks and in the ground. When raindrops land, they trap tiny bubbles of air, which rise and burst at the surface. This sends the scent into the air, where the wind can carry it over long distances." },
  { title: "A Lost Wallet", text: "When Priya reached the station, she realized that her wallet was missing. She had probably dropped it on the bus, but the driver had already left. Feeling anxious, she called the bus company and described what had happened. To her surprise, a passenger had handed it in only ten minutes earlier. Nothing had been taken, and the stranger had even left a friendly note inside." },
  { title: "Why Leaves Change Color", text: "In spring and summer, leaves look green because they contain a chemical called chlorophyll. As the days become shorter, trees stop producing it and the green slowly fades. Yellow and orange colors, which were hidden all along, then become visible. Some trees also make red pigments in the fall, although researchers still disagree about their exact purpose. Finally, the leaves drop and return their nutrients to the soil." },
  { title: "Standing in Line", text: "Waiting feels longer when people have nothing to do. For this reason, some airports deliberately place baggage claims far from the gates. Passengers spend more time walking, but they complain less about waiting. Theme parks use a similar approach by entertaining visitors while they stand in line. These examples suggest that our experience of time depends less on the clock than on how we spend it." },
  { title: "The Trouble with Multitasking", text: "Employees often claim that they can handle several tasks at once. Research suggests, however, that the brain merely switches rapidly between them. Every switch carries a small cost, because attention must be directed away from one activity and toward another. Over an entire day, these interruptions may reduce productivity considerably. Experts therefore recommend setting aside periods of uninterrupted time for work that demands concentration." },
  { title: "Maps and Power", text: "Maps are frequently regarded as neutral descriptions of the world. In reality, every map reflects the decisions of the people who created it. A flat page cannot represent a round planet accurately, so certain regions inevitably appear larger than they are. Historians have shown that governments sometimes exploited these distortions to emphasize their own importance. Studying old maps can therefore reveal as much about ambition as about geography." }
);

DATA.interactive.push(
  {
    kind: "exp",
    passage: "For most of human history, people did not sleep through the night in one long {0}. Historical records from several countries mention a \"first sleep\" that began soon after sunset and a \"second sleep\" that {1} until morning. In between, people were awake for an hour or two. They used this quiet time to pray, talk, read or finish small {2} around the house. {S} As streets and homes became brighter, people went to bed later, and the two sleeps were gradually {3} into one. Factories, which needed workers to arrive at fixed hours, {4} the new pattern. Some researchers believe this history is {5} for people who often wake in the middle of the night. Instead of seeing it as a serious problem, they may find it {6} to learn that their ancestors did the same.",
    blanks: [
      { options: ["stretch", "dream", "season", "silence"], answer: 0 }, { options: ["lasted", "refused", "returned", "opened"], answer: 0 },
      { options: ["jobs", "meals", "rooms", "debts"], answer: 0 }, { options: ["combined", "divided", "invited", "translated"], answer: 0 },
      { options: ["strengthened", "questioned", "prevented", "ignored"], answer: 0 }, { options: ["relevant", "harmful", "invisible", "similar"], answer: 0 },
      { options: ["comforting", "expensive", "impossible", "confusing"], answer: 0 }
    ],
    sentence: { options: ["This habit began to disappear when artificial light became common.", "Many people today prefer to sleep on a firm mattress.", "Doctors at the time advised their patients to drink less coffee.", "Children usually need more sleep than adults do.", "The same records also describe what people ate for breakfast."], answer: 0 },
    highlight: { q: "What did factories need from their workers?", a: "to arrive at fixed hours" },
    highlight2: { q: "When did the \"first sleep\" begin?", a: "soon after sunset" },
    mainIdea: { options: ["Sleeping in two parts was once normal, and modern life turned it into a single sleep.", "People in the past slept badly because their homes were dark, cold and noisy at night.", "Factories should allow their workers to start later so that they can sleep longer.", "Waking up at night is a serious illness that researchers have only recently discovered.", "Artificial light has made it easier for people to read and pray in the evening."], answer: 0 },
    titles: { options: ["When People Slept Twice", "How to Fall Asleep Faster", "The Invention of Street Lights", "Life Inside Early Factories", "Why Children Need More Rest"], answer: 0 }
  },
  {
    kind: "story",
    passage: "Nobody in the village had expected the library van to survive another winter. Its engine {0} loudly, its paint was peeling, and the council had already announced that the service would {1} in March. Hanna, who had driven it for nineteen years, said very little about the decision. She simply continued to {2} at each stop, unfold the metal steps and hand out books. {S} The first came from a farmer, who thanked her for the stories that had kept him {3} after his wife died. By the end of the week there were more than two hundred, and Hanna had to keep them in {4} on the passenger seat. A local reporter heard about the letters and {5} several of them in the newspaper. In February the council met again. The service was saved, and the villagers raised enough money to {6} the engine. Hanna still keeps the farmer's letter behind the driver's mirror.",
    blanks: [
      { options: ["rattled", "whispered", "smiled", "melted"], answer: 0 }, { options: ["end", "expand", "improve", "travel"], answer: 0 },
      { options: ["park", "argue", "sleep", "vote"], answer: 0 }, { options: ["company", "awake", "waiting", "money"], answer: 0 },
      { options: ["boxes", "secret", "danger", "silence"], answer: 0 }, { options: ["printed", "hid", "corrected", "burned"], answer: 0 },
      { options: ["replace", "sell", "borrow", "paint"], answer: 0 }
    ],
    sentence: { options: ["Then, one morning in January, readers began to give her letters along with their returned books.", "She had always wanted to work in a much larger library in the city.", "The council also planned to repair the road that led to the village.", "Most of the books in the van were about farming and local history.", "Her brother offered to teach her how to drive a heavier vehicle."], answer: 0 },
    highlight: { q: "Why was the farmer grateful to Hanna?", a: "the stories that had kept him company after his wife died" },
    highlight2: { q: "Where does Hanna keep the farmer's letter?", a: "behind the driver's mirror" },
    mainIdea: { options: ["Letters from grateful readers help to save a village's traveling library.", "A driver loses her job because her old van is too expensive to repair.", "A reporter writes a book about the history of a small farming village.", "A farmer buys a library van so that he can deliver books to his neighbors.", "A council decides to replace a village library with a modern building."], answer: 0 },
    titles: { options: ["Letters for the Library Van", "A Winter Without Books", "How to Repair an Old Engine", "The Reporter's First Story", "Hanna Learns to Drive"], answer: 0 }
  }
);

DATA.listening.push(
  {
    with: "prof", role: "Professor", voice: "am_michael",
    context: "You are a psychology student. Your professor has invited you to present your project at a student conference. You are interested, but you are nervous because you have never spoken in front of a large audience.",
    complete: [
      { stem: "I'm studying", model: "psychology", ideas: [["psychology"]], q: "What subject are you studying?" },
      { stem: "My professor has invited me to", model: "present my project at a student conference", ideas: [["present", "speak", "talk"], ["conference"]], q: "What has your professor invited you to do?" },
      { stem: "I feel nervous because I've never", model: "spoken in front of a large audience", ideas: [["spoken", "presented", "talked", "speak"], ["audience", "people", "crowd"]], q: "Why do you feel nervous?" }
    ],
    turns: [
      { say: "I'm glad you stopped by. Your project on memory was one of the best in the class, and I think you should present it at the student conference. What do you think?",
        options: ["Thank you. I'd like to, but I'm a little nervous. How many people usually attend?", "Thank you. I've presented at large conferences many times, so it'll be easy for me.", "I'm sorry, but I haven't chosen a topic for my project yet. Could you suggest one?", "I agree. The conference last year was one of the best I've ever organized."] },
      { say: "Usually around eighty, but they're mostly students like you. Each talk is only ten minutes, followed by a few questions.",
        options: ["Ten minutes sounds manageable. It's the questions that worry me.", "Eighty minutes is a long time to speak without a break.", "That's a pity. I was hoping that some students would come.", "Then I'll ask the audience to leave before I begin my talk."] },
      { say: "That's very common. The best way to prepare is to practice with a small group first and let them ask you anything they like.",
        options: ["Good idea. I could ask my study group to listen to me next week.", "I see. So I should only practice on my own and avoid any questions?", "All right. I'll ask the small group to present the project for me instead.", "That makes sense. I've always enjoyed being part of a large group."] },
      { say: "Perfect. I'd also be happy to look at your slides. Could you send them to me before the registration deadline on the fifteenth?",
        options: ["Of course. I'll send you a first version a few days before that.", "Certainly. I'll register for your class on the fifteenth.", "I'm afraid not. The conference finished on the fifteenth.", "Yes, please send me your slides as soon as they're ready."] },
      { say: "Great. Remember, nobody expects you to be perfect. If you decide it's too much, just let me know before the deadline.",
        options: ["Thanks for encouraging me. I'll practice with my group and then give you my final decision.", "Thanks. I've decided that everyone should expect my presentation to be perfect.", "I understand. I'll let the audience know that the deadline has been moved.", "No problem. I can extend the deadline for you if you need more time."] }
    ],
    keywords: ["professor", "present", "project", "memory", "conference", "nervous", "audience", "questions", "practice", "group", "slides", "send", "deadline", "fifteenth", "decision", "psychology"]
  },
  {
    with: "student", role: "Classmate", voice: "af_sarah",
    context: "You and a classmate share an apartment near the university. Your electricity bill was much higher than usual this month. You want to discuss the reasons and find a way to use less energy.",
    complete: [
      { stem: "I share an apartment with", model: "a classmate", ideas: [["classmate", "student", "friend"]], q: "Who do you live with?" },
      { stem: "This month, our electricity bill was", model: "much higher than usual", ideas: [["higher", "high", "expensive", "more"]], q: "What was unusual about the bill?" },
      { stem: "I want to find a way to", model: "use less energy", ideas: [["less", "reduce", "save"], ["energy", "electricity", "power", "money"]], q: "What do you want to do about it?" }
    ],
    turns: [
      { options: ["Hey, have you seen this month's electricity bill? It's almost double the last one.", "Hey, I've just paid the rent for next year. Do you want to see the apartment?", "Good afternoon. I am writing to formally request information about your electricity.", "Hey, our electricity bill was really low this month. Shall we celebrate?"] },
      { say: "Double? Wow. I guess it's the heater in my room. I've been leaving it on all night because it gets so cold in there.",
        options: ["That could be it. Maybe we should check whether your window is letting in cold air.", "That's strange. I thought you said that your room was always far too hot at night.", "I doubt it. Heaters don't use any electricity if you leave them on all night.", "That's why I sleep so well. The heater in my room has been broken for years."] },
      { say: "Actually, there is a gap under the window. I could ask the landlord to fix it, but he usually takes weeks to answer.",
        options: ["Then let's buy some sealing tape in the meantime. It's cheap and easy to use.", "Then let's wait for a few months and see whether the bill gets any higher.", "Good, so the landlord has already fixed it. We don't need to do anything else.", "You're right. Let's ask the landlord to move into the apartment with us."] },
      { say: "Good thinking. And I'll set a timer so that the heater turns off at midnight. Is there anything else we could change?",
        options: ["We could wash our clothes in cold water and stop using the dryer so often.", "We could buy a second heater and leave it on in the kitchen all day.", "We could change the date of the party so that more people can come.", "We could wash the windows every morning before we go to class."] },
      { say: "Fine by me. The dryer's always bothered me anyway. Let's compare the bills next month and see if it works.",
        options: ["Deal. I'll get the tape tomorrow, and we'll check the next bill together.", "Deal. I'll buy a new dryer tomorrow so that we can use it more often.", "Sorry, I can't pay for the party until we've received next month's bill.", "Great. I'm glad that we've decided not to change anything after all."] },
    ],
    keywords: ["classmate", "electricity", "bill", "higher", "double", "heater", "night", "window", "tape", "landlord", "timer", "dryer", "cold", "wash", "energy", "month", "compare", "save"]
  }
);

// CC0 and public domain photos from Wikimedia Commons, resized.
DATA.writePhoto.push(
  {"img": "images/campsite.jpg", "hint": "Several yellow tents at a campsite between tall trees, with red cliffs and a cloudy sky behind.", "artist": "BLMUtah", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:San_Rafael_Swell_and_Canyon_Bridge_Campground_(33867524601).jpg"},
  {"img": "images/street-musician.jpg", "hint": "A street musician with long hair sitting beside a trash can and playing a guitar on his lap, with a city in the distance.", "artist": "Rudolph.A.Furtado", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Street_musician_playing_piano_on_a_guitar_in_Florence..jpg"},
  {"img": "images/chef.jpg", "hint": "A chef in a striped apron chopping onions on a green cutting board in a restaurant kitchen.", "artist": "Toa Heftiba", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Michael_(Unsplash).jpg"},
  {"img": "images/bakery.jpg", "hint": "A baker in a white hat and apron taking fresh loaves of bread out of their pans.", "artist": "U.S. Navy photo by Mass Communication Specialist Seaman Kyle D. Gahlau", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:US_Navy_070728-N-7883G-017_Culinary_Specialist_Seaman_Alberto_Guillen_places_bread_on_cooling_racks_in_USS_Kitty_Hawk_(CV_63)_bakeshop.jpg"},
  {"img": "images/fly-fishing.jpg", "hint": "Two people standing in a dark river, fishing with long rods.", "artist": "Jim Peaco (Yellowstone National Park)", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Woman_and_man_fly_fishing_in_the_Firehole_River,_2012.jpg"},
  {"img": "images/mechanic.jpg", "hint": "A mechanic pouring oil into a car engine under the open hood in a garage.", "artist": "JD Gale", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Mechanic_Performing_an_Oil_Change.jpg"},
  {"img": "images/laboratory.jpg", "hint": "Workers in blue uniforms using machines and computers in a bright, modern laboratory.", "artist": "Esculab", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:A_group_of_scientists_working_in_a_laboratory_Esculab.jpg"},
  {"img": "images/firefighters.jpg", "hint": "Three firefighters in silver suits spraying water at a wall of orange flames.", "artist": "Manuel F. Guerrero, U.S. Marine Corps", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Aircraft_Rescue_Firefighting_training.jpg"},
  {"img": "images/haircut.jpg", "hint": "An older man with gray hair cutting someone's hair outdoors in a yard full of old things.", "artist": "Wilfredo Rodríguez (Wilfredor)", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Hairdresser_cutting_hair.jpg"},
  {"img": "images/marathon.jpg", "hint": "A group of runners in colorful clothes racing along a city street past a blue traffic sign.", "artist": "Leonhard Lenz", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Professional_runners_at_Berlin-Marathon_2025-09-21_22.jpg"},
  {"img": "images/tractor.jpg", "hint": "A farmer driving a tractor between rows of green plants, seen from behind.", "artist": "Keith Weller, U.S. Department of Agriculture", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Farmer_and_tractor_tilling_soil.jpg"},
  {"img": "images/ski-map.jpg", "hint": "Two people in warm clothes and backpacks pointing at a trail map in a snowy forest.", "artist": "Yellowstone National Park", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Skiers_read_a_topo_map_at_the_start_of_Snow_Pass_Trail_(38894322284).jpg"},
  {"img": "images/train-platform.jpg", "hint": "Passengers with a stroller and bags standing beside an old-fashioned train while a guard holds the door.", "artist": "Andy Li", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Passengers_boarding_train_at_Bishops_Lydeard_station_2025-07-27.jpg"},
  {"img": "images/kayaks.jpg", "hint": "Two people in life jackets paddling blue kayaks on a lake below a mountain.", "artist": "NancyHeise", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Kayaking_in_Alaska_P1010034.JPG"},
  {"img": "images/rainy-bike.jpg", "hint": "A person riding a bicycle across a wet street while holding a clear umbrella in the rain.", "artist": "Nesnad", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Umbrella_and_a_bike_2022_July_14_05-39PM.jpeg"},
  {"img": "images/pottery.jpg", "hint": "Two hands covered in clay shaping a pot on a spinning wheel, seen from above.", "artist": "Jared Sluyter", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Making_pottery_(Unsplash).jpg"},
  {"img": "images/sailboats.jpg", "hint": "Three white sailboats moving across deep blue water under a clear sky.", "artist": "Sgt. Emily Greene", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Yacht_Club_Sailboat_Regatta_DVIDS233601.jpg"},
  {"img": "images/dancers.jpg", "hint": "Four dancers in golden costumes performing on an outdoor stage in front of a seated audience.", "artist": "DimiTalen", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Dancers_at_the_Thai_Festival,_Ypres,_2025.jpg"},
  {"img": "images/horse-riding.jpg", "hint": "Two women riding horses along a sandy desert trail, with more riders ahead.", "artist": "Joshua Tree National Park", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Horseback_riding_on_the_California_Riding_and_Hiking_Trail;_Black_Rock_Campground_(33096525820).jpg"},
  {"img": "images/laptop-outside.jpg", "hint": "A man with a beard and a dark suit working on a laptop at a wooden table outside.", "artist": "rawpixel.com", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Man_working_on_laptop_outside_(Unsplash).jpg"},
  {"img": "images/flower-market.jpg", "hint": "People sitting outside flower shops full of colorful bouquets on a wet market street.", "artist": "Rudolph.A.Furtado", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:%27Ben_Thanh%27_flower_section_of_the_market..JPG"},
  {"img": "images/volleyball.jpg", "hint": "A player in a red shirt jumping to hit the ball over the net during a volleyball game on sand.", "artist": "U.S. Marine Corps", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:USMC-111007-M-UV915-234.jpg"},
  {"img": "images/park-ranger.jpg", "hint": "A park ranger in a hat talking to a group of children who are sitting on the grass.", "artist": "NPS", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Park_Ranger_talks_to_children_at_Patterson_Park_(ae3b188d-9a80-4a1b-b1b9-4f0cf35473f8).jpg"},
  {"img": "images/balloons.jpg", "hint": "Three large, colorful hot air balloons above a crowd at a festival in the evening.", "artist": "Jiafei Slay Queen", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Hot_Air_Balloon_in_festival_Bueng_Boraphet.jpg"}
);
