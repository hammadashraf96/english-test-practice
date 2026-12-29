// Copyright © 2026 Hammad Ashraf. All rights reserved. Original questions and notes, written for this site.
//
// How a topic is written:
//   topic(id, name, notes, choices, questions)
// Each question is one line:  sentence with ___ for the gap = answer
//   "a / b" after the = means both are accepted; the first one is shown as the answer.
//   " | x, y, z" at the end gives that question its own choices.
// choices is the list of buttons, or null when the answer is typed.
const GRAMMAR = [];
function topic(id, name, notes, choices, questions) {
  const cards = questions.trim().split("\n").map(line => {
    const [main, own] = line.split(" | ");
    const cut = main.lastIndexOf(" = ");
    const answers = main.slice(cut + 3).split(" / ").map(x => x.trim());
    return { q: main.slice(0, cut).trim(), a: answers, opts: own ? own.split(",").map(x => x.trim()) : choices };
  });
  GRAMMAR.push({ id, topic: name, notes, cards });
}

topic("comparing", "Comparing things",
  "Short adjectives take <b>-er</b> and <b>the -est</b>: cheap, cheaper, the cheapest. Longer ones take <b>more</b> and <b>the most</b>: more careful, the most careful. Watch the spelling (thin, thinner; early, earlier) and learn the odd ones: good, better, the best; bad, worse, the worst; far, further, the furthest.", null, `
The night train is ___ (cheap) than the morning one. = cheaper
This is the ___ (thin) laptop our shop sells. = thinnest
Today's queue is ___ (long) than yesterday's. = longer
Of the three essays, Marta's was the ___ (good). = best
My handwriting is ___ (bad) than my brother's. = worse
The second exam felt ___ (easy) than the first. = easier
July is usually the ___ (hot) month here. = hottest
Taking the stairs is ___ (healthy) than using the lift. = healthier
It was the ___ (bad) storm in thirty years. = worst
Our new flat is ___ (far) from the station than the old one. = further / farther
The library is ___ (quiet) after nine than it is at noon. = quieter / more quiet
This chapter is ___ (difficult) than the last one. = more difficult
She gave the ___ (interesting) talk of the whole day. = most interesting
The blue sofa is ___ (comfortable) than the grey one. = more comfortable
Who is the ___ (young) player on the team? = youngest
The road gets ___ (narrow) after the bridge. = narrower / more narrow
My suitcase is ___ (heavy) than yours. = heavier
That was the ___ (funny) film I saw last year. = funniest
Email is ___ (reliable) than the office phone. = more reliable
He is not as ___ (tall) as his sister. = tall
The ___ (early) you book, the less you pay. = earlier
Her second novel sold ___ (good) than her first. = better
Which is the ___ (busy) airport in the country? = busiest
Fresh pasta cooks ___ (quickly) than dried pasta. = more quickly`);

topic("articles", "A, an, the or nothing",
  "Use <b>a</b> before a consonant sound and <b>an</b> before a vowel sound, so listen to the word rather than look at it: a uniform, an hour. Use <b>the</b> when the listener knows which one you mean. Use <b>no article</b> for things in general, in the plural or uncountable: Cats sleep a lot. Water is heavy.", ["a", "an", "the", "no article"], `
We waited for nearly ___ hour. = an
She wears ___ uniform to work. = a
Please close ___ door behind you. = the
___ honest answer would save us time. = An
Is there ___ pharmacy near here? = a
I read a poem and a story. ___ story was better. = The
___ gold is heavier than iron. = no article
He wants to become ___ engineer. = an
___ moon looks huge tonight. = The
We need ___ new umbrella before the trip. = a
Most people enjoy ___ music. = no article
My aunt keeps ___ owl that cannot fly. = an
Could you pass me ___ salt on that shelf? = the
Bees make ___ honey. = no article
It was ___ unusual request. = an
He studied at ___ university in Poland for a year. = a
This is ___ best soup I have ever tasted. = the
She has ___ X-ray appointment on Monday. = an
___ patience is useful for teachers. = no article
Who was ___ first person to arrive? = the
There is ___ European film festival in May. = a
I left my keys in ___ kitchen. = the
What ___ lovely garden! = a
They have lunch at ___ noon. = no article
Turn left at ___ end of the street. = the
He drives sixty miles ___ day. = a
My neighbour plays ___ violin in an orchestra. = the
We go to work by ___ bus. = no article`);

topic("articles-places", "The with names and places",
  "Most countries, cities, streets, lakes and single mountains take <b>no article</b>. Use <b>the</b> with rivers, seas, oceans, deserts, mountain ranges and groups of islands, and with country names that contain a word like Kingdom, States or Republic, or that are plural.", ["the", "no article"], `
They spent two weeks in ___ Portugal. = no article
___ Netherlands is mostly flat. = The
The ship crossed ___ Atlantic in six days. = the
He climbed ___ Mount Kenya last winter. = no article
___ Danube runs through four capital cities. = The
She moved to ___ United Arab Emirates for work. = the
We swam in ___ Lake Garda. = no article
___ Sahara gets very cold at night. = The
Her family comes from ___ Peru. = no article
___ Himalayas can be seen from the plane. = The
Our office is on ___ Baker Street. = no article
They sailed around ___ Canary Islands. = the
___ Tokyo is busier than I expected. = no article
The film was shot in ___ Czech Republic. = the
___ Africa has more than fifty countries. = no article
Cairo stands on ___ Nile. = the
We flew over ___ Alps at sunset. = the
He teaches in ___ South Korea. = no article
Ferries cross ___ English Channel all day. = the
She was born in ___ Philippines. = the
___ Jupiter is the largest planet. = no article
A cable runs under ___ Pacific Ocean. = the`);

