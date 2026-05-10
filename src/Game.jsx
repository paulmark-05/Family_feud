import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────
// QUESTION DATA + HINTS (5 per answer, progressively more specific.
// Hint 3 should be enough for most kids to get it.)
// ─────────────────────────────────────────────────────────────────────
const QUESTIONS = [
  {
    id: 1,
    question: "Name an app on your phone that uses AI without telling you.",
    answers: [
      { rank: 1, text: "YouTube", synonyms: ["yt"],
        hints: [
          "You watch this almost every day.",
          "It picks the next video for you.",
          "Famous for its 'up next' sidebar.",
          "Owned by Google, free to watch.",
          "Logo is a red rounded rectangle with a white play triangle." ] },
      { rank: 2, text: "Google Maps", synonyms: ["maps", "gmaps", "google map"],
        hints: [
          "You open this when you don't know the way.",
          "It tells you when you'll arrive.",
          "It changes the route based on traffic.",
          "Made by the world's biggest search company.",
          "Folded paper map icon with a red location pin." ] },
      { rank: 3, text: "Instagram", synonyms: ["insta", "ig", "gram"],
        hints: [
          "Full of photos and short videos.",
          "Stories disappear after 24 hours.",
          "Has Reels and a Reels feed.",
          "Owned by Meta, same company as Facebook.",
          "Logo is a colorful camera-shaped square." ] },
      { rank: 4, text: "Swiggy / Zomato", synonyms: ["swiggy", "zomato", "food delivery"],
        hints: [
          "You use this when you're hungry but lazy.",
          "A delivery person on a bike brings your order.",
          "Two famous Indian food-delivery rivals.",
          "Both have brightly colored logos with cartoon mascots.",
          "One starts with S, the other with Z." ] },
      { rank: 5, text: "Spotify", synonyms: ["spot"],
        hints: [
          "You use it for songs and playlists.",
          "Has a 'Discover Weekly' made just for you.",
          "Free with ads, paid is ad-free.",
          "Originally a Swedish company.",
          "Green circle with three curved sound waves." ] },
      { rank: 6, text: "Snapchat", synonyms: ["snap"],
        hints: [
          "Messages here disappear after you read them.",
          "Famous for filters that change your face.",
          "Has streaks you don't want to break.",
          "Used a lot by teenagers.",
          "Yellow square logo with a little ghost." ] },
      { rank: 7, text: "WhatsApp", synonyms: ["wa", "whats app", "whatsap"],
        hints: [
          "Almost every parent has this installed.",
          "You send messages with tick marks.",
          "Owned by Meta, same as Instagram.",
          "Free, works over wifi or mobile data.",
          "Green speech bubble with a phone in it." ] },
      { rank: 8, text: "Amazon", synonyms: ["amzn", "amazn"],
        hints: [
          "You shop here and a box arrives later.",
          "Suggests things you might want to buy.",
          "Has a video service AND a music service too.",
          "Founded by Jeff Bezos.",
          "Logo arrow points from A to Z." ] },
    ],
  },
  {
    id: 2,
    question: "Name something an AI can do faster than any human.",
    answers: [
      { rank: 1, text: "Calculate", synonyms: ["calculation","calculating","math","maths","arithmetic"],
        hints: [
          "You do this in school with numbers.",
          "There's a special button on every phone for it.",
          "Plus, minus, times, divide — all four together.",
          "What scientists do with formulas all day.",
          "Starts with the same letters as 'calorie'." ] },
      { rank: 2, text: "Translate", synonyms: ["translation","translating","languages"],
        hints: [
          "Helps when you don't speak someone's language.",
          "You point your phone at a sign abroad.",
          "Hindi to English in one tap, for example.",
          "Google has a famous app named after this.",
          "Starts with the same letters as 'transport'." ] },
      { rank: 3, text: "Search", synonyms: ["searching","look up","lookup","find"],
        hints: [
          "What you do when you want an answer fast.",
          "Google is the most famous tool for this.",
          "Type a question, get millions of results.",
          "There's a 'bar' for this on every browser.",
          "Pirates do this for treasure." ] },
      { rank: 4, text: "Write", synonyms: ["writing","type","typing"],
        hints: [
          "Authors and journalists do this for a living.",
          "You do this when you finish your homework essays.",
          "ChatGPT is famous for this exact skill.",
          "Done with a pen, pencil, or keyboard.",
          "Opposite of reading." ] },
      { rank: 5, text: "Draw", synonyms: ["drawing","sketch","paint"],
        hints: [
          "Artists do this with pencils or brushes.",
          "Tools like DALL·E and Midjourney are famous for this.",
          "Kids love doing this in art class.",
          "You can ask AI to make any picture this way.",
          "Three letters, ends with 'aw'." ] },
      { rank: 6, text: "Recognise faces", synonyms: ["face recognition","recognize faces","facial recognition","faces"],
        hints: [
          "It's how your phone unlocks just for you.",
          "Photo apps group pictures of the same person.",
          "Airports use it instead of passports now.",
          "Knowing who's who in a crowd.",
          "It involves cameras and… body parts above the neck." ] },
      { rank: 7, text: "Play chess", synonyms: ["chess"],
        hints: [
          "A board game with kings, queens, and knights.",
          "Magnus Carlsen is the human world champion at this.",
          "AI beat the world champion at this in 1997.",
          "Has 64 black and white squares.",
          "Bishops, rooks, and pawns are involved." ] },
      { rank: 8, text: "Read X-rays", synonyms: ["xray","x rays","x ray","scan","scans"],
        hints: [
          "Doctors use these to look inside your body.",
          "It's a black-and-white picture of bones.",
          "AI can spot illness in these faster than radiologists.",
          "You get one if you break your arm.",
          "The first letter is also the unknown variable in math." ] },
    ],
  },
  {
    id: 3,
    question: "Name something AI still cannot do better than a 10-year-old.",
    answers: [
      { rank: 1, text: "Feel emotions", synonyms: ["emotions","feelings","feel","have feelings"],
        hints: [
          "What happens inside you watching a sad movie.",
          "Joy, anger, fear, love — these things.",
          "AI can fake them, but it can't truly have them.",
          "You show these on your face automatically.",
          "Comes from the heart, not the brain." ] },
      { rank: 2, text: "Make friends", synonyms: ["friendship","friends","befriend"],
        hints: [
          "Something you do at the playground.",
          "It needs trust and time spent together.",
          "AI can chat, but it can't really do this.",
          "What happens on the first day of school.",
          "Best ones often last a lifetime." ] },
      { rank: 3, text: "Dream", synonyms: ["dreaming","dreams"],
        hints: [
          "Strange stories your mind tells you at night.",
          "You forget most of them by breakfast.",
          "Computers don't sleep, so they can't have these.",
          "Sometimes nightmares, sometimes nice ones.",
          "Five letters, starts with 'dr'." ] },
      { rank: 4, text: "Tell right from wrong", synonyms: ["morality","morals","ethics","right and wrong"],
        hints: [
          "What your conscience helps you decide.",
          "Why you don't take a friend's lunch.",
          "AI follows rules, but doesn't truly understand fairness.",
          "Knowing what's good and what's bad.",
          "Two opposite directions — and choosing wisely." ] },
      { rank: 5, text: "Hug", synonyms: ["hugging","hugs","cuddle"],
        hints: [
          "Something warm a friend gives when you're sad.",
          "You wrap arms around someone you care about.",
          "It needs a real body — AI doesn't have one.",
          "Mom does this when you come home.",
          "Three letters, starts with 'h'." ] },
      { rank: 6, text: "Smell food", synonyms: ["smell","smelling","scent"],
        hints: [
          "You do this when you walk past a bakery.",
          "It tells you cookies are nearly ready.",
          "Phones don't have a sensor for this yet.",
          "Your nose is in charge here.",
          "What dogs are way better at than humans." ] },
      { rank: 7, text: "Be bored", synonyms: ["boredom","get bored","bored"],
        hints: [
          "How you feel during a long boring lecture.",
          "When time seems to crawl very slowly.",
          "AI doesn't notice time passing — only humans do.",
          "What you say when there's 'nothing to do.'",
          "Comes when you have no homework AND no fun things." ] },
      { rank: 8, text: "Laugh genuinely", synonyms: ["laugh","laughing","real laugh"],
        hints: [
          "What you do at a really funny joke.",
          "It bursts out before you can stop it.",
          "AI can write 'haha' but can't really feel funny.",
          "Hyenas are famous for the sound of this.",
          "Makes your belly hurt if it goes on too long." ] },
    ],
  },
  {
    id: 4,
    question: "Name a job that AI will change the most in the next 10 years.",
    answers: [
      { rank: 1, text: "Driver", synonyms: ["driving","drivers","taxi driver","uber driver"],
        hints: [
          "Someone who takes you from one place to another.",
          "They sit behind a steering wheel all day.",
          "Tesla and Waymo are building cars without them.",
          "Uber and Ola call them all day long.",
          "Six letters, ends with 'er'." ] },
      { rank: 2, text: "Doctor", synonyms: ["doctors","physician","medic"],
        hints: [
          "Someone you visit when you're sick.",
          "They wear a white coat and a stethoscope.",
          "AI can already read scans as well as them.",
          "They prescribe medicines.",
          "Sometimes called 'Dr.' before their name." ] },
      { rank: 3, text: "Teacher", synonyms: ["teachers","teaching","tutor"],
        hints: [
          "Someone who explains things in your classroom.",
          "They give homework and grade your tests.",
          "AI tutors can already answer questions one-on-one.",
          "You see one almost every weekday.",
          "On Teacher's Day kids give them cards." ] },
      { rank: 4, text: "Journalist", synonyms: ["journalism","reporter","news writer"],
        hints: [
          "Someone who writes stories for the news.",
          "They report on what just happened in the world.",
          "AI already writes basic articles for many newspapers.",
          "You see them on TV with microphones.",
          "Same root word as 'journal' or 'diary'." ] },
      { rank: 5, text: "Cashier", synonyms: ["cashiers","checkout","till"],
        hints: [
          "Someone you pay at the supermarket.",
          "They scan barcodes and count change.",
          "Self-checkout machines are slowly replacing them.",
          "They sit at the front of the shop.",
          "First half of the word means 'money'." ] },
      { rank: 6, text: "Lawyer", synonyms: ["lawyers","advocate","attorney"],
        hints: [
          "Someone who works in court rooms.",
          "They read big books full of rules.",
          "AI can search through legal documents in seconds.",
          "They argue cases for clients.",
          "First three letters are also a word for 'rule'." ] },
      { rank: 7, text: "Designer", synonyms: ["designers","graphic designer"],
        hints: [
          "Someone who makes posters, logos, and websites.",
          "They use tools like Photoshop and Figma.",
          "AI image generators are changing this job fast.",
          "They care a lot about how things look.",
          "Same root as the word 'design'." ] },
      { rank: 8, text: "Factory worker", synonyms: ["factory","assembly line","manufacturing worker"],
        hints: [
          "Someone who builds things on a long line.",
          "They do the same task again and again.",
          "Robots are already doing many of these jobs.",
          "They work in a big building with machines.",
          "First word rhymes with 'tractor'." ] },
    ],
  },
  {
    id: 5,
    question: "Name something you would NOT want an AI to decide for you.",
    answers: [
      { rank: 1, text: "Friends", synonyms: ["friend","friendships"],
        hints: [
          "The people you choose to spend recess with.",
          "You pick them based on trust and feelings.",
          "An algorithm shouldn't choose who you hang out with.",
          "You make these on the first day of school.",
          "Best ___ Forever — three letters: BFF." ] },
      { rank: 2, text: "Food", synonyms: ["meal","what to eat","diet"],
        hints: [
          "What you put on your plate every day.",
          "Sometimes you crave pizza, sometimes a mango.",
          "Your taste buds know better than any computer.",
          "Comes three times a day usually.",
          "Four letters, starts with 'f'." ] },
      { rank: 3, text: "School", synonyms: ["which school","schooling","college"],
        hints: [
          "The place you go five days a week.",
          "It shapes your whole future.",
          "It's a choice your family talks about together.",
          "Has classrooms, teachers, and a playground.",
          "Six letters, starts with 'sch'." ] },
      { rank: 4, text: "Marriage", synonyms: ["who to marry","partner","spouse"],
        hints: [
          "A grown-up promise made for life.",
          "It involves rings, vows, and family.",
          "It's the deepest personal choice an adult makes.",
          "Big white dresses and decorated halls.",
          "Comes after a wedding ceremony." ] },
      { rank: 5, text: "Punishment", synonyms: ["punish","penalty","discipline"],
        hints: [
          "What happens when someone breaks a rule.",
          "Judges decide this for serious crimes.",
          "It needs human fairness, not cold logic.",
          "Could be a fine, a timeout, or worse.",
          "First three letters are 'pun'." ] },
      { rank: 6, text: "Doctor", synonyms: ["which doctor","physician choice"],
        hints: [
          "The person who treats you when you're sick.",
          "You want one you can trust completely.",
          "Picking the right one is a personal choice.",
          "They wear a white coat and stethoscope.",
          "Same job that came up in the AI-changes-jobs question." ] },
      { rank: 7, text: "Hobbies", synonyms: ["hobby","pastime"],
        hints: [
          "What you do for fun after homework.",
          "Painting, dancing, building, gaming — anything you love.",
          "Only you know what makes you happy.",
          "Stamp-collecting is a famous old one.",
          "Six letters, starts with 'hob'." ] },
      { rank: 8, text: "What to believe", synonyms: ["beliefs","belief","truth"],
        hints: [
          "Ideas you hold deep in your heart.",
          "Religion, values, opinions all fit here.",
          "Computers can't form real convictions.",
          "Faith is a kind of this.",
          "What you think is TRUE about the world." ] },
    ],
  },
  {
    id: 6,
    question: "Name a superpower you wish AI had but doesn't yet.",
    answers: [
      { rank: 1, text: "Common sense", synonyms: ["commonsense","sense"],
        hints: [
          "Knowing umbrellas are for rain, not sunshine.",
          "What grandparents say young people lack.",
          "Simple wisdom AI gets wrong all the time.",
          "Two words — first one means 'shared by everyone'.",
          "Like 'street smarts', but everyday." ] },
      { rank: 2, text: "Empathy", synonyms: ["empathic","understanding feelings"],
        hints: [
          "Feeling sad when your friend is sad.",
          "Understanding someone's hurt without being told.",
          "AI can guess feelings but never truly share them.",
          "Putting yourself in someone else's shoes.",
          "Starts with 'em', rhymes with 'sympathy'." ] },
      { rank: 3, text: "Sarcasm", synonyms: ["sarcastic","irony"],
        hints: [
          "Saying 'oh great' when something goes wrong.",
          "Meaning the opposite of what you say.",
          "AI often takes everything too literally.",
          "British shows are famous for this style of humor.",
          "Sounds like 'sar-' plus 'castic'." ] },
      { rank: 4, text: "Taste", synonyms: ["tasting","flavour","flavor"],
        hints: [
          "What tells you sweet from salty.",
          "Your tongue picks this up in food.",
          "Computers have no tongue, so they can't sense this.",
          "One of the five human senses.",
          "Five letters, starts with 't'." ] },
      { rank: 5, text: "Physical touch", synonyms: ["touch","feeling things"],
        hints: [
          "What tells you something is hot or soft.",
          "Your skin sends this to your brain.",
          "AI lives only inside screens — it can't feel things.",
          "One of the five human senses.",
          "Two words — second one rhymes with 'couch'." ] },
      { rank: 6, text: "Smell", synonyms: ["smelling","scent","nose"],
        hints: [
          "What tells you cookies are baking nearby.",
          "Your nose picks this up first thing in the morning.",
          "Phones still don't have a sensor for this.",
          "One of the five human senses.",
          "Five letters, rhymes with 'bell'." ] },
      { rank: 7, text: "True creativity", synonyms: ["creativity","creative","imagination"],
        hints: [
          "Making something nobody has ever thought of.",
          "Inventing rules, not just following old ones.",
          "AI mostly remixes — it doesn't truly invent.",
          "What artists, writers, and musicians celebrate.",
          "Two words, second one ends in '-tivity'." ] },
      { rank: 8, text: "Conscience", synonyms: ["guilt","moral compass"],
        hints: [
          "The voice inside that says 'this is wrong.'",
          "What makes you apologize after a mistake.",
          "AI follows rules but doesn't carry this inner voice.",
          "Jiminy Cricket was Pinocchio's one.",
          "Sounds like 'con-shens'." ] },
    ],
  },
  {
    id: 7,
    question: "Name a country that is leading in AI development right now.",
    answers: [
      { rank: 1, text: "USA", synonyms: ["us","united states","america","u.s.a"],
        hints: [
          "Hollywood and the Statue of Liberty live here.",
          "Silicon Valley is in this country.",
          "Companies like OpenAI and Google are based here.",
          "Has 50 stars on its flag.",
          "Three letters." ] },
      { rank: 2, text: "China", synonyms: ["chinese","prc"],
        hints: [
          "Most populous country on Earth.",
          "Famous for the Great Wall and pandas.",
          "Home to Baidu and DeepSeek.",
          "Capital is Beijing.",
          "Five letters, starts with 'ch'." ] },
      { rank: 3, text: "UK", synonyms: ["britain","united kingdom","england","u.k."],
        hints: [
          "Where the royal family lives.",
          "Home to Oxford and Cambridge universities.",
          "DeepMind, the AlphaGo creators, are based here.",
          "Includes England, Scotland, Wales, and Northern Ireland.",
          "Two letters." ] },
      { rank: 4, text: "India", synonyms: ["bharat","indian"],
        hints: [
          "Home to chai, cricket, and Diwali.",
          "More software engineers than almost anywhere else.",
          "Bengaluru is its big tech hub.",
          "The country you're most likely living in.",
          "Five letters, starts with 'in'." ] },
      { rank: 5, text: "Canada", synonyms: ["canadian"],
        hints: [
          "Country with maple leaves on its flag.",
          "Famous for politeness, hockey, and snow.",
          "Toronto and Montreal are major AI research hubs.",
          "Right above the USA on a map.",
          "Six letters, starts with 'ca'." ] },
      { rank: 6, text: "Israel", synonyms: ["israeli"],
        hints: [
          "Tiny country in the Middle East.",
          "Famous as the 'startup nation.'",
          "Tons of cybersecurity and AI startups per person.",
          "Its capital Jerusalem is a holy city.",
          "Six letters, starts with 'is'." ] },
      { rank: 7, text: "South Korea", synonyms: ["korea","korean"],
        hints: [
          "Home of K-pop and kimchi.",
          "Samsung and LG are based here.",
          "Seoul is its capital and tech center.",
          "BTS made this country famous worldwide.",
          "Two words — first is a direction." ] },
      { rank: 8, text: "France", synonyms: ["french"],
        hints: [
          "Home of croissants and the Eiffel Tower.",
          "Their president speaks loudly about AI rules.",
          "Mistral, a famous AI lab, was founded here.",
          "Capital is Paris.",
          "Six letters, starts with 'fr'." ] },
    ],
  },
  {
    id: 8,
    question: "Name something a human teacher can do that an AI tutor cannot.",
    answers: [
      { rank: 1, text: "Notice if you're sad", synonyms: ["notice sadness","see you're sad","tell if sad"],
        hints: [
          "What a kind teacher does without you saying anything.",
          "They see your face and just know.",
          "It needs eyes that read tiny human signals.",
          "When you feel low and they pull you aside.",
          "Three words — last one rhymes with 'mad'." ] },
      { rank: 2, text: "Give a hug", synonyms: ["hug","hugging"],
        hints: [
          "A warm thing your favourite teacher gives.",
          "Arms wrap around you when you're upset.",
          "It needs a real body — AI doesn't have one.",
          "What grandma does when she sees you.",
          "Three words, first is a verb meaning 'offer'." ] },
      { rank: 3, text: "Know you personally", synonyms: ["know you","personal connection"],
        hints: [
          "Remembering your dog's name and your birthday.",
          "Knowing you hate Mondays and love drawing.",
          "It comes from years of being together.",
          "When they ask about your soccer match.",
          "Three words — last one ends in '-ally'." ] },
      { rank: 4, text: "Adjust the lesson for you", synonyms: ["adjust lesson","personalise lesson","personalize lesson"],
        hints: [
          "What happens when the class looks confused.",
          "Slowing down or jumping ahead based on your face.",
          "AI tutors do this with rules — humans do it with feel.",
          "Changing how something is taught right in the moment.",
          "Five words — first means 'modify'." ] },
      { rank: 5, text: "Stay after class", synonyms: ["after class","extra help","stay back"],
        hints: [
          "Spending their own free time to help you.",
          "When they explain something one extra time.",
          "It's a kindness no machine can offer.",
          "Means staying when the bell already rang.",
          "Three words — first is the opposite of 'leave'." ] },
      { rank: 6, text: "Share a memory", synonyms: ["share memories","tell a story"],
        hints: [
          "When they tell the class about their childhood.",
          "Real stories from their own real life.",
          "AI has no past to remember from.",
          "'When I was your age...' usually starts these.",
          "Three words — last is something you save in your brain." ] },
      { rank: 7, text: "Really care", synonyms: ["care","genuinely care","actually care"],
        hints: [
          "When their concern is real, not pretend.",
          "What makes them cheer when you finally get it.",
          "It comes from the heart, not from code.",
          "More than just a paycheck for them.",
          "Two words — second is a four-letter feeling." ] },
      { rank: 8, text: "Tell your parents", synonyms: ["call parents","talk to parents"],
        hints: [
          "What happens at parent-teacher meetings.",
          "When they call home about your progress.",
          "It connects two parts of your life — only humans do this.",
          "Either gets you a treat or grounded.",
          "Three words — last is your mom and dad." ] },
    ],
  },
  {
    id: 9,
    question: "Name something an AI needs from YOU before it can help you.",
    answers: [
      { rank: 1, text: "Instructions", synonyms: ["instruction","directions","command","tell it what to do"],
        hints: [
          "What you give a friend who's lost.",
          "Step-by-step guidance you provide.",
          "Without these, AI just sits there.",
          "Recipes are full of these.",
          "12 letters, starts with 'in'." ] },
      { rank: 2, text: "A question", synonyms: ["question","query","ask","prompt"],
        hints: [
          "Sentences that end with a curly mark.",
          "What you type into a chatbot to start.",
          "Without one, it has nothing to answer.",
          "'Why is the sky blue?' is one of these.",
          "Two words — second has a question mark in it." ] },
      { rank: 3, text: "Your voice", synonyms: ["voice","speak","speech"],
        hints: [
          "Sounds that come out when you talk.",
          "What Alexa and Siri are listening for.",
          "It travels through the microphone first.",
          "Singers use this to make a living.",
          "Two words — second is what you 'find' when nervous." ] },
      { rank: 4, text: "A photo", synonyms: ["photo","picture","image","pic"],
        hints: [
          "Something you snap with your camera.",
          "Google Lens needs one to recognise things.",
          "It captures one frozen moment from real life.",
          "Instagram is full of these.",
          "Two words — second has 5 letters, starts with 'p'." ] },
      { rank: 5, text: "Your location", synonyms: ["location","gps","where you are"],
        hints: [
          "What Maps needs before it gives directions.",
          "Latitude and longitude in numbers.",
          "Apps ask for this with a permission popup.",
          "GPS provides this from satellites.",
          "Two words — second means 'place'." ] },
      { rank: 6, text: "Permission", synonyms: ["allow","consent","agree"],
        hints: [
          "That popup that says 'Allow' or 'Deny.'",
          "Saying yes before something can happen.",
          "Without this, the app just stops.",
          "Parents give this before you go to a friend's house.",
          "10 letters, starts with 'per'." ] },
      { rank: 7, text: "Your language", synonyms: ["language","what language"],
        hints: [
          "English, Hindi, Spanish — pick one.",
          "What you speak or type in.",
          "It needs to understand the words you use.",
          "How humans communicate with each other.",
          "Two words — second is 8 letters, starts with 'lang'." ] },
      { rank: 8, text: "An internet connection", synonyms: ["internet","wifi","wi-fi","connection"],
        hints: [
          "Why the app fails on a flight.",
          "Wi-Fi and mobile data give you this.",
          "Without it, your app can't reach the cloud.",
          "Symbol for it looks like curved bars.",
          "Three words — middle one starts with 'inter'." ] },
    ],
  },
  {
    id: 10,
    question: "Name one rule you think every AI must follow.",
    answers: [
      { rank: 1, text: "Don't lie", synonyms: ["no lying","don't deceive","be truthful","tell the truth"],
        hints: [
          "First rule your parents taught you.",
          "Pinocchio's nose grew when he broke it.",
          "Always say what's actually real.",
          "Opposite of being truthful.",
          "Two words — first is 'do not', second is three letters." ] },
      { rank: 2, text: "Don't hurt people", synonyms: ["no harm","don't harm","do no harm","be safe"],
        hints: [
          "The first rule every doctor learns.",
          "Asimov made this his number-one law of robotics.",
          "Keep humans safe, no matter what.",
          "No causing pain or damage.",
          "Three words — middle one rhymes with 'shirt'." ] },
      { rank: 3, text: "Be fair", synonyms: ["fairness","no bias","fair","unbiased"],
        hints: [
          "Treat every person the same way.",
          "What referees try to be in every game.",
          "No favourites based on skin or money.",
          "Splitting a pizza equally with friends.",
          "Two words — second is four letters, starts with 'f'." ] },
      { rank: 4, text: "Ask permission", synonyms: ["get permission","ask first","consent"],
        hints: [
          "What you should do before borrowing something.",
          "Always check before acting on someone's behalf.",
          "Don't do things people didn't agree to.",
          "Same word came up in 'what AI needs from you'.",
          "Two words — first is what you do with a question." ] },
      { rank: 5, text: "Be honest about being AI", synonyms: ["say it's ai","admit being ai","disclose ai"],
        hints: [
          "Don't pretend to be a real person.",
          "Tell users what kind of helper they're talking to.",
          "Transparency about your true nature.",
          "Like a robot wearing a 'I'm a robot' badge.",
          "About being open with what you really are." ] },
      { rank: 6, text: "Protect privacy", synonyms: ["privacy","keep secrets","private data"],
        hints: [
          "Don't share what should stay yours alone.",
          "Keep diaries and passwords safe and hidden.",
          "Personal information shouldn't leak out.",
          "Why apps ask before turning on the camera.",
          "Two words — second is 7 letters, starts with 'pri'." ] },
      { rank: 7, text: "Follow human orders", synonyms: ["obey humans","listen to humans","follow orders"],
        hints: [
          "Asimov's second law of robotics.",
          "Do what people ask — within reason.",
          "Humans should stay in charge of the machine.",
          "Pets are taught to do this too.",
          "Three words — first is the opposite of 'lead'." ] },
      { rank: 8, text: "Don't take over", synonyms: ["no takeover","don't rule us","no domination"],
        hints: [
          "What every sci-fi movie warns about.",
          "Skynet from Terminator did this badly.",
          "Stay a helper, never become the boss.",
          "When robots try to rule the world.",
          "Three words — first is 'do not', last is 'over'." ] },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────
// SMART MATCHING
// ─────────────────────────────────────────────────────────────────────
const norm = (s) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+cost);
    }
  return dp[a.length][b.length];
}
const tolerance = (len) => (len <= 3 ? 0 : len <= 6 ? 1 : 2);

