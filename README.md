# Edge-to-Edge Keyboard Issue Reproduction

This repository demonstrates an issue where ScrollView content becomes unreachable when the keyboard opens on Android with edge-to-edge mode enabled.

## The Issue

On Android with edge-to-edge mode (enabled by default in Expo SDK 53+), when a keyboard opens:

1. **Expected behavior**: The ScrollView should shrink/adjust so all content remains scrollable above the keyboard.

2. **Actual behavior**: The ScrollView does NOT adjust its bounds. Content at the bottom becomes covered by the keyboard and is unreachable - you cannot scroll to see it.

This happens because edge-to-edge mode breaks the standard Android `windowSoftInputMode="adjustResize"` behavior.

## Environment

- Expo SDK 54
- React Native 0.81.5
- Android with edge-to-edge enabled (default in SDK 53+)

## Steps to Reproduce

1. Clone this repository
2. Run `npm install`
3. Run `npx expo prebuild --platform android`
4. Run `npx expo run:android`
5. On either tab, focus Field 4 or 5
6. Try to scroll down to see Fields 7 and 8
7. **Notice you CANNOT scroll** - the keyboard covers the bottom content

## Key Finding

The issue occurs **with or without** the navigation header. Both tabs in this repro demonstrate the same problem:
- Tab One: Has navigation header
- Tab Two: No header (headerShown: false)

Both tabs have the same scrolling issue, proving this is an **edge-to-edge keyboard handling issue**, not a header-specific issue.

## Related Issues

- https://github.com/expo/expo/issues/36685 - Edge-to-edge keyboard handling
- https://github.com/react-native-community/discussions-and-proposals/discussions/827 - Android 15 edge-to-edge enforcement
- https://github.com/facebook/react-native/issues/53851 - Keyboard cutoff in edge-to-edge mode

## Attempted Workarounds

1. **KeyboardAvoidingView** - Does not fully solve the issue
2. **react-native-keyboard-controller** - Recommended solution but complex setup
3. **Disabling edge-to-edge** - Works but loses modern Android UI

## Expected Fix

When edge-to-edge is enabled, the system should still properly communicate keyboard insets to React Native so that:
- ScrollView bounds adjust when keyboard appears
- All content remains scrollable/reachable
- `windowSoftInputMode="adjustResize"` behavior is preserved or emulated
