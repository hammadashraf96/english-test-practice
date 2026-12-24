// Copyright © 2026 hammadashraf96. All rights reserved. Original content, not covered by the AGPL; see COPYRIGHT.md.
// Questions that follow the 2026 test format. All original, written for this site.

// Read and Complete: the title, the first sentence and the last sentence are always whole.
DATA.cloze = [
  { title: "Wildlife in the City", text: "Many people believe that cities are bad for wildlife. In fact, some animals do very well in urban areas. Foxes, crows and pigeons find plenty of food in parks and streets. Tall buildings can even work like cliffs for birds that usually nest on rocks. Scientists are now studying how these animals change their habits to live close to humans." },
  { title: "Why We Need Sleep", text: "Sleep is one of the most important things we do every day. While we sleep, the brain sorts the information it collected during the day. People who sleep less than six hours often find it harder to remember new facts. They may also feel more stressed and make more mistakes at work. Doctors recommend going to bed at the same time each night." },
  { title: "The First Libraries", text: "The first public libraries were very different from the ones we know today. Books were rare and expensive, so they were often chained to the shelves. Only a small number of people could read, and most of them were rich. Over time, printing made books cheaper and more people learned to read. Libraries then opened their doors to everyone in the community." },
  { title: "Two Languages, One Brain", text: "Learning a second language has benefits beyond travel and work. Research suggests that bilingual people are often better at switching between tasks. They may also notice small details that others miss. Some studies even link speaking two languages with a slower decline in memory in old age. However, experts agree that more research is needed on this topic." },
  { title: "From Bean to Cup", text: "Coffee is grown in more than fifty countries around the world. The plants need warm weather, regular rain and rich soil to produce good beans. After the fruit is picked, the seeds are dried and then roasted at high heat. The roasting process creates the brown color and the strong smell we recognize. Different roasting times give the coffee a lighter or darker flavor." },
  { title: "The Missing Violin", text: "When Marta opened the case, the violin was gone. She had left it behind the stage for only a few minutes while she spoke to the conductor. At first she thought another musician had moved it by mistake. Then she noticed a small note tucked inside the lid, written in careful blue letters. Someone had borrowed the instrument to repair a broken string before the concert began." },
  { title: "Water Under the Desert", text: "Deserts look empty, but many of them hide enormous amounts of water. The water fell as rain thousands of years ago, when the climate was much wetter. It slowly sank through the sand and collected in layers of rock far below the surface. Farmers now pump it up to grow wheat and vegetables in places that receive almost no rain. Because this water is not being replaced, scientists warn that it will eventually run out." },
  { title: "A Note to New Tenants", text: "Welcome to the building, and please take a moment to read these instructions. Rubbish is collected every Tuesday morning, so leave your bags beside the gate the evening before. If you notice a problem with the heating, report it to the office rather than trying to fix it yourself. Visitors may park behind the building for a maximum of two hours. We hope you will be very happy in your new home." },
  { title: "The Power of Habit", text: "Most of our daily actions are not really decisions at all. Psychologists estimate that nearly half of what we do is simply habit. A habit begins with a signal, such as a time of day or a particular place, which tells the brain to follow a familiar routine. If the routine leads to a reward, the connection becomes stronger each time. This explains why changing your surroundings can make it easier to change your behavior." },
  { title: "Night Train to the Coast", text: "The night train left the capital at eleven with only nine passengers on board. Daniel chose a seat beside the window, although there was nothing to see except his own reflection. An elderly woman opposite him was peeling an orange with remarkable patience. She offered him half of it without saying a word, and he accepted it gratefully. By sunrise they were talking like old friends, and the sea had appeared on the horizon." },
  { title: "Measuring an Economy", text: "Economists use several figures to describe how well a country is doing. The most common one measures the total value of everything produced within a single year. Although this number is useful, it ignores unpaid work such as caring for children or elderly relatives. It also reveals nothing about how fairly income is distributed among the population. For this reason, many governments now publish additional measures of health, education and wellbeing." },
  { title: "How Bridges Breathe", text: "A large bridge is never completely still. Steel expands on hot days and shrinks when the temperature drops, so a long bridge may change its length by more than a meter. Engineers allow for this movement by leaving narrow gaps between sections of the road. Without them, the structure would bend and eventually crack under its own pressure. Drivers usually notice these joints only as a gentle bump beneath their wheels." },
];