topic("make-do", "Make, do, have or take",
  "<b>Make</b> is often about producing something: make a list, make a noise. <b>Do</b> is often about work and tasks: do research, do the dishes. <b>Have</b> and <b>take</b> go with many fixed phrases, such as have a rest and take notes. Learn each phrase as one piece.", ["make", "do", "have", "take"], `
Can you ___ me a favour? = do
Please ___ your homework before dinner. = do
I need to ___ a phone call. = make
Try not to ___ a noise; the baby is asleep. = make
Did you ___ any notes in the lecture? = take / make
We should ___ a decision today. = make / take
They ___ business with firms in Asia. = do
Everyone can ___ a mistake. = make
Let's ___ a photo of the view. = take
I'll ___ the washing-up tonight. = do
She wants to ___ friends at her new school. = make
You must ___ your best in the interview. = do
He offered to ___ breakfast for everyone. = make
Did you ___ fun at the beach? = have
It will ___ an hour to get there. = take
Regular exercise can ___ a big difference. = make
We need to ___ some research first. = do
Please ___ care on the icy path. = take
They hope to ___ a profit this year. = make
Who will ___ the shopping this week? = do
I'd like to ___ a complaint. = make
Can we ___ a chat after class? = have
Don't ___ promises you can't keep. = make
A little sugar won't ___ any harm. = do
The class will ___ part in a science fair. = take
Let's ___ a plan for the weekend. = make
She has to ___ a speech at the wedding. = make
You should ___ advantage of the free course. = take
I'll ___ the ironing while you cook. = do
We always ___ dinner at seven. = have / make
Could you ___ an effort to be on time? = make
Which subjects did you ___ at school? = do / take
Do you ___ time to help me now? = have`);

topic("irregular-verbs", "Irregular verbs",
  "Type the past form and the past participle with a space between them. For <b>speak</b>, type <b>spoke spoken</b>.", null, [
  "arise arose arisen", "be was been", "bear bore borne", "beat beat beaten", "become became become", "begin began begun", "bend bent bent", "bet bet bet", "bind bound bound", "bite bit bitten",
  "bleed bled bled", "blow blew blown", "break broke broken", "breed bred bred", "bring brought brought", "broadcast broadcast broadcast", "build built built", "burst burst burst", "buy bought bought", "catch caught caught",
  "choose chose chosen", "cling clung clung", "come came come", "cost cost cost", "creep crept crept", "cut cut cut", "deal dealt dealt", "dig dug dug", "do did done", "draw drew drawn",
  "drink drank drunk", "drive drove driven", "eat ate eaten", "fall fell fallen", "feed fed fed", "feel felt felt", "fight fought fought", "find found found", "flee fled fled", "fly flew flown",
  "forbid forbade forbidden", "forget forgot forgotten", "forgive forgave forgiven", "freeze froze frozen", "give gave given", "go went gone", "grind ground ground", "grow grew grown", "hang hung hung", "have had had",
  "hear heard heard", "hide hid hidden", "hit hit hit", "hold held held", "hurt hurt hurt", "keep kept kept", "know knew known", "lay laid laid", "lead led led", "leave left left",
  "lend lent lent", "let let let", "lie (on a bed) lay lain", "lose lost lost", "make made made", "mean meant meant", "meet met met", "pay paid paid", "put put put", "quit quit quit",
  "read read read", "ride rode ridden", "ring rang rung", "rise rose risen", "run ran run", "say said said", "see saw seen", "seek sought sought", "sell sold sold", "send sent sent",
  "set set set", "shake shook shaken", "shine (give light) shone shone", "shoot shot shot", "shrink shrank shrunk", "shut shut shut", "sing sang sung", "sink sank sunk", "sit sat sat", "sleep slept slept",
  "slide slid slid", "speak spoke spoken", "spend spent spent", "spin spun spun", "split split split", "spread spread spread", "stand stood stood", "steal stole stolen", "stick stuck stuck", "sting stung stung",
  "strike struck struck", "swear swore sworn", "sweep swept swept", "swim swam swum", "swing swung swung", "take took taken", "teach taught taught", "tear tore torn", "tell told told", "think thought thought",
  "throw threw thrown", "understand understood understood", "wake woke woken", "wear wore worn", "weave wove woven", "weep wept wept", "win won won", "withdraw withdrew withdrawn", "wring wrung wrung", "write wrote written",
].map(row => {
  const words = row.split(" "), past = words.slice(-2).join(" "), verb = words.slice(0, -2).join(" ");
  const also = { be: "was/were been", burst: "", get: "" }[verb];
  return `${verb}: ___ = ${past}${also ? " / " + also : ""}`;
}).join("\n"));

topic("prefixes", "Prefixes that mean not or wrongly",
  "There is no perfect rule, but sound helps. <b>im-</b> comes before m and p (impolite), <b>il-</b> before l (illegal), <b>ir-</b> before r (irregular). <b>un-</b> is the most common with adjectives. <b>dis-</b> often reverses a verb, and <b>mis-</b> means wrongly.", ["un", "in", "im", "il", "ir", "dis", "mis"], `
It is ___possible to park here on Saturdays. = im
Your answer is ___correct. = in
Selling fireworks without a permit is ___legal. = il
He was ___happy with the hotel. = un
Being late every day is ___responsible. = ir
I ___agree with the last speaker. = dis
She ___understood the question and wrote about dogs. = mis
Don't be so ___patient; the bus is coming. = im
The signature was completely ___legible. = il
The rabbit ___appeared behind the hedge. = dis
It seems ___fair to charge students twice. = un
The clock is ___accurate by two minutes. = in
Her heartbeat was slightly ___regular. = ir
You ___spelled my surname on the form. = mis
The two stories are ___connected; only the titles match. = un
He is ___capable of telling a lie. = in
The report was ___complete, so we sent it back. = in
Some teenagers feel ___secure in new groups. = in
It's ___polite to interrupt. = im
My grandmother ___likes loud restaurants. = dis
The new keyboard feels ___familiar. = un
That old law is ___relevant today. = ir
The company was accused of ___leading its customers. = mis
His argument was ___logical from start to finish. = il
The dentist said the pain was ___usual. = un
She is ___dependent and lives alone at eighteen. = in
Please ___connect the printer before you clean it. = dis
The statue is made of an ___perfect block of marble. = im
We were ___able to reach him by phone. = un
The hikers ___judged the distance and arrived after dark. = mis
It is ___likely to rain before evening. = un
It is ___honest to copy someone else's work. = dis
The two drugs are ___similar in price but not in effect. = dis
The boxes were ___packed in an hour. = un`);

