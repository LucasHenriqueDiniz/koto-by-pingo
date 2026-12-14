import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // The Play package name (decision D13). android/app/build.gradle reads it from the copy `cap sync`
  // makes. The Java package and namespace there are the same name, written out: change all three
  // together, and never after the first upload to Play.
  appId: 'com.pingo.japones',
  // The name under the icon is in android/app/src/main/res/values/strings.xml. Keep them the same.
  appName: 'Pingo Japonês',
  // The output of `build:android`, not the site's dist/public: the site carries AdSense and sign-in.
  webDir: 'dist/android',
  // `server` stays at its defaults on purpose. Progress is in the localStorage of their origin,
  // https://localhost, so another hostname or scheme would open the app with everything lost.
};

export default config;