// Fill in the Blanks: harder words for the adaptive version. Level 2 = medium, 3 = hard.
DATA.fillBlank.forEach(f => { f.level = 1; });
DATA.fillBlank.push(...[
  [2, "The two reports reached completely {} conclusions about the cause of the fire.", "different"],
  [2, "She has a natural {} for explaining complicated ideas in simple words.", "talent"],
  [2, "Heavy rain caused serious {} to the roof of the school.", "damage"],
  [2, "The scientist kept a careful {} of every experiment.", "record"],
  [2, "Local residents are {} that the new road will bring more noise.", "concerned"],
  [2, "He managed to {} the manager that the plan would work.", "persuade"],
  [2, "There is not enough {} to prove that the man was guilty.", "evidence"],
  [2, "The shop will {} your money if the shoes do not fit.", "refund"],
  [2, "Good {} is essential when a team works in different cities.", "communication"],
  [2, "The path was so {} that only one person could walk along it.", "narrow"],
  [2, "Young birds {} on their parents for food during the first weeks.", "depend"],
  [2, "The population of the town has {} doubled since the factory opened.", "nearly"],
  [2, "We had to {} the picnic because of the storm.", "postpone"],
  [2, "The guide gave us a brief {} of the castle's history.", "summary"],
  [2, "Her grandmother's advice had a lasting {} on her career.", "influence"],
  [2, "The machine can {} thousands of letters in an hour.", "process"],
  [2, "After a long {}, the two sides finally signed the contract.", "negotiation"],
  [2, "Please {} your seat belt before the plane takes off.", "fasten"],
  [2, "The old bridge is no longer strong enough to {} heavy trucks.", "support"],
  [2, "Students were {} to ask questions at the end of the talk.", "encouraged"],
  [3, "The instructions were so {} that nobody knew what to do first.", "ambiguous"],
  [3, "His {} behavior at the ceremony embarrassed the whole family.", "inappropriate"],
  [3, "The committee reached a {} decision, with every member in favor.", "unanimous"],
  [3, "The medicine may {} the pain, but it will not cure the illness.", "alleviate"],
  [3, "Because the evidence was {}, the judge refused to consider it.", "irrelevant"],
  [3, "She is a {} reader who finishes three or four novels a week.", "voracious"],
  [3, "The company's success is largely {} to its talented designers.", "attributable"],
  [3, "The treaty was signed to prevent a further {} of the conflict.", "escalation"],
  [3, "After years of neglect, the garden had become completely {}.", "overgrown"],
  [3, "The speaker's {} remarks moved many people in the audience to tears.", "poignant"],
  [3, "The new law will {} cyclists to wear helmets at all times.", "oblige"],
  [3, "Desert plants are {} adapted to survive long periods without rain.", "remarkably"],
  [3, "The two theories are not mutually {}; both could be true.", "exclusive"],
  [3, "He has an {} memory and can recall conversations word for word.", "extraordinary"],
  [3, "The detective noticed a subtle {} between the two statements.", "discrepancy"],
  [3, "Without regular maintenance, the equipment will gradually {}.", "deteriorate"],
  [3, "The witness was {} to give her name because she feared for her safety.", "reluctant"],
  [3, "The exhibition offers a {} glimpse into life in the ninth century.", "fascinating"],
  [3, "Critics argue that the policy would {} existing inequalities.", "exacerbate"],
  [3, "The explorers were forced to {} their journey when supplies ran out.", "abandon"],
].map(([level, s, w]) => ({ level, s, w, show: 0 })));

// Listen and Type in the style of the test: up to 20 words, natural speech, questions and contractions.
DATA.listenLevels.test = [
  "They've already left for the airport.",
  "Isn't this the book you were looking for?",
  "I'd rather stay at home this evening.",
  "The lecture has been moved to a larger room.",
  "You've met my cousin before, haven't you?",
  "She hardly ever complains about her job.",
  "We're running out of time, so let's begin.",
  "How long have you been waiting here?",
  "He shouldn't have lent them so much money.",
  "The results weren't as surprising as we had expected.",
  "Could you let me know when the package arrives?",
  "It's the most peaceful village I've ever visited.",
  "Had I known about the strike, I would've taken the bus.",
  "Whoever finishes first may leave the room quietly.",
  "My grandparents used to grow their own vegetables.",
  "There's nothing worse than losing an unsaved document.",
  "The committee won't announce its decision until next month.",
  "What would you do if you were in my position?",
  "Neither of the students had read the assigned chapter.",
  "The old theater, which was built by volunteers, is finally being restored.",
  "According to the survey, most employees prefer flexible working hours.",
  "Although the path was steep, we reached the top before noon.",
  "She's been promoted twice since she joined the company.",
  "Plants convert sunlight into energy through a process called photosynthesis.",
  "I can't believe how quickly the semester has gone by!",
  "The committee praised both the originality and the clarity of her research.",
  "If it doesn't stop raining soon, they'll have to cancel the match.",
  "Many ancient civilizations developed along the banks of major rivers.",
  "You don't have to pay now, but you'll need to reserve a seat.",
  "The professor reminded us that correlation doesn't necessarily imply causation.",
];

