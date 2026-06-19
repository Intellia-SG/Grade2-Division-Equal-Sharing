// ──────────────────────────────────────────────────
// Question Bank — Division as Equal Sharing
// Aligned with Grade 2 Math Standards (Singapore Math)
// ──────────────────────────────────────────────────

export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export function generateDistractors(correct, min = 0, max = 30, count = 3) {
  const distractors = new Set();
  const offsets = [-3, -2, -1, 1, 2, 3];
  shuffleArray(offsets).forEach(offset => {
    const d = correct + offset;
    if (d >= min && d <= max && d !== correct && distractors.size < count) distractors.add(d);
  });
  while (distractors.size < count) {
    const d = correct + (distractors.size + 1);
    if (d <= max && d !== correct) distractors.add(d);
    else {
      const d2 = correct - (distractors.size + 1);
      if (d2 >= min && d2 !== correct) distractors.add(d2);
    }
  }
  return shuffleArray([correct, ...distractors]);
}

// ─── WORLD 0: TREASURE ISLAND (Basic Sharing - 2 & 3 Groups) ───
function generateWorld0Questions() {
  const list = [];
  const names = ['Liam', 'Sophia', 'Emma', 'John', 'Captain Divido'];
  
  // Q1
  list.push({
    id: 'w0_q1',
    type: 'basic_sharing',
    numGroups: 2,
    groupSize: 3,
    total: 6,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Liam has 6 gold coins. He shares them equally between 2 treasure chests. How many coins are in each chest?",
    visual: 'groupDiagram',
    objectEmoji: '🪙',
    hint1: "Look at the 2 chests. Share the 6 coins one by one into each chest.",
    hint2: "What number added to itself makes 6?",
    explanation: "6 coins shared equally between 2 chests gives 3 coins in each chest because 3 + 3 = 6.",
    options: [2, 3, 4, 5],
    correctAnswer: 3,
  });

  // Q2
  list.push({
    id: 'w0_q2',
    type: 'basic_sharing',
    numGroups: 3,
    groupSize: 4,
    total: 12,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Sophia has 12 gems. She shares them equally into 3 pirate chests. How many gems does each chest get?",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "Count by 4s to 12: 4, 8, 12.",
    hint2: "12 shared into 3 equal groups means 4 in each group.",
    explanation: "12 gems shared equally into 3 groups gives 4 gems in each group.",
    options: [3, 4, 5, 6],
    correctAnswer: 4,
  });

  // Q3
  list.push({
    id: 'w0_q3',
    type: 'basic_sharing',
    numGroups: 2,
    groupSize: 5,
    total: 10,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Captain Divido has 10 coins. He shares them equally between 2 crew members. How many coins does each get?",
    visual: 'groupDiagram',
    objectEmoji: '🪙',
    hint1: "What is half of 10?",
    hint2: "Two groups of 5 make 10.",
    explanation: "10 shared equally into 2 groups is 5. Each member gets 5 coins.",
    options: [2, 4, 5, 6],
    correctAnswer: 5,
  });

  // Q4
  list.push({
    id: 'w0_q4',
    type: 'basic_sharing',
    numGroups: 3,
    groupSize: 3,
    total: 9,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "John shares 9 magic keys equally among 3 boxes. How many keys are in each box?",
    visual: 'groupDiagram',
    objectEmoji: '🔑',
    hint1: "Think: 3 times what number equals 9?",
    hint2: "Count: 3, 6, 9. That is 3 groups of 3.",
    explanation: "9 shared equally into 3 groups gives 3 keys in each box.",
    options: [2, 3, 4, 5],
    correctAnswer: 3,
  });

  // Q5
  list.push({
    id: 'w0_q5',
    type: 'spot_equal',
    numGroups: 2,
    groupSize: 4,
    total: 8,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Which choice shows 8 coins shared equally between 2 groups?",
    visual: 'picture',
    objectEmoji: '🪙',
    hint1: "Look for two groups that have the exact same number of coins.",
    hint2: "Both groups must have 4 coins.",
    explanation: "Sharing 8 coins equally between 2 groups means each group must have exactly 4 coins.",
    options: ["2 groups of 4", "2 groups of 3 and 5", "3 groups of 2", "1 group of 8"],
    correctAnswer: "2 groups of 4",
  });

  // Q6
  list.push({
    id: 'w0_q6',
    type: 'basic_sharing',
    numGroups: 2,
    groupSize: 6,
    total: 12,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Emma has 12 shiny shells. She shares them equally with Liam. How many shells does Emma get?",
    visual: 'groupDiagram',
    objectEmoji: '🐚',
    hint1: "Emma and Liam are 2 people. Share 12 equally between them.",
    hint2: "What is half of 12?",
    explanation: "12 shared equally between 2 people gives 6 shells to each person.",
    options: [4, 5, 6, 7],
    correctAnswer: 6,
  });

  // Q7
  list.push({
    id: 'w0_q7',
    type: 'basic_sharing',
    numGroups: 3,
    groupSize: 2,
    total: 6,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "We have 6 treasure chests to place equally on 3 ships. How many chests on each ship?",
    visual: 'groupDiagram',
    objectEmoji: '📦',
    hint1: "Share 6 into 3 groups.",
    hint2: "2 + 2 + 2 = 6.",
    explanation: "6 shared equally among 3 groups is 2.",
    options: [2, 3, 4, 1],
    correctAnswer: 2,
  });

  // Q8
  list.push({
    id: 'w0_q8',
    type: 'true_false',
    questionText: '"Sharing 10 coins equally between 2 chests means each chest gets 5 coins." — True or False?',
    hint1: "Check the math: does 5 + 5 equal 10?",
    hint2: "Yes, 2 groups of 5 is exactly 10.",
    explanation: "10 divided by 2 is 5, so the statement is True.",
    options: ["True", "False"],
    correctAnswer: "True",
  });

  // Q9
  list.push({
    id: 'w0_q9',
    type: 'true_false',
    questionText: '"Sharing 12 gems equally among 3 bags means each bag gets 3 gems." — True or False?',
    hint1: "Check: does 3 + 3 + 3 equal 12?",
    hint2: "3 + 3 + 3 is 9, not 12. So they need more gems in each bag.",
    explanation: "12 shared among 3 is 4, not 3. So the statement is False.",
    options: ["True", "False"],
    correctAnswer: "False",
  });

  // Q10
  list.push({
    id: 'w0_q10',
    type: 'basic_sharing',
    numGroups: 2,
    groupSize: 2,
    total: 4,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Share 4 pirate maps equally between 2 explorers. How many maps does each explorer get?",
    visual: 'groupDiagram',
    objectEmoji: '🗺️',
    hint1: "Divide 4 into 2 equal parts.",
    hint2: "2 + 2 = 4.",
    explanation: "4 shared equally between 2 explorers is 2 maps each.",
    options: [1, 2, 3, 4],
    correctAnswer: 2,
  });

  return list;
}

