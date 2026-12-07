// Technology resources for families, tutors and Promise Center staff.
// a: 'y' = ages 8 to 10, 'o' = ages 11 to 13, 'all' = both. Ages are our suggestion.
// cost: 'free' | 'kit' (you buy a kit or a device) | 'check' (free and paid options, check the site)
// kind: 'play' (game or tool to open and use) | 'course' | 'project' (build it yourself) | 'kit' | 'place'
export const SECTIONS = [
  ['coding', 'Coding', 'bee.png', 'Start with blocks. Move to typing when a student asks for more.'],
  ['robotics', 'Robotics', 'elephant-grey.png', 'Some of these need no robot at all. The kits cost money, so try a free one first.'],
  ['ai', 'AI', 'cat.png', 'Students train a small AI, test it, and see where it goes wrong.'],
  ['making', 'Making', 'bear.png', 'Circuits, motors, cardboard and tape. Most of it costs a few dollars.'],
  ['design', 'Design', 'bee.png', 'Games, 3D models, music and maps. Students make something they can show.'],
  ['places', 'Pittsburgh', 'elephant-grey.png', 'Places to go and programs to join, close to Homewood.'],
  ['adults', 'For adults', 'cat.png', 'Lesson plans and methods for the person running the session.'],
];
export const KINDS = { play: 'Open and play', course: 'Course', project: 'Build project', kit: 'Kit', place: 'Place or program' };
export const COSTS = { free: 'Free', kit: 'Buy a kit', check: 'Check the site' };
export const AGES = { y: 'Ages 8 to 10', o: 'Ages 11 to 13', all: 'Ages 8 to 13' };

