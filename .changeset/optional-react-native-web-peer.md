---
'@utilitywarehouse/hearth-react-native': patch
---

💅 [ENHANCEMENT]: `react-native-web` is now an optional peer dependency

`react-native-web` is only needed when running Hearth React Native components on the web. Native-only apps no longer see a missing peer dependency warning for it.

**Developer changes**:

No action is required. If you render Hearth React Native components on the web, keep `react-native-web` installed.
