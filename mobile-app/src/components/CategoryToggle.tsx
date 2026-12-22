import React, { useState, useEffect } from 'react';
import { Alert, View, Text, Switch } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Category } from '../config/categories';
import { subscribeToTopic, unsubscribeFromTopic } from '../services/notifications';
import { colors } from '../theme';

interface CategoryToggleProps {
  category: Category;
}

export default function CategoryToggle({ category }: CategoryToggleProps) {
  const [isEnabled, setIsEnabled] = useState(false);
  const { id, label, description, icon, topic } = category;
  const storageKey = `@subscription_${id}`;

  useEffect(() => {
    const loadState = async () => {
      try {
        const value = await AsyncStorage.getItem(storageKey);
        if (value !== null) setIsEnabled(value === 'true');
      } catch (e) {
        console.error('Error cargando estado de AsyncStorage', e);
      }
    };
    loadState();
  }, [storageKey]);

  const toggleSwitch = async (newValue: boolean) => {
    const previousValue = isEnabled;
    setIsEnabled(newValue);
    try {
      const succeeded = newValue
        ? await subscribeToTopic(topic)
        : await unsubscribeFromTopic(topic);
      if (!succeeded) {
        throw new Error('La operación de notificaciones no se completó');
      }
      await AsyncStorage.setItem(storageKey, String(newValue));
    } catch (e) {
      console.error('Error cambiando el estado del topic', e);
      setIsEnabled(previousValue);
      Alert.alert(
        'No se pudo actualizar la suscripción',
        'Comprueba los permisos y que Firebase esté configurado para esta versión de la app.'
      );
    }
  };

  return (
    // .module-card: white, border --border-color, shadow-md, rounded-2xl
    <View className="flex-row items-center justify-between bg-white border border-border p-4 mb-3 rounded-2xl shadow-md">
      <View className="flex-row items-center flex-1">
        <Text className="text-[26px] mr-3.5">{icon}</Text>
        <View className="flex-1 pr-2.5">
          {/* .module-card h2 */}
          <Text className="text-[16px] font-semibold text-primary mb-[3px]">
            {label}
          </Text>
          {/* cuerpo */}
          <Text className="text-[13px] text-body leading-[24px]">
            {description}
          </Text>
        </View>
      </View>
      {/* Switch: colores --accent / --border-color */}
      <Switch
        trackColor={{ false: colors.border, true: colors.accent }}
        thumbColor={colors.white}
        ios_backgroundColor={colors.border}
        onValueChange={toggleSwitch}
        value={isEnabled}
      />
    </View>
  );
}