topic("phrasal-daily", "Phrasal verbs: daily life",
  "A phrasal verb is a verb with a small word such as up, off or out. Together they often mean something new: <b>give up</b> means stop trying. Read the whole sentence before you choose.", null, `
I usually wake ___ before my alarm. = up
Take ___ your wet shoes at the door. = off
She put ___ a warm coat and went out. = on
Please turn ___ the lights when you leave. = off
We ran ___ of milk this morning. = out
Can you look ___ my cat while I'm away? = after
He grew ___ on a small island. = up
Sit ___ and make yourself comfortable. = down / back
I'm looking ___ my glasses. Have you seen them? = for
The milk smells bad; throw it ___. = away / out
Hurry ___ or we'll miss the start. = up
She tried ___ three jackets and bought none. = on
We need to clean ___ the kitchen after the party. = up
The alarm went ___ at six. = off
He lay ___ on the sofa and fell asleep. = down / back
This is our stop, so let's get ___ the bus. = off
I get ___ well with my flatmates. = on / along
Let's eat ___ tonight; I'm too tired to cook. = out
She gave ___ sugar for a month. = up
The children dressed ___ as pirates. = up
Turn the radio ___; I can't hear it. = up
The neighbours asked us to turn our speakers ___ because they couldn't sleep. = down / off
Wait here. I'll be ___ in a minute. = back
They stayed ___ until two to watch the match. = up
He picked ___ the coins from the floor. = up
The baby finally calmed ___. = down
Watch ___! There's ice on the step. = out
She hung ___ her coat behind the door. = up
We're getting ___ early tomorrow for the ferry. = up
Can you wash ___ if I cook? = up
I dropped ___ my sister at the station. = off
He goes ___ for a run every evening. = out`);

topic("phrasal-work", "Phrasal verbs: work and study",
  "These are common at school and in offices. Many can be split: <b>hand in your essay</b> or <b>hand your essay in</b>. With a pronoun you must split them: <b>hand it in</b>.", null, `
Please fill ___ this form in black ink. = in / out
Hand ___ your essays by Friday. = in
She looked ___ the word in a dictionary. = up
The meeting was put ___ until next week. = off / back
They called ___ the match because of snow. = off
I worked ___ the answer in my head. = out
Write ___ the address before you forget it. = down
He carried ___ working after the bell. = on
The firm set ___ a new office in Lima. = up
We must find ___ who sent this letter. = out
She takes ___ her mother; both are fast readers. = after
Could you point ___ the mistake? = out
The company laid ___ forty people. = off
I have to catch ___ on the reading I missed. = up
He dropped ___ of college after a year. = out
They turned ___ my offer, so I kept the car. = down
Go ___ your notes again before the exam. = over / through
We ended ___ agreeing with each other. = up
The scientists carried ___ a survey of 900 homes. = out
Hold ___, please. I'll connect you. = on
She came ___ with a clever idea. = up
Check the list so that we don't leave anyone ___. = out
He was asked to stand ___ for the absent manager. = in
Cut ___ on coffee if you can't sleep. = down
The printer has broken ___ again. = down
Let's sum ___ the main points. = up
I'm counting ___ you to finish this. = on
Mr Cole will take ___ as director in May. = over
Log ___ with your school password. = in / on
She handed ___ the worksheets to the class. = out
We'll have to speed ___ to meet the deadline. = up
Read the contract, then cross ___ anything you don't accept. = out / off`);

topic("phrasal-travel", "Phrasal verbs: travel and people",
  "Some phrasal verbs have more than one meaning. A plane <b>takes off</b>, but you also <b>take off</b> your hat. The sentence tells you which one it is.", null, `
Our plane took ___ an hour late. = off
We checked ___ to the hotel at three. = in
You have to check ___ by eleven on Sunday. = out
We set ___ at dawn to avoid the traffic. = off / out
My parents saw me ___ at the airport. = off
The car broke ___ in the desert. = down
Slow ___! There's a school ahead. = down
We're looking ___ to seeing you. = forward
They fell ___ over money and stopped talking. = out
He asked her ___ to dinner. = out
Come ___, Sam, the taxi is outside! = on
She got ___ her cold in a few days. = over
I ran ___ an old friend at the market. = into
They split ___ after ten years together. = up
We stopped ___ in Dubai on the way to Sydney. = over
A stranger let us ___ when we were locked out. = in
Get ___ the taxi and close the door. = in / into
I can't put ___ with this noise. = up
He showed ___ two hours after the party began. = up
They made ___ the next day and hugged. = up
Look ___! A bike is coming. = out
She came ___ a gold ring in the sand. = across
We'll drop ___ on our way home to say hello. = in / by
Please move ___ so I can sit down. = over / up
The town grew ___ around the harbour. = up
The thieves got ___ with two paintings. = away
He let his friends ___ by not turning up. = down
Our guide told us to keep ___ from the edge. = away / back`);

