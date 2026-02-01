# Keyboard + Header Issue Reproduction

This repository demonstrates an issue where the navigation header moves up when the keyboard opens on Android with edge-to-edge mode enabled.

## The Issue

On Android with edge-to-edge mode (which is enabled by default in Expo SDK 53+), when a keyboard opens:

1. **Expected behavior**: The screen content should adjust to make room for the keyboard, but the header should stay fixed at the top.

2. **Actual behavior**: The entire screen, including the navigation header, moves up and can disappear off the top of the screen.

This happens because edge-to-edge mode breaks the standard Android `windowSoftInputMode="adjustResize"` behavior.

## Environment

- Expo SDK 54
- React Native 0.81.5
- react-native-screens 4.16.0
- Android with edge-to-edge enabled (default in SDK 53+)

## Steps to Reproduce

1. Clone this repository
2. Run `npm install`
3. Run `npx expo run:android`
4. Tap on the text input at the bottom of Tab One
5. Observe how the header moves up when the keyboard appears

## Video/Screenshots

[Add screenshots or video here]

## Related Issues

- https://github.com/expo/expo/issues/36685
- https://github.com/react-navigation/react-navigation/issues/11479
- https://github.com/react-native-community/discussions-and-proposals/discussions/827

## Workarounds Attempted

1. **KeyboardAvoidingView with different behaviors** - Does not prevent header from moving
2. **react-native-keyboard-controller** - Does not prevent header from moving
3. **Disabling the header** - Works, but loses navigation header functionality

## Expected Fix

The navigation header should be excluded from keyboard avoidance calculations and remain fixed at the top of the screen.
