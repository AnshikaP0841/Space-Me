// ============================================================
// Space&ME — Express Backend Server
// ============================================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Planet knowledge base (used by mock AI) ────────────────
const planetFacts = {
  mercury: "Mercury is the smallest planet and closest to the Sun. It has extreme temperatures ranging from -180°C at night to 430°C during the day. A year on Mercury is only 88 Earth days long!",
  venus: "Venus is the hottest planet with surface temperatures around 465°C due to its thick CO₂ atmosphere. It rotates backwards compared to most planets and a day on Venus is longer than its year!",
  earth: "Earth is the only known planet to harbor life. It has one natural satellite (the Moon), liquid water on its surface, and a protective magnetic field. Our planet is about 4.5 billion years old.",
  mars: "Mars is known as the Red Planet due to iron oxide on its surface. It has the tallest volcano in the solar system, Olympus Mons, and the longest canyon, Valles Marineris. Mars has two small moons: Phobos and Deimos.",
  jupiter: "Jupiter is the largest planet — so big that all other planets could fit inside it! It has a giant storm called the Great Red Spot that has raged for over 350 years. Jupiter has 95 known moons, including Ganymede, the largest moon in the solar system.",
  saturn: "Saturn's iconic rings are made of ice and rock ranging from tiny grains to chunks as large as houses. Saturn is so light it would float on water! It has 146 known moons, including Titan, which has a thick atmosphere and methane lakes.",
  uranus: "Uranus rotates on its side with an axial tilt of 98°! This ice giant appears blue-green due to methane in its atmosphere. It has 13 known rings and 28 moons, and a year on Uranus lasts 84 Earth years.",
  neptune: "Neptune is the windiest planet with winds reaching 2,100 km/h. It was the first planet predicted mathematically before being observed. Neptune has a giant storm called the Great Dark Spot and its moon Triton orbits backwards."
};

// ── Space knowledge Q&A patterns ──────────────────────────
const spaceKnowledge = [
  { pattern: /black hole/i, response: "Black holes are regions of spacetime where gravity is so strong that nothing — not even light — can escape. They form when massive stars collapse at the end of their lives. The boundary of a black hole is called the event horizon. Supermassive black holes exist at the center of most galaxies, including our own Milky Way!" },
  { pattern: /milky way/i, response: "The Milky Way is our home galaxy — a barred spiral galaxy containing 200–400 billion stars. It's about 100,000 light-years in diameter. Our solar system is located in the Orion Arm, about 26,000 light-years from the galactic center. It takes the Sun about 225–250 million years to orbit the galactic center!" },
  { pattern: /big bang/i, response: "The Big Bang was the cosmological event that marks the origin of our universe, approximately 13.8 billion years ago. All matter, energy, space, and time erupted from an infinitely dense point and has been expanding ever since. The cosmic microwave background radiation is the 'afterglow' of this event, still detectable today." },
  { pattern: /star|sun/i, response: "Stars are giant balls of plasma held together by gravity, generating energy through nuclear fusion in their cores. Our Sun is a medium-sized star about 4.6 billion years old. Stars are classified by temperature and luminosity — from cool red dwarfs to blazing blue supergiants. The nearest star to our Sun is Proxima Centauri, about 4.2 light-years away." },
  { pattern: /moon/i, response: "Earth's Moon formed about 4.5 billion years ago, likely from debris after a Mars-sized body collided with early Earth. The Moon is slowly drifting away from Earth at about 3.8 cm per year. Its gravitational pull creates our ocean tides. The Moon has no atmosphere, so temperatures range from -173°C to 127°C." },
  { pattern: /asteroid|meteor|comet/i, response: "Asteroids are rocky remnants from the early solar system, mostly found in the Asteroid Belt between Mars and Jupiter. Comets are icy bodies that develop glowing tails when they approach the Sun. Meteors are bits of space rock that burn up in Earth's atmosphere — if they reach the ground, they're called meteorites!" },
  { pattern: /galaxy/i, response: "Galaxies are massive systems of stars, gas, dust, and dark matter, held together by gravity. There are estimated to be 2 trillion galaxies in the observable universe! They come in spiral, elliptical, and irregular shapes. The Andromeda Galaxy, our nearest large neighbor, is on a collision course with the Milky Way — in about 4.5 billion years!" },
  { pattern: /space travel|astronaut|nasa/i, response: "Human spaceflight began in 1961 when Yuri Gagarin became the first person in space. The Moon landing in 1969 was a historic milestone. Today, astronauts live aboard the International Space Station (ISS), orbiting Earth at 28,000 km/h. Companies like SpaceX, Blue Origin, and NASA are now working toward crewed missions to Mars!" },
  { pattern: /light year/i, response: "A light-year is the distance light travels in one Earth year — about 9.46 trillion kilometers (5.88 trillion miles)! Light travels at about 300,000 km/s. The observable universe is approximately 93 billion light-years in diameter. Our nearest star system, Alpha Centauri, is 4.37 light-years away." },
  { pattern: /dark matter|dark energy/i, response: "Dark matter and dark energy are two of the biggest mysteries in cosmology! Dark matter makes up about 27% of the universe but doesn't interact with light — we only detect it through its gravitational effects. Dark energy (about 68% of the universe) is causing the expansion of the universe to accelerate. Ordinary matter is only about 5%!" }
];