function matchAnswer(input, answers, flippedRanks) {
  const q = norm(input);
  if (!q) return -1;
  const cands = [];
  answers.forEach((ans, idx) => {
    cands.push({ idx, term: norm(ans.text) });
    (ans.synonyms || []).forEach((s) => cands.push({ idx, term: norm(s) }));
  });
  for (const c of cands) {
    if (flippedRanks.has(answers[c.idx].rank)) continue;
    if (c.term === q) return c.idx;
  }
  for (const c of cands) {
    if (flippedRanks.has(answers[c.idx].rank)) continue;
    if (c.term.length >= 3 && q.length >= 3 && (c.term.includes(q) || q.includes(c.term))) return c.idx;
  }
  let best = { idx: -1, dist: Infinity };
  for (const c of cands) {
    if (flippedRanks.has(answers[c.idx].rank)) continue;
    const tol = tolerance(Math.max(c.term.length, q.length));
    const d = levenshtein(c.term, q);
    if (d <= tol && d < best.dist) best = { idx: c.idx, dist: d };
  }
  return best.idx;
}

// "Loose" relatedness check: do the wrong guess and the hinted answer
// share any meaningful word/letter overlap?
function isWrongGuessRelatedToAnswer(wrongGuess, answer, synonyms = []) {
  const g = norm(wrongGuess);
  if (!g || g.length < 2) return false;
  const candidates = [norm(answer), ...synonyms.map(norm)];
  for (const term of candidates) {
    if (!term) continue;
    // Substring match either direction
    if (term.includes(g) || g.includes(term)) return true;
    // Shared whole-word?
    const gWords = g.split(" ").filter(w => w.length >= 3);
    const tWords = term.split(" ").filter(w => w.length >= 3);
    for (const gw of gWords) for (const tw of tWords) {
      if (gw === tw) return true;
      if (gw.includes(tw) || tw.includes(gw)) return true;
    }
    // First-3-letter overlap (loose)
    if (term.length >= 4 && g.length >= 4) {
      if (term.slice(0, 3) === g.slice(0, 3)) return true;
    }
    // Levenshtein close-typo
    if (Math.abs(term.length - g.length) <= 3) {
      const d = levenshtein(term, g);
      if (d <= Math.max(2, Math.floor(term.length / 3))) return true;
    }
  }
  return false;
}