// Interactive Reading: a second question to highlight for each passage, and story passages.
[
  { q: "What have some city planners done with busy streets on weekends?", a: "closed busy streets to traffic on weekends" },
  { q: "Why would it be a problem to remember every detail?", a: "it would be difficult to find the information we actually need" },
  { q: "Why does rooftop food save fuel?", a: "it does not need to be transported long distances" },
  { q: "What would hospitals and shops need to do?", a: "would need to hire more staff" },
].forEach((h, i) => { DATA.interactive[i].highlight2 = h; DATA.interactive[i].kind = "exp"; });
DATA.interactive.push(
  {
    kind: "story",
    passage: "After forty years of repairing clocks, Elena could usually {0} a problem by listening. Monday's clock, however, made no sound at all. It belonged to a young man named Tomas, who had {1} it from his grandfather. He only wanted to hear it strike the hour once more. Elena opened the back and found that the parts were almost {2}. For two days she searched for a fault without success. {S} It was a child's drawing of a house, folded very small. Once she removed it, the clock began to tick. She gave Tomas the paper first. He {3} at it for a long time. He had drawn the picture when he was five, and his grandfather had evidently kept it in the safest place he knew.",
    blanks: [
      { options: ["identify", "imitate", "invent", "ignore"], answer: 0 },
      { options: ["inherited", "invested", "inspected", "intended"], answer: 0 },
      { options: ["perfect", "missing", "noisy", "foreign"], answer: 0 },
      { options: ["stared", "shouted", "knocked", "arrived"], answer: 0 },
    ],
    sentence: { options: [
      "On the third morning, she found a scrap of paper between two wheels.",
      "She decided to close the shop early and visit her sister instead.",
      "Tomas telephoned to say that he had already bought a new clock.",
      "Most of her customers preferred to wear modern watches.",
    ], answer: 0 },
    highlight: { q: "What did Tomas want the clock to do?", a: "only wanted to hear it strike the hour once more" },
    highlight2: { q: "Where had the paper come from originally?", a: "He had drawn the picture when he was five" },
    mainIdea: { options: [
      "While repairing a silent clock, Elena discovers a keepsake that a grandfather had hidden inside it.",
      "Elena proves that an old clock is worth far more money than its owner believes.",
      "Tomas learns to repair clocks so that he can continue his grandfather's business.",
      "A clock stops working because its owner has not looked after it properly.",
    ], answer: 0 },
    titles: { options: ["What the Clock Was Keeping", "How to Repair a Clock", "The Most Valuable Clock in Town", "Elena's Last Day at Work"], answer: 0 },
  },
  {
    kind: "story",
    passage: "When a storm closed the mountain road, eleven strangers were {0} in a small café. The owner, Mrs. Adeyemi, counted the remaining food: some rice, six eggs and a sack of onions. It was not much, but she announced that everyone would have to {1}. A truck driver peeled the onions. Two students set the tables, while a businessman in an expensive suit washed dishes for what he {2} was the first time in ten years. {S} Someone found a guitar, and the truck driver sang beautifully. When the snowplow arrived the next morning, nobody was {3} to leave. The businessman wrote his number on a napkin and asked the others to do the same. Every winter since then, the eleven have returned to cook that meal together.",
    blanks: [
      { options: ["trapped", "employed", "elected", "invited"], answer: 0 },
      { options: ["help", "pay", "leave", "sleep"], answer: 0 },
      { options: ["admitted", "denied", "forgot", "refused"], answer: 0 },
      { options: ["eager", "afraid", "unable", "late"], answer: 0 },
    ],
    sentence: { options: [
      "As the evening went on, the awkward silence gave way to laughter.",
      "The road had been built by the army almost a century earlier.",
      "Mrs. Adeyemi asked everyone to wait outside until morning.",
      "Unfortunately, the rice had been burned and had to be thrown away.",
    ], answer: 0 },
    highlight: { q: "What did the businessman do to keep in touch?", a: "wrote his number on a napkin" },
    highlight2: { q: "What food was left in the café?", a: "some rice, six eggs and a sack of onions" },
    mainIdea: { options: [
      "A group of strangers who are stuck together by bad weather become lasting friends.",
      "A café owner loses her business because of a terrible winter storm.",
      "Drivers should avoid mountain roads when heavy snow is expected.",
      "A truck driver gives up his job in order to become a musician.",
    ], answer: 0 },
    titles: { options: ["Eleven Strangers and a Storm", "A Recipe for Onion Soup", "Closing the Mountain Road", "The Driver Who Couldn't Cook"], answer: 0 },
  },
);

