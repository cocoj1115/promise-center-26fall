// All toolkit content lives here. Edit text, add tools, change order: the site rebuilds from this file.
// Never write a child's name. Use "a 9-year-old", "one boy", etc.

export const SLIDES = {
  1: '1W-x5-7Cf0v347rXQwsBTHrZvdeWajtwFpvLQ7Ige26g',
  2: '1Ozs2c7xC59pb0Fym1SXrE8TghGDcY71shLZMPpG7tBM',
  3: '1aLVwWE7_73aFwehHh61h7BJG_r5QX_N6ICyds-5RX_E',
  4: '1JJpv8n3FtjRdUbFLMDYmU_oPpt1E9rjz-icngYOoOE4',
  5: '1c7HJEptjwSeTxCGF2kn7ePEq7AF3qFbKosJMj9Zm_wc',
  6: '1HMMEpyY5ccKn1iU5844299oHtVfL5llGFDJvp3yQMgg',
  7: '1wpZFXc65ZIQaMl7UZLWgCbgdiWQ-fLphoeC6-NTuR_I',
};

export const ROUTINES = [
  'Teachers vs. Students points',
  'Think Time signal',
  'Project map opener',
  'Thumbs check to close',
];

export const ZONES = [
  { num: 1, slug: 'listen', name: 'Listen', blurb: 'Find a real need by asking and watching.', map: [160, 110] },
  { num: 2, slug: 'explore', name: 'Explore', blurb: 'Try tools hands-on before choosing one.', map: [430, 160] },
  { num: 3, slug: 'ideate', name: 'Ideate', blurb: 'Narrow to one cause and sketch ways to help.', map: [700, 100] },
  { num: 4, slug: 'prototype', name: 'Prototype', blurb: 'Try the idea cheaply before building it.', map: [690, 300] },
  { num: 5, slug: 'build', name: 'Build', blurb: 'Make the real thing.', map: [420, 400] },
  { num: 6, slug: 'test', name: 'Test + Improve', blurb: 'Let someone else use it, then change one thing.', map: [175, 335] },
  { num: 7, slug: 'share', name: 'Share', blurb: 'Show the work to a real audience.', map: [160, 465] },
];