topic("time-prepositions", "In, on, at and other time words",
  "Use <b>at</b> for clock times and points (at six, at lunchtime), <b>on</b> for days and dates (on Monday, on 4 May) and <b>in</b> for longer periods (in June, in 2020, in the morning). Say <b>at night</b>. Use no preposition before next, last, this and every.", ["in", "on", "at", "no word needed"], `
The shop opens ___ nine o'clock. = at
Her birthday is ___ 12 August. = on
We moved here ___ 2019. = in
It's quiet ___ night. = at
I play tennis ___ Tuesdays. = on
The leaves fall ___ autumn. = in
See you ___ next week. = no word needed
The concert is ___ Saturday evening. = on
She drinks tea ___ the afternoon. = in
They married ___ a sunny day in May. = on
Dinner will be ready ___ ten minutes. = in
What are you doing ___ this weekend? = no word needed
The bells ring ___ midnight. = at
He was born ___ the 1980s. = in
We have a day off ___ New Year's Day. = on
I called you ___ last night. = no word needed
Banks are often closed ___ lunchtime. = at
The museum is free ___ the first Sunday of the month. = on
He learned to read ___ three months. = in
She's busy ___ the moment. = at
The bus leaves ___ sunrise. = at
We go camping ___ every summer. = no word needed
The course starts ___ September. = in
I was still awake ___ 3 a.m. = at
Few people could read ___ the twelfth century. = in
They always argue ___ breakfast. = at`);

topic("time-length", "For, since, during, by and until",
  "<b>For</b> gives a length: for two years. <b>Since</b> gives a starting point: since May. <b>During</b> goes with a noun: during the film. <b>By</b> means not later than, and <b>until</b> means all the time up to a point.", ["for", "since", "during", "by", "until"], `
I have lived here ___ six years. = for
She has been ill ___ Sunday. = since
Nobody spoke ___ the film. = during
Finish the report ___ Friday at the latest. = by
We waited ___ midnight, then went home. = until
He hasn't eaten ___ breakfast. = since
They talked ___ almost three hours. = for
My phone rang twice ___ the exam. = during
The shop stays open ___ eight, then it closes. = until
You need to be at the gate ___ 7.15 or you'll miss the flight. = by
It hasn't rained ___ March. = since
Boil the eggs ___ four minutes. = for
Many shops closed ___ the war. = during
Don't open the oven ___ the timer rings. = until
We've known each other ___ we were at school. = since
___ the time we arrived, the food had gone. = By
He slept ___ most of the journey. = for / during
Please stay in your seat ___ the bus stops. = until`);

topic("place-prepositions", "Prepositions of place",
  "<b>In</b> means inside an area or space, <b>on</b> means touching a surface, and <b>at</b> marks a point or an event: in the box, on the wall, at the door, at a party.", ["in", "on", "at"], `
There's a spider ___ the ceiling. = on
Your passport is ___ the top drawer. = in
Someone is standing ___ the door. = at
We met ___ a wedding in Leeds. = at
She lives ___ the third floor. = on
The cows are ___ the field. = in
Turn right ___ the traffic lights. = at
There's a good photo ___ page 40. = on
He has a tattoo ___ his arm. = on
I left my umbrella ___ the bus. = on
They are waiting ___ the taxi with the bags. = in
The answers are ___ the back of the book. = at / in
What do you have ___ your pocket? = in
Is there any soup ___ the fridge? = in
The children are ___ school until three. = at
Write your name ___ the top of the page. = at
There's a small island ___ the middle of the lake. = in
She hung the calendar ___ the wall. = on
We sat ___ the grass and ate lunch. = on
He spends too long ___ the computer. = at / on
The nearest hospital is ___ Bristol. = in
Put a clean cloth ___ the table. = on
I'll meet you ___ the bus stop. = at
There were two horses ___ the road, so we stopped. = on / in
You can see a face ___ this painting. = in
She works ___ a farm. = on`);

topic("position-movement", "Position and movement",
  "Some words show where something is (between, behind, opposite) and some show movement (through, across, towards). <b>Across</b> means from one side of a surface to the other. <b>Through</b> means in one side of a space and out of the other.", null, `
The train went ___ a long tunnel. = through | through, across, over, between
We swam ___ the river to the other bank. = across | across, along, into, between
The café is ___ the bank and the florist. = between | between, among, through, behind
The dog jumped ___ the fence. = over | over, through, along, under
He walked ___ the road for a mile until he found a garage. = along | along, across, through, above
The sun went ___ a cloud. = behind | behind, among, along, across
She took the letter ___ the envelope. = out of | out of, off, from under, along
The cat is asleep ___ the bed, among the shoes. = under | under, over, along, between
The plane flew ___ the clouds. = above | above, on, along, beside
Their house is ___ ours, on the other side of the street. = opposite | opposite, among, along, over
He fell ___ his bike and hurt his knee. = off | off, out, away, under
We drove ___ the coast with the sea on our left. = along | along, through, over, between
The ball rolled ___ the hill and into the pond. = down | down, up, above, across
Can you see her ___ all those people? = among | among, between, along, across
The bird flew ___ the open window and landed on my desk. = through | through, across, along, over
He walked straight ___ me without saying hello. = past | past, along, over, among
The path goes ___ the lake, so you finish where you started. = around | around, through, into, above
The thief ran ___ the police, not away from them. = towards | towards, along, past, off
She put her hand ___ her pocket and found a key. = into | into, onto, along, across
Leave your boots ___ the front door, on the mat. = beside | beside, above, through, among`);

