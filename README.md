# Rey - React Native Mobile Application

A React Native mobile application featuring login authentication, home screen with custom calendar, and state management using Redux Toolkit.

## Features

- **Login Screen**: Secure authentication with email and password
- **Home Screen**: User dashboard with date/time selection
- **Custom Calendar**: 6-month calendar implementation using Moment.js
- **Time Picker**: Custom time selection component
- **State Management**: Redux Toolkit for application state
- **Navigation**: React Navigation for screen transitions
- **Responsive Design**: Works on both iOS and Android

## Tech Stack

- React Native 0.83.1
- Redux Toolkit for state management
- React Navigation for navigation
- Moment.js for date/time handling
- TypeScript for type safety

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. For iOS (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

4. Run the application:
   ```bash
   # For Android
   npm run android
   
   # For iOS
   npm run ios
   ```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── CustomCalendar.tsx
│   └── TimePicker.tsx
├── hooks/              # Custom hooks
│   └── redux.ts
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx
├── screens/           # Screen components
│   ├── LoginScreen.tsx
│   └── HomeScreen.tsx
└── store/             # Redux store configuration
    ├── store.ts
    └── slices/
        ├── authSlice.ts
        └── dateSlice.ts
```

## API Integration

The app integrates with the Rydeu staging API for authentication:
- Endpoint: `https://new-api-staging.rydeu.com/login`
- Default credentials: `rydeu@email10p.org` / `123456`

## Features Overview

### Login Screen
- Email and password input fields
- Form validation
- Loading states
- Error handling
- Automatic navigation to home screen on success

### Home Screen
- User information display
- Custom 6-month calendar using Moment.js
- Time picker component
- Selected date/time display
- Current date/time display
- Logout functionality

### State Management
- Redux Toolkit for efficient state management
- Separate slices for authentication and date selection
- Async thunks for API calls
- Type-safe Redux hooks

## Development

The project follows React Native best practices:
- TypeScript for type safety
- Component-based architecture
- Proper state management
- Responsive design
- Clean code organization

## Testing

Run tests with:
```bash
npm test
```

## Build

For production builds:
```bash
# Android
cd android && ./gradlew assembleRelease

# iOS
cd ios && xcodebuild -workspace Rey.xcworkspace -scheme Rey -configuration Release
```

---

## Original React Native Setup Instructions

This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

### Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

#### Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

#### Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

##### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

##### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.