// Interactive Listening. Part 1: "complete" questions score by idea (each inner list = words that count for one idea).
// Part 2: options[0] is always the best reply; a turn with no "say" means you speak first.
DATA.listening = [
  {
    with: "prof", role: "Professor", voice: "am_puck",
    context: "You are a biology student. You received a lower grade than you expected on your lab report. You visit your professor during office hours to find out how to improve your next one.",
    complete: [
      { stem: "I'm studying", model: "biology", ideas: [["biology"]] },
      { stem: "I received a lower grade than I expected on my", model: "lab report", ideas: [["lab", "laboratory"], ["report"]] },
      { stem: "I'm visiting my professor to find out", model: "how to improve my next report", ideas: [["improve", "better"], ["next", "report", "one"]] },
    ],
    turns: [
      { options: ["Hi, Professor. Do you have a few minutes to talk about my lab report?", "Hi, Professor. I'd like to thank you for the excellent grade you gave me.", "Hi, Professor. I can't find the room where the lab takes place.", "Hi, Professor. When do we have to hand in the first lab report?"] },
      { say: "Of course, come in. I have your report here. Was there a particular part of the feedback you wanted to discuss?", options: ["Yes. You wrote that my discussion section was weak, and I wasn't sure what you meant.", "Yes. I think the feedback should be sent to every student at the same time.", "No, I haven't started writing the report yet, but I will tonight.", "Yes. I'd like to discuss which classes to take next semester."] },
      { say: "Well, you described your results clearly, but you didn't explain why they might have happened. A discussion should interpret the data, not just repeat it.", options: ["I see. So I should suggest possible reasons and connect them to what we've studied?", "I see. So I should take out the discussion completely and make the results section longer instead?", "That's true. I didn't have time to collect any results.", "Right. I'll describe the results again in more detail, then."] },
      { say: "Exactly. It also helps to compare your findings with at least one published study. Do you know how to search for those?", options: ["Not really. Is there a database you'd recommend?", "Yes, I published a study about it in a journal last year.", "I do. I compared my grade with my classmate's.", "Not really. I usually work in the lab on Wednesdays."] },
      { say: "The library has a good one for life sciences, and the librarians run a short workshop on it every Friday. I'd start there.", options: ["That sounds useful. I'll sign up for this Friday's workshop.", "Thanks, but I've already finished working at the library.", "Great. I'll bring my finished report to the laboratory on Friday afternoon.", "I'm afraid I don't have a question about life sciences."] },
      { say: "Good. And if you'd like, you can show me a draft of your next report before you submit it.", options: ["I'd really appreciate that. I'll email you a draft next week.", "I'm sorry, but I've already submitted the next one.", "Thank you. I'll read your draft carefully and send you my comments.", "No problem. You can submit it whenever you're ready."] },
    ],
    keywords: ["professor", "lab", "report", "grade", "discussion", "results", "explain", "reasons", "study", "studies", "database", "library", "workshop", "friday", "draft", "improve", "feedback"],
  },
  {
    with: "student", role: "Classmate", voice: "af_bella",
    context: "You and a classmate are taking the same history course. You missed yesterday's lecture because you were sick. You ask your classmate what you missed and whether you can study together for the exam.",
    complete: [
      { stem: "My classmate and I are taking the same", model: "history course", ideas: [["history"], ["course", "class"]] },
      { stem: "I missed yesterday's lecture because", model: "I was sick", ideas: [["sick", "ill", "unwell"]] },
      { stem: "I'm asking my classmate what I missed and whether we can", model: "study together for the exam", ideas: [["study", "review", "prepare"], ["together", "exam", "test"]] },
    ],
    turns: [
      { say: "Hey! I didn't see you in history yesterday. Is everything okay?", options: ["I had a bad cold, but I'm feeling better now. Did I miss anything important?", "Yes, I thought yesterday's lecture was really interesting too, especially the second half.", "I'm okay, but I don't think I'll take a history course this year.", "Everything's fine. I was sitting in the back row as usual."] },
      { say: "Quite a lot, actually. We finished the chapter on trade routes, and she told us what's going to be on the exam.", options: ["Oh no. Could I borrow your notes so I can catch up?", "That's a relief. I was worried I had missed something.", "Really? I thought the exam was the best part of the lecture.", "Good idea. Let's go over the trade routes with her after class tomorrow."] },
      { say: "Sure, I'll send you photos of them tonight. My handwriting is pretty messy, though, so let me know if you can't read something.", options: ["Thanks so much. I'm sure they'll be fine.", "No problem. I'll try to write more neatly next time.", "Thanks, but I prefer to take my own photos on vacation.", "Sorry, I didn't realize you couldn't read them."] },
      { say: "No worries. Have you started reviewing for the exam yet? It's only a week away.", options: ["Not yet. Would you like to study together this weekend?", "Yes, the exam was harder than I expected.", "Not yet. I think it finished about a week ago.", "Yes, I'm away for the whole of next week."] },
      { say: "I'd love to. I work on Saturday, but I'm free all day Sunday. We could meet in the library around ten.", options: ["Sunday at ten works for me. I'll reserve a study room.", "Saturday morning is perfect. I'll see you at the library then.", "I'd love to, but I don't work at the library anymore.", "Ten people might be too many for one study room."] },
    ],
    keywords: ["classmate", "friend", "history", "lecture", "missed", "sick", "notes", "exam", "trade", "study", "together", "sunday", "library", "photos", "review", "room"],
  },
  {
    with: "prof", role: "Professor", voice: "af_heart",
    context: "You are a first-year economics student. You want to work as a research assistant over the summer. You speak to your professor after class to ask whether there are any positions available and how to apply.",
    complete: [
      { stem: "I'm a first-year student of", model: "economics", ideas: [["economics", "economy"]] },
      { stem: "Over the summer, I want to work as", model: "a research assistant", ideas: [["research"], ["assistant"]] },
      { stem: "I'm asking my professor whether there are any", model: "positions available and how to apply", ideas: [["positions", "position", "jobs", "openings"], ["available", "apply", "application"]] },
    ],
    turns: [
      { options: ["Excuse me, Professor. Are you looking for any research assistants this summer?", "Excuse me, Professor. Could I ask you to check my summer vacation plans?", "Excuse me, Professor. Is it too late to apply for the economics degree?", "Excuse me, Professor. Could you tell me when the summer exams begin?"] },
      { say: "As a matter of fact, I am. I'm starting a project on food prices. Is that the kind of thing you'd be interested in?", options: ["Definitely. I really enjoyed the unit we did on prices last month.", "Not really. I usually eat lunch at home because it's cheaper than the cafeteria.", "Yes. I'm hoping to start my own restaurant this summer.", "Definitely. I think the price of the project is very reasonable."] },
      { say: "Great. I should warn you that a lot of the work is entering data into spreadsheets. It can be quite repetitive.", options: ["I don't mind that. I'm careful with details, and I've used spreadsheets before.", "I understand. Could you please repeat what you just said?", "That's a shame. I was hoping to take more days off.", "I agree. The data in yesterday's lecture was quite repetitive, and it was hard to stay awake."] },
      { say: "That's good to hear. How many hours a week could you work? I'd need someone for at least fifteen.", options: ["Fifteen would be fine. I don't have any classes in the summer.", "I've been working on it for about fifteen weeks, so it's almost finished.", "I could start at fifteen minutes past nine.", "I need at least fifteen people to help me."] },
      { say: "Perfect. Send me your resume and a short paragraph about why you're interested. The deadline is next Wednesday.", options: ["I'll send you both by the weekend. Thank you for your time.", "Thank you. I'll wait for you to send me your resume.", "Wednesday is difficult, because I have a class at that time.", "Thanks. I'm happy to accept the position."] },
    ],
    keywords: ["professor", "research", "assistant", "summer", "project", "food", "prices", "data", "spreadsheets", "fifteen", "hours", "resume", "paragraph", "wednesday", "deadline", "apply", "position"],
  },
  {
    with: "student", role: "Classmate", voice: "am_fenrir",
    context: "You and another student have to give a presentation on renewable energy next week. You have not divided the work yet. You meet in the cafeteria to decide who will prepare each part.",
    complete: [
      { stem: "Next week, another student and I have to", model: "give a presentation on renewable energy", ideas: [["presentation", "present"], ["renewable", "energy"]] },
      { stem: "So far, we have not", model: "divided the work", ideas: [["divided", "split", "shared", "decided"], ["work", "parts", "tasks"]] },
      { stem: "We are meeting in", model: "the cafeteria", ideas: [["cafeteria", "cafe", "canteen"]] },
      { stem: "We need to decide who will", model: "prepare each part", ideas: [["prepare", "do", "make"], ["part", "parts"]] },
    ],
    turns: [
      { say: "Thanks for meeting me. So, the presentation is on Thursday. How do you think we should split it up?", options: ["How about you cover solar power and I cover wind? Then we can write the conclusion together.", "I think Thursday was a good day for the presentation.", "We should probably choose a topic before the end of the month.", "You could give the presentation, and I could sit at the back and listen."] },
      { say: "That works, but I know much more about wind. I wrote a paper on it last year. Would you mind swapping?", options: ["Not at all. You take wind, and I'll do solar.", "Yes, I'd mind. I've never written a paper.", "Not at all. I'll keep wind, and you can read my paper.", "Sure. Let's change the presentation to a different day."] },
      { say: "Great, thanks. The professor said that we only have ten minutes, so we need to be careful not to include too much.", options: ["True. Let's say four minutes each and two for the conclusion.", "True. Ten minutes isn't long to wait for the bus.", "In that case, we should add at least twenty more slides so that we don't finish early.", "Then let's speak for ten minutes each, to be safe."] },
      { say: "Good plan. What about the slides? I'm terrible at design.", options: ["I can put them together if you send me your text and pictures by Tuesday.", "I think the design of this cafeteria is terrible as well, but the coffee is good and it's cheap.", "Don't worry. The audience can design them for us.", "Thanks. I'm glad you like the slides I made."] },
      { say: "Tuesday's fine. Should we practice together before the real thing?", options: ["Yes, let's run through it on Wednesday evening and time ourselves.", "No, I don't think that renewable energy is the real thing just yet.", "Yes, I practiced by myself after the presentation.", "I'd rather practice on Friday, when there's more time."] },
    ],
    keywords: ["classmate", "partner", "presentation", "renewable", "energy", "wind", "solar", "slides", "minutes", "practice", "wednesday", "thursday", "tuesday", "conclusion", "divided", "split"],
  },
  {
    with: "prof", role: "Professor", voice: "af_sarah",
    context: "You are writing an essay for your literature class. The essay is due on Friday, but your computer broke and you lost most of your work. You go to your professor to explain the problem and ask for more time.",
    complete: [
      { stem: "I'm writing an essay for my", model: "literature class", ideas: [["literature"], ["class", "course"]] },
      { stem: "The essay is due on", model: "Friday", ideas: [["friday"]] },
      { stem: "I lost most of my work because", model: "my computer broke", ideas: [["computer", "laptop"], ["broke", "broken", "crashed", "stopped"]] },
      { stem: "I'm going to ask my professor for", model: "more time", ideas: [["time", "extension", "days"]] },
    ],
    turns: [
      { options: ["Professor, I'm having a problem with my essay. Could I explain what happened?", "Professor, I've come to collect the essay that you marked for me last Friday afternoon.", "Professor, I'm happy to say that my essay is finished.", "Professor, could you help me choose a new computer?"] },
      { say: "Certainly. You look worried. What's going on?", options: ["My laptop stopped working last night, and most of my essay was on it.", "I was worried about the storm last night, but it has passed.", "I'm going to the computer store as soon as class is over, so I can't stay long.", "I don't know what the essay is supposed to be about."] },
      { say: "Oh, I'm sorry to hear that. Did you have a copy saved anywhere else?", options: ["Only an early outline that I had emailed to myself.", "Yes, I've saved enough money to buy another one.", "No, I didn't copy anything from another student.", "Yes, the whole final version is safe online, so nothing was lost."] },
      { say: "Well, that's better than nothing. How much time do you think you'd need to rewrite it?", options: ["If I could have until Monday, I'm confident I could finish it.", "I needed about two weeks to write the first version.", "I'd need to read the novel at least three times a year.", "It starts at two and finishes at about four."] },
      { say: "Monday is fine, but please send me the outline today so that I can see what you've done so far.", options: ["I'll do that right now. Thank you for being so understanding.", "I'm sorry, but I don't have time to do the outline until Monday.", "Thank you. I look forward to reading your outline.", "Of course. I'll send you the finished essay this afternoon."] },
      { say: "You're welcome. And one more piece of advice: save your work online from now on.", options: ["I definitely will. I've learned my lesson.", "Thanks, but I don't need to save any money.", "That's a good idea for your next essay.", "I will. I'll never write anything online again."] },
    ],
    keywords: ["professor", "essay", "literature", "laptop", "computer", "broke", "lost", "outline", "monday", "extension", "extra", "time", "friday", "save", "online", "deadline"],
  },
  {
    with: "student", role: "Classmate", voice: "am_michael",
    context: "You are thinking about joining a club at your university because you want to meet new people. Your classmate is a member of the hiking club. You ask your classmate what the club is like.",
    complete: [
      { stem: "I'm thinking about", model: "joining a club at my university", ideas: [["join", "joining"], ["club"]] },
      { stem: "I want to do this because I'd like to", model: "meet new people", ideas: [["meet", "make"], ["people", "friends"]] },
      { stem: "My classmate is a member of", model: "the hiking club", ideas: [["hiking"]] },
    ],
    turns: [
      { options: ["Hey, you're in the hiking club, right? I'm thinking about joining.", "Hey, are you still thinking about joining the hiking club?", "Hey, I heard that the university closed all of its clubs.", "Hey, how was the long hiking trip that you and I went on together?"] },
      { say: "Yeah, I've been a member for two years. It's great! We go somewhere different every other weekend.", options: ["That sounds fun. Do I need a lot of experience?", "Two weekends is a long time to go hiking.", "I'm glad that you've decided to join us.", "I've been there too. It's very different."] },
      { say: "Not at all. There are easy walks for beginners and harder ones for people who want a challenge.", options: ["Good, because I haven't hiked much. What equipment would I need?", "I agree. The challenge is too hard for beginners.", "That's a pity. I was hoping for something easy.", "Great. I'd like to teach the beginners, then."] },
      { say: "Just decent boots and a waterproof jacket. The club lends out backpacks and everything else for free.", options: ["Perfect. I already have boots, so I'd only need to buy a jacket.", "I see. I'll have to buy my own backpack, then.", "I'm sorry, but I don't think I can lend you my boots or my waterproof jacket.", "That's expensive. How much does it cost to borrow one?"] },
      { say: "There's an introductory meeting on Monday at six in the student center. Why don't you come along with me?", options: ["I'd like that. Shall we meet outside a few minutes before six?", "Because I had another class on Monday evening.", "I'd like that. Six people should be enough.", "Sure. I'll introduce you to the rest of the club."] },
    ],
    keywords: ["classmate", "friend", "hiking", "club", "join", "joining", "beginners", "boots", "jacket", "backpacks", "equipment", "meeting", "monday", "student", "center", "weekend", "meet", "people"],
  },
];

