import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useGlobal, Language } from '../src/context/GlobalContext';

export default function LanguageSelectScreen() {
  const { setLanguage, sunlightMode } = useGlobal();
  const isDark = !sunlightMode;

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    router.push('/login');
  };

  return (
    <View style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}>
      <View style={styles.header}>
        <View style={[styles.iconCircle, isDark ? styles.iconCircleDark : styles.iconCircleLight]}>
          <Ionicons name="language" size={32} color="#4ADE80" />
        </View>
        <Text style={[styles.title, isDark ? styles.textLight : styles.textDark]}>
          Select Language
        </Text>
        <Text style={[styles.subtitle, isDark ? styles.subtitleLight : styles.subtitleDark]}>
          भाषा चुनें
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.langButton, isDark ? styles.langButtonDark : styles.langButtonLight]}
          onPress={() => handleLanguageSelect('en')}
          activeOpacity={0.8}
        >
          <Text style={[styles.langText, isDark ? styles.textLight : styles.textDark]}>
            English
          </Text>
          <Ionicons name="chevron-forward" size={20} color={isDark ? '#FFFFFF' : '#0A1628'} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.langButton, isDark ? styles.langButtonDark : styles.langButtonLight]}
          onPress={() => handleLanguageSelect('hi')}
          activeOpacity={0.8}
        >
          <Text style={[styles.langText, isDark ? styles.textLight : styles.textDark]}>
            हिंदी
          </Text>
          <Ionicons name="chevron-forward" size={20} color={isDark ? '#FFFFFF' : '#0A1628'} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  darkBg: {
    backgroundColor: '#0A1628',
  },
  lightBg: {
    backgroundColor: '#FFFFFF',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  iconCircleDark: {
    backgroundColor: 'rgba(74, 222, 128, 0.15)',
  },
  iconCircleLight: {
    backgroundColor: 'rgba(74, 222, 128, 0.2)',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 4,
  },
  textLight: {
    color: '#FFFFFF',
  },
  textDark: {
    color: '#0A1628',
  },
  subtitle: {
    fontSize: 14,
  },
  subtitleLight: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  subtitleDark: {
    color: 'rgba(10, 22, 40, 0.6)',
  },
  buttonContainer: {
    gap: 12,
  },
  langButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  langButtonDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  langButtonLight: {
    backgroundColor: 'rgba(10, 22, 40, 0.06)',
  },
  langText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