// ── Mock AI response generator ─────────────────────────────
function generateMockResponse(message) {
  const lowerMsg = message.toLowerCase();

  // Check for planet names
  for (const [planet, fact] of Object.entries(planetFacts)) {
    if (lowerMsg.includes(planet)) {
      return `🪐 Great question about ${planet.charAt(0).toUpperCase() + planet.slice(1)}! ${fact}`;
    }
  }

  // Check space knowledge patterns
  for (const { pattern, response } of spaceKnowledge) {
    if (pattern.test(message)) {
      return `🌌 ${response}`;
    }
  }

  // Greeting responses
  if (/hello|hi|hey|greetings/i.test(message)) {
    return "👋 Hello, space explorer! I'm AstroAI, your guide to the cosmos. Ask me anything about planets, stars, black holes, galaxies, or space travel. The universe is waiting to be discovered!";
  }

  // Help
  if (/help|what can you do|capabilities/i.test(message)) {
    return "🚀 I can help you explore the cosmos! Ask me about:\n• Any of the 8 planets\n• Stars and the Sun\n• Black holes and galaxies\n• The Big Bang and universe\n• Space travel and astronauts\n• Comets, asteroids, and meteors\n• Light years and distances\n• Dark matter and dark energy\n\nWhat would you like to explore first? 🌟";
  }

  // Default responses
  const defaultResponses = [
    "🔭 That's a fascinating space question! While I'm still learning, I can tell you that the universe is full of wonders. Try asking me about specific planets, stars, black holes, or space phenomena!",
    "🌠 The cosmos holds many secrets! I'd love to help you explore space. Try asking about planets in our solar system, galaxies, black holes, or the Big Bang!",
    "⭐ Space is endlessly fascinating! Could you be more specific? I know lots about planets, stars, galaxies, and cosmic phenomena. What aspect of space are you curious about?"
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// ── POST /api/chat ─────────────────────────────────────────
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    // ── If you have a Gemini API key, uncomment and use this block ──
    // const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    // if (GEMINI_API_KEY) {
    //   const fetch = (await import('node-fetch')).default;
    //   const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //       contents: [{ parts: [{ text: `You are AstroAI, a space education assistant. Answer this space-related question: ${message}` }] }]
    //     })
    //   });
    //   const data = await response.json();
    //   const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || generateMockResponse(message);
    //   return res.json({ response: aiResponse });
    // }

    // ── Mock response (used when no API key is set) ──
    const response = generateMockResponse(message);

    // Simulate realistic API delay
    await new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 600));

    res.json({ response, mock: true });

  } catch (error) {
    console.error('Chat API error:', error);
    res.status(500).json({ error: 'Failed to generate response', response: generateMockResponse(message) });
  }
});

// ── Catch-all: serve index.html ────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start server ───────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Space&ME server running at http://localhost:${PORT}`);
  console.log(`📡 AI Chat API available at http://localhost:${PORT}/api/chat`);
  console.log(`💡 Add GEMINI_API_KEY to .env for real AI responses\n`);
});