topic("adjective-prepositions", "Adjective + preposition",
  "Learn the adjective and its preposition together: good <b>at</b>, afraid <b>of</b>, interested <b>in</b>, famous <b>for</b>. If a verb follows, use the -ing form: She is good at drawing.", ["of", "at", "in", "for", "with", "to", "about", "from"], `
My uncle is afraid ___ snakes. = of
She's very good ___ chess. = at
Are you interested ___ history? = in
The town is famous ___ its cheese. = for
He's proud ___ his daughter's work. = of
I'm tired ___ eating sandwiches. = of
This one is different ___ the one I ordered. = from / to
We were pleased ___ the result. = with / about
Smoking is bad ___ your lungs. = for
The bucket was full ___ rainwater. = of
Our teacher is always kind ___ new students. = to
She's worried ___ the interview. = about
He was married ___ a pilot. = to
Who is responsible ___ this mess? = for
I'm bored ___ this game. Let's stop. = with / of
They are excited ___ the trip. = about
You are capable ___ much better work. = of
The hotel is close ___ the beach. = to
I'm not used ___ getting up at five. = to
She's allergic ___ nuts. = to
He was angry ___ me for being late. = with / at
The city is rich ___ history. = in
We are short ___ time today. = of
His story is similar ___ mine. = to
Everyone was surprised ___ the news. = at / about
Is the river safe ___ swimming? = for
She is jealous ___ her cousin's success. = of
I wasn't aware ___ the new rule. = of
Milk is rich ___ calcium. = in
The museum is popular ___ families. = with
He's hopeless ___ remembering names. = at
Are you ready ___ the test? = for
She was absent ___ two lessons. = from
I'm sorry ___ the noise last night. = about / for`);

topic("verb-prepositions", "Verb + preposition",
  "Many verbs need a fixed preposition before an object: listen <b>to</b> music, wait <b>for</b> a bus, depend <b>on</b> the weather. Some verbs, such as discuss, enter and reach, need none.", ["to", "for", "on", "of", "at", "in", "about", "from", "with"], `
Listen ___ this song. = to
We're waiting ___ the doctor. = for
It depends ___ the weather. = on
Who does this bag belong ___? = to
I don't believe ___ ghosts. = in
She apologised ___ being rude. = for
He's looking ___ the map to find the way. = at
Concentrate ___ your driving. = on
Did you pay ___ the tickets? = for
I agree ___ you completely. = with
They complained ___ the cold food. = about
This cake consists ___ only three ingredients. = of
She succeeded ___ passing the test. = in
Don't laugh ___ his accent. = at
He applied ___ a job at the zoo. = for
My sister insisted ___ paying. = on
What are you thinking ___? = about / of
A stranger smiled ___ me on the train. = at
Please reply ___ my message today. = to
I dreamed ___ flying last night. = about / of
We asked ___ the bill. = for
He suffers ___ headaches. = from
She spends too much ___ shoes. = on
Would you like to take part ___ the race? = in
They blamed the driver ___ the accident. = for
The noise prevented me ___ sleeping. = from
Can I borrow a pen ___ you? = from
He reminded me ___ my grandfather. = of
I explained the problem ___ the manager. = to
She accused him ___ stealing her idea. = of
Congratulations ___ winning the prize! = on
I prefer tea ___ coffee. = to
They provided us ___ maps. = with
Someone has been shouting ___ the referee all match. = at
He specialises ___ heart surgery. = in
We rely ___ the bus to get to school. = on
Compare your answer ___ mine. = with / to
She recovered ___ the operation quickly. = from`);

topic("noun-prepositions", "Noun + preposition",
  "Nouns have partners too: a reason <b>for</b>, an answer <b>to</b>, a rise <b>in</b>, the cause <b>of</b>. A noun often keeps the preposition of its verb: rely on, reliance on.", ["of", "for", "to", "in", "on", "between", "with"], `
What is the reason ___ the delay? = for
Do you know the answer ___ question six? = to
There has been a rise ___ food prices. = in
The cause ___ the fire is unknown. = of
What's the difference ___ jam and jelly? = between
There is a big demand ___ electric bikes. = for
Rain had a bad effect ___ the harvest. = on
We found a solution ___ the problem. = to
I have no experience ___ this kind of work. = of / in / with
She has a good relationship ___ her boss. = with
Is there any need ___ all this noise? = for
We saw a fall ___ the number of visitors. = in
Have you got the key ___ this cupboard? = to
He wrote an article ___ sleep. = on
The advantage ___ living here is the view. = of
There's a train connection ___ Paris and Lille. = between
Her reaction ___ the news surprised us. = to
Thank you for your interest ___ our course. = in
I'd like some advice ___ choosing a phone. = on
They have a lack ___ clean water. = of
The invitation ___ the party came late. = to
He has respect ___ his teachers. = for
We made contact ___ the ship. = with
Take a photo ___ the whole group. = of
Damage ___ the roof was serious. = to
Is there a cure ___ the illness? = for`);

topic("fixed-phrases", "Fixed phrases with prepositions",
  "These small phrases never change, so learn each one whole: <b>on purpose</b>, <b>by mistake</b>, <b>in a hurry</b>, <b>at least</b>.", ["in", "on", "at", "by", "for", "out of"], `
I took your coat ___ mistake. = by
He broke it ___ purpose. = on
Sorry, I'm ___ a hurry. = in
You need ___ least two photos for the form. = at
The lift is ___ order, so use the stairs. = out of
She learned the poem ___ heart. = by
The house on the corner is ___ sale. = for
Our neighbours are ___ holiday. = on
Is Dr Shah ___ duty tonight? = on
We met ___ chance at the airport. = by
The building is ___ fire! = on
___ first I didn't like the town, but now I do. = At
Can I pay ___ card? = by
They are ___ love. = in
Shall we go ___ a walk? = for
He was ___ trouble with his teacher. = in
We went to the island ___ boat. = by
The new timetable is ___ the website. = on
___ my opinion, the first plan was better. = In
The shop had no bread left; it was ___ stock. = out of
She stood ___ silence and looked at the sea. = in
___ example, you could walk to work. = For
The train left exactly ___ time, to the second. = on
He runs a business ___ his own. = on
My keys are here ___ last! I've looked everywhere. = at
The two countries are ___ war. = at`);

