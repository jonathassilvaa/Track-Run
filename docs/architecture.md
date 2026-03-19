# Architecture

## Stack

- React Native
- Expo
- Expo Router
- expo-speech

## Architecture Pattern

Component-based architecture with hooks for business logic and a service layer for voice output.

## Current Project Structure

- `app/index.tsx` - app entry that renders the training screen
- `app/_layout.tsx` - root stack layout from Expo Router
- `app/screens/TrainingScreen.js` - main screen for building and running workouts
- `app/services/speechService.js` - speech abstraction using `expo-speech`
- `src/components/CustomButton.js` - reusable action button with variants
- `src/components/SelectableButton.js` - selectable type button (run/walk)
- `src/components/StepCard.js` - card to display and remove steps
- `src/hooks/useTrainingBuilder.js` - series state management (add/remove/reset)
- `src/hooks/useTrainingTimer.js` - timer execution lifecycle and transitions
- `src/styles/colors.js` - shared color tokens

## Module Responsibilities

### UI Layer

`TrainingScreen` orchestrates user interaction:
- builds the training series
- displays step list
- displays execution state and timer
- exposes start/pause/reset actions

### Domain/State Layer

- `useTrainingBuilder` manages the editable series
- `useTrainingTimer` controls timing, step transitions, and workout lifecycle state

### Service Layer

`speechService` centralizes voice feedback and prevents overlapping speech.
