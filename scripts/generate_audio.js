import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load API key from .env.local (never committed to git)
const envPath = path.join(__dirname, '../.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const [key, ...val] = line.split('=');
    if (key && val.length) process.env[key.trim()] = val.join('=').trim();
  });
}

// ── API Configuration ────────────────────────────────────────────────────────
const API_KEY  = process.env.VITE_ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('❌ Missing VITE_ELEVENLABS_API_KEY in .env.local');
  process.exit(1);
}
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const MODEL_ID = 'eleven_multilingual_v2';

const audioDir = path.join(__dirname, '../public/assets/audio');
if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir, { recursive: true });

// ── Voice style presets ──────────────────────────────────────────────────────
const STYLE_SETTINGS = {
  celebration:  { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement:{ stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:     { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:     { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:     { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  instruction:  { stability: 0.18, similarity_boost: 0.52, style: 0.55, use_speaker_boost: true },
  statement:    { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

// ── All narration phrases (Division as Equal Sharing) ────────────────────────
const PHRASES = [
  // ── Intro ──
  { text: "Welcome to MathQuest Adventures!", style: 'encouragement' },
  { text: "Today, we are going to learn about Division as Equal Sharing.", style: 'statement' },
  { text: "What happens when we share a group of things equally among our friends? Can we find how many each person gets?", style: 'question' },
  { text: "Are you ready to help the Equal Explorers on their quest? Let us get started!", style: 'encouragement' },

  // ── Wonder ──
  { text: "Liam has 12 gold coins and 3 treasure chests. Can he share them equally?", style: 'question' },
  { text: "When every chest gets the same amount, we call it equal sharing!", style: 'statement' },
  { text: "Sophia wants to feed 15 carrots to 5 hungry rabbits. How many carrots does each rabbit get?", style: 'question' },
  { text: "Sharing food fairly means making equal groups!", style: 'statement' },
  { text: "Emma has 8 balloons to decorate 4 tables. Can she share them equally?", style: 'question' },
  { text: "Sharing balloons equally means every table gets the same number!", style: 'statement' },
  { text: "John wants to put 10 magic crystals into 2 bags. How many crystals in each bag?", style: 'question' },
  { text: "Putting items into bags equally is the beginning of division!", style: 'statement' },
  { text: "Can we share 6 fish equally between 2 hungry seals?", style: 'question' },
  { text: "Fair sharing means everyone gets the exact same amount!", style: 'statement' },
  { text: "Let's go discover division!", style: 'encouragement' },

  // ── Story – Slide 0 ──
  { text: "Liam, Sophia, Emma, and John arrive on Treasure Island!", style: 'statement' },
  { text: "But oh no, Captain Divido has mixed up all the pirate treasure!", style: 'statement' },
  { text: "To find their way, they must learn how to share the gold coins equally.", style: 'emphasis' },

  // ── Story – Slide 1 ──
  { text: "Liam has six gold coins. He wants to share them equally between two treasure chests.", style: 'statement' },
  { text: "Each chest gets three coins.", style: 'statement' },
  { text: "When everyone gets the same amount, we call it equal sharing!", style: 'emphasis' },

  // ── Story – Slide 2 ──
  { text: "Next, our friends visit the Enchanted Animal Kingdom.", style: 'statement' },
  { text: "Sophia needs to share twenty fish equally among five hungry seals.", style: 'statement' },
  { text: "Each seal gets four fish. Everyone is happy because the sharing is equal!", style: 'emphasis' },

  // ── Story – Slide 3 ──
  { text: "At Birthday City, Emma is packing gift bags.", style: 'statement' },
  { text: "She has nine cupcakes to share among four friends.", style: 'statement' },
  { text: "Each friend gets two cupcakes, but there is one cupcake left over! That is a remainder.", style: 'emphasis' },

  // ── Story – Slide 4 ──
  { text: "Deep in the Crystal Cavern, John finds twelve magic crystals.", style: 'statement' },
  { text: "He divides them into groups of three. This makes four groups!", style: 'statement' },
  { text: "In math, we write this as twelve divided by three equals four: twelve divided by three equals four.", style: 'emphasis' },

  // ── Story – Slide 5 ──
  { text: "Now you know what equal sharing is!", style: 'encouragement' },
  { text: "When we share equally, that is the start of division.", style: 'statement' },
  { text: "Let us practice sharing things equally ourselves!", style: 'statement' },

  // ── Simulate ──
  { text: "Click on the boxes to share the items from the pile equally!", style: 'instruction' },
  { text: "Make sure every box gets the same number of items. Can you do it?", style: 'question' },
  { text: "Look at the arrangements. Which one shows equal sharing? Tap to choose!", style: 'instruction' },
  { text: "Now, fill in the blank to complete the division sentence! Use the number pad.", style: 'question' },

  // ── Play ──
  { text: "Let's solve some division challenges!", style: 'statement' },
  { text: "That's correct!", style: 'encouragement' },
  { text: "Incredible streak!", style: 'encouragement' },
  { text: "Try again on the next one!", style: 'statement' },

  // ── Play – world names ──
  { text: "Welcome to Treasure Island!", style: 'celebration' },
  { text: "Welcome to Animal Kingdom!", style: 'celebration' },
  { text: "Welcome to Birthday City!", style: 'celebration' },
  { text: "Welcome to Crystal Cavern!", style: 'celebration' },

  // ── Reflect ──
  { text: "What did you learn about division as equal sharing?", style: 'question' },
  { text: "Excellent! You taught the mascot well!", style: 'encouragement' },
  { text: "Almost! Let's think about equal sharing.", style: 'statement' },
  { text: "How confident do you feel about equal sharing?", style: 'question' },
  { text: "Quest complete!", style: 'celebration' },
];

// ── Generator ────────────────────────────────────────────────────────────────
async function generate() {
  const mapData = {};

  for (let i = 0; i < PHRASES.length; i++) {
    const { text, style } = PHRASES[i];
    const safeName = text.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 50);
    const filename  = `div_audio_${safeName}_${i}.mp3`;
    const filepath  = path.join(audioDir, filename);

    mapData[text] = `/assets/audio/${filename}`;

    if (fs.existsSync(filepath)) {
      console.log(`⏭  Skipping (already exists): ${filename}`);
      continue;
    }

    console.log(`🎙  Generating [${i + 1}/${PHRASES.length}]: ${filename}`);

    const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;

    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': API_KEY,
        },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID,
          voice_settings: voiceSettings,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error(`❌ Failed [${i}]: ${res.status} ${res.statusText}`);
        console.error(errText);
        continue;
      }

      const buffer = await res.arrayBuffer();
      fs.writeFileSync(filepath, Buffer.from(buffer));
      console.log(`✅ Saved: ${filename}`);
    } catch (err) {
      console.error(`❌ Error with ${filename}:`, err.message);
    }

    // Respect rate limits
    await new Promise(r => setTimeout(r, 600));
  }

  // Write audio map
  const mapFile = path.join(__dirname, '../src/utils/audioMap.js');
  fs.writeFileSync(
    mapFile,
    `// Auto-generated by scripts/generate_audio.js — DO NOT EDIT MANUALLY\nexport const audioMap = ${JSON.stringify(mapData, null, 2)};\n`
  );
  console.log('\n🎉 Done! Audio map saved to src/utils/audioMap.js');
}

generate();
