import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Modal, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useGlobal, Product } from '../../src/context/GlobalContext';
import AnimatedCounter from '../../src/components/AnimatedCounter';
import { styles } from './profileStyles';

export default function ProfileScreen() {
  const {
    t, language, sunlightMode, setSunlightMode, setLanguage,
    batterySaverMode, setBatterySaverMode,
    logout, isOffline, setIsOffline, products,
    dailyTarget, pendingSyncCount,
  } = useGlobal();
  const isDark = !sunlightMode;
  const [catalogVisible, setCatalogVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      Alert.alert('Sync Complete', 'All data has been synced successfully.');
    }, 2000);
  };

  const visitsCurrent = dailyTarget.visits.current;
  const visitsTarget = dailyTarget.visits.target;
  const visitsPct = Math.min((visitsCurrent / visitsTarget) * 100, 100);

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
        <Text style={[styles.productDesc, isDark ? styles.subLight : styles.subDark]}>{desc}</Text>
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

  const SettingsListItem = ({ icon, iconBg, label, value, onPress }: { icon: string; iconBg: string; label: string; value?: string; onPress: () => void }) => (
    <TouchableOpacity style={styles.settingsItem} onPress={onPress} activeOpacity={0.6}>
      <View style={[styles.settingsIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={icon as any} size={20} color="#FFFFFF" />
      </View>
      <Text style={[styles.settingsLabel, isDark ? styles.textLight : styles.textDark]}>{label}</Text>
      {value && <Text style={[styles.settingsValue, isDark ? styles.subLight : styles.subDark]}>{value}</Text>}
      <Ionicons name="chevron-forward" size={18} color={isDark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.25)'} />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, isDark ? styles.darkBg : styles.lightBg]} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

      {/* ═══════════ 1. REP HEADER ═══════════ */}
      <View style={[styles.headerCard, isDark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.avatarRing}>
          <View style={styles.avatarInner}>
            <Text style={styles.avatarText}>RK</Text>
          </View>
        </View>
        <Text style={[styles.headerName, isDark ? styles.textLight : styles.textDark]}>Rajesh Kumar</Text>
        <Text style={[styles.headerRole, isDark ? styles.subLight : styles.subDark]}>Territory Sales Executive</Text>
        <Text style={[styles.headerTerritory, isDark ? styles.subLight : styles.subDark]}>Haryana Zone — North</Text>
        <View style={styles.repIdBadge}>
          <Ionicons name="id-card" size={12} color="#4ADE80" />
          <Text style={styles.repIdText}>REP-HRY-0042</Text>
        </View>
        <TouchableOpacity style={styles.editBtn} onPress={() => setEditModalVisible(true)} activeOpacity={0.8}>
          <Ionicons name="create-outline" size={18} color="#0A1628" />
          <Text style={styles.editBtnText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* ═══════════ 2. PERFORMANCE ANALYTICS ═══════════ */}
      <Text style={[styles.sectionTitle, isDark ? styles.subLight : styles.subDark]}>📊  {t('myPerformance')}</Text>
      <View style={[styles.perfCard, isDark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.perfHeader}>
          <View style={styles.perfHeaderLeft}>
            <Ionicons name="stats-chart" size={20} color="#4ADE80" />
            <Text style={[styles.perfTitle, isDark ? styles.textLight : styles.textDark]}>{t('myPerformance')}</Text>
          </View>
          <View style={styles.perfBadge}>
            <Text style={styles.perfBadgeText}>{t('thisMonth')}</Text>
          </View>
        </View>
        <View style={styles.statsRow}>
          <View style={[styles.statCard, isDark ? styles.statCardDark : styles.statCardLight]}>
            <AnimatedCounter targetValue={87} style={[styles.statValue, isDark ? styles.textLight : styles.textDark]} />
            <Text style={[styles.statLabel, isDark ? styles.subLight : styles.subDark]}>{t('totalVisits')}</Text>
            <View style={[styles.progBg, isDark ? styles.progBgDark : styles.progBgLight]}>
              <View style={[styles.progFill, { width: '87%', backgroundColor: '#4ADE80' }]} />
            </View>
          </View>
          <View style={[styles.statCard, isDark ? styles.statCardDark : styles.statCardLight]}>
            <AnimatedCounter targetValue={72} suffix="%" style={[styles.statValue, isDark ? styles.textLight : styles.textDark]} />
            <Text style={[styles.statLabel, isDark ? styles.subLight : styles.subDark]}>{t('conversionRate')}</Text>
            <View style={[styles.progBg, isDark ? styles.progBgDark : styles.progBgLight]}>
              <View style={[styles.progFill, { width: '72%', backgroundColor: '#3B82F6' }]} />
            </View>
          </View>
          <View style={[styles.statCard, isDark ? styles.statCardDark : styles.statCardLight]}>
            <AnimatedCounter targetValue={8} prefix="₹" suffix=".2K" style={[styles.statValue, isDark ? styles.textLight : styles.textDark]} />
            <Text style={[styles.statLabel, isDark ? styles.subLight : styles.subDark]}>{t('avgOrderValue')}</Text>
            <View style={[styles.progBg, isDark ? styles.progBgDark : styles.progBgLight]}>
              <View style={[styles.progFill, { width: '65%', backgroundColor: '#F59E0B' }]} />
            </View>
          </View>
        </View>

        {/* Monthly Visits Progress Bar */}
        <View style={[styles.visitProgSection, isDark ? styles.statCardDark : styles.statCardLight]}>
          <View style={styles.visitProgHeader}>
            <Text style={[styles.visitProgLabel, isDark ? styles.subLight : styles.subDark]}>Monthly Visits</Text>
            <Text style={[styles.visitProgCount, isDark ? styles.textLight : styles.textDark]}>
              {visitsCurrent} / {visitsTarget}
            </Text>
          </View>
          <View style={[styles.visitProgBg, isDark ? styles.progBgDark : styles.progBgLight]}>
            <View style={[styles.visitProgFill, { width: `${visitsPct}%` }]} />
          </View>
        </View>
      </View>

      {/* ═══════════ 3. OFFLINE & SYNC MANAGER ═══════════ */}
      <Text style={[styles.sectionTitle, isDark ? styles.subLight : styles.subDark]}>☁️  Data Sync</Text>
      <View style={[styles.syncCard, isDark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.syncHeader}>
          <Ionicons name="cloud-done" size={22} color="#3B82F6" />
          <Text style={[styles.syncTitle, isDark ? styles.textLight : styles.textDark]}>Offline & Sync Manager</Text>
        </View>

        <View style={[styles.syncStatusRow, isDark ? styles.statCardDark : styles.statCardLight]}>
          <View style={styles.syncStatusLeft}>
            <View style={[styles.syncDot, { backgroundColor: isOffline ? '#EF4444' : '#4ADE80' }]} />
            <Text style={[styles.syncStatusText, isDark ? styles.textLight : styles.textDark]}>
              {isOffline ? t('offline') : t('online')}
            </Text>
          </View>
          <Text style={[styles.syncTime, isDark ? styles.subLight : styles.subDark]}>Last Synced: Today, 2:30 PM</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, paddingHorizontal: 4 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Ionicons name="cloud-offline" size={16} color="#F59E0B" />
            <Text style={[{ fontSize: 13, fontWeight: '500' }, isDark ? styles.textLight : styles.textDark]}>Simulate Offline</Text>
          </View>
          <Switch
            value={isOffline}
            onValueChange={setIsOffline}
            trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#EF4444' }}
            thumbColor="#FFFFFF"
          />
        </View>

        <TouchableOpacity style={[styles.syncBtn, syncing && { opacity: 0.7 }]} onPress={handleSync} disabled={syncing} activeOpacity={0.8}>
          <Ionicons name={syncing ? 'sync' : 'cloud-upload'} size={22} color="#FFFFFF" />
          <Text style={styles.syncBtnText}>{syncing ? 'Syncing...' : 'Force Sync Data'}</Text>
        </TouchableOpacity>

        {pendingSyncCount > 0 && (
          <View style={styles.pendingRow}>
            <Ionicons name="warning" size={14} color="#F59E0B" />
            <Text style={styles.pendingText}>{pendingSyncCount} records pending sync</Text>
          </View>
        )}
      </View>

      {/* ═══════════ 4. SETTINGS & PREFERENCES ═══════════ */}
      <Text style={[styles.sectionTitle, isDark ? styles.subLight : styles.subDark]}>⚙️  Settings & Preferences</Text>
      <View style={[styles.settingsCard, isDark ? styles.cardDark : styles.cardLight]}>
        <SettingsListItem
          icon="language"
          iconBg="#8B5CF6"
          label={t('selectLanguage')}
          value={language === 'en' ? 'English' : 'हिंदी'}
          onPress={() => setLanguage(language === 'en' ? 'hi' : 'en')}
        />
        <View style={[styles.settingsDivider, isDark ? styles.dividerDark : styles.dividerLight]} />
        <SettingsListItem
          icon={sunlightMode ? 'sunny' : 'moon'}
          iconBg="#F59E0B"
          label={t('sunlightMode')}
          value={sunlightMode ? 'On' : 'Off'}
          onPress={() => setSunlightMode(!sunlightMode)}
        />
        <View style={[styles.settingsDivider, isDark ? styles.dividerDark : styles.dividerLight]} />
        <SettingsListItem
          icon="book"
          iconBg="#4ADE80"
          label={t('productCatalog')}
          value={t('offlineAvailable')}
          onPress={() => setCatalogVisible(true)}
        />
        <View style={[styles.settingsDivider, isDark ? styles.dividerDark : styles.dividerLight]} />
        <SettingsListItem
          icon="headset"
          iconBg="#3B82F6"
          label="Contact Helpdesk"
          onPress={() => Alert.alert('Helpdesk', 'Call: 1800-200-AGRO\nEmail: support@agroai.com')}
        />
      </View>

      {/* ═══════════ 5. LOGOUT ═══════════ */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.7}>
        <Ionicons name="log-out-outline" size={22} color="#EF4444" />
        <Text style={styles.logoutText}>{t('logout')}</Text>
      </TouchableOpacity>

      {/* ═══════════ EDIT PROFILE MODAL ═══════════ */}
      <Modal visible={editModalVisible} transparent animationType="fade">
        <View style={styles.editModalOverlay}>
          <View style={[styles.editModalCard, isDark ? styles.cardDark : styles.cardLight]}>
            <Ionicons name="person-circle" size={64} color="#4ADE80" style={{ marginBottom: 16 }} />
            <Text style={[styles.editModalTitle, isDark ? styles.textLight : styles.textDark]}>Edit Profile</Text>
            <Text style={[styles.editModalSub, isDark ? styles.subLight : styles.subDark]}>
              Profile editing will be available in the next update. Stay tuned!
            </Text>
            <TouchableOpacity style={styles.editModalBtn} onPress={() => setEditModalVisible(false)}>
              <Text style={styles.editModalBtnText}>Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ═══════════ PRODUCT CATALOG MODAL ═══════════ */}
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
          <FlatList data={products} renderItem={renderProduct} keyExtractor={(item) => item.id} contentContainerStyle={styles.modalContent} showsVerticalScrollIndicator={false} />
        </View>
      </Modal>

      {/* ═══════════ SETTINGS MODAL ═══════════ */}
      <Modal visible={settingsVisible} animationType="slide" presentationStyle="pageSheet">
        <View style={[styles.modalContainer, isDark ? styles.darkBg : styles.lightBg]}>
          <View style={[styles.modalHeader, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]}>
            <TouchableOpacity onPress={() => setSettingsVisible(false)}>
              <Ionicons name="close" size={24} color={isDark ? '#FFFFFF' : '#0A1628'} />
            </TouchableOpacity>
            <Text style={[styles.modalTitle, isDark ? styles.textLight : styles.textDark]}>{t('settings')}</Text>
            <View style={{ width: 24 }} />
          </View>
          <ScrollView contentContainerStyle={styles.modalContent} showsVerticalScrollIndicator={false}>
            <Text style={[styles.settingsGroupTitle, isDark ? styles.subLight : styles.subDark]}>{t('displaySettings')}</Text>
            <View style={[styles.smCard, isDark ? styles.cardDark : styles.cardLight]}>
              <View style={styles.settingsRow}>
                <View style={styles.settingsRowLeft}>
                  <Ionicons name="sunny" size={18} color="#F59E0B" />
                  <Text style={[styles.smLabel, isDark ? styles.textLight : styles.textDark]}>{t('sunlightMode')}</Text>
                </View>
                <Switch value={sunlightMode} onValueChange={setSunlightMode} trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#4ADE80' }} thumbColor="#FFFFFF" />
              </View>
              <View style={styles.smDivider} />
              <View style={styles.settingsRow}>
                <View style={styles.settingsRowLeft}>
                  <Ionicons name="battery-half" size={18} color="#EF4444" />
                  <Text style={[styles.smLabel, isDark ? styles.textLight : styles.textDark]}>{t('batterySaver')}</Text>
                </View>
                <Switch value={batterySaverMode} onValueChange={setBatterySaverMode} trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#EF4444' }} thumbColor="#FFFFFF" />
              </View>
            </View>
            <Text style={[styles.settingsGroupTitle, isDark ? styles.subLight : styles.subDark]}>{t('selectLanguage')}</Text>
            <View style={[styles.smCard, isDark ? styles.cardDark : styles.cardLight]}>
              <TouchableOpacity style={[styles.langOptionRow, language === 'en' && styles.langOptionActive]} onPress={() => setLanguage('en')}>
                <Text style={[styles.langOptionText, isDark ? styles.textLight : styles.textDark]}>English</Text>
                {language === 'en' && <Ionicons name="checkmark-circle" size={20} color="#4ADE80" />}
              </TouchableOpacity>
              <View style={styles.smDivider} />
              <TouchableOpacity style={[styles.langOptionRow, language === 'hi' && styles.langOptionActive]} onPress={() => setLanguage('hi')}>
                <Text style={[styles.langOptionText, isDark ? styles.textLight : styles.textDark]}>हिंदी</Text>
                {language === 'hi' && <Ionicons name="checkmark-circle" size={20} color="#4ADE80" />}
              </TouchableOpacity>
            </View>
            <Text style={[styles.settingsGroupTitle, isDark ? styles.subLight : styles.subDark]}>{t('general')}</Text>
            <View style={[styles.smCard, isDark ? styles.cardDark : styles.cardLight]}>
              <View style={styles.settingsRow}>
                <View style={styles.settingsRowLeft}>
                  <Ionicons name="cloud-offline" size={18} color="#F59E0B" />
                  <Text style={[styles.smLabel, isDark ? styles.textLight : styles.textDark]}>Simulate Offline</Text>
                </View>
                <Switch value={isOffline} onValueChange={setIsOffline} trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#F59E0B' }} thumbColor="#FFFFFF" />
              </View>
              <View style={styles.smDivider} />
              <View style={styles.settingsRow}>
                <View style={styles.settingsRowLeft}>
                  <Ionicons name="notifications" size={18} color="#3B82F6" />
                  <Text style={[styles.smLabel, isDark ? styles.textLight : styles.textDark]}>{t('notifications')}</Text>
                </View>
                <Switch value={true} trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)', true: '#4ADE80' }} thumbColor="#FFFFFF" />
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* ═══════════ EDIT PROFILE MODAL ═══════════ */}
      <Modal visible={editModalVisible} transparent animationType="fade">
        <View style={styles.editModalOverlay}>
          <View style={[styles.editModalCard, isDark ? styles.cardDark : styles.cardLight]}>
            <Ionicons name="person-circle" size={64} color="#4ADE80" style={{ marginBottom: 16 }} />
            <Text style={[styles.editModalTitle, isDark ? styles.textLight : styles.textDark]}>Edit Profile</Text>
            <Text style={[styles.editModalSub, isDark ? styles.subLight : styles.subDark]}>
              Profile editing will be available in the next update. Stay tuned!
            </Text>
            <TouchableOpacity style={styles.editModalBtn} onPress={() => setEditModalVisible(false)}>
              <Text style={styles.editModalBtnText}>Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
