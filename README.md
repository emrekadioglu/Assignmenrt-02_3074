# Pay Calculator · COMP3074 Assignment 2

React Native for Android, built with Expo SDK 54. The project runs in Expo Go. Native Android project generation is unnecessary for this workflow.

## Run on an Android emulator

1. Install Node.js 22 LTS (22.13 or later), npm, Git and Android Studio. Follow the [Expo emulator setup](https://docs.expo.dev/workflow/android-studio-emulator/) to install Android SDK Platform Tools and configure your environment.
2. In Android Studio, open Device Manager, create a Pixel virtual phone using an Android 15 system image and start it. Wait for the home screen. Run `adb devices` in a terminal and confirm an emulator appears as `device`.
3. Install [Expo Go for SDK 54 on Android Emulator](https://expo.dev/go?device=false&platform=android&sdkVersion=54). Drag the downloaded APK onto the running virtual phone. Use the matching version if a newer Expo Go reports an incompatible SDK.
4. Open the extracted PayCalculator directory in a terminal and run these commands in order.

```sh
npm ci
npm test
npm run android
```

Keep Metro running. Press **a** in its terminal to reopen Android. If Metro cannot connect, stop it with Ctrl+C, run `adb reverse tcp:8081 tcp:8081` and then `npx expo start --localhost --android --clear` using the default port.

## Record the demonstration

Record the emulator window using your computer's screen recorder. Start before opening the project. The following are expected outputs for manual verification. Enter 20 for 20%. Grey placeholders are examples and must be filled in.

| Hours | Rate | Tax % | Pay | Overtime pay | Total pay | Tax |
|---:|---:|---:|---:|---:|---:|---:|
|35|20|20|$700.00|$0.00|$700.00|$140.00|
|40|20|20|$800.00|$0.00|$800.00|$160.00|
|45|20|20|$800.00|$150.00|$950.00|$160.00|

1. Launch the app on the virtual phone. Enter all three values in the first row and tap **Calculate pay**. Scroll to show all four outputs.
2. Change hours to 40, calculate again, then repeat with 45. Explain that five overtime hours at $30 add $150. Tax stays at $160 because the brief taxes only the $800 regular pay.
3. Tap **Menu**, then **About**. Show the full name and ID. Tap **Back to Main** and check the previous result remains visible.
4. Check that clearing a field removes old results and tapping Calculate shows an error. Try 101 for tax. Correct it and recalculate. Stop recording and play the video back to verify legibility.

## Code walkthrough and interview practice

**Where does state live?** App.js stores the active screen, three input strings and calculation response in App. Controlled TextInputs keep partial entries editable. Updating a field clears the previous answer. Main unmounts when About opens, but App keeps its state.

**Why do the formulas work at 40 hours?** In pay.js, Math.min(hours, 40) caps regular hours and Math.max(hours - 40, 0) prevents negative overtime. Only excess hours earn 1.5 times the rate. Total is gross pay. Tax is reported separately. Calculations use unrounded numbers and money() formats each output to cents.

**How does navigation work?** React Native's [DrawerLayoutAndroid](https://reactnative.dev/docs/0.81/drawerlayoutandroid) provides the Android drawer. A ref opens and closes it. Selecting an item changes the screen state. [BackHandler](https://reactnative.dev/docs/0.81/backhandler) handles an open drawer first, then About, and otherwise lets Android handle Back. The effect removes its listener on cleanup.

**What prevents bad input?** The decimal keyboard helps entry. The parser independently checks the entire string, accepts a comma or decimal point, rejects empty and negative values, and limits tax to 0–100%. student.json stores the name and ID as strings.

## Git and submission

Create an empty private repository and give the marker access, subject to course instructions. The source and recording include a student ID. From the project directory, replace YOUR_REPOSITORY_URL before running the remote command.

```sh
git init
git add .
git commit -m "Implement React Native pay calculator and Android drawer"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

Verify the marker can access the link. Check that the repository contains the same version demonstrated in the recording, including package-lock.json and tests. Follow the complete submission list on page 3 of the brief.