topic("past-or-perfect", "Past simple or present perfect",
  "Use the <b>past simple</b> for a finished time: yesterday, in 2015, last week, two days ago. Use the <b>present perfect</b> (have or has + past participle) when the time is not finished or not said, often with just, already, yet, ever, never, for and since.", null, `
I ___ my keys yesterday. = lost | lost, have lost
She ___ in Rome since 2018. = has lived | lived, has lived
We ___ that film last night. = saw | saw, have seen
___ you ever ridden a camel? = Have | Did, Have
They ___ to Cairo in 2012. = went | went, have been
He ___ his homework yet. = hasn't finished | didn't finish, hasn't finished
I ___ just made some coffee. = have | did, have
Shakespeare ___ many plays. = wrote | wrote, has written
My parents ___ married for thirty years, and still are. = have been | were, have been
When ___ you buy that jacket? = did | did, have
We ___ three tests so far this term. = have had | had, have had
The bus ___ ten minutes ago. = left | left, has left
I ___ sushi. What's it like? = have never tried | never tried, have never tried
She ___ her first job when she was sixteen. = got | got, has got
Look! Someone ___ the window. = has broken | broke, has broken
Nobody ___ me on my last birthday. = called | called, has called
How long ___ you known Peter? = have | did, have
It ___ a lot last winter. = snowed | snowed, has snowed
This is the best soup I ___. = have ever eaten | ever ate, have ever eaten
He ___ back from Oslo on Monday. = came | came, has come
The film ___ already started. Be quiet! = has | has, did
Before phones, people ___ more letters. = wrote | wrote, have written`);

topic("conditionals", "If sentences",
  "Real future: <b>If it rains, we will stay in.</b> Imagined now: <b>If I had time, I would help.</b> Imagined past: <b>If we had left earlier, we would have caught the train.</b> Always true: <b>If you heat ice, it melts.</b> Don't put will or would straight after if.", null, `
If it ___ tomorrow, we'll cancel the picnic. = rains | rains, will rain, rained
If I ___ rich, I would travel all year. = were / was | were, was, am, will be
You ___ ill if you eat all that chocolate. = will feel | will feel, would have felt, felt
If you mix blue and yellow, you ___ green. = get | get, got, would have got
If she had studied, she ___ the exam. = would have passed | would have passed, will pass, passes
What would you do if you ___ a wallet? = found | found, find, had been finding
If we ___ earlier, we would have caught the train. = had left | had left, left, leave
I ___ you if I hear any news. = will call | will call, called, would have called
If he ___ his phone more often, he'd see my messages. = checked | checked, checks, had checked
Unless you ___, you'll miss the bus. = hurry | hurry, will hurry, don't hurry
If I were you, I ___ to the doctor. = would go | would go, will go, went
Plants die if they ___ water. = don't get | don't get, won't get, hadn't got
If they had asked, I ___ them. = would have helped | would have helped, will help, help
We'll start as soon as everyone ___. = arrives | arrives, will arrive, arrived
If I ___ how to drive, I would take you there. = knew | knew, know, had known
If you ___ so loudly, you wouldn't have woken the baby. = hadn't shouted | hadn't shouted, don't shout, won't shout
She'll be upset if you ___ her birthday. = forget | forget, will forget, forgot
If the shop is closed, we ___ online. = will order | will order, ordered, would have ordered
I would call him if I ___ his number. = had | had, have, will have
If water reaches 100°C at sea level, it ___. = boils | boils, boiled, would boil
Take a coat in case it ___ cold later. = gets | gets, will get, got`);

topic("ing-or-to", "Verb + -ing or to",
  "After <b>enjoy, finish, avoid, mind, suggest, keep</b> and <b>practise</b>, use -ing. After <b>want, hope, decide, agree, refuse, promise</b> and <b>learn</b>, use to + verb. After any preposition, use -ing. After <b>make</b>, <b>let</b> and modal verbs, use the plain verb.", null, `
I enjoy ___ in the rain. = walking | walking, to walk, walk
She decided ___ her job. = to change | to change, changing, change
Would you mind ___ the window? = opening | opening, to open, open
We hope ___ you again soon. = to see | to see, seeing, see
He avoided ___ my question. = answering | answering, to answer, answer
They agreed ___ us with the move. = to help | to help, helping, help
Have you finished ___ that book? = reading | reading, to read, read
My boss let me ___ early. = leave | leave, to leave, leaving
I can't afford ___ a new car. = to buy | to buy, buying, buy
She suggested ___ a taxi. = taking | taking, to take, take
He refused ___ the form. = to sign | to sign, signing, sign
Keep ___! You're almost there. = running | running, to run, run
The film made everyone ___. = cry | cry, to cry, crying
I'm thinking of ___ French. = learning | learning, to learn, learn
They promised ___ quiet. = to be | to be, being, be
You should ___ more water. = drink | drink, to drink, drinking
Practise ___ your answers aloud. = saying | saying, to say, say
I'm looking forward to ___ you. = meeting | meeting, meet, met
He learned ___ at the age of four. = to swim | to swim, swimming, swim
It's no use ___ about it now. = worrying | worrying, to worry, worry
She left without ___ goodbye. = saying | saying, to say, say
We managed ___ the last seats. = to get | to get, getting, get
I'd rather ___ at home tonight. = stay | stay, to stay, staying
He admitted ___ the vase. = breaking | breaking, to break, break
It's too cold ___ outside. = to eat | to eat, eating, eat
Imagine ___ on the moon! = living | living, to live, live
The teacher asked us ___ a poem. = to write | to write, writing, write
Do you feel like ___ a film? = watching | watching, to watch, watch`);