// ─── WORLD 1: ANIMAL KINGDOM (Advanced Sharing - 4 & 5 Groups) ───
function generateWorld1Questions() {
  const list = [];

  // Q1
  list.push({
    id: 'w1_q1',
    type: 'adv_sharing',
    numGroups: 5,
    groupSize: 4,
    total: 20,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Sophia shares 20 fish equally among 5 hungry seals. How many fish does each seal get?",
    visual: 'groupDiagram',
    objectEmoji: '🐟',
    hint1: "Think: 5 groups of what number makes 20?",
    hint2: "Count by 5s: 5, 10, 15, 20. That is 4 steps.",
    explanation: "20 shared equally among 5 seals is 4 fish each because 5 × 4 = 20.",
    options: [3, 4, 5, 6],
    correctAnswer: 4,
  });

  // Q2
  list.push({
    id: 'w1_q2',
    type: 'adv_sharing',
    numGroups: 4,
    groupSize: 4,
    total: 16,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Sophia has 16 carrots. She shares them equally among 4 hungry rabbits. How many carrots does each rabbit get?",
    visual: 'groupDiagram',
    objectEmoji: '🥕',
    hint1: "What number added together 4 times makes 16?",
    hint2: "4 + 4 + 4 + 4 = 16.",
    explanation: "16 shared equally among 4 rabbits is 4 carrots each.",
    options: [3, 4, 5, 6],
    correctAnswer: 4,
  });

  // Q3
  list.push({
    id: 'w1_q3',
    type: 'adv_sharing',
    numGroups: 5,
    groupSize: 3,
    total: 15,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Liam feeds 15 bananas equally to 5 playful monkeys. How many bananas does each monkey get?",
    visual: 'groupDiagram',
    objectEmoji: '🍌',
    hint1: "Share 15 into 5 groups.",
    hint2: "Count by 3s: 3, 6, 9, 12, 15.",
    explanation: "15 shared equally among 5 monkeys is 3 bananas each.",
    options: [2, 3, 4, 5],
    correctAnswer: 3,
  });

  // Q4
  list.push({
    id: 'w1_q4',
    type: 'adv_sharing',
    numGroups: 4,
    groupSize: 5,
    total: 20,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "A zookeeper has 20 bamboo stalks. She shares them equally among 4 panda bears. How many bamboo stalks does each panda get?",
    visual: 'groupDiagram',
    objectEmoji: '🎋',
    hint1: "Think: 4 groups of what number makes 20?",
    hint2: "5 + 5 + 5 + 5 = 20.",
    explanation: "20 shared equally among 4 pandas is 5 bamboo stalks each.",
    options: [3, 4, 5, 6],
    correctAnswer: 5,
  });

  // Q5
  list.push({
    id: 'w1_q5',
    type: 'adv_sharing',
    numGroups: 5,
    groupSize: 5,
    total: 25,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "There are 25 bones to share equally among 5 friendly dogs. How many bones does each dog get?",
    visual: 'groupDiagram',
    objectEmoji: '🍖',
    hint1: "Think of your 5 times table: 5 × 5 = ?",
    hint2: "25 divided by 5 is 5.",
    explanation: "25 bones shared equally among 5 dogs is 5 bones each.",
    options: [4, 5, 6, 10],
    correctAnswer: 5,
  });

  // Q6
  list.push({
    id: 'w1_q6',
    type: 'adv_sharing',
    numGroups: 4,
    groupSize: 3,
    total: 12,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Emma shares 12 acorns equally among 4 squirrels. How many acorns does each squirrel get?",
    visual: 'groupDiagram',
    objectEmoji: '🌰',
    hint1: "Share 12 into 4 equal groups.",
    hint2: "3 + 3 + 3 + 3 = 12.",
    explanation: "12 shared equally among 4 squirrels is 3 acorns each.",
    options: [2, 3, 4, 6],
    correctAnswer: 3,
  });

  // Q7
  list.push({
    id: 'w1_q7',
    type: 'spot_equal',
    numGroups: 4,
    groupSize: 3,
    total: 12,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Which picture shows 12 carrots shared equally among 4 rabbits?",
    visual: 'picture',
    objectEmoji: '🥕',
    hint1: "We need exactly 4 groups, and every group must have the same number of carrots.",
    hint2: "Each of the 4 groups must have exactly 3 carrots.",
    explanation: "12 shared equally into 4 groups means every group has exactly 3 carrots.",
    options: ["4 groups of 3", "4 groups of 2 and 4", "3 groups of 4", "2 groups of 6"],
    correctAnswer: "4 groups of 3",
  });

  // Q8
  list.push({
    id: 'w1_q8',
    type: 'adv_sharing',
    numGroups: 5,
    groupSize: 2,
    total: 10,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "John shares 10 fish equally among 5 penguins. How many fish does each penguin get?",
    visual: 'groupDiagram',
    objectEmoji: '🐟',
    hint1: "Think: 5 times what number equals 10?",
    hint2: "2 + 2 + 2 + 2 + 2 = 10.",
    explanation: "10 shared equally among 5 penguins is 2 fish each.",
    options: [1, 2, 3, 4],
    correctAnswer: 2,
  });

  // Q9
  list.push({
    id: 'w1_q9',
    type: 'true_false',
    questionText: '"Sharing 15 bananas equally among 5 monkeys means each monkey gets 4 bananas." — True or False?',
    hint1: "Multiply: does 5 groups of 4 equal 15?",
    hint2: "5 × 4 = 20, which is more than 15. So this is incorrect.",
    explanation: "15 shared among 5 is 3, not 4. The statement is False.",
    options: ["True", "False"],
    correctAnswer: "False",
  });

  // Q10
  list.push({
    id: 'w1_q10',
    type: 'adv_sharing',
    numGroups: 4,
    groupSize: 2,
    total: 8,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "Sophia shares 8 carrots equally among 4 rabbits. How many carrots does each rabbit get?",
    visual: 'groupDiagram',
    objectEmoji: '🥕',
    hint1: "Think: 4 times what is 8?",
    hint2: "2 + 2 + 2 + 2 = 8.",
    explanation: "8 shared equally among 4 rabbits is 2 carrots each.",
    options: [1, 2, 3, 4],
    correctAnswer: 2,
  });

  return list;
}

