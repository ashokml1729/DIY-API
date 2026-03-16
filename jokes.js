const jokes = [
  {
    id: 1,
    jokeText: "Why did the bicycle fall over? Because it was two-tired.",
    jokeType: "Puns",
  },
  {
    id: 2,
    jokeText: "I used to hate facial hair, but then it grew on me.",
    jokeType: "Puns",
  },
  {
    id: 3,
    jokeText: "Why do cows wear bells? Because their horns don't work.",
    jokeType: "Puns",
  },
  {
    id: 4,
    jokeText: "What do you call a fish without eyes? A fsh.",
    jokeType: "Wordplay",
  },
  {
    id: 5,
    jokeText: "Why is the ocean so salty? Because the land never waves back.",
    jokeType: "Wordplay",
  },
  {
    id: 6,
    jokeText: "What do you call a bear with no teeth? A gummy bear.",
    jokeType: "Science",
  },
  {
    id: 7,
    jokeText: "Why did the math book look so sad? Because it had too many problems.",
    jokeType: "Puns",
  },
  {
    id: 8,
    jokeText:
      "Why was the equal sign so humble? Because it knew it wasn't less than or greater than anyone.",
    jokeType: "Math",
  },
  {
    id: 9,
    jokeText: "Why did the banana go to the doctor? Because it wasn't peeling well.",
    jokeType: "Food",
  },
  {
    id: 10,
    jokeText: "What do you call cheese that isn't yours? Nacho cheese.",
    jokeType: "Food",
  },
  {
    id: 11,
    jokeText: "Why don't skeletons fight each other? They don't have the guts.",
    jokeType: "Wordplay",
  },
  {
    id: 12,
    jokeText:
      "Why did the tennis ball break up with the racket? Because it felt hit and run.",
    jokeType: "Sports",
  },
  {
    id: 13,
    jokeText: "What do you call a sleeping dinosaur? A dino-snore.",
    jokeType: "Wordplay",
  },
  {
    id: 14,
    jokeText:
      "Why did the lion eat the tightrope walker? He wanted a well-balanced meal.",
    jokeType: "Movies",
  },
  {
    id: 15,
    jokeText:
      "Why can't you trust an atom? Because they make up literally everything.",
    jokeType: "Science",
  },
  {
    id: 16,
    jokeText:
      "What did the janitor say when he jumped out of the closet? Supplies!",
    jokeType: "Puns",
  },
  {
    id: 17,
    jokeText:
      "Why don't scientists trust stairs? Because they're always up to something.",
    jokeType: "Wordplay",
  },
  {
    id: 18,
    jokeText:
      "What do you call a factory that makes okay products? A satisfactory.",
    jokeType: "Wordplay",
  },
  {
    id: 19,
    jokeText: "Why did the sun go to school? To get a little brighter.",
    jokeType: "Science",
  },
  {
    id: 20,
    jokeText:
      "Did you hear about the guy who invented Lifesavers? He made a mint.",
    jokeType: "Puns",
  },
  {
    id: 21,
    jokeText: "Why is six afraid of seven? Because seven eight nine.",
    jokeType: "Math",
  },
  {
    id: 22,
    jokeText: "Why did the coffee file a police report? It got mugged.",
    jokeType: "Food",
  },
  {
    id: 23,
    jokeText: "What do you call a sad cup of tea? Despair-esso.",
    jokeType: "Food",
  },
  {
    id: 24,
    jokeText:
      "Why did the scarecrow get promoted? Because he was outstanding in his field.",
    jokeType: "Wordplay",
  },
  {
    id: 25,
    jokeText:
      "Why did the basketball player bring a bib? Because he kept dribbling.",
    jokeType: "Sports",
  },
  {
    id: 26,
    jokeText:
      "What did one wall say to the other wall? I'll meet you at the corner.",
    jokeType: "Wordplay",
  },
  {
    id: 27,
    jokeText:
      "Why did the Hulk get good grades? Because he did a lot of green work.",
    jokeType: "Movies",
  },
  {
    id: 28,
    jokeText: "What do you call a lazy kangaroo? A pouch potato.",
    jokeType: "Science",
  },
  {
    id: 29,
    jokeText:
      "Why did the invisible man turn down the job? He couldn't see himself doing it.",
    jokeType: "Puns",
  },
  {
    id: 30,
    jokeText:
      "What do you call a boomerang that won't come back? A stick.",
    jokeType: "Wordplay",
  },
  {
    id: 31,
    jokeText:
      "Why did the burglar take a shower? He wanted to make a clean getaway.",
    jokeType: "Wordplay",
  },
  {
    id: 32,
    jokeText: "What do you call a sleeping T-Rex? Dino-snore.",
    jokeType: "Science",
  },
  {
    id: 33,
    jokeText:
      "Why did the golfer wear two pairs of socks? In case he got a hole in one.",
    jokeType: "Puns",
  },
  {
    id: 34,
    jokeText:
      "Why was the geometry teacher always calm? Because she knew all the angles.",
    jokeType: "Math",
  },
  {
    id: 35,
    jokeText: "What do you call a fake noodle? An impasta.",
    jokeType: "Food",
  },
  {
    id: 36,
    jokeText:
      "Why did the grape stop in the middle of the road? Because it ran out of juice.",
    jokeType: "Food",
  },
  {
    id: 37,
    jokeText:
      "What do you call a snowman with a six-pack? An abdominal snowman.",
    jokeType: "Wordplay",
  },
  {
    id: 38,
    jokeText:
      "Why did the soccer player bring string to the game? To tie the score.",
    jokeType: "Sports",
  },
  {
    id: 39,
    jokeText:
      "Why did the ghost join the cheerleading squad? For the team spirit.",
    jokeType: "Wordplay",
  },
  {
    id: 40,
    jokeText:
      "Why did Batman skip dinner? Because he wanted to fight on an empty stomach.",
    jokeType: "Movies",
  },
  {
    id: 41,
    jokeText: "How does the moon cut his hair? Eclipse it.",
    jokeType: "Science",
  },
  {
    id: 42,
    jokeText:
      "Why do bees have sticky hair? Because they use honeycombs.",
    jokeType: "Puns",
  },
  {
    id: 43,
    jokeText: "What do you call a pony with a cough? A little hoarse.",
    jokeType: "Wordplay",
  },
  {
    id: 44,
    jokeText:
      "Why did the stadium get hot after the game? All the fans left.",
    jokeType: "Wordplay",
  },
  {
    id: 45,
    jokeText: "What did Mars say to Saturn? Give me a ring sometime.",
    jokeType: "Science",
  },
  {
    id: 46,
    jokeText:
      "Why did the nurse carry a red pen? In case she needed to draw blood.",
    jokeType: "Puns",
  },
  {
    id: 47,
    jokeText:
      "Why was the math teacher suspicious of prime numbers? They couldn't be divided.",
    jokeType: "Math",
  },
  {
    id: 48,
    jokeText: "What do you call a stolen yam? A hot potato.",
    jokeType: "Food",
  },
  {
    id: 49,
    jokeText: "Why did the melon go to the wedding? Because it cantaloupe.",
    jokeType: "Food",
  },
  {
    id: 50,
    jokeText: "What do you call an alligator in a vest? An investigator.",
    jokeType: "Wordplay",
  },
  {
    id: 51,
    jokeText:
      "Why did the swimmer bring a ruler to the pool? To measure the deep end.",
    jokeType: "Sports",
  },
  {
    id: 52,
    jokeText:
      "Why are elevator jokes so classic? They work on many levels.",
    jokeType: "Wordplay",
  },
  {
    id: 53,
    jokeText: "Why did Spider-Man get a computer? To check the web.",
    jokeType: "Movies",
  },
  {
    id: 54,
    jokeText: "What do you call a cold dog? A chili dog.",
    jokeType: "Science",
  },
  {
    id: 55,
    jokeText: "Why did the picture go to jail? Because it was framed.",
    jokeType: "Puns",
  },
  {
    id: 56,
    jokeText: "What do you call a pig that does karate? A pork chop.",
    jokeType: "Wordplay",
  },
  {
    id: 57,
    jokeText:
      "Why did the calendar go to therapy? It had too many dates.",
    jokeType: "Wordplay",
  },
  {
    id: 58,
    jokeText: "What do planets read? Comet books.",
    jokeType: "Science",
  },
  {
    id: 59,
    jokeText:
      "Why did the music teacher need a ladder? To reach the high notes.",
    jokeType: "Puns",
  },
  {
    id: 60,
    jokeText:
      "Why did the obtuse angle feel so bad? Because it was never right.",
    jokeType: "Math",
  },
  {
    id: 61,
    jokeText: "What did the plate say to the bowl? Dinner's on me.",
    jokeType: "Food",
  },
  {
    id: 62,
    jokeText: "Why did the lettuce win the race? Because it was ahead.",
    jokeType: "Food",
  },
  {
    id: 63,
    jokeText:
      "Why don't robots have brothers? Because they all have trans-sisters.",
    jokeType: "Wordplay",
  },
  {
    id: 64,
    jokeText:
      "Why did the boxer bring a pencil to the ring? To draw his opponent.",
    jokeType: "Sports",
  },
  {
    id: 65,
    jokeText:
      "Why are ghosts terrible liars? You can see right through them.",
    jokeType: "Wordplay",
  },
  {
    id: 66,
    jokeText:
      "Why did Thor lose his lightning bolt? He forgot where he struck it.",
    jokeType: "Movies",
  },
  {
    id: 67,
    jokeText:
      "Why did the comet break up with the asteroid? It needed space.",
    jokeType: "Science",
  },
  {
    id: 68,
    jokeText:
      "Why did the comedian go to the doctor? Because his puns were getting old.",
    jokeType: "Puns",
  },
  {
    id: 69,
    jokeText:
      "What do you call a number that can't sit still? A roamin' numeral.",
    jokeType: "Wordplay",
  },
  {
    id: 70,
    jokeText:
      "What did the ocean say to the beach? Nothing, it just waved.",
    jokeType: "Wordplay",
  },
  {
    id: 71,
    jokeText:
      "Why did the black hole go to school? To swallow some knowledge.",
    jokeType: "Science",
  },
  {
    id: 72,
    jokeText:
      "Why did the dad joke writer get an award? Because he was outstanding in his field.",
    jokeType: "Puns",
  },
  {
    id: 73,
    jokeText:
      "Why was the statistics book so popular? Because it had all the right figures.",
    jokeType: "Math",
  },
  {
    id: 74,
    jokeText: "What do you call a burger that tells jokes? A funny patty.",
    jokeType: "Food",
  },
  {
    id: 75,
    jokeText:
      "Why did the cookie go to the hospital? Because it felt crummy.",
    jokeType: "Food",
  },
  {
    id: 76,
    jokeText:
      "Why did the scarecrow win the Nobel Prize? Because he was out standing in his field.",
    jokeType: "Wordplay",
  },
  {
    id: 77,
    jokeText:
      "Why did the cyclist carry a spare tire? Because life has its ups and downs.",
    jokeType: "Sports",
  },
  {
    id: 78,
    jokeText:
      "What do you call a group of crows? Murder, but we prefer the term 'a flock of opportunity'.",
    jokeType: "Wordplay",
  },
  {
    id: 79,
    jokeText:
      "Why did Yoda get a bank account? To save for a Jedi rainy day.",
    jokeType: "Movies",
  },
  {
    id: 80,
    jokeText:
      "Why did the biologist break up with the physicist? There was no chemistry.",
    jokeType: "Science",
  },
  {
    id: 81,
    jokeText:
      "Why did the belt get arrested? For holding up a pair of pants.",
    jokeType: "Puns",
  },
  {
    id: 82,
    jokeText:
      "What do you call a dinosaur that crashes their car? Tyrannosaurus wrecks.",
    jokeType: "Wordplay",
  },
  {
    id: 83,
    jokeText:
      "Why did the clock get kicked out of class? Because it tocked too much.",
    jokeType: "Wordplay",
  },
  {
    id: 84,
    jokeText:
      "What did one DNA strand say to the other? Do these genes make me look fat?",
    jokeType: "Science",
  },
  {
    id: 85,
    jokeText:
      "Why did the rubber band factory close? It couldn't handle the tension.",
    jokeType: "Puns",
  },
  {
    id: 86,
    jokeText:
      "Why did the math student eat his homework? Because the teacher told him it was a piece of cake.",
    jokeType: "Math",
  },
  {
    id: 87,
    jokeText: "Why did the sushi chef quit? Because he ran out of rolls.",
    jokeType: "Food",
  },
  {
    id: 88,
    jokeText: "What do you call a crying cheese? A bawl of mozzarella.",
    jokeType: "Food",
  },
  {
    id: 89,
    jokeText:
      "Why did the snowman call his dog Frost? Because Frost bites.",
    jokeType: "Wordplay",
  },
  {
    id: 90,
    jokeText: "Why did the referee carry a pencil? To draw fouls.",
    jokeType: "Sports",
  },
  {
    id: 91,
    jokeText: "What do you call a vampire with no arms? Count Nohands.",
    jokeType: "Wordplay",
  },
  {
    id: 92,
    jokeText:
      "Why did Iron Man delete his Spotify? Because he kept skipping to the next track.",
    jokeType: "Movies",
  },
  {
    id: 93,
    jokeText:
      "Why did the electron feel lonely? Because it had a negative charge.",
    jokeType: "Science",
  },
  {
    id: 94,
    jokeText:
      "Why did the optician become a comedian? Because he had great vision for jokes.",
    jokeType: "Puns",
  },
  {
    id: 95,
    jokeText:
      "What do you call a number afraid of everything? A square root.",
    jokeType: "Wordplay",
  },
  {
    id: 96,
    jokeText:
      "Why did the potato go to therapy? Because it had too many eyes and couldn't look away.",
    jokeType: "Wordplay",
  },
  {
    id: 97,
    jokeText:
      "Why did the astronaut break up with the moon? Because the moon had too many phases.",
    jokeType: "Science",
  },
  {
    id: 98,
    jokeText:
      "Why did the comedian fail at gardening? Because his jokes were too corny.",
    jokeType: "Puns",
  },
  {
    id: 99,
    jokeText:
      "Parallel lines have so much in common. It's a shame they'll never meet.",
    jokeType: "Math",
  },
  {
    id: 100,
    jokeText:
      "Why did the bread roll go to therapy? Because it had too many knead issues.",
    jokeType: "Food",
  },
];

export default jokes;