// Interactive Speaking: two topics in each conversation, three questions on each. Questions play once.
DATA.convo = [
  { topic: "travel", questions: ["Tell me about a place you have visited and enjoyed.", "Do you prefer traveling alone or with other people? Why?", "How has the way people travel changed in recent years?"] },
  { topic: "technology", questions: ["Which piece of technology do you use most often, and what do you use it for?", "Describe a time when technology caused you a problem.", "Do you think children spend too much time looking at screens? Why or why not?"] },
  { topic: "friendship", questions: ["Describe one of your closest friends.", "What qualities do you think make someone a good friend?", "Do you think it is harder to make friends as an adult? Why?"] },
  { topic: "food and cooking", questions: ["Tell me about a dish that is popular where you live.", "Do you prefer eating at home or in restaurants? Why?", "Should schools teach children how to cook? Explain your opinion."] },
  { topic: "learning", questions: ["Describe something you learned recently.", "Do you learn better on your own or in a group? Why?", "In your opinion, what makes a great teacher?"] },
  { topic: "work and careers", questions: ["Tell me about a job you would like to have in the future.", "Is it more important to earn a high salary or to enjoy your work? Why?", "How do you think jobs will change over the next twenty years?"] },
  { topic: "the environment", questions: ["What do people in your area do to protect the environment?", "Describe a natural place that is important to you.", "Who should do more to reduce pollution, governments or individuals? Why?"] },
  { topic: "health", questions: ["Describe something you do to stay healthy.", "Why do you think many people find it difficult to exercise regularly?", "Should unhealthy food be more expensive? Explain your view."] },
];
DATA.convoIntro = t => `I'd like to ask you a few questions about ${t}.`;
DATA.convoSwitch = t => `Thank you. Now let's talk about something else. I'd like to ask you about ${t}.`;
DATA.convoNext = ["I see. Here is my next question.", "That's interesting. Let me ask you something else."];