topic("quantity", "Much, many, few and little",
  "Use <b>many</b> and <b>few</b> with things you can count, and <b>much</b> and <b>little</b> with things you can't. <b>A few</b> and <b>a little</b> mean some; <b>few</b> and <b>little</b> on their own mean not enough. <b>A lot of</b> works with both.", null, `
How ___ sugar do you take? = much | much, many, few
There aren't ___ seats left. = many | many, much, little
I have ___ friends in Madrid, so I'm never lonely there. = a few | a few, few, a little
Could I have ___ milk in my tea? = a little | a little, a few, many
Very ___ people know this path, so it's always empty. = few | few, little, much
We have ___ time left, so we must run. = little | little, few, many
How ___ languages do you speak? = many | many, much, little
There is too ___ traffic in the centre. = much | much, many, few
She has ___ homework tonight. = a lot of | a lot of, many, a few
There are fewer ___ on the road at night. = cars | cars, traffic, noise
Can you give me some ___? = advice | advice, advices, an advice
I need a new ___ of furniture for this corner. = piece | piece, few, many
There's less ___ in this bottle than I thought. = water | water, bottles, cups
___ of the students passed; only two failed. = Most | Most, Much, Little
There isn't ___ bread in the cupboard. = any | any, some, many
Would you like ___ soup? = some | some, many, a few
He made too ___ mistakes to pass. = many | many, much, little
___ student has a locker. = Every | Every, All, Most
Both ___ are open on Sunday. = shops | shops, shop, of shops
We only need ___ more eggs. = a few | a few, a little, much
Neither answer ___ correct. = is | is, are, were
I bought two ___ of milk. = cartons | cartons, carton, milks`);

topic("modals", "Can, must, should and other modals",
  "<b>Must</b> and <b>have to</b> show that something is necessary. <b>Mustn't</b> means it is not allowed, but <b>don't have to</b> means it is not necessary. <b>Should</b> gives advice. <b>Might</b> and <b>could</b> show something is possible. <b>Can't</b> can mean you are sure something is not true.", null, `
You ___ wear a seat belt. It's the law. = must | must, might, could
You ___ smoke here. It's forbidden. = mustn't | mustn't, don't have to, might not
It's free, so you ___ pay. = don't have to | don't have to, mustn't, can't
You look tired. You ___ go to bed. = should | should, can't, might
Take an umbrella; it ___ rain later. = might | might, must, can't
She ___ be at home. Her car isn't there and no one answers. = can't | can't, must, should
He ___ be hungry. He hasn't eaten all day. = must | must, can't, mustn't
___ you swim when you were five? = Could | Could, Can, Must
___ I borrow your pen, please? = Can / May | Can, May, Must, Should
Passengers ___ leave bags on the seats. It isn't allowed. = mustn't | mustn't, don't have to, needn't have
I ___ find my glasses anywhere. = can't | can't, mustn't, shouldn't
You ___ have told me sooner! I had no time to prepare. = should | should, must, can
Tomorrow is a holiday, so I ___ get up early. = don't have to | don't have to, mustn't, can't
They ___ have left already; the house is empty. = must | must, can't, should
She speaks quietly, so we ___ hear her yesterday. = couldn't | couldn't, can't, mustn't
When I was a child, we ___ walk to school every day. = had to | had to, must, have to
You ___ see a doctor about that cough. That's my advice. = ought to | ought to, might, can't
We ___ be able to finish by six if everyone helps. = should | should, can, must
He ___ have taken the wrong bus. I'm not sure. = may | may, must, can't
Students ___ use a dictionary in Part 2, but only on paper. = may | may, ought, needn't`);

topic("linking", "Linking words",
  "<b>Although</b> joins two clauses, while <b>despite</b> is followed by a noun or -ing form. <b>However</b> usually starts a new sentence and has a comma after it. <b>Because</b> comes before a clause, and <b>because of</b> before a noun.", null, `
___ it was raining, we went for a walk. = Although | Although, Despite, Because of
We stayed inside ___ the storm. = because of | because of, because, although
___ being tired, she finished the race. = Despite | Despite, Although, However
The hotel was small. ___, it was very comfortable. = However | However, Although, Despite
I was hungry, ___ I made a sandwich. = so | so, because, although
He failed ___ he didn't study. = because | because, so, despite
Bring a map ___ you get lost. = in case | in case, so, despite
She speaks Greek ___ well as Turkish. = as | as, so, too
We can go by train ___ by bus. = or | or, so, but
The camera is cheap, ___ it takes good photos. = yet | yet, or, because
___ of waiting, let's start now. = Instead | Instead, Despite, Although
The road was closed. ___, we had to turn back. = Therefore | Therefore, Although, In case
He saved money ___ he could visit his family. = so that | so that, because of, despite
My brother is loud, ___ I am quiet. = whereas | whereas, despite, in case
You can borrow it ___ you bring it back. = as long as | as long as, despite, so that
Neither Tom ___ his sister eats meat. = nor | nor, or, and
The food was cold. ___, the waiter was rude. = In addition | In addition, On the other hand, For example
Many fruits, ___ oranges, contain vitamin C. = such as | such as, so as, as well
I'll wait here ___ you park the car. = while | while, during, despite
She not only sings ___ also dances. = but | but, and, or
The match was cancelled ___ to fog. = due | due, because, so
City life is exciting. ___, it can be expensive. = On the other hand | On the other hand, For example, As a result`);

