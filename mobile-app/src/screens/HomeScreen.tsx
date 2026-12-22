import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import {
  fetchLatestContent,
  type ContentItem,
  type ContentSection,
} from '../services/content';
import { colors } from '../theme';

const TABS: { id: ContentSection; label: string }[] = [
  { id: 'noticias', label: 'Noticias' },
  { id: 'toma-y-lee', label: 'Toma y lee' },
];

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<ContentSection>('noticias');
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async (tab: ContentSection, isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    const data = await fetchLatestContent(tab);
    setItems(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData(activeTab);
  }, [activeTab, loadData]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData(activeTab, true);
    setRefreshing(false);
  };

  const handleOpenItem = async (item: ContentItem) => {
    const targetUrl = item.pdf || item.permalink;
    if (targetUrl) await WebBrowser.openBrowserAsync(targetUrl);
  };

  const cleanSummary = (text?: string) => {
    if (!text) return '';
    let cleaned = text.replace(/!\[.*?\]\(.*?\)/g, '');
    cleaned = cleaned.replace(/\[(.*?)\]\(.*?\)/g, '$1');
    cleaned = cleaned.replace(/<[^>]*>?/gm, '');
    // Decode common HTML entities from Hugo-generated summaries
    cleaned = cleaned
      .replace(/&hellip;/g, '…')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&nbsp;/g, ' ')
      .replace(/&ndash;/g, '–')
      .replace(/&mdash;/g, '—')
      .replace(/&laquo;/g, '«')
      .replace(/&raquo;/g, '»')
      .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)));
    return cleaned.trim();
  };

  const renderItem = ({ item }: { item: ContentItem }) => {
    const summary = cleanSummary(item.summary);
    const isNoticias = activeTab === 'noticias';
    return (
      // .module-card equivalente: white bg, border, shadow-md, rounded-2xl
      <TouchableOpacity
        className="bg-white rounded-2xl border border-border p-[18px] mb-3.5 shadow-md"
        activeOpacity={0.75}
        onPress={() => handleOpenItem(item)}
      >
        {/* Cabecera de tarjeta: badge de categoría + fecha */}
        <View className="flex-row justify-between items-center mb-2">
          <View
            className={`px-2 py-[3px] rounded-md ${
              isNoticias ? 'bg-blue-50' : 'bg-green-50'
            }`}
          >
            <Text className="text-[11px] font-bold text-accent tracking-[0.6px]">
              {isNoticias ? 'NOTICIA' : 'TOMA Y LEE'}
            </Text>
          </View>
          {item.date ? (
            <Text className="text-[13px] text-muted">{item.date}</Text>
          ) : null}
        </View>

        {/* Título — .module-card h2 */}
        <Text className="text-[18px] font-bold text-primary leading-[22px] mb-1.5">
          {item.title}
        </Text>

        {/* Resumen */}
        {summary ? (
          <Text
            className="text-[16px] text-body leading-[24px] mb-3"
            numberOfLines={3}
          >
            {summary}
          </Text>
        ) : null}

        {/* Pie: enlace de acción */}
        <View className="border-t border-border pt-2.5 mt-1">
          <Text className="text-[13px] font-semibold text-accent">
            {item.pdf ? 'Abrir lectura (PDF)' : 'Leer en la web'} →
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View className="flex-1 bg-bg">
      {/* Tab selector — inspirado en el menú principal de la web */}
      <View className="flex-row bg-white border-b border-border shadow-sm">
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            className={`flex-1 py-[13px] px-2 items-center border-b-[3px] ${
              activeTab === tab.id ? 'border-accent' : 'border-transparent'
            }`}
            onPress={() => setActiveTab(tab.id)}
          >
            <Text
              className={`text-[15px] ${
                activeTab === tab.id
                  ? 'text-accent font-semibold'
                  : 'text-muted font-medium'
              }`}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Contenido */}
      {loading ? (
        <View className="flex-1 justify-center items-center p-6">
          <ActivityIndicator size="large" color={colors.accent} />
          <Text className="mt-3 text-[13px] text-muted">
            Cargando publicaciones...
          </Text>
        </View>
      ) : items.length === 0 ? (
        <View className="flex-1 justify-center items-center p-6">
          <Text className="text-[16px] font-semibold text-primary mb-1 text-center">
            No hay contenidos disponibles
          </Text>
          <Text className="text-[13px] text-muted text-center">
            Desliza hacia abajo para actualizar.
          </Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item, index) => item.permalink || String(index)}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 16, paddingBottom: 28 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[colors.accent]}
              tintColor={colors.accent}
            />
          }
        />
      )}
    </View>
  );
}
