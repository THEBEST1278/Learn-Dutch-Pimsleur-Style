// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Dutch, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["open", null, "Open"],
    ["vandaag gesloten", null, "Closed today"],
    ["uitgang", null, "Exit"],
    ["toilet", null, "Toilet"],
    ["apotheek", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Anna introduces herself", kind: "An introduction", lines: [
    ["hallo! ik heet Anna.", null, "Hello! My name is Anna."],
    ["ik woon in Amsterdam.", null, "I live in Amsterdam."],
    ["ik ben dertig en ik ben lerares.", null, "I'm thirty, and I'm a teacher."],
    ["ik ben getrouwd en ik heb twee kinderen.", null, "I'm married and I have two children."],
    ["ik hou van muziek.", null, "I like music."],
  ], questions: [
    ["How old is Anna?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["hoi! sorry, ik ben laat.", null, "Hi! Sorry, I'm late."],
    ["het regent heel hard.", null, "It's raining a lot."],
    ["ik zit in de bus.", null, "I'm on the bus."],
    ["over tien minuten ben ik in het café.", null, "I'll be at the café in ten minutes."],
    ["ik heb heel veel honger! tot zo!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["ga alsjeblieft naar de markt.", null, "Please go to the market."],
    ["we hebben brood, melk en eieren nodig.", null, "We need bread, milk and eggs."],
    ["en een kilo tomaten.", null, "And a kilo of tomatoes."],
    ["koop geen vis: dat is te duur.", null, "Don't buy fish: it's too expensive."],
    ["dank je! tot vanavond.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Rotterdam", kind: "A message", lines: [
    ["hoi! ik ben nu in Rotterdam.", null, "Hi! I'm in Rotterdam now."],
    ["het is mijn eerste keer hier, en het is heel mooi.", null, "This is my first time here, and it's very beautiful."],
    ["gisteren ben ik naar het museum gegaan.", null, "Yesterday I went to the museum."],
    ["het eten is heel lekker, en het is goedkoop.", null, "The food is very good, and it's cheap."],
    ["morgen gaat het regenen, dus ik blijf in het hotel.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["ik mis je!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["hallo, schat! hoe gaat het vandaag?", null, "Hello, my dear! How are you today?"],
    ["je moeder zegt dat je koorts hebt.", null, "Your mum says you have a fever."],
    ["drink thee en slaap veel.", null, "Drink tea and sleep a lot."],
    ["ga morgen niet naar je werk.", null, "Don't go to work tomorrow."],
    ["ik bid voor je.", null, "I'm praying for you."],
    ["beterschap! God zegene je!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["op een dag ging Sanne naar de markt.", null, "One day Sanne went to the market."],
    ["plotseling zei ze: \"waar is mijn portemonnee?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["ze was heel ongerust.", null, "She was very worried."],
    ["een man zei: \"is dit uw portemonnee?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ja! dank u wel!\" zei Sanne.", null, "“Yes! Thank you!” said Sanne."],
    ["uiteindelijk was ze blij. \"God zij dank!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Sanne go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