DATA.readSpeak.push(
  { prompt: "Talk about a skill you would like to learn.", bullets: ["what the skill is", "why you want to learn it", "how you would learn it", "how it would change your life"] },
  { prompt: "Describe a tradition in your family or community.", bullets: ["what people do", "when it takes place", "why it matters to you"] },
  { prompt: "Talk about a decision that was difficult to make.", bullets: ["what the decision was", "what made it difficult", "whether you would make the same choice again"] },
  { prompt: "Describe a change you would like to see in your town or city.", bullets: ["what you would change", "who would benefit from it", "what might make it difficult"] },
);

// Advice for each task, in our own words, based on Teacher Luke's lessons and the official 2026 scoring guide.
const LUKE = id => `https://www.youtube.com/watch?v=${id}`;
DATA.tips = {
  "Read and Select": { tips: ["Go with your first reaction. If you know what the word means, choose Yes. If you don't, choose No.", "Always answer: running out of time counts as wrong."] },
  "Fill in the Blanks": { tips: ["The missing word always carries meaning: a noun, verb, adjective or adverb.", "Check the ending it needs: plural, -ed, -ing or -ly.", "Spelling has to be exact, so use any spare seconds to check it."], link: "SQxc4mzinOo" },
  "Read and Complete": { tips: ["Read the title, the first sentence and the last sentence before you type. They're always complete and give you the topic.", "Do the short grammar words first (the, is, and, of).", "Look for words that appear more than once.", "Each word is marked separately, so never leave one empty."], link: "SQxc4mzinOo" },
  "Listen and Type": { tips: ["Use all three plays: write, fill the gaps, then check.", "Type something for every word. A missing word costs more than a misspelled one.", "Start with a capital letter and end with a full stop or question mark. Punctuation counts.", "Listen for small endings, such as \"like\" and \"liked\".", "Contractions are fine either way: \"I'd\" or \"I would\"."] },
  "Interactive Reading": { tips: ["One clock covers all five parts, so don't spend it all on the first.", "For the missing sentence, read the sentence before the gap and the one after it.", "Highlight only the words that answer the question. Extra words cost points.", "For the idea and the title, cross out the options that are wrong."] },
  "Interactive Listening": { tips: ["Spend about two minutes on Part 1. The same clock covers the conversation.", "The sentences usually follow the order of the scenario.", "In the conversation, each line plays once. Listen hardest to how it ends.", "Before you continue to the summary, read the whole conversation again.", "Summary plan: who you spoke to and why, the main suggestions, and what you agreed to do."], phrases: ["I spoke to my professor about…", "My classmate suggested that…", "In the end, we agreed to…"], link: "_soJ_eAqUbk" },
  "Write About the Photo": { tips: ["There's no planning time, so start the same way every time.", "Cover three things: the whole scene, the action, then where things are.", "Finish with a guess about what's happening, and leave ten seconds to check."], phrases: ["This is an image of…", "In the background, there is…", "It looks as though…"], link: "eRspX-kJ_Tg" },
  "Interactive Writing": { tips: ["Use three steps: a clear opinion, one or two developed reasons, and a short conclusion.", "Include at least one longer sentence with although, because or which.", "Stop a minute early to check your work.", "In Part 2, stay on the same topic but don't repeat Part 1."], phrases: ["One reason for this is that…", "A good example of this is…", "Overall, …"], link: "PnyDCwXu5yo" },
  "Writing Sample": { tips: ["This is scored, and universities can read it.", "Answer every part of the question.", "Use a clear opinion, developed reasons and a short conclusion.", "Swap general words for precise ones: crucial instead of important, for example."], link: "PnyDCwXu5yo" },
  "Read, Then Speak": { tips: ["Speak for nearly all of the 90 seconds.", "Answer every point on the list, and signal when you move to the next one.", "Out of ideas? Talk about the same thing in the present, the past and the future."], phrases: ["As for when…", "In the past, I used to…", "Moving on to why…"], link: "v2_W5ZGQpTQ" },
  "Speak About the Photo": { tips: ["Go in order: the whole scene, the actions, then where things are.", "Keep going for the full 90 seconds by adding colors, clothes, weather and mood.", "Guess what happened before, or what will happen next."], phrases: ["In the foreground, I can see…", "To the right of the image…", "Perhaps they are about to…"], link: "n02g3ah5AOs" },
  "Interactive Speaking": { tips: ["Each question plays once. The clock starts as soon as it ends, so start recording quickly.", "Aim for 25 to 35 seconds.", "Build every answer the same way: opinion, reason, example, outcome.", "Use a different example each time instead of repeating yourself."], phrases: ["That's a good question. I'd say…", "The main reason is that…", "As a result, …"], link: "PJdjqyJF1ts" },
  "Speaking Sample": { tips: ["This is scored, and universities can watch it.", "Plan three points in the 30 seconds, then spend about a minute on each.", "Describe the present, the past and the future to keep going.", "Finish with one sentence that sums up your answer."], link: "v2_W5ZGQpTQ" },
};