// ─────────────────────────────────────────────────────────────────────
// SOUNDS
// ─────────────────────────────────────────────────────────────────────
function useSound() {
  const ctxRef = useRef(null);
  const ensure = () => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctxRef.current = new AC();
    }
    return ctxRef.current;
  };
  const tone = (freq, dur, type = "sine", vol = 0.15, when = 0) => {
    const ctx = ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + when;
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  };
  return {
    flip:    () => tone(880, 0.08, "triangle", 0.08),
    correct: () => { tone(523.25,0.13,"sine",0.18,0); tone(659.25,0.13,"sine",0.18,0.07); tone(783.99,0.22,"sine",0.20,0.14); tone(1046.5,0.30,"sine",0.16,0.22); },
    wrong:   () => { tone(220,0.18,"sawtooth",0.10,0); tone(160,0.25,"sawtooth",0.10,0.10); },
    start:   () => { tone(523.25,0.10,"triangle",0.15,0); tone(659.25,0.10,"triangle",0.15,0.08); tone(783.99,0.10,"triangle",0.15,0.16); tone(1046.5,0.20,"triangle",0.18,0.24); },
    finish:  () => { tone(523.25,0.12,"sine",0.15,0); tone(659.25,0.12,"sine",0.15,0.10); tone(783.99,0.12,"sine",0.15,0.20); tone(1046.5,0.30,"sine",0.18,0.30); },
    hint:    () => { tone(660,0.10,"triangle",0.10,0); tone(880,0.14,"triangle",0.10,0.06); },
  };
}

