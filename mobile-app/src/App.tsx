import '../global.css';
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import HomeScreen from './screens/HomeScreen';
import SettingsScreen from './screens/SettingsScreen';
import { colors } from './theme';

const { width } = Dimensions.get('window');

type RootTab = 'home' | 'settings';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<RootTab>('home');

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />

      {/* Header — equivalente a .site-header de la web */}
      <View className="bg-white border-b border-border shadow-sm">
        {/* Logo — mismo tratamiento que .logo-container img (height: 48px en web) */}
        <View className="items-center justify-center py-2.5 px-5">
          <Image
            source={require('../assets/logo.png')}
            style={{ width: Math.min(width - 40, 380), height: 48 }}
            resizeMode="contain"
          />
        </View>

        {/* Nav tabs — equivalentes a .main-nav a de la web */}
        <View className="flex-row px-1.5">
          <TouchableOpacity
            className={`flex-1 py-[11px] items-center border-b-[3px] mx-0.5 ${
              currentScreen === 'home' ? 'border-accent' : 'border-transparent'
            }`}
            onPress={() => setCurrentScreen('home')}
          >
            <Text
              className={`text-[15px] ${
                currentScreen === 'home'
                  ? 'text-accent font-semibold'
                  : 'text-body font-medium'
              }`}
            >
              Contenidos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 py-[11px] items-center border-b-[3px] mx-0.5 ${
              currentScreen === 'settings' ? 'border-accent' : 'border-transparent'
            }`}
            onPress={() => setCurrentScreen('settings')}
          >
            <Text
              className={`text-[15px] ${
                currentScreen === 'settings'
                  ? 'text-accent font-semibold'
                  : 'text-body font-medium'
              }`}
            >
              Notificaciones
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="flex-1 bg-bg">
        {currentScreen === 'home' ? <HomeScreen /> : <SettingsScreen />}
      </View>
    </SafeAreaView>
  );
}