// ---------- Closer to the December 2026 screens ----------
// Interactive Listening asks a full question and gives the start of the answer.
[["What are you studying?", "Which piece of work are you worried about?", "Why are you visiting your professor?"],
 ["What are you and your classmate both taking?", "Why did you miss the lecture?", "What else do you want to ask your classmate?"],
 ["What subject do you study?", "What do you want to do over the summer?", "What are you asking your professor?"],
 ["What do you have to do next week?", "What have you not done so far?", "Where are you meeting?", "What do you need to decide?"],
 ["What are you writing?", "When is it due?", "Why did you lose most of your work?", "What will you ask your professor for?"],
 ["What are you thinking about doing?", "Why do you want to do this?", "Which group does your classmate belong to?"],
].forEach((qs, i) => qs.forEach((q, j) => DATA.listening[i].complete[j].q = q));

// More missing words per passage. [[word]] marks the place, and the right word comes first in the list.
[[["mainly [[for]] cars", "by", "from", "at"], ["took up [[space]] that", "time", "courage", "weight"], ["have even [[closed]] busy streets", "named", "painted", "measured"], ["worry that [[shop]] owners", "dog", "boat", "bird"]],
 [["see it as [[a]] {0}", "any", "many", "few"], ["Every day we take [[in]] far more", "off", "after", "over"], ["that are no [[longer]] useful", "shorter", "wider", "sooner"], ["can make the memory [[stronger]]", "louder", "taller", "cheaper"]],
 [["[[available]] for farming", "responsible", "grateful", "famous"], ["close to [[where]] it is sold", "who", "which", "what"], ["help [[keep]] buildings cool", "lose", "send", "spend"], ["[[strong]] enough to hold", "funny", "polite", "quick"]],
 [["the [[standard]] working week", "broken", "distant", "hungry"], ["for the same [[pay]]", "name", "roof", "weather"], ["the amount of work completed [[often]] stayed", "yet", "ago", "ever since"], ["does not [[suit]] every business", "sing", "climb", "borrow"]],
 [["made no [[sound]] at all", "money", "promise", "progress"], ["searched for a fault [[without]] success", "beneath", "despite", "among"], ["the clock [[began]] to tick", "refused", "forgot", "agreed"]],
 [["[[counted]] the remaining food", "painted", "taught", "invented"], ["It was not [[much]], but", "many", "few", "several"], ["while a businessman in an [[expensive]] suit", "impossible", "emotional", "early"], ["the next [[morning]], nobody", "person", "street", "window"]],
].forEach((list, i) => {
  const p = DATA.interactive[i], extra = [];
  list.forEach(([mark, ...wrong]) => {
    const word = mark.match(/\[\[(.+?)\]\]/)[1], plain = mark.replace(/\[\[|\]\]/g, "");
    if (p.passage.split(plain).length !== 2) throw new Error("passage " + i + ": " + plain);
    p.passage = p.passage.replace(plain, mark.replace(/\[\[.+?\]\]/, `{x${extra.length}}`));
    extra.push({ options: [word, ...wrong], answer: 0 });
  });
  const old = p.blanks, all = [];
  p.passage = p.passage.replace(/\{(x?)(\d+)\}/g, (_, x, n) => { all.push(x ? extra[+n] : old[+n]); return `{${all.length - 1}}`; });
  p.blanks = all;
});

// Five choices per question, as in the real test.
[["City buses were first painted red so that they were easier to see.", "Drivers in most cities now refuse to pay for parking.", "Planning Your First Bike Tour"],
 ["Writing by hand takes longer than typing on a keyboard.", "The brain has unlimited space, so every detail is stored forever.", "Finding Things You Have Lost"],
 ["The tallest building in the world took five years to complete.", "Growing food on roofs uses more fuel than growing it in the countryside.", "A Cookbook for Fresh Herbs"],
 ["Most people choose to take their holidays in the summer.", "Employees in the trials asked to be paid more for working less.", "Finding a New Job Abroad"],
 ["The town clock had been painted green the previous summer.", "Elena refuses to repair a clock because she cannot hear it ticking.", "A Young Man Learns a Trade"],
 ["Nobody in the café had ever seen snow before that day.", "A businessman pays for dinner to impress the other travelers.", "How to Drive Safely in Snow"],
].forEach((x, i) => ["sentence", "mainIdea", "titles"].forEach((k, j) => DATA.interactive[i][k].options.push(x[j])));

