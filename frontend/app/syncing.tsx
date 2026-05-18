import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useGlobal } from '../src/context/GlobalContext';

export default function SyncingScreen() {
  const { t, language, sunlightMode, setIsAuthenticated } = useGlobal();
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);
  const isDark = !sunlightMode;

  const stages = [
    { en: 'Loading routes...', hi: 'रूट लोड हो रहे हैं...' },
    { en: 'Syncing alerts...', hi: 'अलर्ट सिंक हो रहे हैं...' },
    { en: 'Fetching weather...', hi: 'मौसम लोड हो रहा है...' },
    { en: 'Preparing dashboard...', hi: 'डैशबोर्ड तैयार हो रहा है...' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAuthenticated(true);
          router.replace('/(tabs)/dashboard');
          return 100;
        }
        return prev + 4;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 25) setStage(0);
    else if (progress < 50) setStage(1);
    else if (progress < 75) setStage(2);
    else setStage(3);
  }, [progress]);

  const currentStage = stages[stage];

  return (
    <View style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}>
      <View style={styles.content}>
        <View style={[styles.iconCircle, isDark ? styles.iconCircleDark : styles.iconCircleLight]}>
          <Ionicons name="sync" size={36} color="#4ADE80" />
        </View>

        <Text style={[styles.title, isDark ? styles.textLight : styles.textDark]}>
          {t('syncingData')}
        </Text>

        <View style={styles.progressContainer}>
          <View style={[styles.progressBg, isDark ? styles.progressBgDark : styles.progressBgLight]}>
            <View style={[styles.progressBar, { width: `${progress}%` }]} />
          </View>
          <Text style={[styles.progressText, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            {progress}%
          </Text>
        </View>

        <Text style={[styles.stageText, isDark ? styles.subtitleLight : styles.subtitleDark]}>
          {language === 'hi' ? currentStage.hi : currentStage.en}
        </Text>
      </View>

      <View style={styles.stagesContainer}>
        {stages.map((s, i) => (
          <View key={i} style={styles.stageItem}>
            <View style={[
              styles.stageIndicator,
              i <= stage ? styles.stageActive : (isDark ? styles.stageInactiveDark : styles.stageInactiveLight)
            ]}>
              {i < stage ? (
                <Ionicons name="checkmark" size={10} color="#0A1628" />
              ) : i === stage ? (
                <ActivityIndicator size="small" color="#0A1628" />
              ) : null}
            </View>
            <Text style={[
              styles.stageLabel,
              i <= stage ? styles.stageLabelActive : (isDark ? styles.subtitleLight : styles.subtitleDark)
            ]}>
              {language === 'hi' ? s.hi : s.en}
            </Text>
          </View>
        ))}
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
  content: {
    alignItems: 'center',
    marginBottom: 48,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  iconCircleDark: {
    backgroundColor: 'rgba(74, 222, 128, 0.15)',
  },
  iconCircleLight: {
    backgroundColor: 'rgba(74, 222, 128, 0.2)',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
  },
  textLight: {
    color: '#FFFFFF',
  },
  textDark: {
    color: '#0A1628',
  },
  subtitleLight: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  subtitleDark: {
    color: 'rgba(10, 22, 40, 0.5)',
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressBg: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBgDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  progressBgLight: {
    backgroundColor: 'rgba(10, 22, 40, 0.1)',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4ADE80',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '500',
  },
  stageText: {
    fontSize: 13,
  },
  stagesContainer: {
    gap: 12,
  },
  stageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stageIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageActive: {
    backgroundColor: '#4ADE80',
  },
  stageInactiveDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  stageInactiveLight: {
    backgroundColor: 'rgba(10, 22, 40, 0.1)',
  },
  stageLabel: {
    fontSize: 12,
  },
  stageLabelActive: {
    color: '#4ADE80',
  },
});