export const TOOLS = [
  // ---------- Zone 1: Listen ----------
  {
    slug: 'common-ground-game', slide: { week: 1, page: 25, id: 'h3198b31fa6dc772b_28_4' }, zone: 1, name: 'Common Ground Game', session: 1, time: '10–15 min', group: 'Whole group',
    what: 'Students take turns: “My name is __ and I __.” Anyone with a match calls “Connection!” The class aims for 10.',
    intro: 'A first-day warm-up that gets students talking to each other.',
    downloads: [{ label: 'Download the four-square sheet (PDF)', file: 'all-about-me-four-square.pdf' }],
    materials: ['An “All About Me” four-square sheet per student', 'Pencils or markers', 'A visible counter or timer (we used classroomscreen.com)'],
    steps: [
      ['Warm up on paper', 'Each student fills the four squares (name, favorite food, favorite game, sport or hobby, and a technology they like) by writing or drawing. Give them three minutes.'],
      ['Take turns sharing', 'Each student says: “My name is ____, and I ____.”'],
      ['Call connections', 'Same or similar answer? Raise a hand and say “Connection!” for one point. No match? Ask one follow-up question, which also earns a point.'],
      ['Chase a class goal', 'Aim for 10 connections and keep the count where everyone can see it.'],
    ],
    note: { label: 'From our session', text: 'Students quickly found connections in food and sports. This was one of the most engaged moments of the first day.' },
  },
  {
    slug: 'light-up-name-tag', slide: { week: 1, page: 27, id: 'h3198b31fa6dc772b_28_13' }, zone: 1, name: 'Light-up name tag', tutorial: { label: 'See the step-by-step tutorial', url: 'https://www.makerspaces.com/vsc/' }, session: 1, time: '25 min', group: 'Each student',
    what: 'Each student lights an LED with a coin battery on their own name tag.',
    intro: 'Opens up what “technology” means. Students make something they can hold and wear in one sitting, and learn the three parts of a circuit.',
    materials: ['Card stock and markers', 'One LED per student', 'One coin cell battery per student', 'Conductive tape or foil', 'Clear tape'],
    steps: [
      ['Watch how electricity works', 'Show this short video on batteries, conductors and LEDs, then let students try the virtual circuit below.', [
        { type: 'youtube', id: '1Cq4v1ZXeRs', title: 'How electricity works (video)' },
        { type: 'iframe', url: 'https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_en.html', title: 'Circuit Construction Kit (PhET)', source: 'PhET' },
      ]],
      ['Name the parts', 'Battery, conductor, LED: ask students what each one does.'],
      ['Build the tag', 'Students decorate their name, then connect the LED legs to both sides of the battery and tape it in place.'],
      ['Check what they learned', 'Next session, ask: What must touch? What happens if there is a gap?'],
    ],
    note: { label: 'What went awry', text: 'We had not sorted the materials ahead of time, so setup ate into making time.', next: 'Pre-pack one small kit per student before class.' },
  },
  {
    slug: 'ask-listen-look-find', slide: { week: 2, page: 16, id: 'w2_s14_ask_listen' }, zone: 1, name: 'Ask, listen, look, find', session: 2, time: '40 min', group: 'Pairs, then teams of 3–4',
    what: 'A four-step routine, four follow-up questions and an “I heard you say…” frame.',
    intro: 'A routine for understanding a person before jumping to a fix: ask, listen, look, find. Students practice it in class, then take it into the building, listen to a staff member and write what they find on one evidence card.',
    evidenceCard: true,
    why: [
      ['Big ideas hide real needs.', 'Students’ first ideas might be big. “A robot to help people” could mean **a hundred things**. We can help turn their ideas into actionable solutions by asking things like **when it happens, what the person does now, and why it matters to them**.'],
      ['It slows down the rush to build.', 'Students this age want to jump straight to the robot. “No solutions yet” gives them permission to **stay curious about the person first**, which is the heart of human-centered design.'],
      ['Listening becomes something you can see.', '“I heard you say… Did we understand correctly?” asks students to **repeat the details back and check**, instead of just waiting for their turn to talk.'],
    ],
    materials: ['The four questions on a slide or card', 'One printed evidence card per team', 'Pencils', 'One iPad per team, for photos', 'A visible 10-minute timer'],
    steps: [
      { part: 'Part 1 · Practice in class (15 min)' },
      ['Introduce the routine', 'ASK a question, LISTEN to remember, LOOK to notice, FIND a possible need. Say it out loud: no solutions yet.'],
      ['Model it', 'Use a real idea, such as “I want a robot to call my internet company for me.” Teachers ask; students watch first.'],
      ['Students pick one question', 'When would you use this? What would it help you do? What do you do now without it? What makes this important to you?'],
      ['Close the loop', 'The asker says: “I heard you say ____. Did we understand correctly?” The other person says yes or helps fix it.'],
      { part: 'Part 2 · Detective mission (25 min)' },
      ['Show the evidence card', 'Each box is one step of the routine: WE HEARD comes from asking and listening, WE SAW from looking, WE THINK is the need we find.'],
      ['Give out roles before teams leave', 'Photographer (up to 3 photos), Observer, Question Asker, Reporter and timekeeper. With three students, combine the Asker and Reporter. Don’t negotiate roles on the spot.'],
      ['Ask and listen', 'The Question Asker asks one staff member: “What is one small thing here you have to remind, check, find, move or fix again and again?” Then: “What do you do now?” The team writes WE HEARD in the person’s own words.'],
      ['Look', 'Go to where that moment happens and watch it. Photos of objects or spaces only, never faces. This goes in WE SAW. Allow about 10 minutes for asking, listening and looking.'],
      ['Find, and keep listening', 'Back together, fill WE THINK: “Someone may need a way to ____.” Keep the word may: it is a guess until we check. Then write one question to ask the person next time.'],
      ['Share in one minute per team', 'Show one photo, say what you heard, say what you saw, explain what might need to be better. Evidence first: no solution ideas yet.'],
    ],
    lookFor: ['Wait', 'Search', 'Remember', 'Repeat', 'Carry', 'Clean', 'Ask for help', 'Move around'],
    note: { label: 'What went awry', text: 'Students needed an adult prompt for almost every step and rarely asked follow-up questions on their own.', next: 'Rehearse one question and one follow-up per pair before they try it for real.' },
  },



  // ---------- Zone 2: Explore ----------
  {
    slug: 'need-or-want', slide: { week: 3, page: 8, id: 'survey_ideas' }, zone: 2, name: 'Need or want?', session: 3, time: '10 min', group: 'Whole group',
    what: 'Sort statements into needs and wants, then turn a want (“a robot guide”) into the need behind it.',
    intro: 'Students love to suggest the coolest thing they can imagine. This sort helps them find the real need hiding underneath.',
    materials: ['Statement cards or a slide with the statements'],
    steps: [
      ['Read the statements', 'For example: “Students can get help quickly when they feel sick.” “A robot dances in the lobby because robots are my favorite.” “Visitors can find the right room without getting lost.”'],
      ['Vote: need or want?', 'Students decide together and say why.'],
      ['Turn a want into a need', 'Take “a robot guide” and ask why: Who needs help? What is hard? What should improve? The need: people need help finding the right room.'],
      ['Name the habit', 'Good designers start with people. Listen first, design technology later.'],
    ],
    note: { label: 'What went awry', text: 'Students competed to answer first and argued about whose answer was right. Some raised hands before they had thought.', next: 'Use Think Time: ask, ten quiet seconds with hands down, tell a partner, then call on someone.' },
  },
  {
    slug: 'one-problem-three-ideas', slide: { week: 3, page: 12, id: 'pc3_compare_before' }, zone: 2, name: 'One problem, three ideas', session: 3, time: '10 min', group: 'Whole group',
    what: 'Compare a $5 reminder sign, a $30 timer light and a $600 robot for the same problem.',
    intro: 'Shows that more technology is not always a better answer. Students weigh cost, time and difficulty against the same everyday problem.',
    materials: ['A slide or three cards with the ideas and their costs'],
    steps: [
      ['Pose the problem', '“We sometimes forget to clean up after an activity.”'],
      ['Show three ideas', 'A reminder picture (about $5, 15–30 minutes, easy). A timed reminder light (about $30, 1–2 hours). A cleanup robot (about $600, 40+ hours, hard).'],
      ['Ask the key question', 'Would a simple reminder be enough? Why or why not?'],
      ['Come back to it', 'After the tech playground, ask how each tool could help with the same problem.'],
    ],
  },
  {
    slug: 'tech-playground', slide: { week: 3, page: 13, id: 'survey_experience' }, zone: 2, name: 'Tech playground', session: '3–4', time: '30–40 min', group: 'Pairs',
    what: 'Students try QR codes, AI and code at four short stations. This activity builds a basic awareness of the technology options available to them. After each station, students talk about how that tool could help with the cleanup problem from One problem, three ideas.',
    intro: 'Students can only choose among tools they have actually used. Four short, free stations give them a feel for QR codes, AI and code.',
    why: [
      ['Show students their options', 'Most students know phones and video games. The stations show them three more kinds of technology they can build with: QR codes, AI and code.'],
      ['Give each tool a job', 'A QR code **opens information**. AI **recognizes things**. Code **controls steps**. Students leave with one plain sentence for each tool.'],
      ['Learn that AI is not perfect', 'Students who have never used AI imagine it can do anything. A few rounds of Quick, Draw! show them that AI guesses, and sometimes it guesses wrong.'],
    ],
    materials: ['2 laptops and 2 iPads for about 5 students', 'Printed QR clue cards', 'quickdraw.withgoogle.com', 'Code.org AI for Oceans', 'blockly.games/maze'],
    steps: [
      ['QR treasure hunt', 'Students scan clues to find a secret word. Ask: what information did the QR code open?', [
        { type: 'link', url: 'https://docs.google.com/presentation/d/1aLVwWE7_73aFwehHh61h7BJG_r5QX_N6ICyds-5RX_E/edit#slide=id.w2_s18_detectives', img: 'stations/qr-treasure-hunt.jpg', title: 'Week 3, slide 14', source: 'Google Slides' },
      ]],
      ['Quick, Draw!', 'Students take turns drawing and watch the AI guess. Ask: what did it recognize?', [
        { type: 'link', url: 'https://quickdraw.withgoogle.com/', img: 'stations/quick-draw.jpg', title: 'Quick, Draw!', source: 'Google' },
      ]],
      ['AI for Oceans', 'Students label pictures “fish” or “not fish”, then watch the AI sort new ones. Point out that training does not make it always right.', [
        { type: 'link', url: 'https://code.org/oceans', img: 'stations/ai-for-oceans.jpg', title: 'AI for Oceans', source: 'Code.org' },
      ]],
      ['Blockly Maze', 'One driver at the keyboard, one navigator giving directions. Swap every three minutes.', [
        { type: 'iframe', url: 'https://blockly.games/maze?lang=en', title: 'Blockly Maze', source: 'Blockly Games' },
      ]],
      ['Connect back', 'After each station: how could this help with our problem, and what would it still need?'],
    ],
    note: { label: 'What went awry', text: 'Quick, Draw! kept misreading one boy’s drawings; he got upset and stopped. Others called the AI “stupid”.', next: 'Turn it into a question: what did the AI misunderstand? Did we explain it clearly, or did it read it wrong?' },
  },
  {
    slug: 'toolbox-cards', slide: { week: 4, page: 12, id: 'h44dd4398d5987e0a_0_46' }, zone: 2, name: 'Toolbox cards', session: 4, time: '15 min', group: 'Teams',
    what: 'One card per technology: what it can do, what it can’t, how hard and how costly.',
    intro: 'A simple card for each tool students have tried, so they can compare and rank them before choosing what to build.',
    materials: ['One printed card per technology: circuit, QR code, code with a robot, AI system'],
    steps: [
      ['Hand out the cards', 'One per tool students have used, with “It can” and “It can’t” filled in together.'],
      ['Show one finished example', 'Circuit: lights up when the loop is closed; can’t work without power; hard ★; about $5.'],
      ['Teams rank the rest', 'How hard is each tool to make? How much does it cost?'],
      ['Talk about disagreements', 'Students may rank differently from you, often for good reasons.'],
    ],
    note: { label: 'From our session', text: 'A 13-year-old argued that a QR code could be expensive, because you need a website and a device to scan it. He was right, and it led to a good talk about cheaper ways to use QR codes.' },
  },

  // ---------- Zone 3: Ideate ----------
  {
    slug: 'stuck-kid-case-cards', slide: { week: 4, page: 16, id: 's4_reasons' }, zone: 3, name: 'Stuck-student case cards', session: 4, time: '10 min', group: 'Whole group',
    what: 'Five students stuck on homework for different reasons. Groups sort out why each one is stuck.',
    intro: 'Narrows a big need (“students need help with math”) down to one cause the group can actually design for.',
    materials: ['Five case cards or a slide'],
    steps: [
      ['Recall what you heard', 'From the staff interviews: peers at the center need help with math.'],
      ['Meet five students', 'Sam: “I learned 7 × 8 before, but now I forgot.” Maya: “What does remainder mean?” Leo: “This question is so long.” Jada: “Every adult is busy.” Tom: “It’s so noisy.”'],
      ['Ask why', 'Why is ___ stuck? What makes you say that?'],
      ['Group the reasons', 'Doesn’t know or forgot a math idea; can’t understand the question; no one to help; hard to focus. Pick one to design for.'],
    ],
  },
  {
    slug: 'sams-storyboard', slide: { week: 4, page: 19, id: 's4_story' }, zone: 3, name: 'Sam’s storyboard', session: '4–5', time: '15 min', group: 'Each student',
    what: 'Students draw the missing frame: what could help Sam remember 7 × 8 when every adult is busy?',
    intro: 'Drawing is easier than writing, and a story keeps the problem concrete. Every student gets a voice, whatever their reading level.',
    downloads: [{ label: 'Download the storyboard sheet (PDF)', file: 'sams-storyboard-sheet.pdf' }],
    materials: ['A printed storyboard with the third frame blank, one per student', 'Pencils', 'Two sticker dots per student'],
    steps: [
      ['Set the scene', 'Homework time. Sam is stuck on 7 × 8. “I learned this before, but I forgot!” Everyone is busy.'],
      ['Draw the missing frame', 'What could help Sam learn or remember it? Students can draw it or tell a partner.'],
      ['Show the ending', '“7 × 8 = 56! And I can do 7 × 9 too!” Sam solves the next one by himself.'],
      ['Set up a gallery', 'Students lay their storyboards on the tables, spaced apart so everyone can walk around them.'],
      ['Run a gallery walk', 'Each student gets two sticker dots. Students walk around, look at every drawing, and put their dots on the ideas that would really help Sam.', [
        { type: 'image', img: 'stations/gallery-walk.jpg', title: 'How to run a gallery walk', source: 'Mud and Ink Teaching' },
      ]],
      ['Talk about the top ideas', 'Point to the drawings with the most dots. Each artist explains their idea in one or two sentences. Then move to the Budget and time check.'],
    ],
    note: { label: 'From our session', text: 'Ideas went everywhere: use an iPad, train an AI, search Google, or just teach Sam directly. Students brought up budget and resources themselves when we asked which ideas we could actually build.' },
  },
  {
    slug: 'budget-and-time-check', slide: { week: 4, page: 21, id: 'h44dd4398d5987e0a_0_78' }, zone: 3, name: 'Budget and time check', session: 5, time: '10 min', group: 'Whole group',
    what: 'Hold every idea up to the real limits: about $50, three hours and the materials on hand.',
    intro: 'Students suggest what they already know. This step widens the options with one buildable idea they have not seen, and still leaves the real choices to them.',
    materials: ['A slide with the limits and four options'],
    steps: [
      ['Put the limits on screen', 'Need: help students learn math. Budget: about $50. Time: 3–4 classes. Materials: what the center already has.'],
      ['Check the drawings', 'Which parts of your ideas fit our time and money?'],
      ['Compare four options', 'Light-up math board (★★, 1–3 hours, $5–10 a board). QR math hints (★, 1–2 hours, under $1 a card plus a device). Math robot (★★★, 40+ hours, about $430). AI hint helper (★★★, 40+ hours).'],
      ['Show one buildable option', 'Demo a finished light-up quiz board, then let students choose the math and design their own.'],
    ],
  },

  // ---------- Zone 4: Prototype ----------
  {
    slug: 'paper-match-cards', slide: { week: 5, page: 13, id: 's5_teams' }, zone: 4, name: 'Paper match cards', session: 5, time: '15 min', group: 'Two teams',
    what: 'Sort, match and explain question–answer pairs on paper before any wiring.',
    intro: 'The cheapest prototype: students test their math content on paper so mistakes cost minutes, not materials.',
    materials: ['Four printed card pairs per team', 'An anchor chart for each math topic'],
    steps: [
      ['Split into two teams', 'Team A, operations: (2 + 3) × 5 matches (2 × 5) + (3 × 5). Team B, geometry: 3 rows of 5 squares matches 3 × 5 square units.'],
      ['Sort', 'Questions on the left, answers on the right.'],
      ['Match', 'Match all four pairs with a partner, checking the anchor chart.'],
      ['Explain', 'Each pair says: “These match because ___.”'],
    ],
    note: { label: 'What went awry', text: 'One team copied the example and finished very fast. In the other, one boy wanted his own design, which took a lot of time and attention.', next: 'Let students go their own way, with a time limit and a short checklist of what the board needs.' },
  },
  {
    slug: 'tell-the-ai-prompts', slide: { week: 5, page: 21, id: 's5_ai' }, zone: 4, name: 'Tell-the-AI prompts', session: '5–6', time: '15 min', group: 'Teams',
    what: 'Sentence frames for describing a board to an AI tool, then checking one match and one mismatch.',
    intro: 'Students turn their paper board into a playable digital version by telling an AI coding tool what they want, then checking whether it did it right.',
    materials: ['A laptop with an AI coding tool', 'Photos of the front and back of the paper board', 'A backup board in case the AI is slow'],
    steps: [
      ['Take two photos', 'The front (questions and touch points) and the back (the circuit map).'],
      ['Say it to the AI', '“Call our board ___.” “Arrange the cards like this.” “Light up only when ___.”'],
      ['Check the board', 'Try a match and a mismatch. When should the light turn on? Compare the screen with your drawing.', [
        { type: 'image', img: 'stations/kids-ai-board.jpg', title: 'Students’ area and perimeter board, built with an AI coding tool', credit: 'From Session 6' },
      ]],
      ['Have a backup', 'If the AI takes more than about three minutes, switch to the backup board and keep going.'],
    ],
    note: { label: 'From our session', text: 'The AI flagged a mismatch in one board’s math. Talking it through, we found the boy who wrote it had never learned the distributive property, so we worked through examples together and the team fixed the board.' },
  },
  {
    slug: 'circuit-map', slide: { week: 6, page: 8, id: 's6_phet' }, zone: 4, name: 'Circuit map', session: 6, time: '20 min', group: 'Teams',
    what: 'A drawing of the back of the board: which contacts connect to each LED.',
    intro: 'Before any wiring, students plan every connection on paper. A matching pair closes the loop; a mismatch leaves a gap.',
    materials: ['Paper and colored pencils', 'PhET Circuit Construction Kit (free, in a browser)'],
    steps: [
      ['Predict', 'In PhET, build an open and a closed circuit. Will the bulb light? Find the battery’s + and − ends.'],
      ['Split each pair', 'One side of every correct match is positive (+), the other negative (−).'],
      ['Draw the back', 'Show every matching pair and the battery, as seen from behind the board.'],
      ['Trace one loop', 'Give each pair its own color and trace one full loop with a finger.'],
    ],
  },

  // ---------- Zone 5: Build ----------
  {
    slug: 'light-up-quiz-board', slide: { week: 6, page: 5, id: 'mit_page_5' }, zone: 5, name: 'Light-up quiz board', session: '6–7', time: '2–3 sessions', group: 'Teams',
    what: 'Six steps from sketch to working board. Adapted from the MIT Edgerton Center K-12 Maker Lab.',
    intro: 'Students build a board where touching a question and its correct answer lights an LED. No soldering. Adapted from the MIT Edgerton Center K-12 Maker Lab’s LED quiz board project.',
    materials: ['Thick cardboard or foam board', 'Paper fasteners', 'LEDs', '3V coin cell batteries', 'Stranded wire, red and black', 'Wire nuts', 'Paper clips and craft sticks', 'Clear tape', 'A push pin'],
    steps: [
      ['Sketch a design', 'Choose the content and plan where the LEDs and paper fasteners go.'],
      ['Plan the circuitry', 'Draw the circuit map for the back of the board.'],
      ['Illustrate the front', 'Add graphics and decoration.'],
      ['Check and install the parts', 'The longer LED leg is positive. Poke holes with a push pin and insert the LEDs and fasteners.'],
      ['Wire the circuits', 'Red wire for +, black for −. Strip about ¾ inch, wrap around the fastener, and join to the LED with a wire nut.'],
      ['Make the styluses', 'Loop a wire through a paper clip, tape it to a craft stick, and tape the other ends to the battery.'],
    ],
    credit: { text: 'MIT Edgerton Center K-12 Maker Lab: LED Quiz Boards', url: 'https://k12maker.mit.edu/project/led-quiz-boards' },
    note: { label: 'What went awry', text: 'In the first build session, one group split into individual designs and some students drew the wires on the front. In the second, we printed the questions ahead of time, and students happily cut, ordered and glued them, then poked holes and placed the LEDs. But wiring was far slower than we planned: stripping wire and twisting wire nuts was hard even for us, and each board ended with about one of four pairs wired.', next: 'Do the hard hand work before class: put a red and a black wire on each LED. Students decide where each LED goes, wrap red around the question fastener and black around the answer, and test each pair with the stylus right away.' },
  },

  // ---------- Zone 6: Test + Improve ----------
  {
    slug: 'swap-test', slide: { week: 6, page: 14, id: 's6_test' }, zone: 6, name: 'Swap test', session: 'Planned for the showcase', time: '20 min', group: 'Two teams',
    what: 'Teams play each other’s boards and explain each match. Designers pick one thing to change.',
    intro: 'Someone else using your work shows what you missed. Explaining to a peer shows what you understood.',
    materials: ['Each team’s board', 'The “Save what you found” sheet'],
    steps: [
      ['Predict, then play', 'Players try one match and one mismatch on the other team’s board.'],
      ['Ask the player', '“How did you know these go together?”'],
      ['Trace the back', 'Designers flip the board and trace where the path connects or stops.'],
      ['Change one thing', 'Keep or change one thing, then test again.'],
    ],
    note: { label: 'Not done yet', text: 'We planned this from Session 5 on, and it kept getting pushed back because building took longer than expected. No one outside a team has tested a board yet. At the showcase, families will play the boards while one adult writes down where people get stuck and what they say.' },
  },
  {
    slug: 'save-what-you-found', slide: { week: 5, page: 23, id: 's5_capture' }, zone: 6, name: 'Save what you found', session: 'Planned for the showcase', time: '5 min', group: 'Teams',
    what: 'The pair we tested, what the tester did, what we’ll keep or change.',
    intro: 'A short sheet so the swap test turns into a real change, not just a fun round.',
    materials: ['One printed sheet per team'],
    steps: [
      ['The pair we tested was…', 'Write the question and answer.'],
      ['Our tester did or said…', 'One thing the player did or said.'],
      ['We’ll keep or change…', 'Finish the sentence with “because…”.'],
    ],
  },

  // ---------- Zone 7: Share ----------
  {
    slug: 'showcase-roles', slide: { week: 7, page: 26, id: 's7_story' }, zone: 7, name: 'Showcase roles', session: 'Planned for the showcase', time: '45 min', group: 'Whole group',
    what: 'Every student owns one pair on the board and explains why it lights up, or why it doesn’t.',
    intro: 'A real audience gives the work a reason to be finished.',
    materials: ['The finished boards', 'A printed QR code linking to each team’s work'],
    steps: [
      ['Give every student one pair', 'Each student is in charge of one question–answer pair. A student who can’t explain the math yet gets a different job, such as showing how the circuit works.'],
      ['Rehearse one sentence', 'Each student practices saying why their two cards go together.'],
      ['Let families play', 'A parent touches the right pair, then a wrong one. The student explains why the light did or didn’t turn on.'],
      ['Watch and write down', 'One adult notes where families get stuck and what they say. This is the board’s first real test.'],
      ['Send it home', 'A printed QR code links to the team’s work so students can show it again.'],
    ],
  },
];

export const toolsInZone = (num) => TOOLS.filter((t) => t.zone === num);
export const zoneOf = (tool) => ZONES.find((z) => z.num === tool.zone);
export const sessionLabel = (s) => (typeof s === 'number' ? `Session ${s}` : /^\d/.test(String(s)) ? `Sessions ${s}` : s);