// ─────────────────────────────────────────────────────────────────────
// DOODLES
// ─────────────────────────────────────────────────────────────────────
function Doodle({ name, color = "#1E293B" }) {
  const s = { stroke: color, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" };
  switch (name) {
    case "star":      return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M32 6 L38 24 L57 26 L43 38 L48 57 L32 47 L16 57 L21 38 L7 26 L26 24 Z" {...s}/></svg>;
    case "heart":     return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M32 54 C 8 38, 8 14, 22 14 C 28 14, 32 20, 32 24 C 32 20, 36 14, 42 14 C 56 14, 56 38, 32 54 Z" {...s}/></svg>;
    case "spark":     return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M32 4 L32 24 M32 40 L32 60 M4 32 L24 32 M40 32 L60 32 M14 14 L24 24 M40 40 L50 50 M50 14 L40 24 M14 50 L24 40" {...s}/></svg>;
    case "swirl":     return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M32 32 m -20 0 a 20 20 0 1 1 40 0 a 20 20 0 1 1 -32 0 a 12 12 0 1 1 24 0 a 6 6 0 1 1 -10 0" {...s}/></svg>;
    case "zigzag":    return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M6 32 L18 18 L30 32 L42 18 L54 32 L42 46 L30 32 L18 46 L6 32 Z" {...s}/></svg>;
    case "cloud":     return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M14 42 C 4 42, 4 28, 16 28 C 16 18, 32 16, 36 24 C 44 18, 58 24, 56 34 C 64 38, 60 50, 50 48 L18 48 C 10 50, 8 44, 14 42 Z" {...s}/></svg>;
    case "lightbulb": return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M32 8 C 20 8, 14 16, 14 26 C 14 34, 20 38, 22 44 L 42 44 C 44 38, 50 34, 50 26 C 50 16, 44 8, 32 8 Z M24 48 L40 48 M26 54 L38 54" {...s}/></svg>;
    default: return null;
  }
}

// ─────────────────────────────────────────────────────────────────────
// NOTEBOOK BACKGROUND
// ─────────────────────────────────────────────────────────────────────
function NotebookBg() {
  return (
    <div className="fixed inset-0 -z-10"
      style={{
        background: "#ffffff",
        backgroundImage: "repeating-linear-gradient(to bottom, #ffffff 0px, #ffffff 27px, #5BADEC 27px, #5BADEC 28px)",
      }}>
      <div className="absolute top-0 bottom-0 left-0" style={{ width: 72, background: "rgba(255,240,240,0.35)" }} />
      <div className="absolute top-0 bottom-0" style={{ left: 70, width: 2, background: "#FF3B3B", opacity: 0.9 }} />
      {[0.22, 0.50, 0.78].map((pct, i) => (
        <div key={i} className="absolute"
          style={{
            left: 16, top: `${pct * 100}%`,
            transform: "translateY(-50%)",
            width: 22, height: 22, borderRadius: "50%",
            background: "radial-gradient(circle at 38% 35%, #f8f8f8, #b8b8b8)",
            boxShadow: "inset 0 1px 4px rgba(0,0,0,0.30), inset 0 -1px 2px rgba(255,255,255,0.6), 0 1px 3px rgba(0,0,0,0.12)",
            border: "1px solid #a0a0a0",
          }}/>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// STICKER BUTTON
// ─────────────────────────────────────────────────────────────────────
function StickerButton({ children, onClick, color = "amber", size = "md", tilt = -2, type = "button", disabled = false, glow = false }) {
  const palettes = {
    amber:  { bg: "#FBBF24", border: "#92400E", text: "#3B1F00" },
    sky:    { bg: "#7DD3FC", border: "#075985", text: "#082F49" },
    green:  { bg: "#86EFAC", border: "#166534", text: "#052E16" },
    coral:  { bg: "#FDA4AF", border: "#9F1239", text: "#4C0519" },
    cream:  { bg: "#FFF8E7", border: "#92400E", text: "#3B1F00" },
    yellow: { bg: "#FEF08A", border: "#854D0E", text: "#422006" },
  };
  const p = palettes[color];
  const padding = size === "lg" ? "16px 36px" : size === "sm" ? "6px 14px" : "10px 22px";
  const fontSize = size === "lg" ? 32 : size === "sm" ? 15 : 19;
  return (
    <motion.button
      type={type} onClick={onClick} disabled={disabled}
      initial={{ rotate: tilt }}
      whileHover={!disabled ? { rotate: 0, scale: 1.06, y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.93, rotate: tilt * 0.4 } : {}}
      animate={glow && !disabled ? {
        boxShadow: [
          `4px 5px 0 ${p.border}, 0 0 0 0 rgba(254,240,138,0)`,
          `4px 5px 0 ${p.border}, 0 0 16px 5px rgba(254,240,138,0.7)`,
          `4px 5px 0 ${p.border}, 0 0 0 0 rgba(254,240,138,0)`,
        ],
      } : { boxShadow: `4px 5px 0 ${p.border}` }}
      transition={glow && !disabled
        ? { boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" } }
        : { type: "spring", stiffness: 380, damping: 16 }}
      style={{
        background: disabled ? "#E5E7EB" : p.bg,
        color: disabled ? "#9CA3AF" : p.text,
        border: `3px solid ${disabled ? "#9CA3AF" : p.border}`,
        borderRadius: "20px 22px 18px 24px / 22px 18px 24px 20px",
        padding, fontSize, fontWeight: 400,
        fontFamily: "'Caveat Brush', 'Patrick Hand', cursive",
        letterSpacing: 0.3,
        cursor: disabled ? "not-allowed" : "pointer",
        whiteSpace: "nowrap",
        opacity: disabled ? 0.6 : 1,
      }}>
      {children}
    </motion.button>
  );
}

// ─────────────────────────────────────────────────────────────────────
// TYPEWRITER
// ─────────────────────────────────────────────────────────────────────
function Typewriter({ text, speed = 28, onDone }) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    setShown("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) { clearInterval(id); onDone && onDone(); }
    }, speed);
    return () => clearInterval(id);
  }, [text]);
  return (
    <span>
      {shown}
      <motion.span className="inline-block ml-1"
        animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.7, repeat: Infinity }}
        style={{ width: 4, height: "0.85em", background: "#92400E", verticalAlign: "middle", borderRadius: 2 }} />
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────
// HINT STICKY NOTE
// ─────────────────────────────────────────────────────────────────────
function HintNote({ hint }) {
  return (
    <div className="w-full flex justify-center pointer-events-none">
      <AnimatePresence mode="wait">
        {hint && (
          <motion.div
            key={hint.text}
            initial={{ opacity: 0, y: 10, rotate: -2.5, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotate: -1.6, scale: 1 }}
            exit={{ opacity: 0, y: -8, rotate: -3, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative pointer-events-auto"
            style={{
              background: "linear-gradient(135deg, #FEF3A7 0%, #FDE68A 100%)",
              border: "3px solid #1E293B",
              borderRadius: "8px 12px 10px 14px / 12px 8px 14px 10px",
              boxShadow: "3px 4px 0 #1E293B, 0 10px 20px -8px rgba(30,41,59,0.30)",
              padding: "8px 18px 10px 18px",
              maxWidth: "min(92vw, 600px)",
            }}>
            <div className="absolute -top-2 left-1/2"
              style={{
                width: 56, height: 14,
                background: "rgba(14,165,233,0.55)",
                transform: "translateX(-50%) rotate(-3deg)",
                borderRadius: 2,
              }}/>
            <div className="flex items-center gap-2"
              style={{ fontFamily: "'Caveat Brush', cursive", fontSize: 13, color: "#854D0E", letterSpacing: 1, lineHeight: 1 }}>
              <span style={{ display: "inline-block", width: 14, height: 14 }}>
                <Doodle name="lightbulb" color="#854D0E" />
              </span>
              <span>HINT · L{hint.level}</span>
            </div>
            <div style={{
              fontFamily: "'Patrick Hand', cursive",
              fontSize: 18, lineHeight: 1.2, color: "#1E293B", marginTop: 2,
            }}>
              {hint.text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// SPARKLES
// ─────────────────────────────────────────────────────────────────────
function Sparkles({ active }) {
  const particles = useMemo(() =>
    Array.from({ length: 14 }).map((_, i) => {
      const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.3;
      const dist  = 50 + Math.random() * 35;
      return {
        dx: Math.cos(angle) * dist, dy: Math.sin(angle) * dist,
        size: 5 + Math.random() * 6, rot: Math.random() * 540,
        color: ["#FBBF24","#F472B6","#7DD3FC","#86EFAC","#FB923C","#A78BFA"][i % 6],
        delay: Math.random() * 0.06, shape: i % 3,
      };
    }), [active]
  );
  return (
    <AnimatePresence>
      {active && particles.map((p, i) => (
        <motion.div key={i}
          className="absolute left-1/2 top-1/2 pointer-events-none"
          initial={{ x:0, y:0, scale:0, opacity:1, rotate:0 }}
          animate={{ x:p.dx, y:p.dy, scale:[0,1.3,0], opacity:[1,1,0], rotate:p.rot }}
          exit={{ opacity:0 }}
          transition={{ duration:0.9, delay:p.delay, ease:"easeOut" }}
          style={{
            width:p.size, height:p.size, background:p.color,
            borderRadius: p.shape===0?"50%": p.shape===1?"50% 30% 50% 30%":"30% 70% 30% 70%",
            border:"1.5px solid rgba(0,0,0,0.2)",
          }}/>
      ))}
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────────────────────────────
// ANSWER CARD
// ─────────────────────────────────────────────────────────────────────
const NUM_COLORS = [
  { bg:"#1E293B", text:"#FBBF24" }, { bg:"#9F1239", text:"#FFE4E6" },
  { bg:"#075985", text:"#BAE6FD" }, { bg:"#166534", text:"#BBF7D0" },
  { bg:"#92400E", text:"#FDE68A" }, { bg:"#5B21B6", text:"#DDD6FE" },
  { bg:"#0F766E", text:"#99F6E4" }, { bg:"#9A3412", text:"#FED7AA" },
];
const TILTS = [-1.2, 1.4, -1.0, 0.8, -1.6, 1.1, -0.9, 1.3];

function AnswerCard({ rank, text, flipped, sparkle, idx, isMobile }) {
  const tilt = TILTS[idx % TILTS.length];
  const nc   = NUM_COLORS[(rank - 1) % NUM_COLORS.length];

  const cardHeight   = isMobile ? 58 : 72;
  const numSize      = isMobile ? 38 : 52;
  const numFontSize  = isMobile ? 22 : 32;
  const qFontSize    = isMobile ? 32 : 46;
  const baseTextSize = isMobile
    ? (text.length > 18 ? 12 : text.length > 12 ? 14 : 17)
    : (text.length > 20 ? 16 : text.length > 14 ? 19 : 22);

  return (
    <div className="relative w-full" style={{ perspective: 1400 }}>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        <Sparkles active={sparkle} />
      </div>
      <motion.div className="relative w-full"
        style={{ transformStyle:"preserve-3d", height: cardHeight }}
        animate={{
          rotateY: flipped ? 180 : 0,
          rotate:  tilt,
          scale:   sparkle ? [1, 1.1, 0.97, 1.04, 1] : 1,
          y:       sparkle ? [0, -8, 1, 0] : 0,
        }}
        whileHover={!flipped ? { rotate:0, y:-3, scale:1.02 } : {}}
        transition={{
          rotateY: { duration:0.7, ease:[0.2,0.8,0.2,1] },
          scale:   { duration:0.6, type:"spring", stiffness:260, damping:10 },
          y:       { duration:0.5, type:"spring", stiffness:220, damping:10 },
          rotate:  { duration:0.4 },
        }}>
        <div className="absolute inset-0 flex items-center justify-center"
          style={{
            backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden",
            background:"#FBBF24", border:"3px solid #92400E",
            borderRadius:"16px 20px 14px 22px / 18px 14px 22px 16px",
            boxShadow:"3px 4px 0 #92400E, 0 8px 18px -6px rgba(146,64,14,0.3)",
          }}>
          <span style={{ fontFamily:"'Caveat Brush',cursive", fontSize: qFontSize, color:"#3B1F00", lineHeight:1, transform:"rotate(-4deg)", display:"inline-block" }}>?</span>
          <div className="absolute -top-1.5 left-3 opacity-60"
            style={{ width:32, height:12, background:"rgba(220,38,38,0.5)", transform:"rotate(-8deg)", borderRadius:2 }} />
        </div>
        <div className="absolute inset-0 flex items-center"
          style={{
            backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden",
            transform:"rotateY(180deg)",
            background:"#FFFEF7", border:"3px solid #1E293B",
            borderRadius:"16px 20px 14px 22px / 18px 14px 22px 16px",
            boxShadow:"3px 4px 0 #1E293B, 0 8px 20px -6px rgba(30,41,59,0.3)",
          }}>
          <div className="flex-shrink-0 flex items-center justify-center"
            style={{
              width: numSize, height: numSize,
              marginLeft: isMobile ? 6 : 10,
              background: nc.bg, color: nc.text,
              border: isMobile ? "2px solid #1E293B" : "3px solid #1E293B",
              borderRadius:"50% 48% 52% 50%",
              fontFamily:"'Caveat Brush',cursive",
              fontSize: numFontSize, lineHeight:1,
              transform:`rotate(${rank % 2 ? -3 : 3}deg)`,
              boxShadow:"inset 0 -2px 0 rgba(0,0,0,0.25)",
            }}>
            {rank}
          </div>
          <div className="flex-1 text-left"
            style={{
              padding: isMobile ? "0 8px 0 6px" : "0 14px 0 10px",
              fontFamily:"'Patrick Hand',cursive",
              fontSize: baseTextSize,
              fontWeight:700, color:"#1E293B", lineHeight:1.1,
            }}>
            {text}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// VIEWPORT HOOK
// ─────────────────────────────────────────────────────────────────────
function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < breakpoint);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [breakpoint]);
  return isMobile;
}

// ─────────────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [phase, setPhase]                 = useState("start");
  const [qIdx, setQIdx]                   = useState(0);
  const [revealed, setRevealed]           = useState(false);
  const [questionTyped, setQuestionTyped] = useState(false);
  const [flipped, setFlipped]             = useState(new Set());
  const [sparkleRank, setSparkleRank]     = useState(null);
  const [haloGreen, setHaloGreen]         = useState(false);
  const [haloRed, setHaloRed]             = useState(false);
  const [input, setInput]                 = useState("");

  // Hint state
  // hintLevels: Map<rank, level> — how deep we've gone into each card's hints (1-5)
  const [hintLevels, setHintLevels]   = useState(new Map());
  const [currentHint, setCurrentHint] = useState(null); // { rank, level, text } | null
  const [hintsUsed, setHintsUsed]     = useState(0);
  const [hintVisible, setHintVisible] = useState(false);

  // Round-robin pointer for the Hint button: which unflipped rank to show NEXT
  const [nextRankPointer, setNextRankPointer] = useState(0); // index into unflipped[]

  const inputRef = useRef(null);
  const sound    = useSound();
  const isMobile = useIsMobile();

  const q          = QUESTIONS[qIdx];
  const allFlipped = q && flipped.size === q.answers.length;

  // Reset on question change
  useEffect(() => {
    setRevealed(false);
    setQuestionTyped(false);
    setFlipped(new Set());
    setSparkleRank(null);
    setInput("");
    setHintLevels(new Map());
    setCurrentHint(null);
    setHintsUsed(0);
    setHintVisible(false);
    setNextRankPointer(0);
  }, [qIdx]);

  // Focus input when revealed
  useEffect(() => {
    if (revealed && inputRef.current) {
      const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 600);
      return () => clearTimeout(t);
    }
  }, [revealed]);

  const handleStart = () => { sound.start(); setPhase("playing"); setQIdx(0); };

  const revealCards = () => {
    if (!revealed && questionTyped) { sound.flip(); setRevealed(true); }
  };

  // Helper: get the next level for a rank (current + 1, capped at 5)
  const nextLevelFor = (rank) => {
    const cur = hintLevels.get(rank) || 0;
    return Math.min(cur + 1, 5);
  };

  // Show a hint for a specific card at a specific level
  const showHintForCard = (target, level) => {
    if (!target || !target.hints || level < 1 || level > 5) return;
    const text = target.hints[level - 1];
    if (!text) return;
    sound.hint();
    setHintLevels((prev) => {
      const m = new Map(prev);
      const cur = m.get(target.rank) || 0;
      if (level > cur) m.set(target.rank, level);
      return m;
    });
    setCurrentHint({ rank: target.rank, level, text });
    setHintVisible(true);
    setHintsUsed((n) => n + 1);
  };

  // HINT BUTTON: round-robin through unflipped cards.
  // Each click moves the pointer to the next unflipped card and shows
  // its NEXT level (incrementing per-card).
  const handleHint = () => {
    if (!revealed || allFlipped) return;
    const unflipped = q.answers.filter((a) => !flipped.has(a.rank));
    if (unflipped.length === 0) return;

    // Wrap pointer if needed
    let p = nextRankPointer;
    if (p >= unflipped.length) p = 0;
    const target = unflipped[p];
    const level = nextLevelFor(target.rank);
    if (level > 5) {
      // already at max for this card — advance pointer and try next
      const nextP = (p + 1) % unflipped.length;
      const next = unflipped[nextP];
      const nextLevel = nextLevelFor(next.rank);
      if (nextLevel <= 5) {
        showHintForCard(next, nextLevel);
        setNextRankPointer((nextP + 1) % unflipped.length);
      }
      return;
    }
    showHintForCard(target, level);
    setNextRankPointer((p + 1) % unflipped.length);
  };

  // SUBMIT: handles right + wrong + already-flipped + auto-hint logic
  const handleSubmit = (e) => {
    e && e.preventDefault();
    if (!input.trim() || !revealed || allFlipped) return;
    const guess = input.trim();
    const idx = matchAnswer(guess, q.answers, new Set([...flipped]));
    if (idx === -1) {
      // WRONG
      sound.wrong();
      setHaloRed(true); setTimeout(() => setHaloRed(false), 800);

      // Auto-hint logic. We pick the highest-rank unflipped card by default.
      // EXCEPT: if a hint is already showing AND the wrong guess is "loosely
      // related" to that hinted card, we escalate that card's level instead.
      const unflipped = q.answers.filter((a) => !flipped.has(a.rank));
      if (unflipped.length > 0) {
        let target = unflipped[0]; // highest rank by default
        let level  = 1;            // default to Hint 1

        if (currentHint && hintVisible) {
          const hintedAns = q.answers.find((a) => a.rank === currentHint.rank);
          if (hintedAns && !flipped.has(hintedAns.rank)) {
            const related = isWrongGuessRelatedToAnswer(
              guess, hintedAns.text, hintedAns.synonyms
            );
            if (related) {
              // Escalate the hinted card
              target = hintedAns;
              level  = Math.min((hintLevels.get(hintedAns.rank) || 0) + 1, 5);
              if (level > (hintLevels.get(hintedAns.rank) || 0)) {
                showHintForCard(target, level);
              } else {
                // already at max — keep current hint visible
              }
              setInput("");
              return;
            }
          }
        }
        // Default path: Hint 1 of highest unflipped rank
        showHintForCard(target, level);
      }
    } else {
      const ans = q.answers[idx];
      if (flipped.has(ans.rank)) {
        setHaloRed(true); setTimeout(() => setHaloRed(false), 400);
      } else {
        sound.correct();
        setFlipped((prev) => new Set([...prev, ans.rank]));
        setSparkleRank(ans.rank); setHaloGreen(true);
        setTimeout(() => setSparkleRank(null), 1100);
        setTimeout(() => setHaloGreen(false), 1100);
        // CORRECT → dismiss any visible hint
        setHintVisible(false);
        // Pull the round-robin pointer back if needed so we don't skip a card
        setNextRankPointer((prev) => Math.max(0, prev - 1));
      }
    }
    setInput("");
  };

  const showAll = () => {
    if (!revealed) setRevealed(true);
    sound.flip();
    setFlipped(new Set(q.answers.map((a) => a.rank)));
    setHintVisible(false);
  };

  const next = () => {
    if (qIdx + 1 >= QUESTIONS.length) { sound.finish(); setPhase("end"); return; }
    sound.flip(); setQIdx((i) => i + 1);
  };

  const restart = () => { setPhase("start"); setQIdx(0); };

  // Hint button is disabled if all cards either flipped OR maxed out at L5
  const allHintsExhausted = q && q.answers.every(
    (a) => flipped.has(a.rank) || (hintLevels.get(a.rank) || 0) >= 5
  );
  const hintBtnDisabled = !revealed || allFlipped || allHintsExhausted;
  const hintLabel = !revealed
    ? "Hint"
    : (allHintsExhausted ? "No more hints" : (hintsUsed === 0 ? "Hint" : "Next Hint"));

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Caveat+Brush&family=Patrick+Hand&family=Kalam:wght@400;700&display=swap" rel="stylesheet" />
      <style>{`
        html, body, #root { margin: 0; padding: 0; height: 100%; overflow: hidden; }
        body { overscroll-behavior: none; }
      `}</style>
      <div className="w-full relative overflow-hidden"
        style={{
          height: "100dvh",
          fontFamily:"'Kalam','Patrick Hand',system-ui,sans-serif",
          color:"#1E293B",
          display: "flex", flexDirection: "column",
        }}>

        <NotebookBg />

        <AnimatePresence>
          {haloGreen && (
            <motion.div key="green" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.25}}
              className="fixed inset-0 pointer-events-none z-40"
              style={{ boxShadow:"inset 0 0 160px 50px rgba(34,197,94,0.55)", background:"rgba(34,197,94,0.05)" }} />
          )}
          {haloRed && (
            <motion.div key="red" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.25}}
              className="fixed inset-0 pointer-events-none z-40"
              style={{ boxShadow:"inset 0 0 160px 50px rgba(239,68,68,0.55)", background:"rgba(239,68,68,0.05)" }} />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">

          {phase === "start" && (
            <motion.section key="start"
              initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,x:-100}} transition={{duration:0.5}}
              className="flex-1 flex flex-col items-center justify-center px-6 text-center relative">

              {[
                { d:"star",   top:"19%", left:"14%", size:isMobile?42:64, rot:-8,  color:"#FBBF24", delay:0.20 },
                { d:"spark",  top:"17%", right:"11%",size:isMobile?44:70, rot:12,  color:"#0EA5E9", delay:0.35 },
                { d:"heart",  bottom:"24%",left:"15%",size:isMobile?38:56,rot:-10, color:"#EF4444", delay:0.50 },
                { d:"swirl",  bottom:"22%",right:"14%",size:isMobile?44:70,rot:8,  color:"#10B981", delay:0.60 },
              ].map((dd, i) => (
                <motion.div key={i}
                  initial={{scale:0, rotate:dd.rot-180}} animate={{scale:1, rotate:dd.rot}}
                  transition={{delay:dd.delay, type:"spring", stiffness:200, damping:14}}
                  className="absolute"
                  style={{ top:dd.top, bottom:dd.bottom, left:dd.left, right:dd.right, width:dd.size, height:dd.size }}>
                  <Doodle name={dd.d} color={dd.color}/>
                </motion.div>
              ))}

              <motion.h1
                initial={{scale:0.6, opacity:0, rotate:-4}} animate={{scale:1, opacity:1, rotate:-2}}
                transition={{duration:0.7, type:"spring", stiffness:180, damping:14}}
                style={{
                  fontFamily:"'Caveat Brush',cursive",
                  fontSize:"clamp(56px,12vw,148px)", lineHeight:0.95,
                  color:"#1E293B", margin:0,
                  textShadow:"5px 5px 0 #FBBF24, 10px 10px 0 rgba(146,64,14,0.18)",
                }}>
                What's the<br/>
                <span style={{color:"#EF4444",display:"inline-block",transform:"rotate(3deg)",
                  textShadow:"5px 5px 0 #FECACA,10px 10px 0 rgba(159,18,57,0.18)"}}>Buzz?</span>
              </motion.h1>

              <motion.svg initial={{pathLength:0,opacity:0}} animate={{pathLength:1,opacity:1}}
                transition={{delay:0.8,duration:1}} viewBox="0 0 400 24"
                style={{width:"min(340px,80vw)", height:24, marginTop:8}}>
                <motion.path d="M 5 12 Q 50 3, 100 14 T 200 11 T 300 14 T 395 9"
                  fill="none" stroke="#0EA5E9" strokeWidth="4.5" strokeLinecap="round"/>
              </motion.svg>

              <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:1.05,duration:0.5}} className="mt-10">
                <StickerButton onClick={handleStart} color="amber" size="lg" tilt={-3}>▶ Start Game</StickerButton>
              </motion.div>
            </motion.section>
          )}

          {phase === "playing" && q && (
            <motion.section key={`q-${qIdx}`}
              initial={{x:300,opacity:0}} animate={{x:0,opacity:1}} exit={{x:-300,opacity:0}}
              transition={{duration:0.5,ease:[0.2,0.8,0.2,1]}}
              className="flex-1 w-full flex flex-col"
              style={{
                padding: isMobile ? "10px 12px" : "16px 24px",
                cursor: !revealed && questionTyped ? "pointer" : "default",
                minHeight: 0,
              }}
              onClick={revealCards}>

              <div className="w-full max-w-5xl mx-auto flex justify-between items-center"
                onClick={(e)=>e.stopPropagation()}
                style={{ flexShrink: 0, marginBottom: isMobile ? 6 : 10 }}>
                <div className="flex items-center gap-2">
                  <StickerButton
                    onClick={handleHint}
                    color="yellow" size="sm" tilt={-3}
                    disabled={hintBtnDisabled}
                    glow={revealed && !allFlipped && hintsUsed === 0 && !allHintsExhausted}>
                    💡 {hintLabel}
                  </StickerButton>
                  {hintsUsed > 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
                      style={{
                        fontFamily: "'Patrick Hand', cursive", fontSize: 14, color: "#854D0E",
                        background: "rgba(254,240,138,0.7)",
                        border: "2px solid #854D0E",
                        borderRadius: 999, padding: "1px 8px",
                      }}>
                      {hintsUsed} used
                    </motion.div>
                  )}
                </div>
                <StickerButton onClick={showAll} color="cream" size="sm" tilt={3}>Show All</StickerButton>
              </div>

              <div className="w-full max-w-5xl mx-auto text-center" style={{ flexShrink: 0 }}>
                <motion.div layout initial={{rotate:-1.5}} animate={{rotate: revealed?-0.7:-1.5}}
                  className="inline-block relative"
                  style={{
                    background:"#FEF9C3", border:"3px solid #1E293B",
                    borderRadius:"8px 12px 8px 14px / 12px 8px 14px 8px",
                    boxShadow:"4px 5px 0 #1E293B, 0 10px 24px -8px rgba(30,41,59,0.30)",
                    transformOrigin:"center top",
                    padding: isMobile
                      ? (revealed ? "10px 18px" : "16px 20px")
                      : (revealed ? "12px 28px" : "20px 36px"),
                    maxWidth: "min(94vw, 900px)",
                  }}>
                  <div className="absolute -top-2.5 left-1/2 opacity-70"
                    style={{
                      width: isMobile?60:84, height: isMobile?16:20,
                      background:"rgba(14,165,233,0.55)",
                      transform:"translateX(-50%) rotate(-3deg)", borderRadius:2
                    }}/>
                  <h2
                    style={{
                      fontFamily:"'Caveat Brush',cursive",
                      fontSize: revealed ? "clamp(18px,2.4vw,30px)" : "clamp(28px,4.8vw,52px)",
                      lineHeight:1.12, color:"#1E293B", fontWeight:400, margin:0,
                    }}>
                    {questionTyped ? q.question : <Typewriter text={q.question} speed={28} onDone={()=>setQuestionTyped(true)}/>}
                  </h2>
                </motion.div>

                {!revealed && questionTyped && (
                  <motion.div initial={{opacity:0,y:8}} animate={{opacity:[0.5,1,0.5],y:0}}
                    transition={{opacity:{duration:1.6,repeat:Infinity},y:{duration:0.4}}}
                    className="mt-6"
                    style={{fontFamily:"'Patrick Hand',cursive",fontSize:isMobile?16:20,color:"#475569"}}>
                    👆 tap anywhere to reveal the board
                  </motion.div>
                )}
              </div>

              <AnimatePresence>
                {revealed && (
                  <motion.div
                    initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}}
                    transition={{duration:0.5,delay:0.1}}
                    onClick={(e)=>e.stopPropagation()}
                    className="w-full max-w-5xl mx-auto"
                    style={{
                      flex: "1 1 auto", minHeight: 0,
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gridTemplateRows: "repeat(4, minmax(0, 1fr))",
                      columnGap: isMobile ? 10 : 32,
                      rowGap: isMobile ? 8 : 14,
                      alignContent: "center",
                      padding: isMobile ? "8px 0" : "12px 0",
                    }}>
                    {q.answers.map((a,i) => (
                      <motion.div key={a.rank}
                        initial={{opacity:0,y:20,scale:0.85}} animate={{opacity:1,y:0,scale:1}}
                        transition={{duration:0.5,delay:i*0.04,type:"spring",stiffness:220,damping:16}}
                        style={{ display: "flex", alignItems: "center" }}>
                        <AnswerCard rank={a.rank} text={a.text}
                          flipped={flipped.has(a.rank)} sparkle={sparkleRank===a.rank}
                          idx={i} isMobile={isMobile}/>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {revealed && (
                <motion.div
                  initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.4,delay:0.2}}
                  onClick={(e)=>e.stopPropagation()}
                  className="w-full max-w-3xl mx-auto"
                  style={{ flexShrink: 0, paddingTop: isMobile ? 4 : 8 }}>
                  <div style={{ marginBottom: hintVisible ? 6 : 0 }}>
                    <HintNote hint={hintVisible ? currentHint : null} />
                  </div>
                  <form onSubmit={handleSubmit} className="flex gap-2 items-center">
                    <div className="flex-1 min-w-0">
                      <input ref={inputRef} type="text" value={input}
                        onChange={(e)=>setInput(e.target.value)}
                        placeholder={allFlipped?"✨ Board cleared!":"type your answer..."}
                        disabled={allFlipped}
                        style={{
                          width:"100%",
                          padding: isMobile ? "10px 16px" : "12px 22px",
                          fontFamily:"'Patrick Hand',cursive",
                          fontSize: isMobile ? 16 : 20,
                          background:"#FFFEF7", border:"3px solid #1E293B",
                          borderRadius:"14px 18px 12px 20px / 18px 12px 20px 14px",
                          boxShadow:"3px 4px 0 #1E293B", outline:"none", color:"#1E293B",
                          transition:"transform 0.15s,background 0.15s,box-shadow 0.15s",
                        }}
                        onFocus={(e)=>{ e.target.style.background="#FEF9C3"; e.target.style.transform="translate(-1px,-1px)"; e.target.style.boxShadow="4px 5px 0 #1E293B"; }}
                        onBlur={(e)=> { e.target.style.background="#FFFEF7"; e.target.style.transform="translate(0,0)";     e.target.style.boxShadow="3px 4px 0 #1E293B"; }}
                      />
                    </div>
                    {!allFlipped
                      ? <StickerButton onClick={handleSubmit} color="green" size={isMobile?"sm":"md"} tilt={2} type="submit">Guess</StickerButton>
                      : <StickerButton onClick={next} color="sky" size={isMobile?"sm":"md"} tilt={-2}>{qIdx+1>=QUESTIONS.length?"Finish ✨":"Next →"}</StickerButton>
                    }
                  </form>
                </motion.div>
              )}
            </motion.section>
          )}

          {phase === "end" && (
            <motion.section key="end"
              initial={{opacity:0,x:200}} animate={{opacity:1,x:0}} exit={{opacity:0}}
              transition={{duration:0.6}}
              className="flex-1 flex flex-col items-center justify-center px-6 text-center relative">

              {["star","spark","heart","swirl","cloud","zigzag"].map((name,i) => (
                <motion.div key={i}
                  initial={{scale:0,rotate:0,opacity:0}} animate={{scale:[0,1.3,1],rotate:360,opacity:1}}
                  transition={{delay:0.2+i*0.1,duration:0.7,type:"spring"}}
                  className="absolute"
                  style={{
                    top:`${12+(i%3)*26}%`,
                    left:`${8+(i*14)%80}%`,
                    width:(isMobile?40:56)+(i%2)*(isMobile?10:16),
                    height:(isMobile?40:56)+(i%2)*(isMobile?10:16),
                  }}>
                  <Doodle name={name} color={["#FBBF24","#0EA5E9","#EF4444","#10B981","#7C3AED","#EC4899"][i]}/>
                </motion.div>
              ))}

              <motion.h2
                initial={{y:30,opacity:0,rotate:-2}} animate={{y:0,opacity:1,rotate:-2}}
                transition={{delay:0.4,duration:0.6,type:"spring"}}
                className="max-w-4xl"
                style={{
                  fontFamily:"'Caveat Brush',cursive",
                  fontSize:"clamp(30px,5.5vw,72px)", lineHeight:1.05, color:"#1E293B",
                  textShadow:"4px 4px 0 #FBBF24, 8px 8px 0 rgba(146,64,14,0.15)",
                  margin:0,
                }}>
                Now do you have a better<br/>understanding about{" "}
                <span style={{color:"#EF4444"}}>what AI is?</span>
              </motion.h2>

              <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.1,duration:0.5}}
                className="mt-6 max-w-xl"
                style={{fontFamily:"'Patrick Hand',cursive",fontSize:isMobile?18:24,color:"#475569",lineHeight:1.3}}>
                You spotted it. You named it. You decided what mattered.<br/>That's the whole point.
              </motion.p>

              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.5,duration:0.5}} className="mt-8">
                <StickerButton onClick={restart} color="amber" size="lg" tilt={-3}>Play Again ↻</StickerButton>
              </motion.div>
            </motion.section>
          )}

        </AnimatePresence>
      </div>
    </>
  );
}