// Added after studying the December 2026 test and lessons by Teacher Luke, in our own words.
Object.entries({
  "Fill in the Blanks": ["Twenty seconds is short. Type your best guess, then move on. One mistake won't decide your score.", "Learn words in whole sentences, not lists. Read a news article or two a day and write down the sentence around each new word."],
  "Read and Complete": ["Fill in every word you know first, then spend the time left on the hard ones."],
  "Listen and Type": ["Replaying doesn't lower your score, so use every replay.", "The speakers in the real test have American accents, like the voices here."],
  "Interactive Reading": ["You have 7 to 8 minutes for six tasks, so spend about one minute on each.", "You've already read the passage by the last two questions, so read the choices carefully instead of the whole text again."],
  "Interactive Listening": ["Answer as the person in the scenario, using \"I\" and \"my\".", "Remember how you feel in the scenario. If you're unsure about something, a hesitant reply is often the right one.", "Be more polite with a professor and more casual with a classmate. Wrong replies are often exaggerated or off topic."],
  "Write About the Photo": ["Three sentences fit into 60 seconds. Short typing practice every day helps, and you're allowed to look at your keyboard.", "Don't just list what you see. Say what people are doing, where things are and what they look like."],
  "Interactive Writing": ["If the follow-up question assumes something that isn't true for you, say so and explain why.", "Aim for 120 to 130 words in Part 1 and 70 to 80 in Part 2."],
  "Read, Then Speak": ["A short silence sounds better than \"um\". Finish one idea, pause, then start the next.", "Join the points into one answer instead of three short ones. You can go back too: \"Returning to the first question…\"", "Use natural words. Forced, fancy words sound memorized."],
  "Interactive Speaking": ["Press record before you start talking.", "One or two filler sounds are fine, but too many make you harder to follow. Pause quietly instead.", "Aim for about 110 to 160 words a minute. Racing causes mistakes."],
  "Speak About the Photo": ["Describe it in the present: \"She is holding…\", not \"She held…\".", "Keep your guesses close to what the photo shows. Don't invent a life story."],
  "Speaking Sample": ["Aim for at least 90 seconds, and longer if you can.", "Record yourself, count your \"ums\", then answer the same question again with fewer."],
}).forEach(([k, t]) => DATA.tips[k].tips.push(...t));
// Tips from the official DET Handbook, in our own words
Object.entries({
  "Read and Select": ["Real words can use American or British spelling, such as color or colour."],
  "Fill in the Blanks": ["American and British spellings are both accepted: summarize or summarise.", "Look at the words just before and after the gap. Before a noun you often need an adjective."],
  "Read and Complete": ["The missing words are never contractions or hyphenated words, and they always use American spelling.", "If a word clearly fits, don't worry that it's a trick, even when the same word is missing twice."],
  "Interactive Listening": ["Lost track? Scroll up to read the scenario and the earlier turns again.", "Write the summary as one paragraph, not bullet points. You can use \"I\" or \"they\", and you may reuse words from the conversation."],
  "Write About the Photo": ["Aim for 30 to 40 words.", "Write formally: no slang and no contractions (\"is not\", not \"isn't\")."],
  "Interactive Writing": ["Write formally: no slang and no contractions.", "Write numbers from one to ten as words and larger numbers as digits."],
  "Writing Sample": ["Aim for 120 to 130 words, and keep the last minute for checking.", "Write formally, as for a university class: no slang and no contractions."],
  "Read, Then Speak": ["Need a moment? Say something like \"That's an interesting question\" instead of going silent."],
}).forEach(([k, t]) => DATA.tips[k].tips.push(...t));
// Tips added after going through the rest of the channel, in our own words
Object.entries({
  "Read and Complete": ["Check the grammar around each gap: tense, plural and whether the verb fits its subject.", "The same idea often comes back in other words, so a synonym nearby can give you the answer."],
  "Listen and Type": ["Words run together in natural speech: \"is she\" can sound like one word. If a sound makes no sense, try splitting it in two.", "British and American spellings are both fine."],
  "Interactive Listening": ["Sometimes you speak first. Read the scenario, then pick the opening that fits your reason for talking.", "The right reply often uses different words from the ones you heard, so listen for the meaning.", "Learn one opening for the summary, such as \"I spoke with my professor about…\". You only have 75 seconds."],
  "Write About the Photo": ["With two people, the verb is plural: \"The doctor and the patient are talking\".", "Not sure what something is called? Write \"a piece of equipment\" or \"an object\" and describe it.", "No action in the photo? Give the whole scene, then use your other sentences for where things are."],
  "Interactive Writing": ["Try one sentence with \"if\" or \"unless\". It adds variety and shows you can discuss a possible result.", "A simple plan: your opinion in one sentence, two ideas with an example each, then one closing sentence."],
  "Writing Sample": ["Replace \"very\" plus a simple word with one exact word: exhausted, not very tired.", "Some nouns have no plural: information, advice, homework, equipment.", "Don't use a memorized answer. The official rules ask for your own writing, made during the test."],
  "Speak About the Photo": ["Learn one way to begin, such as \"This photo shows…\", so you never start with silence.", "Move across the photo in one direction, left to right or front to back, so you don't miss anything."],
  "Read, Then Speak": ["Look at the question words. \"Why\" needs a reason, \"when\" needs a time, and \"describe\" needs details.", "Simple ideas are fine. The test scores your English, not your knowledge."],
}).forEach(([k, t]) => DATA.tips[k].tips.push(...t));
DATA.tips["Read, Then Speak"].link = "ttP71da56CI";
