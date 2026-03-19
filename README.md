# Track Run

## Description

Mobile app for building and executing custom interval running workouts.

## Problem

Controlling interval transitions manually during training is distracting and breaks pacing.
Track Run automates this process with a configurable step series, countdown, and voice alerts.

## Current Features

- Build a custom workout series with `run` and `walk` steps
- Set each step duration in minutes
- Remove individual steps or clear the entire series
- Start, pause, and reset workout execution
- Automatic transition between steps
- Voice countdown (`3, 2, 1`) and spoken transition alerts
- Workout finished voice notification

## Tech Stack

- React Native
- Expo
- Expo Router
- expo-speech

## Running the project

```bash
npm install
npx expo start
```

Use:
- `a` in terminal to open Android
- `i` in terminal to open iOS (macOS only)
- Expo Go QR code for device testing

## Documentation

Project documentation is available in the `/docs` folder.
