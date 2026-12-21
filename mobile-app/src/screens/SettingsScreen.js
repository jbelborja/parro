import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { categories } from '../config/categories';
import CategoryToggle from '../components/CategoryToggle';

export default function SettingsScreen() {
  const openWebsite = async () => {
    await WebBrowser.openBrowserAsync('https://la-vid.org');
  };

  return (
    <ScrollView
      className="flex-1 bg-bg"
      contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
    >
      {/* Cabecera — similar a .content-wrapper h2 en la web */}
      <View className="mb-[22px] pt-1">
        <Text className="text-[22px] font-bold text-primary mb-1.5">
          Notificaciones
        </Text>
        <Text className="text-[16px] text-body leading-[24px]">
          Elige los temas sobre los que deseas recibir avisos cuando se publique nuevo contenido en la web.
        </Text>
      </View>

      {/* Lista de categorías — .module-card equivalente */}
      <View className="mb-[22px]">
        {categories.map((cat) => (
          <CategoryToggle key={cat.id} category={cat} />
        ))}
      </View>

      {/* Info box — equivalente al cuadro PDF con borde izquierdo azul */}
      <View className="bg-blue-50 border-l-4 border-accent rounded-lg p-4 mb-[22px]">
        <Text className="text-[15px] font-semibold text-primary mb-1.5">
          Sobre las notificaciones
        </Text>
        <Text className="text-[13px] text-body leading-[24px]">
          Las notificaciones se envían automáticamente cuando el sitio web de la parroquia publica nuevas noticias, lecturas o actividades.
        </Text>
      </View>

      {/* Botón de enlace a la web — .footer-col a / accent button */}
      <TouchableOpacity
        className="bg-accent py-3.5 px-5 rounded-lg items-center shadow-md"
        onPress={openWebsite}
      >
        <Text className="text-white text-[15px] font-semibold">
          Visitar web de la Parroquia →
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