const r = (s, n, by, url, a, cost, kind, d, x = {}) => ({ s, n, by, url, a, cost, kind, d, ...x });
export const RESOURCES = [
  // Coding
  r('coding', 'Scratch', 'MIT', 'https://scratch.mit.edu/', 'all', 'free', 'play', 'Snap blocks together to make games, stories and animations. The best place to start.', { img: 'scratch.jpg' }),
  r('coding', 'Scratch starter projects', 'MIT', 'https://scratch.mit.edu/starter-projects', 'all', 'free', 'project', 'Open a finished game, look inside, and change it into your own.'),
  r('coding', 'OctoStudio', 'MIT', 'https://octostudio.org/', 'y', 'free', 'play', 'Coding on a phone or tablet with a student’s own photos and voice. Works offline.'),
  r('coding', 'Blockly Games', 'Blockly', 'https://blockly.games/', 'y', 'free', 'play', 'Short puzzle games that teach loops and logic with no typing. We used Maze.', { ours: true , img: 'blockly.jpg' }),
  r('coding', 'Code.org', 'Code.org', 'https://code.org/', 'all', 'free', 'course', 'Full courses by grade, plus one-hour activities like Dance Party and Minecraft.'),
  r('coding', 'Hour of Code: Minecraft', 'Minecraft Education', 'https://education.minecraft.net/en-us/resources/hour-code', 'all', 'free', 'play', 'One-hour coding lessons set inside Minecraft.'),
  r('coding', 'MakeCode Arcade', 'Microsoft', 'https://arcade.makecode.com/', 'o', 'free', 'play', 'Students build retro video games with blocks and can switch to real code.'),
  r('coding', 'CMU CS Academy', 'Carnegie Mellon', 'https://academy.cs.cmu.edu/', 'o', 'free', 'course', 'Draw and animate with real Python. An adult sets up the free account.', { cmu: true , img: 'csacademy.jpg' }),
  r('coding', 'Alice', 'Carnegie Mellon', 'https://www.alice.org/get-alice/', 'o', 'free', 'play', 'Students build 3D animated stories and games by dragging blocks.', { cmu: true }),
  r('coding', 'CyLab Security Academy (picoCTF)', 'Carnegie Mellon', 'https://picoctf.org/', 'o', 'free', 'play', 'Hacking puzzles that teach computer security. Best for ages 13 and up.', { cmu: true }),
  r('coding', 'CodeCombat', 'CodeCombat', 'https://codecombat.com/', 'o', 'check', 'play', 'An adventure game where students type Python to move a hero.'),
  r('coding', 'CS Unplugged', 'University of Canterbury', 'https://www.csunplugged.org/en/', 'all', 'free', 'project', 'Computer science with cards, string and games. No computer needed.'),
  // Robotics
  r('robotics', 'CMU Robotics Academy', 'Carnegie Mellon', 'https://www.cmu.edu/roboticsacademy/roboticscurriculum/index.html', 'o', 'check', 'course', 'Robot programming courses for VEX and LEGO robots, written for classrooms.', { cmu: true }),
  r('robotics', 'Virtual robot curriculum', 'Carnegie Mellon', 'https://www.cmu.edu/roboticsacademy/roboticscurriculum/virtual_curriculum/index.html', 'o', 'check', 'course', 'Program a robot on screen, with no robot to buy.', { cmu: true }),
  r('robotics', 'CS-STEM Network', 'Carnegie Mellon', 'https://www.cs2n.org/', 'o', 'check', 'course', 'Online robotics and coding courses where students earn badges.', { cmu: true }),
  r('robotics', 'VEXcode VR', 'VEX Robotics', 'https://vr.vex.com/', 'all', 'check', 'play', 'Drive and code a virtual robot in a browser, with blocks or Python.', { img: 'vexvr.jpg' }),
  r('robotics', 'micro:bit', 'Micro:bit Educational Foundation', 'https://microbit.org/projects/make-it-code-it/', 'all', 'kit', 'kit', 'A pocket-size computer with lights and sensors. One of the cheapest ways into real hardware.'),
  r('robotics', 'Finch and Hummingbird robots', 'BirdBrain, a CMU spin-off', 'https://learn.birdbraintechnologies.com/', 'all', 'kit', 'kit', 'Hummingbird turns a cardboard craft into a robot. Lessons on the site are free.', { cmu: true }),
  r('robotics', 'Girls of Steel', 'Carnegie Mellon', 'https://girlsofsteelrobotics.org/', 'o', 'check', 'place', 'Robotics teams based at CMU, including teams for younger students.', { cmu: true , img: 'girlsofsteel.jpg' }),
  r('robotics', 'FIRST LEGO League', 'FIRST', 'https://www.firstlegoleague.org/', 'all', 'check', 'place', 'Teams build and code LEGO robots for a yearly challenge.'),
  // AI
  r('ai', 'Quick, Draw!', 'Google', 'https://quickdraw.withgoogle.com/', 'all', 'free', 'play', 'Students draw and an AI guesses. A fast way to see that AI can be wrong.', { ours: true , img: 'quickdraw.jpg' }),
  r('ai', 'AI for Oceans', 'Code.org', 'https://code.org/oceans', 'y', 'free', 'play', 'Train an AI to tell fish from trash, then watch what it gets wrong.'),
  r('ai', 'Teachable Machine', 'Google', 'https://teachablemachine.withgoogle.com/', 'o', 'free', 'play', 'Teach a computer to recognize your own poses, sounds or drawings.', { img: 'teachable.jpg' }),
  r('ai', 'Machine Learning for Kids', 'Dale Lane', 'https://machinelearningforkids.co.uk/', 'o', 'free', 'project', 'Train a model, then use it inside a Scratch project.'),
  r('ai', 'Day of AI', 'MIT', 'https://dayofai.org/', 'all', 'free', 'course', 'Ready lessons on what AI is and how to use it well, sorted by grade.', { img: 'dayofai.jpg' }),
  r('ai', 'Experience AI', 'Raspberry Pi Foundation', 'https://experience-ai.org/en/', 'o', 'free', 'course', 'Lessons, slides and activities about how AI works.'),
  r('ai', 'AI4K12', 'Co-led by Carnegie Mellon', 'https://ai4k12.org/', 'all', 'free', 'course', 'The five big ideas in AI, with activity lists for each grade band.', { cmu: true }),
  // Circuits and making
  r('making', 'LED quiz board', 'MIT Edgerton Center', 'https://k12maker.mit.edu/project/led-quiz-boards', 'all', 'free', 'project', 'Match a question to its answer and a light turns on. This is what our students built.', { ours: true , img: 'quizboard.jpg' }),
  r('making', 'Paper circuits', 'Exploratorium', 'https://www.exploratorium.edu/tinkering/projects/paper-circuits', 'all', 'free', 'project', 'Draw a picture and make part of it glow with copper tape and one LED.', { ours: true , img: 'papercircuits.jpg' }),
  r('making', 'Scribbling machines', 'Exploratorium', 'https://www.exploratorium.edu/tinkering/projects/scribbling-machines', 'all', 'free', 'project', 'A cup with a motor and markers for legs that draws on its own.', { img: 'scribbling.jpg' }),
  r('making', 'Chain reaction', 'Exploratorium', 'https://www.exploratorium.edu/tinkering/projects/chain-reaction', 'all', 'free', 'project', 'Each team builds one link and every link sets off the next. Made for groups.'),
  r('making', 'Cardboard automata', 'Exploratorium', 'https://www.exploratorium.edu/tinkering/projects/cardboard-automata', 'o', 'free', 'project', 'A small moving sculpture. Turn the handle and a character moves.'),
  r('making', 'Constellation box', 'MIT Edgerton Center', 'https://k12maker.mit.edu/project/constellation-box-with-lights', 'all', 'free', 'project', 'Poke the stars of a constellation into a box and light them from inside.'),
  r('making', 'MIT K-12 Maker Lab projects', 'MIT Edgerton Center', 'https://k12maker.mit.edu/create-projects', 'all', 'free', 'project', 'About a hundred classroom-tested maker projects with materials and photos.'),
  r('making', 'MIT PLIX activities', 'MIT Media Lab', 'https://plix.mit.edu/activities', 'all', 'free', 'project', 'Creative tech activities written for libraries and after-school rooms.'),
  r('making', 'Straw rocket', 'NASA JPL', 'https://www.jpl.nasa.gov/edu/resources/project/make-a-straw-rocket/', 'y', 'free', 'project', 'Launch a paper rocket, measure how far it flies, then change the design.'),
  r('making', 'PhET Circuit Construction Kit', 'University of Colorado', 'https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_en.html', 'all', 'free', 'play', 'Build and test circuits in a browser before touching a wire.', { ours: true }),
  r('making', 'Makey Makey', 'JoyLabz', 'https://makeymakey.com/pages/how-to', 'all', 'kit', 'kit', 'Turn bananas, foil or play dough into computer keys.'),
  r('making', 'Chibitronics', 'Chibitronics', 'https://chibitronics.com/education/', 'all', 'kit', 'kit', 'LED stickers and copper tape made for paper circuits.'),
  // Design, games and media
  r('design', 'Tinkercad', 'Autodesk', 'https://www.tinkercad.com/', 'all', 'free', 'play', 'Design 3D models in a browser. It also has a circuit simulator.', { img: 'tinkercad.jpg' }),
  r('design', 'Chrome Music Lab', 'Google', 'https://musiclab.chromeexperiments.com/', 'y', 'free', 'play', 'Make songs and see sound as shapes. Nothing to install.', { img: 'musiclab.jpg' }),
  r('design', 'Bring a Book to Life', 'Exploratorium', 'https://www.exploratorium.edu/tinkering/projects/bring-a-book-to-life', 'all', 'free', 'project', 'Hold a picture book up to the camera and make Scratch characters react.'),
  r('design', 'Beautiful Symmetry', 'MIT Media Lab', 'https://plix.mit.edu/activities/beautiful-symmetry', 'all', 'free', 'project', 'Make patterns with stamps, paper and Scratch, and meet the math of symmetry.'),
  r('design', 'EarthTime', 'CMU CREATE Lab', 'https://earthtime.org/', 'o', 'free', 'play', 'Watch the planet change over decades in maps made from satellite data.', { cmu: true , img: 'earthtime.jpg' }),
  r('design', 'Smell Pittsburgh', 'CMU CREATE Lab', 'https://smellpgh.org/', 'o', 'free', 'play', 'An app where neighbors report bad air. A real example of technology built for a community.', { cmu: true }),
  // Places
  r('places', 'MAKESHOP', 'Children’s Museum of Pittsburgh', 'https://pittsburghkids.org/', 'all', 'check', 'place', 'A real makerspace for students and families, with tools, wood, circuits and sewing.', { img: 'makeshop.jpg' }),
  r('places', 'Assemble', 'Garfield', 'https://assemblepgh.org/programs/', 'all', 'check', 'place', 'A community space for arts and technology with after-school programs and camps.', { img: 'assemble.jpg' }),
  r('places', 'Carnegie Library of Pittsburgh', 'Homewood branch and others', 'https://www.carnegielibrary.org/', 'all', 'free', 'place', 'Free computers, wifi and programs for students and teens.'),
  r('places', 'Pitt Community Engagement Center', 'Homewood', 'https://www.cec.pitt.edu/homewood', 'all', 'check', 'place', 'University of Pittsburgh programs for Homewood families, in the neighborhood.'),
  r('places', 'CMU Gelfand Center', 'Carnegie Mellon', 'https://www.cmu.edu/gelfand/', 'all', 'check', 'place', 'CMU’s home for K-12 classes and outreach in science and technology.', { cmu: true }),
  r('places', 'CMU School of Computer Science outreach', 'Carnegie Mellon', 'https://www.cs.cmu.edu/outreach/', 'o', 'check', 'place', 'Programs and events that bring students into computer science at CMU.', { cmu: true }),
  r('places', 'Kamin Science Center', 'North Shore', 'https://kaminsciencecenter.org/', 'all', 'check', 'place', 'Hands-on science and robot exhibits.', { img: 'kamin.jpg' }),
  r('places', 'The Citizen Science Lab', 'Pittsburgh', 'https://thecitizensciencelab.org/', 'all', 'check', 'place', 'STEM classes and summer camps with real lab equipment.'),
  r('places', 'Remake Learning Days', 'Remake Learning', 'https://remakelearning.org/remake-learning-days/', 'all', 'check', 'place', 'A yearly festival of hands-on learning events for families across the region.'),
  // Adults
  r('adults', 'Creative Computing Curriculum', 'Harvard', 'https://creativecomputing.gse.harvard.edu/guide/', 'all', 'free', 'course', 'A full set of Scratch sessions with plans and handouts.', { img: 'creativecomputing.jpg' }),
  r('adults', 'Thinking routines', 'Harvard Project Zero', 'https://pz.harvard.edu/thinking-routines', 'all', 'free', 'course', 'Short question routines that get students to look closely and explain their thinking.'),
  r('adults', 'Design Thinking Bootleg', 'Stanford d.school', 'https://dschool.stanford.edu/tools/design-thinking-bootleg', 'all', 'free', 'course', 'Card-size methods for interviewing, defining a problem and testing ideas.'),
  r('adults', 'PBLWorks project library', 'PBLWorks', 'https://my.pblworks.org/projects', 'all', 'free', 'course', 'Full project plans by grade and subject, and clear guides to project-based learning.'),
  r('adults', 'Scratch for parents', 'MIT', 'https://scratch.mit.edu/parents/', 'all', 'free', 'course', 'What Scratch is, how accounts work, and how to help a student get started.'),
  r('adults', 'Digital citizenship lessons', 'Common Sense Education', 'https://www.commonsense.org/education/digital-citizenship', 'all', 'free', 'course', 'Lessons on privacy, screen time and being kind online, by grade.'),
  r('adults', 'TeachEngineering', 'University of Colorado', 'https://www.teachengineering.org/', 'all', 'free', 'course', 'A free library of hands-on engineering activities for grades K to 12.'),
];
