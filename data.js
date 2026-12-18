// All questions are original, written for this site in the style of
// English proficiency test question types. None are taken from any real exam.

const DATA = {
  realWords: [
    "garden","ancient","whisper","reluctant","harvest","fragile","venture","thorough",
    "abundant","collapse","gesture","meadow","candid","linger","scarce","absurd","vivid",
    "frown","obscure","tremble","diligent","ponder","rigid","humble","cluster","notion",
    "swift","fierce","elegant","migrate","shelter","grateful","curious","borrow","weary",
    "glimpse","modest","neglect","shallow","rescue","anxious","bitter","conceal","drift",
    "eager","faint","hollow","justify","loyal","mutual","outcome","precise","rumor",
    "sincere","tender","urgent","vague","wander","yield","zealous"
  ],
  fakeWords: [
    "plome","brinter","mestive","fendle","vorpish","chanderous","prolabe","nidgeful",
    "sporvent","blenture","dravish","mornal","frasking","clempt","wistrous","pluvent",
    "tranquent","glomber","starnish","hurgle","renvoke","invelt","perdulous","obstrane",
    "calvent","frimble","toskery","mabble","quentive","replusion","glisp","drantic",
    "florp","bendure","scrimple","valtery","nostrage","plintery",
    "crumbent","delvish","fromity","garnous","hestle","imbrove","jastrel","kelfish",
    "lumbrage","morrage","nabsent","oskery","prendle","quorbel",
    "rendous","sculvery","trambish","unplore","velshing","wombrel","yastle"
  ],

  // C-test passages: the first sentence is shown whole; after that, every
  // second word has its second half removed.
  cloze: [
    "Many people believe that cities are bad for wildlife. In fact, some animals do very well in urban areas. Foxes, crows and pigeons find plenty of food in parks and streets. Tall buildings can even work like cliffs for birds that usually nest on rocks. Scientists are now studying how these animals change their habits to live close to humans.",
    "Sleep is one of the most important things we do every day. While we sleep, the brain sorts the information it collected during the day. People who sleep less than six hours often find it harder to remember new facts. They may also feel more stressed and make more mistakes at work. Doctors recommend going to bed at the same time each night.",
    "The first public libraries were very different from the ones we know today. Books were rare and expensive, so they were often chained to the shelves. Only a small number of people could read, and most of them were rich. Over time, printing made books cheaper and more people learned to read. Libraries then opened their doors to everyone in the community.",
    "Learning a second language has benefits beyond travel and work. Research suggests that bilingual people are often better at switching between tasks. They may also notice small details that others miss. Some studies even link speaking two languages with a slower decline in memory in old age. However, experts agree that more research is needed on this topic.",
    "Coffee is grown in more than fifty countries around the world. The plants need warm weather, regular rain and rich soil to produce good beans. After the fruit is picked, the seeds are dried and then roasted at high heat. The roasting process creates the brown color and the strong smell we recognize. Different roasting times give the coffee a lighter or darker flavor."
  ],

  listen: [
    "The library closes early on Sundays.",
    "Please remember to bring your passport to the airport.",
    "She has been studying engineering for three years.",
    "The meeting was moved to Thursday afternoon.",
    "Most of the students prefer to work in small groups.",
    "He forgot to turn off the lights before leaving.",
    "Fresh vegetables are cheaper at the weekend market.",
    "Our train was delayed because of the heavy snow.",
    "I would like to book a table for four people.",
    "The museum offers free entry on the first Monday of the month.",
    "Recycling helps reduce the amount of waste in landfills.",
    "They decided to walk home instead of taking a taxi.",
    "The weather forecast predicts strong winds tonight.",
    "Could you explain the instructions one more time?",
    "Regular exercise can improve both mood and concentration."
  ],

  readAloud: [
    "Technology has changed the way people communicate with each other.",
    "The city plans to build a new bridge across the river next year.",
    "Reading every day is a simple way to improve your vocabulary.",
    "Many companies now allow their employees to work from home.",
    "The festival attracts thousands of visitors from all over the country.",
    "Healthy eating habits are easier to build when you start young.",
    "The scientist explained her results in clear and simple language.",
    "Public transport is often the fastest way to travel downtown.",
    "Volunteers cleaned the beach early on Saturday morning.",
    "Good communication skills are important in almost every job."
  ],

  interactive: [
    {
      title: "The Return of the Bicycle",
      passage: "In the middle of the twentieth century, many cities were designed mainly for cars. Wide roads and large parking areas took up space that had once been used by people on foot or on bicycles. In recent years, however, this trend has started to {0}. City planners have begun adding protected bike lanes, and some have even closed busy streets to traffic on weekends. Supporters say these changes make cities quieter and {1}, and that they help reduce air pollution. Critics, on the other hand, worry that shop owners will lose customers who arrive by car. Early studies suggest the opposite: in several cities, local businesses actually {2} more visitors after bike lanes were built. Cyclists tend to stop more often and spend money in small shops along their route.",
      blanks: [
        { options: ["reverse", "continue", "repeat", "explode"], answer: 0 },
        { options: ["safer", "louder", "older", "wider"], answer: 0 },
        { options: ["received", "refused", "removed", "reduced"], answer: 0 }
      ],
      question: "According to the passage, why might bike lanes help local shops?",
      choices: [
        "Cyclists stop more often and spend money in small shops.",
        "Shops receive money from the city for each bike lane.",
        "Cars are no longer allowed to park anywhere in the city.",
        "Cyclists usually have more money than drivers."
      ],
      questionAnswer: 0,
      titles: ["Cities Rethink Space for Cyclists", "The History of the Car", "Why Shops Are Closing", "How to Repair a Bicycle"],
      titleAnswer: 0
    },
    {
      title: "Why We Forget",
      passage: "Most people think of forgetting as a failure of memory. Psychologists, however, increasingly see it as a {0} part of how the brain works. Every day we take in far more information than we could ever store. If we remembered every detail, it would be {1} to find the information we actually need. Forgetting helps the brain clear away details that are no longer useful. Interestingly, the act of trying to remember something can make the memory stronger. This is why testing yourself is often more {2} than simply reading your notes again. Each time a memory is recalled, the brain treats it as important and makes it easier to find in the future.",
      blanks: [
        { options: ["necessary", "dangerous", "rare", "recent"], answer: 0 },
        { options: ["difficult", "pleasant", "cheap", "quiet"], answer: 0 },
        { options: ["effective", "expensive", "boring", "careless"], answer: 0 }
      ],
      question: "What does the passage suggest is a good way to study?",
      choices: [
        "Testing yourself on the material.",
        "Reading your notes many times.",
        "Studying only late at night.",
        "Trying to remember every detail."
      ],
      questionAnswer: 0,
      titles: ["Forgetting Is Useful", "The Danger of Memory Loss", "Sleep and Dreams", "How Computers Store Data"],
      titleAnswer: 0
    },
    {
      title: "Urban Rooftop Farms",
      passage: "As cities grow, the amount of land available for farming near them gets smaller. One creative {0} has been to grow food on the roofs of buildings. Rooftop farms can produce vegetables, herbs and even honey from beehives. Because the food is grown so close to where it is sold, it does not need to be {1} long distances, which saves fuel. The plants also help keep buildings cool in summer. Still, rooftop farming is not without problems. Roofs must be strong enough to hold heavy soil and water, and building them can be {2}. For now, these farms supply only a small part of a city's food.",
      blanks: [
        { options: ["solution", "accident", "argument", "holiday"], answer: 0 },
        { options: ["transported", "translated", "transformed", "transferred"], answer: 0 },
        { options: ["costly", "silent", "brief", "gentle"], answer: 0 }
      ],
      question: "What is one problem with rooftop farms mentioned in the passage?",
      choices: [
        "Roofs must be strong enough to carry the weight.",
        "Vegetables grown on roofs taste worse.",
        "Bees are not allowed in cities.",
        "They use more fuel than normal farms."
      ],
      questionAnswer: 0,
      titles: ["Farming on City Roofs", "The End of Farming", "Keeping Bees at Home", "Building Taller Towers"],
      titleAnswer: 0
    }
  ],

  // Photos: CC0 or public domain, from Wikimedia Commons. Credits are listed on the site.
  writePhoto: [
    {
      "img": "images/hikers.jpg",
      "hint": "A group of hikers with backpacks walking up a trail through a meadow of flowers.",
      "artist": "Kevin Bacher (MORA)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:People_hiking_up_Dead_Horse_Creek_trail_through_flower_meadow_(asters)._(f1fb3232d0a540408001bc437098a9c3).JPG"
    },
    {
      "img": "images/lake-view.jpg",
      "hint": "A wide view of a lake surrounded by green forested hills under a blue sky.",
      "artist": "USFS Allegheny National Forest",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Rimrock_Hiking_Trail_-_48698401473.jpg"
    },
    {
      "img": "images/coffee.jpg",
      "hint": "Someone pouring milk into a cup of coffee and making a heart-shaped pattern.",
      "artist": "Chevanon Photography",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Close-up_of_Woman_Holding_Coffee_Cup_at_Cafe_(28217840617).jpg"
    },
    {
      "img": "images/cafe-table.jpg",
      "hint": "A cup of coffee and a small plant on a round table in a café.",
      "artist": "www.Pixel.la Free Stock Photos",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Menu-coffee-outside-cafe_(24299248986).jpg"
    },
    {
      "img": "images/classroom.jpg",
      "hint": "A large, bright classroom with long tables, chairs and screens.",
      "artist": "Mikepascoe",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Physical_Therapy_Teaching_Lab_at_CU_Anschutz_(October_2025).jpg"
    },
    {
      "img": "images/restaurant.jpg",
      "hint": "A busy restaurant full of people eating and talking under colorful lights.",
      "artist": "Rudolph.A.Furtado",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:%27SAMOVAR_RESTAURANT%27_in_Jehangir_Art_Gallery..JPG"
    },
    {
      "img": "images/diner.jpg",
      "hint": "A man sitting at the counter of an old-fashioned diner with a checkered wall.",
      "artist": "Samsamofvador",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Eating_at_SS.JPG"
    },
    {
      "img": "images/pizza.jpg",
      "hint": "People sharing a pizza topped with olives and tomatoes.",
      "artist": "www.Pixel.la Free Stock Photos",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Food-pizza-restaurant-eating_(23958485809).jpg"
    },
    {
      "img": "images/friends-lunch.jpg",
      "hint": "Friends sharing burgers, fries and drinks at a table, seen from above.",
      "artist": "Dan Gold danielcgold",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Friends_eating_lunch_in_diner_(Unsplash).jpg"
    },
    {
      "img": "images/riverside.jpg",
      "hint": "People eating at a riverside restaurant at night, with lights in the trees.",
      "artist": "Yinan Chen",
      "license": "Public Domain",
      "source": "https://commons.wikimedia.org/wiki/File:Gfp-texas-san-antonio-people-eating-by-the-river.jpg"
    },
    {
      "img": "images/construction-team.png",
      "hint": "Construction workers in hard hats and safety vests looking at plans on a table.",
      "artist": "StaffingAgency",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Construction_Workers_Staffing.png"
    },
    {
      "img": "images/dog-walk.jpg",
      "hint": "A couple walking their dog past a large fountain in a city.",
      "artist": "Marmstrong21",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Couple_walking_dog_at_Buckingham_Fountain.jpg"
    },
    {
      "img": "images/beach-walk.jpg",
      "hint": "A person walking a dog on a rocky beach, with waves and a forest behind.",
      "artist": "Olympic National Park",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Visitor_walking_dog_leash_rialto_beach_hikers_c_bubar_march_06-2015_(17184427098).jpg"
    },
    {
      "img": "images/football.jpg",
      "hint": "Children in colorful shirts playing football on a small pitch.",
      "artist": "Samson Ssemakadde",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Children_playing_football_after_school.jpg"
    },
    {
      "img": "images/street-plants.jpg",
      "hint": "A man walking along a city sidewalk lined with potted plants and trees.",
      "artist": "Fons Heijnsbroek",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:%27Plantage_Kerklaan_photo;_foto_of_Amsterdam_city_with_a_man_walking_over_the_sidewalk_pavement,_full_of_pot_gardens_-_street_photography_in_free_download_photo,_2015_by_Fons_Heijnsbroek.tif"
    },
    {
      "img": "images/road-works.jpg",
      "hint": "An orange digger working on a city street while a tram crosses a bridge.",
      "artist": "Fons Heijnsbroek",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:2015_Road_works_and_a_tram_driving_over_the_bridge_Hortusbrug_in_Amsterdam_city_-_free_download_photo_by_Fons_Heijnsbroek.jpg"
    }
  ],

  writing: [
    "Describe a skill you would like to learn. Why do you want to learn it, and how would you go about it?",
    "Some people prefer to live in a big city, while others prefer the countryside. Which do you prefer, and why?",
    "Describe a teacher or mentor who influenced you. What did they do that made a difference?",
    "Should students be required to do volunteer work? Explain your opinion with reasons and examples.",
    "Describe a memorable trip you have taken. Where did you go and what made it special?",
    "Many people now work from home. What are the advantages and disadvantages of this?",
    "What is one invention that has changed your daily life the most? Explain why.",
    "Is it better to save money for the future or to enjoy it now? Give reasons for your answer."
  ],

  speaking: [
    "Talk about your favorite way to spend a weekend.",
    "Describe a place in your hometown that visitors should see.",
    "Talk about a book, film or series you enjoyed recently. Why did you like it?",
    "Describe a time when you had to solve a difficult problem.",
    "What are the advantages of learning English for your future?",
    "Talk about a tradition or celebration that is important in your culture.",
    "Describe your ideal job and explain why it suits you.",
    "Do you think social media has a positive or negative effect on people? Why?"
  ]
};
