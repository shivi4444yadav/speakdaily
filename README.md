# SpeakDaily 🎙️
> *“Speak Better. Think Clearer. Grow Every Day.”*

A modern, responsive web application designed to help English learners rapidly improve speaking fluency, pronunciation, vocabulary, and communication confidence.

Built with **React 18**, **Tailwind CSS**, **Supabase PostgreSQL & Auth**, the **Web Speech API** (Speech Recognition & Speech Synthesis), and **Web Audio API** frequency visualizers.

---

## ⚡ Supabase Backend Integration

SpeakDaily is configured with **Supabase** for user authentication, cloud profile sync, speaking history persistence, and vocabulary tracking.

### Configured Credentials:
- **Project URL**: `https://oltrjryytvfoodzfqutn.supabase.co`
- **Publishable / Anon Key**: `sb_publishable_ZE3jtG7TpibLn1-5WusAeQ_AeE8fon2`

### 🛠️ One-Time Setup: Database Schema
To initialize your Supabase PostgreSQL database tables:
1. Open your [Supabase Dashboard](https://supabase.com/dashboard) and select your project.
2. In the left sidebar, click **SQL Editor**.
3. Copy the contents of [`supabase/schema.sql`](file:///c:/Users/riyat/Downloads/project1/supabase/schema.sql) and paste them into the SQL Editor.
4. Click **Run**.

This automatically creates:
* `profiles` (User profile, streak, current level, XP, focus goal, daily minutes)
* `speaking_sessions` (Spoken challenges, transcripts, fluency scores, WPM, audio URLs)
* `user_vocabulary` (Words mastered, flashcard status, quiz history)
* `user_achievements` (Unlocked milestone badges)
* `user_roleplays` (Scenario objectives completed)
* **Row Level Security (RLS)** policies ensuring user data isolation.
* Automatic signup trigger creating a `profiles` entry on user registration.

---

## 🚀 Quick Start

### Option 1: 1-Click Launch (Recommended for Full Voice & Mic Access)
Double-click [`start-server.bat`](file:///c:/Users/riyat/Downloads/project1/start-server.bat) in the project folder.
- Automatically launches a lightweight local server at `http://localhost:3000/`.
- Opens your browser (Google Chrome or Microsoft Edge recommended for native Web Speech API recognition).
- No Node.js or Python installation required!

### Option 2: Direct Browser Launch
Double-click [`index.html`](file:///c:/Users/riyat/Downloads/project1/index.html) to open directly in Google Chrome or Microsoft Edge.

---

## 🌟 Key Features

### 1. ⚡ Supabase Authentication & Cloud Sync
- **User Accounts**: Sign up, log in, sign out, or continue in Guest/Local mode.
- **Cloud Progress Sync**: Automatically synchronizes your streak, XP, level, and minutes spoken to Supabase PostgreSQL.
- **Speaking Session Records**: Logs your speech recordings, transcripts, WPM, and AI fluency scores to the `speaking_sessions` table.
- **Vocabulary Mastery**: Saves your learned words and flashcard progress to `user_vocabulary`.

### 2. 🎯 Daily Speaking Challenges
- Impromptu prompts categorized across **Beginner**, **Intermediate**, and **Advanced** levels.
- **Word of the Day** challenges (e.g. *Eloquent*, *Meticulous*, *Resilience*, *Articulate*).
- **Tongue Twister Warmups** targeting tricky consonant clusters (`/s/` vs `/ʃ/`, `/r/` vs `/l/`, `/θ/`).
- Live **Audio Frequency Waveform Visualizer** powered by the Web Audio API.
- Real-time speech-to-text transcript and instant fluency scoring (WPM, clarity rating, and target vocabulary detection).
- Automatic logging of speaking sessions to Supabase.

### 3. 🤖 AI Conversation Practice
- **4 Distinct AI Personas**:
  - **Emma** (Friendly ESL Coach): Gentle grammar tips, clear Oxford articulation, encouraging feedback.
  - **Liam** (Silicon Valley Tech Recruiter): Behavioral STAR-method interview practice.
  - **Sophia** (Casual Conversationalist & Traveler): Everyday slang, hobbies, spontaneous banter.
  - **Marcus** (Executive Debater): Persuasive rhetoric, formal tone, critical reasoning.
- **Speech Synthesis (TTS)**: AI speaks every message aloud with customizable speed, pitch, and voice accent.
- **Suggested Response Pills**: Clickable suggested phrases for beginners to keep conversations flowing naturally.
- **Real-Time Grammar & Vocabulary Upgrades**: Instant advice suggesting more natural expressions.
- **Custom Gemini API Support**: Optional input for user's Google Gemini API key, with a rich built-in conversational AI engine ready out-of-the-box.

### 4. 🎧 Pronunciation Studio
- Curated high-impact phrases targeting common non-native speaker challenges.
- **Phonetic IPA Breakdowns** (e.g. `/spəˈsɪf.ɪ.kli/`).
- **Word Sound Inspector**: Click any word to hear its isolated sound, see phonetic guide, and read coach articulation tips (e.g., silent letters, schwa reductions, liaisons).
- **Color-Coded Word Accuracy**:
  - 🟢 **Green**: Perfect pronunciation (90%+ acoustic similarity).
  - 🟡 **Yellow**: Minor accent or partial sound match.
  - 🔴 **Red**: Missed or omitted word.

### 5. 🎭 Real-Life Role-Play Scenarios
- Authentic situational dialogues with dynamic multi-turn partner responses:
  1. **The Tech Job Interview** (Liam Chen)
  2. **Ordering at an Artisan Cafe** (Sophia Miller)
  3. **Salary & Promotion Negotiation** (Marcus Vance)
  4. **Doctor & Clinic Consultation** (Dr. Emma Watson)
  5. **Airport Check-in & Gate Assistance** (Alex Rivera)
  6. **International Conference Networking** (Olivia Sterling)
- **Live Mission Checklist**: 3 structured goals per scenario that automatically tick off as you speak.
- Recorded to Supabase `user_roleplays` on completion with bonus XP!

### 6. 📚 Vocabulary Power Builder & Quizzes
- **3D Flashcards Mode**: Flip cards with smooth 3D animations to reveal part of speech, definitions, example sentences, collocations, and pronunciation audio.
- **Interactive Quiz Mode**: 4 multiple-choice contextual questions with instant explanations and score tracking.
- Filterable by CEFR proficiency (Beginner, Intermediate, Advanced).
- Real-time sync with Supabase `user_vocabulary`.

### 7. 📊 Progress Dashboard & Gamification
- **Streak Tracker**: Daily streak counter with flame animation to build daily consistency.
- **Weekly Speaking Minutes Chart**: Visual bar graph tracking speaking time Monday through Sunday.
- **Level & XP Progress**: Dynamic rank progression (e.g., Level 3: Fluent Communicator).
- **Supabase Speaking History**: Real database session records with timestamps, transcripts, scores, and audio playback.
- **8 Collectible Badges**:
  - *First Words*, *Ignite the Flame*, *Unstoppable Habit*, *Crystal Clear*, *Method Actor*, *Lexicon Legend*, *Silver Tongue*, and *Dynamic Conversationalist*.

### 8. 🧭 Personalized Learning Plans
- Customizable focus:
  - *Career & Executive Fluency*
  - *Everyday Conversational Flow*
  - *Accent Polish & Pronunciation*
  - *Global Travel & Situational English*
- Daily 15-minute tailored micro-learning roadmap with progress tracking.

---

## 📁 Project Structure

```
project1/
├── index.html                 # Main web application entry point
├── start-server.bat           # 1-click Windows server launcher
├── server.ps1                 # Lightweight PowerShell HTTP server
├── README.md                  # Project documentation
├── css/
│   └── styles.css             # Custom animations & 3D perspective styles
├── supabase/
│   └── schema.sql             # PostgreSQL schema, tables, RLS policies & triggers
└── js/
    ├── data.js                # Curriculum data, challenges, twisters, vocabulary & scenarios
    ├── speechService.js       # Web Speech API recognition, synthesis & audio recording engine
    ├── aiService.js           # Multi-persona conversational engine & grammar analyzer
    ├── supabaseService.js     # Supabase backend client, auth, profiles & session sync
    ├── bundle.js              # Aggregated component bundle
    └── components/
        ├── Icons.js           # Clean SVG icon components
        ├── AuthModal.js       # Supabase Sign In / Sign Up & Config Modal
        ├── Navbar.js          # Header navigation, streak, level dropdown & user menu
        ├── HeroSection.js     # Hero banner, personalized daily roadmap & level switcher
        ├── DailyChallenges.js # Speaking challenges, live visualizer & audio recorder
        ├── AiConversation.js  # Conversational AI partner with speech recognition
        ├── PronunciationStudio.js # Phonetic IPA drills & word accuracy checker
        ├── RoleplayScenarios.js   # Real-life scenario simulations & mission checklists
        ├── VocabQuiz.js       # 3D Flashcards & multiple choice quiz
        ├── ProgressDashboard.js   # Weekly charts, Supabase session logs & achievement badges
        ├── PersonalizedPlanModal.js # Diagnostic & goal-setting modal
        └── SettingsModal.js   # Voice customization, mic test & Supabase credentials
```

---

## 💡 Browser Tips for Web Speech API
- **Best Browsers**: Google Chrome or Microsoft Edge provide native, zero-setup support for speech recognition (`webkitSpeechRecognition`) and text-to-speech (`speechSynthesis`).
- **Microphone Access**: When prompted by your browser, click **"Allow"** to enable speech input.
- **Localhost vs File**: For the most reliable microphone access in Chrome, run `start-server.bat` so the app is served from `http://localhost:3000/`.