topic("relative-clauses", "Who, which, where and whose",
  "Use <b>who</b> for people, <b>which</b> for things, <b>where</b> for places, <b>when</b> for times and <b>whose</b> for something that belongs to someone. <b>That</b> can replace who or which, but not after a comma.", ["who", "which", "where", "whose", "when"], `
The woman ___ lives upstairs is a nurse. = who
That's the café ___ we first met. = where
I know a boy ___ father is a magician. = whose
This is the key ___ opens the shed. = which
Do you remember the day ___ we got lost? = when
The town ___ I grew up has no cinema. = where
People ___ exercise often sleep better. = who
My bike, ___ I bought last year, has been stolen. = which
She's the writer ___ books sell in millions. = whose
Autumn is the season ___ many birds leave. = when
The man ___ called you is my dentist. = who
He failed again, ___ surprised nobody. = which
Here is the drawer ___ we keep the knives. = where
The dog ___ tail is white belongs to Ann. = whose
Is there a time ___ you're free? = when
The students ___ arrived late missed the test. = who
The bridge, ___ was built in 1890, needs repairs. = which
I met a couple ___ house overlooks the sea. = whose`);

topic("agreement", "Making the verb agree",
  "Find the real subject first. In <b>The box of nails is heavy</b>, the subject is box. Words such as <b>everyone</b>, <b>nobody</b>, <b>each</b> and <b>news</b> take a singular verb. <b>People</b>, <b>police</b> and <b>scissors</b> take a plural verb.", null, `
Everyone ___ here now. = is | is, are
The box of old letters ___ under the bed. = is | is, are
The police ___ looking for a white van. = are | is, are
The news ___ not good today. = is | is, are
My scissors ___ missing. = are | is, are
Each of the rooms ___ a window. = has | has, have
One of my teeth ___. = hurts | hurts, hurt
There ___ two reasons for this. = are | is, are
Maths ___ my best subject. = is | is, are
Nobody ___ the answer. = knows | knows, know
People ___ often afraid of change. = are | is, are
Ten kilometres ___ a long way to walk. = is | is, are
Both my sisters ___ in Canada. = live | lives, live
The number of cars ___ rising. = is | is, are
A number of trees ___ fallen. = have | has, have
Rice and beans ___ both cheap to buy. = are | is, are
Where ___ your glasses? = are | is, are
Somebody ___ left the tap on. = has | has, have
The information on these pages ___ old. = is | is, are
Swimming in cold lakes ___ dangerous. = is | is, are`);

topic("passive", "The passive",
  "Use the passive when what happens matters more than who does it: <b>be + past participle</b>. The form of be shows the time: is made, was made, has been made, will be made.", null, `
This bridge ___ in 1932. = was built | was built, built, is built
Coffee ___ in Brazil. = is grown | is grown, grows by, was growing
The winner ___ tomorrow. = will be announced | will be announced, will announce, was announced
My phone ___ on the train last week. = was stolen | was stolen, stole, is stolen
The room ___ right now, so please wait. = is being cleaned | is being cleaned, is cleaning, was cleaned
All the tickets ___ already. = have been sold | have been sold, have sold, are selling
The song was written ___ two brothers. = by | by, from, with
English ___ in many countries. = is spoken | is spoken, speaks, spoken
Dinner ___ when we arrived. = was being served | was being served, was serving, serves
The letter should ___ by hand. = be delivered | be delivered, deliver, delivered
The roof was damaged ___ the wind. = by | by, of, for
Nobody ___ in the accident. = was hurt | was hurt, hurt by, was hurting
These toys ___ of recycled plastic. = are made | are made, make, are making
The road can't ___ until spring. = be repaired | be repaired, repair, repaired
We ___ to wait outside. = were told | were told, told, were telling
The cake was cut ___ a bread knife. = with | with, by, from
The painting has never ___ in public. = been shown | been shown, shown, being shown
Your order ___ yesterday afternoon. = was sent | was sent, sent, has sent`);

topic("spelling", "Words people mix up",
  "Many pairs sound the same or nearly the same but mean different things. Check what the word does in the sentence: <b>affect</b> is usually a verb and <b>effect</b> a noun; <b>its</b> shows belonging and <b>it's</b> means it is.", null, `
The company changed ___ logo. = its | its, it's
___ going to be a long day. = It's | Its, It's
They left ___ bags in the hall. = their | their, there, they're
Noise can ___ your sleep. = affect | affect, effect
The medicine had no ___. = effect | affect, effect
This soup is hotter ___ I expected. = than | than, then
Don't ___ your temper. = lose | lose, loose
My new trousers are too ___. = loose | lose, loose
Her mother gave her good ___ about money. = advice | advice, advise
I ___ you to book early. = advise | advice, advise
Everyone came ___ Omar, who was ill. = except | except, accept
Please ___ my apology. = accept | except, accept
I need a ___ room to study in. = quiet | quiet, quite
We walked ___ the old market. = past | past, passed
She ___ her driving test. = passed | past, passed
___ coat is this? = Whose | Whose, Who's
___ coming to the cinema? = Who's | Whose, Who's
Can I ___ your charger? = borrow | borrow, lend
Could you ___ me ten pounds? = lend | borrow, lend
He said ___ he was busy. = that | that, what
Prices ___ every winter. = rise | rise, raise
Please ___ your hand if you know. = raise | rise, raise
The ___ of our school is Mrs Bell. = principal | principal, principle
I'm going to ___ down for an hour. = lie | lie, lay`);
