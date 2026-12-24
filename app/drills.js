// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Dutch, pronunciation (null: made from the spelling), meaning]   gender marks {m|f} and {>m|f} as in course.js
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['goedemorgen, hoe gaat het met u?', null, 'Good morning, how are you?'],
    ['goedenavond, hoe heet je?', null, 'Good evening, what\'s your name?'],
    ['hallo, ik heet Emma', null, 'Hello, my name is Emma.'],
    ['dank je wel en tot ziens', null, 'Thank you and goodbye.'],
  ] },
  { unit: 'getting-by', items: [
    ['ik spreek een beetje Engels', null, 'I speak a little English.'],
    ['spreekt u Nederlands?', null, 'Do you speak Dutch?'],
    ['sorry, ik weet dat niet', null, 'Sorry, I don\'t know that.'],
    ['wat betekent dat in het Engels?', null, 'What does that mean in English?'],
  ] },
  { unit: 'numbers', items: [
    ['twee en drie', null, 'Two and three.'],
    ['tien, elf, twaalf', null, 'Ten, eleven, twelve.'],
    ['eenentwintig en dertig', null, 'Twenty-one and thirty.'],
    ['zeven, acht, negen', null, 'Seven, eight, nine.'],
  ] },
  { unit: 'money', items: [
    ['dat kost twaalf euro', null, 'That costs twelve euros.'],
    ['dat is niet duur', null, 'That\'s not expensive.'],
    ['mag ik de bon?', null, 'Could I have the receipt?'],
    ['we betalen samen', null, 'We\'re paying together.'],
  ] },
  { unit: 'want-have-can', items: [
    ['ik wil graag water', null, 'I\'d like water.'],
    ['heeft u een vraag?', null, 'Do you have a question?'],
    ['ik heb geen wifi', null, 'I don\'t have wifi.'],
    ['kan ik u helpen?', null, 'Can I help you?'],
  ] },
  { unit: 'question-words', items: [
    ['waar is het water?', null, 'Where is the water?'],
    ['wie is dat?', null, 'Who is that?'],
    ['waarom niet?', null, 'Why not?'],
    ['hoeveel is het?', null, 'How much is it?'],
  ] },
  { unit: 'cafe', items: [
    ['een thee zonder melk, alstublieft', null, 'A tea without milk, please.'],
    ['twee biertjes, alstublieft', null, 'Two beers, please.'],
    ['een koffie om mee te nemen', null, 'A coffee to take away.'],
    ['appeltaart zonder slagroom', null, 'Apple pie without whipped cream.'],
  ] },
  { unit: 'food', items: [
    ['ik heb geen honger', null, 'I\'m not hungry.'],
    ['het brood is lekker', null, 'The bread is delicious.'],
    ['vis met patat, alstublieft', null, 'Fish with fries, please.'],
    ['ik eet geen vlees', null, 'I don\'t eat meat.'],
  ] },
  { unit: 'shopping', items: [
    ['de jas is te klein', null, 'The coat is too small.'],
    ['ik zoek de supermarkt', null, 'I\'m looking for the supermarket.'],
    ['de bakker is gesloten', null, 'The bakery is closed.'],
    ['ik neem de jas', null, 'I\'ll take the coat.'],
  ] },
  { unit: 'directions', items: [
    ['het toilet is links', null, 'The toilet is on the left.'],
    ['het station is niet ver', null, 'The station isn\'t far.'],
    ['waar is de brug?', null, 'Where is the bridge?'],
    ['rechtdoor en dan rechts', null, 'Straight ahead and then right.'],
  ] },
  { unit: 'cycling', items: [
    ['mijn fiets is kapot', null, 'My bike is broken.'],
    ['waar is het fietsslot?', null, 'Where is the bike lock?'],
    ['ik ga met de fiets naar het station', null, 'I\'m going to the station by bike.'],
    ['de fiets is te groot', null, 'The bike is too big.'],
  ] },
  { unit: 'transport', items: [
    ['de bus heeft vertraging', null, 'The bus is delayed.'],
    ['hoe laat vertrekt de tram?', null, 'When does the tram leave?'],
    ['een retour, alstublieft', null, 'A return, please.'],
    ['de volgende trein is om tien uur', null, 'The next train is at ten o\'clock.'],
  ] },
  { unit: 'airport', items: [
    ['mijn vlucht heeft vertraging', null, 'My flight is delayed.'],
    ['waar is mijn koffer?', null, 'Where is my suitcase?'],
    ['ik ben hier voor twee weken', null, 'I\'m here for two weeks.'],
    ['mijn paspoort is weg', null, 'My passport is missing.'],
  ] },
  { unit: 'hotel', items: [
    ['een kamer voor één nacht', null, 'A room for one night.'],
    ['de sleutel werkt niet', null, 'The key doesn\'t work.'],
    ['heeft u wifi?', null, 'Do you have wifi?'],
    ['het ontbijt is om acht uur', null, 'Breakfast is at eight.'],
  ] },
  { unit: 'about-you', items: [
    ['ik woon in Amerika', null, 'I live in America.'],
    ['ik ben {student|studente} in Utrecht', null, 'I\'m a student in Utrecht.'],
    ['waar woon je nu?', null, 'Where do you live now?'],
    ['ben je {>Amerikaan|Amerikaanse}?', null, 'Are you American?'],
  ] },
  { unit: 'family', items: [
    ['mijn broer heeft twee kinderen', null, 'My brother has two children.'],
    ['mijn zus is getrouwd', null, 'My sister is married.'],
    ['mijn ouders wonen in Utrecht', null, 'My parents live in Utrecht.'],
    ['dit is mijn zoon', null, 'This is my son.'],
  ] },
  { unit: 'free-time', items: [
    ['ik fiets graag', null, 'I like to cycle.'],
    ['zullen we naar de bioscoop gaan?', null, 'Shall we go to the cinema?'],
    ['in het weekend kook ik', null, 'On the weekend I cook.'],
    ['ik lees graag in het weekend', null, 'I like to read on the weekend.'],
  ] },
  { unit: 'days', items: [
    ['vandaag is het vrijdag', null, 'Today is Friday.'],
    ['op zondag heb ik tijd', null, 'On Sunday I have time.'],
    ['morgen is het zaterdag', null, 'Tomorrow is Saturday.'],
    ['gisteren was het donderdag', null, 'Yesterday was Thursday.'],
  ] },
  { unit: 'telling-time', items: [
    ['het is acht uur', null, 'It\'s eight o\'clock.'],
    ['om half negen', null, 'At half past eight.'],
    ['het is te laat', null, 'It\'s too late.'],
    ['het is nu kwart over drie', null, 'It\'s now quarter past three.'],
  ] },
  { unit: 'weather', items: [
    ['vandaag is het koud', null, 'Today it\'s cold.'],
    ['in de zomer is het warm', null, 'In summer it\'s warm.'],
    ['in de winter sneeuwt het', null, 'In winter it snows.'],
    ['de zon schijnt niet', null, 'The sun isn\'t shining.'],
  ] },
  { unit: 'feelings', items: [
    ['ik ben niet moe', null, 'I\'m not tired.'],
    ['ben je blij?', null, 'Are you happy?'],
    ['ik ben een beetje zenuwachtig', null, 'I\'m a little nervous.'],
    ['vandaag ben ik verdrietig', null, 'Today I\'m sad.'],
  ] },
  { unit: 'health', items: [
    ['mijn zoon heeft koorts', null, 'My son has a fever.'],
    ['waar is het ziekenhuis?', null, 'Where is the hospital?'],
    ['ik zoek een apotheek', null, 'I\'m looking for a pharmacy.'],
    ['ik heb geen hoofdpijn', null, 'I don\'t have a headache.'],
  ] },
  { unit: 'phone', items: [
    ['ik bel morgen terug', null, 'I\'ll call back tomorrow.'],
    ['stuur me je nummer', null, 'Send me your number.'],
    ['ik app je later', null, 'I\'ll message you later.'],
    ['mijn batterij is niet leeg', null, 'My battery isn\'t empty.'],
  ] },
  { unit: 'holidays', items: [
    ['vrolijk kerstfeest en gelukkig nieuwjaar', null, 'Merry Christmas and Happy New Year.'],
    ['een cadeautje voor mijn moeder', null, 'A present for my mother.'],
    ['veel plezier in het weekend!', null, 'Have fun on the weekend!'],
    ['wanneer is het feest?', null, 'When is the party?'],
  ] },
  { unit: 'faith', items: [
    ['zondag ga ik naar de kerk', null, 'On Sunday I\'m going to church.'],
    ['God houdt van je', null, 'God loves you.'],
    ['ik lees de Bijbel', null, 'I read the Bible.'],
    ['we bidden samen', null, 'We pray together.'],
  ] },
  { unit: 'reactions', items: [
    ['echt? wat leuk!', null, 'Really? How nice!'],
    ['nee, dat klopt niet', null, 'No, that\'s not right.'],
    ['ja, precies!', null, 'Yes, exactly!'],
    ['misschien morgen', null, 'Maybe tomorrow.'],
  ] },
  { unit: 'places', items: [
    ['het museum is naast de kerk', null, 'The museum is next to the church.'],
    ['ik ga naar het park', null, 'I\'m going to the park.'],
    ['de school is in het centrum', null, 'The school is in the centre.'],
    ['het strand is dichtbij', null, 'The beach is nearby.'],
  ] },
  { unit: 'problems', items: [
    ['mijn koffer is kapot', null, 'My suitcase is broken.'],
    ['ik heb de bus gemist', null, 'I missed the bus.'],
    ['dat is geen probleem', null, 'That\'s not a problem.'],
    ['ik ben mijn sleutel kwijt', null, 'I\'ve lost my key.'],
  ] },
  { unit: 'opinions', items: [
    ['ik vind de film leuk', null, 'I like the film.'],
    ['ik vind dat saai', null, 'I find that boring.'],
    ['dat is heel interessant', null, 'That\'s very interesting.'],
    ['ik vind Amsterdam mooi', null, 'I find Amsterdam beautiful.'],
  ] },
  { unit: 'past-1', items: [
    ['ik heb vis gegeten', null, 'I ate fish.'],
    ['we hebben thee gedronken', null, 'We drank tea.'],
    ['heb je goed geslapen?', null, 'Did you sleep well?'],
    ['ik heb een jas gekocht', null, 'I bought a coat.'],
  ] },
  { unit: 'past-2', items: [
    ['we zijn naar België gegaan', null, 'We went to Belgium.'],
    ['was je gisteren thuis?', null, 'Were you at home yesterday?'],
    ['ik ben naar mijn werk gefietst', null, 'I cycled to work.'],
    ['vorig jaar was ik in Amsterdam', null, 'Last year I was in Amsterdam.'],
  ] },
  { unit: 'future', items: [
    ['morgen ga ik naar Amsterdam', null, 'Tomorrow I\'m going to Amsterdam.'],
    ['ik ga je binnenkort bezoeken', null, 'I\'m going to visit you soon.'],
    ['volgend jaar ga ik Nederlands leren', null, 'Next year I\'m going to learn Dutch.'],
    ['we gaan vanavond koken', null, 'We\'re going to cook tonight.'],
  ] },
  { unit: 'infinitives', items: [
    ['ik moet vandaag werken', null, 'I have to work today.'],
    ['kun je me helpen?', null, 'Can you help me?'],
    ['ik wil naar huis gaan', null, 'I want to go home.'],
    ['mag ik hier roken?', null, 'May I smoke here?'],
  ] },
  { unit: 'connectors', items: [
    ['ik kom, maar alleen vandaag', null, 'I\'m coming, but only today.'],
    ['koffie of thee?', null, 'Coffee or tea?'],
    ['ik blijf thuis, omdat het regent', null, 'I\'m staying home, because it\'s raining.'],
    ['als je wilt, dan gaan we', null, 'If you want, then we\'ll go.'],
  ] },
  { unit: 'story', items: [
    ['eerst heb ik gegeten', null, 'First I ate.'],
    ['daarna zijn we naar huis gegaan', null, 'After that we went home.'],
    ['plotseling was het koud', null, 'Suddenly it was cold.'],
    ['eindelijk ben ik thuis', null, 'At last I\'m home.'],
  ] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