// ─── WORLD 2: BIRTHDAY CITY (Sharing with Leftovers/Remainders) ───
function generateWorld2Questions() {
  const list = [];

  // Q1
  list.push({
    id: 'w2_q1',
    type: 'remainder',
    questionText: "Emma has 9 cupcakes. She shares them equally among 4 tables. Each table gets 2 cupcakes. How many cupcakes are left over?",
    visual: 'picture',
    objectEmoji: '🧁',
    numGroups: 4,
    groupSize: 2,
    hint1: "4 tables with 2 cupcakes each is 8 cupcakes in total.",
    hint2: "Emma had 9. 9 minus 8 leaves how many?",
    explanation: "4 groups of 2 is 8 cupcakes. Since Emma had 9, there is 1 cupcake left over (9 − 8 = 1).",
    options: [0, 1, 2, 3],
    correctAnswer: 1,
  });

  // Q2
  list.push({
    id: 'w2_q2',
    type: 'remainder',
    questionText: "Emma shares 13 balloons equally among 3 gift bags. Each bag gets 4 balloons. How many balloons are left over?",
    visual: 'picture',
    objectEmoji: '🎈',
    numGroups: 3,
    groupSize: 4,
    hint1: "3 bags with 4 balloons each is 12 balloons.",
    hint2: "Subtract 12 from 13.",
    explanation: "3 groups of 4 is 12. 13 − 12 = 1. So 1 balloon is left over.",
    options: [0, 1, 2, 3],
    correctAnswer: 1,
  });

  // Q3
  list.push({
    id: 'w2_q3',
    type: 'remainder',
    questionText: "Liam shares 10 cookies equally among 3 friends. Each friend gets 3 cookies. How many cookies are left over?",
    visual: 'picture',
    objectEmoji: '🍪',
    numGroups: 3,
    groupSize: 3,
    hint1: "3 friends with 3 cookies each is 9 cookies.",
    hint2: "10 minus 9 leaves how many?",
    explanation: "3 groups of 3 is 9. 10 − 9 = 1 cookie left over.",
    options: [0, 1, 2, 3],
    correctAnswer: 1,
  });

  // Q4
  list.push({
    id: 'w2_q4',
    type: 'remainder',
    questionText: "John shares 7 stickers equally between 2 notebooks. Each notebook gets 3 stickers. How many stickers are left over?",
    visual: 'picture',
    objectEmoji: '⭐',
    numGroups: 2,
    groupSize: 3,
    hint1: "2 notebooks with 3 stickers each is 6 stickers.",
    hint2: "7 minus 6 is 1.",
    explanation: "2 groups of 3 is 6. 7 − 6 = 1 sticker left over.",
    options: [0, 1, 2, 3],
    correctAnswer: 1,
  });

  // Q5
  list.push({
    id: 'w2_q5',
    type: 'remainder_yes_no',
    questionText: "Can we share 11 cupcakes equally between 2 plates without any leftovers?",
    hint1: "Can 11 be divided exactly by 2?",
    hint2: "Try putting 5 on each plate. That makes 10, with 1 left over. Put 6 on each makes 12. So we cannot share 11 equally.",
    explanation: "11 is an odd number. Sharing between 2 plates gives 5 each with 1 left over. So we cannot share them equally without leftovers.",
    options: ["Yes", "No"],
    correctAnswer: "No",
  });

  // Q6
  list.push({
    id: 'w2_q6',
    type: 'remainder_yes_no',
    questionText: "Can we share 12 balloons equally among 3 tables without any leftovers?",
    hint1: "Check if 3 groups of some number equals 12.",
    hint2: "3 groups of 4 is exactly 12. So there are no leftovers.",
    explanation: "12 divided by 3 is exactly 4. There are no leftovers. The answer is Yes.",
    options: ["Yes", "No"],
    correctAnswer: "Yes",
  });

  // Q7
  list.push({
    id: 'w2_q7',
    type: 'remainder',
    questionText: "Sophia has 14 party blower toys. She shares them equally into 4 boxes. Each box gets 3 toys. How many are left over?",
    visual: 'picture',
    objectEmoji: '🎉',
    numGroups: 4,
    groupSize: 3,
    hint1: "4 boxes with 3 toys each makes 12 toys.",
    hint2: "14 minus 12 is what?",
    explanation: "4 groups of 3 is 12. Since there were 14 toys, there are 2 toys left over (14 − 12 = 2).",
    options: [0, 1, 2, 3],
    correctAnswer: 2,
  });

  // Q8
  list.push({
    id: 'w2_q8',
    type: 'remainder',
    questionText: "Emma has 17 party hats. She shares them equally among 5 party tables. Each table gets 3 hats. How many hats are left over?",
    visual: 'picture',
    objectEmoji: '🎩',
    numGroups: 5,
    groupSize: 3,
    hint1: "5 tables with 3 hats each is 15 hats.",
    hint2: "17 minus 15 leaves how many?",
    explanation: "5 groups of 3 is 15. 17 − 15 = 2. So 2 hats are left over.",
    options: [0, 1, 2, 3],
    correctAnswer: 2,
  });

  // Q9
  list.push({
    id: 'w2_q9',
    type: 'remainder_yes_no',
    questionText: "Can we share 15 cookies equally among 4 friends without any leftovers?",
    hint1: "Does 15 appear in the 4 times table?",
    hint2: "4 × 3 = 12 (3 leftover), 4 × 4 = 16 (not enough). So we cannot share them equally.",
    explanation: "15 shared among 4 is 3 each with 3 left over. So we cannot share them without leftovers.",
    options: ["Yes", "No"],
    correctAnswer: "No",
  });

  // Q10
  list.push({
    id: 'w2_q10',
    type: 'remainder',
    questionText: "Emma has 7 candy bars. She shares them equally between her 2 brothers. Each brother gets 3 candy bars. How many are left over?",
    visual: 'picture',
    objectEmoji: '🍫',
    numGroups: 2,
    groupSize: 3,
    hint1: "2 groups of 3 makes 6.",
    hint2: "7 minus 6 leaves 1.",
    explanation: "2 groups of 3 is 6. Emma has 1 candy bar left over.",
    options: [0, 1, 2, 3],
    correctAnswer: 1,
  });

  return list;
}

