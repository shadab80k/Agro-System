import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useGlobal } from '../../src/context/GlobalContext';

export default function ProfileScreen() {
  const { t, language, sunlightMode, setSunlightMode, setLanguage, logout } = useGlobal();
  const isDark = !sunlightMode;

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  const ProgressBar = ({ value, color }: { value: number; color: string }) => (
    <View style={[styles.progressBg, isDark ? styles.progressBgDark : styles.progressBgLight]}>
      <View style={[styles.progressFill, { width: `${value}%`, backgroundColor: color }]} />
    </View>
  );

  const MenuItem = ({ icon, label, onPress, danger }: { icon: string; label: string; onPress: () => void; danger?: boolean }) => (
    <TouchableOpacity
      style={[styles.menuItem, isDark ? styles.cardDark : styles.cardLight]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.menuIcon, { backgroundColor: danger ? 'rgba(239,68,68,0.15)' : 'rgba(74,222,128,0.15)' }]}>
        <Ionicons name={icon as any} size={18} color={danger ? '#EF4444' : '#4ADE80'} />
      </View>
      <Text style={[styles.menuLabel, isDark ? styles.textLight : styles.textDark, danger && { color: '#EF4444' }]}>
        {label}
      </Text>
      <Ionicons name="chevron-forward" size={18} color={isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'} />
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile Header */}
      <View style={[styles.profileHeader, isDark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>RK</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={[styles.profileName, isDark ? styles.textLight : styles.textDark]}>
            Rajesh Kumar
          </Text>
          <Text style={[styles.profileRole, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            Territory Sales Executive
          </Text>
          <Text style={[styles.profileRegion, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            Haryana Zone - North
          </Text>
        </View>
      </View>

      {/* Performance Card */}
      <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.cardHeader}>
          <Ionicons name="stats-chart" size={16} color="#4ADE80" />
          <Text style={[styles.cardTitle, isDark ? styles.textLight : styles.textDark]}>
            {t('myPerformance')}
          </Text>
          <Text style={[styles.periodBadge, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            {t('thisMonth')}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, isDark ? styles.textLight : styles.textDark]}>87</Text>
            <Text style={[styles.statLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {t('totalVisits')}
            </Text>
            <ProgressBar value={87} color="#4ADE80" />
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, isDark ? styles.textLight : styles.textDark]}>72%</Text>
            <Text style={[styles.statLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {t('conversionRate')}
            </Text>
            <ProgressBar value={72} color="#3B82F6" />
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, isDark ? styles.textLight : styles.textDark]}>₹8.2K</Text>
            <Text style={[styles.statLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {t('avgOrderValue')}
            </Text>
            <ProgressBar value={65} color="#F59E0B" />
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        <MenuItem
          icon="book"
          label={t('productCatalog')}
          onPress={() => {}}
        />
        <View style={styles.offlineTag}>
          <Ionicons name="cloud-offline" size={10} color="#4ADE80" />
          <Text style={styles.offlineText}>{t('offlineAvailable')}</Text>
        </View>
      </View>

      <View style={styles.menuSection}>
        <MenuItem
          icon="settings"
          label={t('settings')}
          onPress={() => {}}
        />
      </View>

      {/* Language Toggle */}
      <View style={[styles.langToggle, isDark ? styles.cardDark : styles.cardLight]}>
        <Text style={[styles.langLabel, isDark ? styles.textLight : styles.textDark]}>
          {t('selectLanguage')}
        </Text>
        <View style={styles.langButtons}>
          <TouchableOpacity
            style={[styles.langBtn, language === 'en' && styles.langBtnActive]}
            onPress={() => setLanguage('en')}
          >
            <Text style={[styles.langBtnText, language === 'en' && styles.langBtnTextActive]}>
              EN
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.langBtn, language === 'hi' && styles.langBtnActive]}
            onPress={() => setLanguage('hi')}
          >
            <Text style={[styles.langBtnText, language === 'hi' && styles.langBtnTextActive]}>
              हि
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Sunlight Mode */}
      <View style={[styles.themeToggle, isDark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.themeInfo}>
          <Ionicons name={sunlightMode ? 'sunny' : 'moon'} size={18} color="#F59E0B" />
          <Text style={[styles.themeLabel, isDark ? styles.textLight : styles.textDark]}>
            {t('sunlightMode')}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.themeBtn, sunlightMode && styles.themeBtnActive]}
          onPress={() => setSunlightMode(!sunlightMode)}
        >
          <View style={[styles.themeIndicator, sunlightMode && styles.themeIndicatorActive]} />
        </TouchableOpacity>
      </View>

      <View style={styles.menuSection}>
        <MenuItem
          icon="log-out"
          label={t('logout')}
          onPress={handleLogout}
          danger
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  darkBg: {
    backgroundColor: '#0A1628',
  },
  lightBg: {
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  textLight: {
    color: '#FFFFFF',
  },
  textDark: {
    color: '#0A1628',
  },
  subtitleLight: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  subtitleDark: {
    color: 'rgba(10, 22, 40, 0.6)',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4ADE80',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#0A1628',
    fontSize: 18,
    fontWeight: '700',
  },
  profileInfo: {
    marginLeft: 14,
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  profileRole: {
    fontSize: 12,
    marginBottom: 2,
  },
  profileRegion: {
    fontSize: 11,
  },
  card: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 6,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  periodBadge: {
    fontSize: 10,
    backgroundColor: 'rgba(74,222,128,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 9,
    marginBottom: 6,
    textAlign: 'center',
  },
  progressBg: {
    width: '70%',
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBgDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  progressBgLight: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  menuSection: {
    marginBottom: 8,
    position: 'relative',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 12,
  },
  offlineTag: {
    position: 'absolute',
    right: 40,
    top: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(74,222,128,0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  offlineText: {
    color: '#4ADE80',
    fontSize: 8,
    fontWeight: '500',
  },
  langToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  langLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  langButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  langBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  langBtnActive: {
    backgroundColor: '#4ADE80',
  },
  langBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.6)',
  },
  langBtnTextActive: {
    color: '#0A1628',
  },
  themeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  themeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  themeLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  themeBtn: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  themeBtnActive: {
    backgroundColor: '#4ADE80',
  },
  themeIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  themeIndicatorActive: {
    alignSelf: 'flex-end',
  },
});
