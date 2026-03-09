# vocab Learners

English vocabulary learning app for Bangla speakers. Built with React Native (Expo), fully offline using local JSON data.

## Features

- **Three levels**: Basic, Intermediate, Advanced (each expandable to 2000 words via JSON)
- **Daily Words**: 5 random words per day, persisted until the next day
- **Search**: Filter by English word or Bangla meaning
- **Favorites**: Save words with AsyncStorage
- **Pronunciation**: Speak the word using expo-speech
- **Modern UI**: Rounded cards, soft shadows, Duolingo-style learning layout

## Tech Stack

- Expo (React Native)
- Expo Router (file-based navigation)
- expo-speech, expo-haptics, expo-linear-gradient, expo-status-bar
- @react-native-async-storage/async-storage
- TypeScript

## Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npx expo start
   ```

3. Run on device/simulator:
   - Press `a` for Android
   - Press `i` for iOS
   - Or scan the QR code with Expo Go

## Project Structure

```
├── app/
│   ├── _layout.tsx          # Root stack + status bar
│   ├── index.tsx            # Redirect to tabs
│   ├── (tabs)/
│   │   ├── _layout.tsx      # Bottom tabs (Home, Search, Favorites)
│   │   ├── index.tsx        # Home screen
│   │   ├── search.tsx       # Search screen
│   │   └── favorites.tsx    # Favorites screen
│   ├── word-list/[level].tsx # Word list (basic | intermediate | advanced)
│   ├── word-detail.tsx      # Word detail + pronounce + favorite
│   └── daily-words.tsx      # Daily 5 words
├── components/
│   ├── LevelCard.tsx        # Home level / action cards
│   └── WordCard.tsx         # Word row for lists
├── constants/
│   └── theme.ts             # Colors, spacing, shadows
├── types/
│   └── vocabulary.ts        # WordItem, Level
├── utils/
│   ├── loadWords.ts         # Load/search words from JSON
│   ├── dailyWords.ts        # Daily word set (AsyncStorage)
│   └── favorites.ts         # Favorites (AsyncStorage)
└── assets/
    └── data/
        ├── basic_words.json
        ├── intermediate_words.json
        └── advanced_words.json
```

## Data Format

Each word in the JSON files:

```json
{
  "word": "ability",
  "bangla": "ক্ষমতা",
  "example_basic": "I have the ability to swim.",
  "example_intermediate": "She has the ability to solve problems quickly.",
  "example_advanced": "Leadership requires the ability to make difficult decisions."
}
```

Add more entries to each file to grow the vocabulary (e.g. up to 2000 per level).

## Extending the App

The structure is ready for:

- **Quizzes**: Add a quiz screen and logic that picks words from loaded data
- **Progress**: Persist completed words or levels in AsyncStorage
- **AI/Translation**: Plug in an API later; word and Bangla fields are already in place

## Scripts

- `npm start` / `npx expo start` — Start Expo
- `npm run android` — Android
- `npm run ios` — iOS
- `npm run web` — Web (limited)
- `npm run lint` — Lint
