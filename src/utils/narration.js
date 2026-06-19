// ──────────────────────────────────────────────────
// Narration Scripts — Division as Equal Sharing
// ──────────────────────────────────────────────────

import { say, ask, cheer, emphasize, think, celebrate, instruct, pause } from './audio';

// ─── INTRO SCREEN ────────────────────────────────
export function introNarration() {
  return [
    cheer("Welcome to MathQuest Adventures!"),
    say("Today, we are going to learn about Division as Equal Sharing."),
    ask("What happens when we share a group of things equally among our friends? Can we find how many each person gets?"),
    cheer("Are you ready to help the Equal Explorers on their quest? Let us get started!"),
  ];
}

// ─── WONDER PHASE ────────────────────────────────
export function wonderNarration(questionText, subtext) {
  return [
    ask(questionText),
    say(subtext),
  ];
}

export function wonderDiscoverNarration() {
  return [
    cheer("Let's go discover division!"),
  ];
}

// ─── STORY PHASE ─────────────────────────────────
export function getStoryNarration(slideIndex) {
  switch (slideIndex) {
    case 0:
      return [
        say("Liam, Sophia, Emma, and John arrive on Treasure Island!"),
        say("But oh no, Captain Divido has mixed up all the pirate treasure!"),
        emphasize("To find their way, they must learn how to share the gold coins equally."),
      ];
    case 1:
      return [
        say("Liam has six gold coins. He wants to share them equally between two treasure chests."),
        say("Each chest gets three coins."),
        emphasize("When everyone gets the same amount, we call it equal sharing!"),
      ];
    case 2:
      return [
        say("Next, our friends visit the Enchanted Animal Kingdom."),
        say("Sophia needs to share twenty fish equally among five hungry seals."),
        emphasize("Each seal gets four fish. Everyone is happy because the sharing is equal!"),
      ];
    case 3:
      return [
        say("At Birthday City, Emma is packing gift bags."),
        say("She has nine cupcakes to share among four friends."),
        emphasize("Each friend gets two cupcakes, but there is one cupcake left over! That is a remainder."),
      ];
    case 4:
      return [
        say("Deep in the Crystal Cavern, John finds twelve magic crystals."),
        say("He divides them into groups of three. This makes four groups!"),
        emphasize("In math, we write this as twelve divided by three equals four: twelve divided by three equals four."),
      ];
    case 5:
      return [
        cheer("Now you know what equal sharing is!"),
        say("When we share equally, that is the start of division."),
        say("Let us practice sharing things equally ourselves!"),
      ];
    default:
      return [];
  }
}

// ─── SIMULATE PHASE ──────────────────────────────
export function simulateStation1Intro() {
  return [
    instruct("Click on the boxes to share the items from the pile equally!"),
    ask("Make sure every box gets the same number of items. Can you do it?"),
  ];
}

export function simulateStation2Intro() {
  return [
    instruct("Look at the arrangements. Which one shows equal sharing? Tap to choose!"),
  ];
}

export function simulateStation3Intro() {
  return [
    ask("Now, fill in the blank to complete the division sentence! Use the number pad."),
  ];
}

// ─── PLAY PHASE ──────────────────────────────────
export function playWorldIntro(worldName) {
  return [
    celebrate(`Welcome to ${worldName}!`),
    say("Let's solve some division challenges!"),
  ];
}

export function playReadQuestion(questionText) {
  return [
    say(questionText),
  ];
}

export function playCorrectNarration(streak = 0) {
  if (streak >= 5) {
    return [cheer("Incredible streak!")];
  }
  return [cheer("That's correct!")];
}

export function playWrongNarration() {
  return [say("Try again on the next one!")];
}

export function playWorldComplete(worldName, score, total) {
  return [
    celebrate(`${worldName} Complete!`),
    say(`You answered ${score} out of ${total} correctly!`),
  ];
}

// ─── REFLECT PHASE ───────────────────────────────
export function reflectIntroNarration() {
  return [
    ask("What did you learn about division as equal sharing?"),
  ];
}

export function reflectCorrectNarration() {
  return [cheer("Excellent! You taught the mascot well!")];
}

export function reflectWrongNarration() {
  return [say("Almost! Let's think about equal sharing.")];
}

export function reflectConfidenceNarration() {
  return [
    ask("How confident do you feel about equal sharing?"),
  ];
}

export function reflectCertificateNarration(pct) {
  return [
    celebrate("Quest complete!"),
    say(`You scored ${Math.round(pct)} percent on your journey!`),
  ];
}
