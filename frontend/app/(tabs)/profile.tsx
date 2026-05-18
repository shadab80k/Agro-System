import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Modal, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useGlobal, Product } from '../../src/context/GlobalContext';

export default function ProfileScreen() {
  const {
    t, language, sunlightMode, setSunlightMode, setLanguage,
    batterySaverMode, setBatterySaverMode,
    logout, isOffline, setIsOffline, products,
  } = useGlobal();
  const isDark = !sunlightMode;
  const [catalogVisible, setCatalogVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  const ProgressBar = ({ value, color }: { value: number; color: string }) => (
    <View style={[styles.progressBg, isDark ? styles.progressBgDark : styles.progressBgLight]}>
      <View style={[styles.progressFill, { width: `${value}%`, backgroundColor: color }]} />
    </View>
  );

  const MenuItem = ({ icon, label, onPress, danger, badge }: { icon: string; label: string; onPress: () => void; danger?: boolean; badge?: string }) => (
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
      {badge && (
        <View style={styles.badgeContainer}>
          <Ionicons name="cloud-offline" size={10} color="#4ADE80" />
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
      <Ionicons name="chevron-forward" size={18} color={isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'} />
    </TouchableOpacity>
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Insecticide': return '#EF4444';
      case 'Fungicide': return '#3B82F6';
      case 'Seed Treatment': return '#F59E0B';
      case 'Herbicide': return '#4ADE80';
      default: return '#6B7280';
    }
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const name = language === 'hi' ? item.nameHi : item.name;
    const desc = language === 'hi' ? item.descriptionHi : item.description;
    const cat = language === 'hi' ? item.categoryHi : item.category;
    const catColor = getCategoryColor(item.category);

    return (
      <View style={[styles.productCard, isDark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.productHeader}>
          <View style={[styles.productIcon, { backgroundColor: `${catColor}20` }]}>
            <Ionicons name="cube" size={18} color={catColor} />
          </View>
          <View style={styles.productInfo}>
            <Text style={[styles.productName, isDark ? styles.textLight : styles.textDark]}>{name}</Text>
            <View style={styles.productMeta}>
              <View style={[styles.categoryBadge, { backgroundColor: `${catColor}20` }]}>
                <Text style={[styles.categoryText, { color: catColor }]}>{cat}</Text>
              </View>
              <Text style={[styles.productPrice, { color: '#4ADE80' }]}>{item.price}</Text>
            </View>
          </View>
        </View>
        <Text style={[styles.productDesc, isDark ? styles.subtitleLight : styles.subtitleDark]}>{desc}</Text>
        <View style={styles.productFooter}>
          <View style={[styles.stockBadge, { backgroundColor: item.inStock ? 'rgba(74,222,128,0.15)' : 'rgba(239,68,68,0.15)' }]}>
            <View style={[styles.stockDot, { backgroundColor: item.inStock ? '#4ADE80' : '#EF4444' }]} />
            <Text style={{ color: item.inStock ? '#4ADE80' : '#EF4444', fontSize: 10, fontWeight: '600' }}>
              {item.inStock ? t('inStock') : t('outOfStock')}
            </Text>
          </View>
          {item.offlineAvailable && (
            <View style={styles.offlineBadge}>
              <Ionicons name="cloud-offline" size={10} color="#3B82F6" />
              <Text style={styles.offlineBadgeText}>{t('offlineAvailable')}</Text>
            </View>
          )}
        </View>
      </View>
    );
  };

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
          onPress={() => setCatalogVisible(true)}
          badge={t('offlineAvailable')}
        />
      </View>

      <View style={styles.menuSection}>
        <MenuItem
          icon="settings"
          label={t('settings')}
          onPress={() => setSettingsVisible(true)}
        />
      </View>

      {/* Offline Simulator */}
      <View style={[styles.themeToggle, isDark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.themeInfo}>
          <Ionicons name="cloud-offline" size={18} color="#EF4444" />
          <Text style={[styles.themeLabel, isDark ? styles.textLight : styles.textDark]}>
            Simulate Offline Mode
          </Text>
        </View>
        <Switch
          value={isOffline}
          onValueChange={setIsOffline}
          trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#EF4444' }}
          thumbColor="#FFFFFF"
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
            <Text style={[styles.langBtnText, language === 'en' ? styles.langBtnTextActive : (isDark ? styles.langBtnTextDark : styles.langBtnTextLight)]}>
              EN
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.langBtn, language === 'hi' && styles.langBtnActive]}
            onPress={() => setLanguage('hi')}
          >
            <Text style={[styles.langBtnText, language === 'hi' ? styles.langBtnTextActive : (isDark ? styles.langBtnTextDark : styles.langBtnTextLight)]}>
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
        <Switch
          value={sunlightMode}
          onValueChange={setSunlightMode}
          trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#4ADE80' }}
          thumbColor="#FFFFFF"
        />
      </View>

      <View style={styles.menuSection}>
        <MenuItem
          icon="log-out"
          label={t('logout')}
          onPress={handleLogout}
          danger
        />
      </View>

      {/* ==================== PRODUCT CATALOG MODAL ==================== */}
      <Modal visible={catalogVisible} animationType="slide" presentationStyle="pageSheet">
        <View style={[styles.modalContainer, isDark ? styles.darkBg : styles.lightBg]}>
          <View style={[styles.modalHeader, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]}>
            <TouchableOpacity onPress={() => setCatalogVisible(false)}>
              <Ionicons name="close" size={24} color={isDark ? '#FFFFFF' : '#0A1628'} />
            </TouchableOpacity>
            <Text style={[styles.modalTitle, isDark ? styles.textLight : styles.textDark]}>
              {t('productCatalogTitle')}
            </Text>
            <View style={{ width: 24 }} />
          </View>

          <FlatList
            data={products}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.modalContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </Modal>

      {/* ==================== SETTINGS MODAL ==================== */}
      <Modal visible={settingsVisible} animationType="slide" presentationStyle="pageSheet">
        <View style={[styles.modalContainer, isDark ? styles.darkBg : styles.lightBg]}>
          <View style={[styles.modalHeader, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]}>
            <TouchableOpacity onPress={() => setSettingsVisible(false)}>
              <Ionicons name="close" size={24} color={isDark ? '#FFFFFF' : '#0A1628'} />
            </TouchableOpacity>
            <Text style={[styles.modalTitle, isDark ? styles.textLight : styles.textDark]}>
              {t('settings')}
            </Text>
            <View style={{ width: 24 }} />
          </View>

          <ScrollView contentContainerStyle={styles.modalContent} showsVerticalScrollIndicator={false}>
            {/* Display Settings */}
            <Text style={[styles.settingsGroupTitle, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {t('displaySettings')}
            </Text>
            <View style={[styles.settingsCard, isDark ? styles.cardDark : styles.cardLight]}>
              <View style={styles.settingsRow}>
                <View style={styles.settingsRowLeft}>
                  <Ionicons name="sunny" size={18} color="#F59E0B" />
                  <Text style={[styles.settingsLabel, isDark ? styles.textLight : styles.textDark]}>
                    {t('sunlightMode')}
                  </Text>
                </View>
                <Switch
                  value={sunlightMode}
                  onValueChange={setSunlightMode}
                  trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#4ADE80' }}
                  thumbColor="#FFFFFF"
                />
              </View>
              <View style={styles.settingsDivider} />
              <View style={styles.settingsRow}>
                <View style={styles.settingsRowLeft}>
                  <Ionicons name="battery-half" size={18} color="#EF4444" />
                  <Text style={[styles.settingsLabel, isDark ? styles.textLight : styles.textDark]}>
                    {t('batterySaver')}
                  </Text>
                </View>
                <Switch
                  value={batterySaverMode}
                  onValueChange={setBatterySaverMode}
                  trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#EF4444' }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>

            {/* Language Settings */}
            <Text style={[styles.settingsGroupTitle, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {t('selectLanguage')}
            </Text>
            <View style={[styles.settingsCard, isDark ? styles.cardDark : styles.cardLight]}>
              <TouchableOpacity
                style={[styles.langOptionRow, language === 'en' && styles.langOptionActive]}
                onPress={() => setLanguage('en')}
              >
                <Text style={[styles.langOptionText, isDark ? styles.textLight : styles.textDark]}>
                  English
                </Text>
                {language === 'en' && <Ionicons name="checkmark-circle" size={20} color="#4ADE80" />}
              </TouchableOpacity>
              <View style={styles.settingsDivider} />
              <TouchableOpacity
                style={[styles.langOptionRow, language === 'hi' && styles.langOptionActive]}
                onPress={() => setLanguage('hi')}
              >
                <Text style={[styles.langOptionText, isDark ? styles.textLight : styles.textDark]}>
                  हिंदी
                </Text>
                {language === 'hi' && <Ionicons name="checkmark-circle" size={20} color="#4ADE80" />}
              </TouchableOpacity>
            </View>

            {/* General Settings */}
            <Text style={[styles.settingsGroupTitle, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {t('general')}
            </Text>
            <View style={[styles.settingsCard, isDark ? styles.cardDark : styles.cardLight]}>
              <View style={styles.settingsRow}>
                <View style={styles.settingsRowLeft}>
                  <Ionicons name="cloud-offline" size={18} color="#F59E0B" />
                  <Text style={[styles.settingsLabel, isDark ? styles.textLight : styles.textDark]}>
                    Simulate Offline
                  </Text>
                </View>
                <Switch
                  value={isOffline}
                  onValueChange={setIsOffline}
                  trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#F59E0B' }}
                  thumbColor="#FFFFFF"
                />
              </View>
              <View style={styles.settingsDivider} />
              <View style={styles.settingsRow}>
                <View style={styles.settingsRowLeft}>
                  <Ionicons name="notifications" size={18} color="#3B82F6" />
                  <Text style={[styles.settingsLabel, isDark ? styles.textLight : styles.textDark]}>
                    {t('notifications')}
                  </Text>
                </View>
                <Switch
                  value={true}
                  trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#4ADE80' }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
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
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(74,222,128,0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  badgeText: {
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
  },
  langBtnTextActive: {
    color: '#0A1628',
  },
  langBtnTextDark: {
    color: 'rgba(255,255,255,0.6)',
  },
  langBtnTextLight: {
    color: 'rgba(10,22,40,0.5)',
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
  // ==================== MODAL STYLES ====================
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  modalContent: {
    padding: 16,
    paddingBottom: 40,
  },
  // ==================== PRODUCT CARD STYLES ====================
  productCard: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  productHeader: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  productIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInfo: {
    flex: 1,
    marginLeft: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  productMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  categoryText: {
    fontSize: 9,
    fontWeight: '600',
  },
  productPrice: {
    fontSize: 13,
    fontWeight: '700',
  },
  productDesc: {
    fontSize: 11,
    lineHeight: 16,
    marginBottom: 8,
  },
  productFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  stockDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  offlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(59,130,246,0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  offlineBadgeText: {
    color: '#3B82F6',
    fontSize: 8,
    fontWeight: '500',
  },
  // ==================== SETTINGS STYLES ====================
  settingsGroupTitle: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 4,
  },
  settingsCard: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  settingsRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  settingsLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  settingsDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginHorizontal: 14,
  },
  langOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  langOptionActive: {
    backgroundColor: 'rgba(74,222,128,0.06)',
  },
  langOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