// ─── WORLD 3: CRYSTAL CAVERN (Division Sentences - Formal ÷ Notation) ───
function generateWorld3Questions() {
  const list = [];

  // Q1
  list.push({
    id: 'w3_q1',
    type: 'sentence',
    numGroups: 3,
    groupSize: 4,
    total: 12,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "12 ÷ 3 = ___",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "12 crystals shared equally into 3 groups. How many in each?",
    hint2: "Think: 3 times what equals 12?",
    explanation: "12 shared into 3 groups gives 4 in each. So, 12 ÷ 3 = 4.",
    options: [2, 3, 4, 5],
    correctAnswer: 4,
  });

  // Q2
  list.push({
    id: 'w3_q2',
    type: 'sentence',
    numGroups: 5,
    groupSize: 3,
    total: 15,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "15 ÷ 5 = ___",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "15 shared equally into 5 groups.",
    hint2: "5 times what equals 15? (5, 10, 15)",
    explanation: "15 shared into 5 groups is 3 in each. So, 15 ÷ 5 = 3.",
    options: [2, 3, 4, 5],
    correctAnswer: 3,
  });

  // Q3
  list.push({
    id: 'w3_q3',
    type: 'sentence',
    numGroups: 2,
    groupSize: 5,
    total: 10,
    missingSlot: 'total',
    divisionMode: true,
    questionText: "___ ÷ 2 = 5",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "What total number shared into 2 groups gives 5 in each?",
    hint2: "Think: 2 groups of 5 makes what total?",
    explanation: "2 groups of 5 equals 10. So, 10 ÷ 2 = 5.",
    options: [8, 10, 12, 15],
    correctAnswer: 10,
  });

  // Q4
  list.push({
    id: 'w3_q4',
    type: 'sentence',
    numGroups: 5,
    groupSize: 4,
    total: 20,
    missingSlot: 'numGroups',
    divisionMode: true,
    questionText: "20 ÷ ___ = 4",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "20 shared into how many groups gives 4 in each?",
    hint2: "How many groups of 4 make 20? Count: 4, 8, 12, 16, 20.",
    explanation: "20 shared into 5 groups gives 4 in each. So, 20 ÷ 5 = 4.",
    options: [3, 4, 5, 6],
    correctAnswer: 5,
  });

  // Q5
  list.push({
    id: 'w3_q5',
    type: 'sentence',
    numGroups: 4,
    groupSize: 4,
    total: 16,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "16 ÷ 4 = ___",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "16 shared into 4 equal groups.",
    hint2: "What number multiplied by 4 is 16?",
    explanation: "16 divided by 4 is 4.",
    options: [3, 4, 5, 8],
    correctAnswer: 4,
  });

  // Q6
  list.push({
    id: 'w3_q6',
    type: 'sentence',
    numGroups: 3,
    groupSize: 5,
    total: 15,
    missingSlot: 'total',
    divisionMode: true,
    questionText: "___ ÷ 3 = 5",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "What total shared into 3 groups gives 5 in each?",
    hint2: "3 groups of 5 make what total?",
    explanation: "3 groups of 5 is 15. So, 15 ÷ 3 = 5.",
    options: [10, 12, 15, 18],
    correctAnswer: 15,
  });

  // Q7
  list.push({
    id: 'w3_q7',
    type: 'sentence',
    numGroups: 4,
    groupSize: 2,
    total: 8,
    missingSlot: 'numGroups',
    divisionMode: true,
    questionText: "8 ÷ ___ = 2",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "8 shared into how many groups gives 2 in each?",
    hint2: "Count by 2s to 8: 2, 4, 6, 8. That is 4 groups.",
    explanation: "8 shared into 4 groups is 2. So, 8 ÷ 4 = 2.",
    options: [2, 3, 4, 6],
    correctAnswer: 4,
  });

  // Q8
  list.push({
    id: 'w3_q8',
    type: 'sentence',
    numGroups: 5,
    groupSize: 5,
    total: 25,
    missingSlot: 'groupSize',
    divisionMode: true,
    questionText: "25 ÷ 5 = ___",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "25 shared equally into 5 groups.",
    hint2: "5 times what equals 25?",
    explanation: "25 divided by 5 is 5.",
    options: [4, 5, 6, 10],
    correctAnswer: 5,
  });

  // Q9
  list.push({
    id: 'w3_q9',
    type: 'sentence',
    numGroups: 2,
    groupSize: 6,
    total: 12,
    missingSlot: 'total',
    divisionMode: true,
    questionText: "___ ÷ 2 = 6",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "What total shared into 2 groups gives 6 in each?",
    hint2: "2 groups of 6 make what total?",
    explanation: "2 groups of 6 is 12. So, 12 ÷ 2 = 6.",
    options: [8, 10, 12, 14],
    correctAnswer: 12,
  });

  // Q10
  list.push({
    id: 'w3_q10',
    type: 'sentence',
    numGroups: 3,
    groupSize: 2,
    total: 6,
    missingSlot: 'numGroups',
    divisionMode: true,
    questionText: "6 ÷ ___ = 2",
    visual: 'groupDiagram',
    objectEmoji: '💎',
    hint1: "6 shared into how many groups gives 2 in each?",
    hint2: "How many 2s make 6? 2 + 2 + 2 = 6.",
    explanation: "6 shared into 3 groups is 2. So, 6 ÷ 3 = 2.",
    options: [2, 3, 4, 5],
    correctAnswer: 3,
  });

  return list;
}

export function generateSessionQuestions() {
  const world0 = shuffleArray(generateWorld0Questions()).slice(0, 10);
  const world1 = shuffleArray(generateWorld1Questions()).slice(0, 10);
  const world2 = shuffleArray(generateWorld2Questions()).slice(0, 10);
  const world3 = shuffleArray(generateWorld3Questions()).slice(0, 10);

  world0.forEach(q => q.world = 0);
  world1.forEach(q => q.world = 1);
  world2.forEach(q => q.world = 2);
  world3.forEach(q => q.world = 3);

  return [...world0, ...world1, ...world2, ...world3];
}
