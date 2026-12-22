/// <reference types="node" />
import { existsSync } from 'node:fs';
import path from 'node:path';
import type { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => {
  const hasGoogleServicePlist = existsSync(
    path.join(__dirname, 'GoogleService-Info.plist')
  );
  const hasGoogleServicesJson = existsSync(
    path.join(__dirname, 'google-services.json')
  );

  const plugins: NonNullable<ExpoConfig['plugins']> = [
    ...(hasGoogleServicePlist
      ? (['@react-native-firebase/app', '@react-native-firebase/messaging'] as NonNullable<
          ExpoConfig['plugins']
        >)
      : []),
    [
      'expo-notifications',
      {
        icon: './assets/icon.png',
      },
    ],
    [
      '@jbelborja/expo-kit/plugin',
      {
        kotlinVersion: '1.9.25',
        iosDeploymentTarget: '13.4',
        firebaseNativePods: true,
        swiftVersion: '5.0',
      },
    ],
  ];

  return {
    ...config,
    name: 'Parroquia La Vid',
    slug: 'parroquia-la-vid',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    splash: {
      image: './assets/logo.png',
      resizeMode: 'contain',
      backgroundColor: '#F5EEF8',
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.jbelborja.parro',
      ...(hasGoogleServicePlist
        ? { googleServicesFile: './GoogleService-Info.plist' }
        : {}),
      infoPlist: {
        UIBackgroundModes: ['remote-notification'],
      },
    },
    android: {
      package: 'com.jbelborja.parro',
      versionCode: 1,
      ...(hasGoogleServicesJson
        ? { googleServicesFile: './google-services.json' }
        : {}),
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#F5EEF8',
      },
    },
    web: {
      favicon: './assets/favicon.png',
    },
    plugins,
  };
};
