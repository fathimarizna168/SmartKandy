# SmartKandy – Smart City and Urban Living

A React Native (Expo) app with three screens: Login, Signup and Home.

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator.

## Structure

```
App.js                          Navigation between the three screens
src/theme.js                    Colours
src/validation.js               Form checks
src/components/FormField.js     Label + text input + error message
src/components/PrimaryButton.js Button used on Login and Signup
src/components/DetailsModal.js  Panel that opens from a Home card
src/screens/LoginScreen.js
src/screens/SignupScreen.js
src/screens/HomeScreen.js
assets/                         Photos and logos
```

## Components on the Home page

ScrollView, TextInput, Switch, ActivityIndicator, Alert, Modal, FlatList, Image and TouchableOpacity.

## Limits

There is no server. Accounts are not saved, and the city data is sample data.
