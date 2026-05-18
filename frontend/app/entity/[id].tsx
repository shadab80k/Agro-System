import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useGlobal, AIRecommendation } from '../../src/context/GlobalContext';
import { fetchProfile360 } from '../../src/api';

export default function EntityProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, language, sunlightMode, getEntityById, getAIRecommendation, batterySaverMode } = useGlobal();
  const isDark = !sunlightMode;

  const entity = getEntityById(id || '');

  if (!entity) {
    return (
      <View style={[styles.container, isDark ? styles.darkBg : styles.lightBg, styles.centered]}>
        <Text style={[styles.textLight]}>Entity not found</Text>
      </View>
    );
  }

  const name = language === 'hi' ? entity.nameHi : entity.name;
  const address = language === 'hi' ? entity.addressHi : entity.address;
  const mockAiRecommendation = getAIRecommendation(entity);
  
  const [aiRecommendation, setAiRecommendation] = useState<AIRecommendation>(mockAiRecommendation);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (entity.type === 'retailer') {
      const loadProfile360 = async () => {
        setLoadingAi(true);
        const res = await fetchProfile360(entity.id);
        if (res?.success && res.data.nextBestAction && !res.data.nextBestAction.error) {
          const action = res.data.nextBestAction;
          setAiRecommendation({
            productToPitch: action.pitchProduct,
            productToPitchHi: action.pitchProduct, // fallback
            promotionalMechanic: action.promoMechanic,
            promotionalMechanicHi: action.promoMechanic,
            agronomicAdvice: action.agronomicAdvice,
            agronomicAdviceHi: action.agronomicAdvice,
            explainableAI: action.explainableWhy,
            explainableAIHi: action.explainableWhy,
          });
        }
        setLoadingAi(false);
      };
      loadProfile360();
    }
  }, [entity.id]);

  const handleCall = () => {
    Linking.openURL(`tel:${entity.phone}`);
  };

  const handleWhatsApp = () => {
    const phone = entity.phone.replace(/\s/g, '').replace('+', '');
    Linking.openURL(`whatsapp://send?phone=${phone}`);
  };

  const handleDirections = () => {
    const query = encodeURIComponent(address);
    Linking.openURL(`https://maps.google.com/?q=${query}`);
  };

  const handleRequestRestock = () => {
    Alert.alert(
      language === 'hi' ? 'रीस्टॉक अनुरोध' : 'Restock Request',
      language === 'hi' ? 'रीस्टॉक अनुरोध भेजा गया' : 'Restock request has been sent',
      [{ text: 'OK' }]
    );
  };

  const CropHealthBar = ({ score }: { score: number }) => {
    const getColor = () => {
      if (score >= 70) return '#4ADE80';
      if (score >= 40) return '#F59E0B';
      return '#EF4444';
    };

    return (
      <View style={styles.healthContainer}>
        <View style={styles.healthHeader}>
          <Ionicons name="leaf" size={16} color={getColor()} />
          <Text style={[styles.healthTitle, isDark ? styles.textLight : styles.textDark]}>
            {t('cropHealth')}
          </Text>
        </View>
        <View style={styles.healthBarContainer}>
          <View style={[styles.healthBarBg, isDark ? styles.progressBgDark : styles.progressBgLight]}>
            <View style={[styles.healthBarFill, { width: `${score}%`, backgroundColor: getColor() }]} />
          </View>
          <Text style={[styles.healthScore, { color: getColor() }]}>{score}%</Text>
        </View>
        {/* NDVI Simulation */}
        {!batterySaverMode && (
          <View style={styles.ndviGrid}>
            {[...Array(20)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.ndviCell,
                  { backgroundColor: Math.random() > 0.3 ? (score > 50 ? '#4ADE80' : '#F59E0B') : '#EF4444', opacity: 0.6 + Math.random() * 0.4 }
                ]}
              />
            ))}
          </View>
        )}
      </View>
    );
  };

  const InventoryHealthBar = ({ health }: { health: number }) => {
    const getColor = () => {
      if (health >= 60) return '#4ADE80';
      if (health >= 30) return '#F59E0B';
      return '#EF4444';
    };

    return (
      <View style={styles.inventoryContainer}>
        <View style={styles.inventoryHeader}>
          <Ionicons name="cube" size={16} color={getColor()} />
          <Text style={[styles.inventoryTitle, isDark ? styles.textLight : styles.textDark]}>
            {t('inventoryHealth')}
          </Text>
          <Text style={[styles.inventoryValue, { color: getColor() }]}>{health}%</Text>
        </View>
        <View style={[styles.inventoryBar, isDark ? styles.progressBgDark : styles.progressBgLight]}>
          <View style={[styles.inventoryFill, { width: `${health}%`, backgroundColor: getColor() }]} />
        </View>
        {health < 30 && (
          <View style={styles.lowInventoryAlert}>
            <Ionicons name="warning" size={12} color="#EF4444" />
            <Text style={styles.lowInventoryText}>{t('lowInventoryAlert')}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={isDark ? '#FFFFFF' : '#0A1628'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark ? styles.textLight : styles.textDark]}>
          {t('profile360')}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Entity Info Card */}
        <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.entityHeader}>
            <View style={[styles.entityIcon, { backgroundColor: 'rgba(74, 222, 128, 0.15)' }]}>
              <Ionicons
                name={entity.type === 'retailer' ? 'storefront' : entity.type === 'farmer' ? 'leaf' : 'business'}
                size={24}
                color="#4ADE80"
              />
            </View>
            <View style={styles.entityInfo}>
              <Text style={[styles.entityName, isDark ? styles.textLight : styles.textDark]}>{name}</Text>
              <Text style={[styles.entityAddress, isDark ? styles.subtitleLight : styles.subtitleDark]}>{address}</Text>
              <Text style={[styles.entityPhone, isDark ? styles.subtitleLight : styles.subtitleDark]}>{entity.phone}</Text>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity style={[styles.actionBtn, styles.callBtn]} onPress={handleCall}>
              <Ionicons name="call" size={18} color="#FFFFFF" />
              <Text style={styles.actionBtnText}>{t('call')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, styles.whatsappBtn]} onPress={handleWhatsApp}>
              <Ionicons name="logo-whatsapp" size={18} color="#FFFFFF" />
              <Text style={styles.actionBtnText}>{t('whatsapp')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.directionsBtn, batterySaverMode && styles.disabledBtn]}
              onPress={batterySaverMode ? undefined : handleDirections}
              disabled={batterySaverMode}
            >
              <Ionicons name="navigate" size={18} color="#FFFFFF" />
              <Text style={styles.actionBtnText}>{t('directions')}</Text>
            </TouchableOpacity>
          </View>
          {batterySaverMode && (
            <View style={styles.batterySaverNotice}>
              <Ionicons name="battery-half" size={12} color="#F59E0B" />
              <Text style={styles.batterySaverText}>{t('mapsDisabled')}</Text>
            </View>
          )}
        </View>

        {/* Health Indicators */}
        {entity.type === 'farmer' && entity.cropHealthScore !== undefined && (
          <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
            <CropHealthBar score={entity.cropHealthScore} />
            <View style={styles.cropInfo}>
              <Text style={[styles.cropLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>Crop:</Text>
              <Text style={[styles.cropValue, isDark ? styles.textLight : styles.textDark]}>
                {language === 'hi' ? entity.cropTypeHi : entity.cropType} ({entity.acreage} {t('acres')})
              </Text>
            </View>
          </View>
        )}

        {entity.type === 'retailer' && entity.inventoryHealth !== undefined && (
          <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
            <InventoryHealthBar health={entity.inventoryHealth} />
            {entity.inventoryHealth < 30 && (
              <TouchableOpacity style={styles.restockBtn} onPress={handleRequestRestock}>
                <Ionicons name="refresh" size={16} color="#0A1628" />
                <Text style={styles.restockBtnText}>{t('requestRestock')}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Distributor Specific */}
        {entity.type === 'distributor' && (
          <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
            <View style={styles.distributorRow}>
              <View style={styles.distributorItem}>
                <View style={styles.distributorIconWrap}>
                  <Ionicons name="trending-up" size={16} color="#3B82F6" />
                </View>
                <Text style={[styles.distributorLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                  {t('monthlyVolume')}
                </Text>
                <Text style={[styles.distributorValue, isDark ? styles.textLight : styles.textDark]}>
                  ₹{((entity.monthlyVolume || 0) / 1000).toFixed(0)}K
                </Text>
              </View>
              <View style={styles.distributorDivider} />
              <View style={styles.distributorItem}>
                <View style={[styles.distributorIconWrap, { backgroundColor: entity.creditStatus === 'Good' ? 'rgba(74,222,128,0.15)' : 'rgba(239,68,68,0.15)' }]}>
                  <Ionicons name="card" size={16} color={entity.creditStatus === 'Good' ? '#4ADE80' : '#EF4444'} />
                </View>
                <Text style={[styles.distributorLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                  {t('creditStatus')}
                </Text>
                <Text style={[styles.distributorValue, { color: entity.creditStatus === 'Good' ? '#4ADE80' : '#EF4444' }]}>
                  {entity.creditStatus || 'N/A'}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Purchase History / Past Interactions */}
        <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.historyHeader}>
            <Ionicons name="time" size={16} color="#3B82F6" />
            <Text style={[styles.historyTitle, isDark ? styles.textLight : styles.textDark]}>
              {t('purchaseHistory')}
            </Text>
          </View>
          <View style={styles.historyItem}>
            <View style={[styles.historyDot, { backgroundColor: '#4ADE80' }]} />
            <View style={styles.historyContent}>
              <Text style={[styles.historyAction, isDark ? styles.textLight : styles.textDark]}>
                {entity.type === 'farmer' ? (language === 'hi' ? 'डेमो दिया - Amistar Top' : 'Demo Given - Amistar Top') : (language === 'hi' ? 'ऑर्डर दिया - Ampligo' : 'Order Placed - Ampligo')}
              </Text>
              <Text style={[styles.historyTime, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                {entity.lastVisit}
              </Text>
            </View>
          </View>
          <View style={styles.historyItem}>
            <View style={[styles.historyDot, { backgroundColor: '#6B7280' }]} />
            <View style={styles.historyContent}>
              <Text style={[styles.historyAction, isDark ? styles.textLight : styles.textDark]}>
                {entity.type === 'distributor' ? (language === 'hi' ? 'मासिक मिलान' : 'Monthly reconciliation') : (language === 'hi' ? 'नियमित चेक-इन' : 'Routine check-in')}
              </Text>
              <Text style={[styles.historyTime, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                {language === 'hi' ? 'पिछले महीने' : 'Previous month'}
              </Text>
            </View>
          </View>
        </View>

        {/* AI Next Best Action */}
        <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.aiHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="sparkles" size={18} color="#4ADE80" />
              <Text style={[styles.aiTitle, isDark ? styles.textLight : styles.textDark]}>
                {t('aiNextBestAction')}
              </Text>
            </View>
            {loadingAi && <ActivityIndicator size="small" color="#4ADE80" />}
          </View>

          {/* Product to Pitch */}
          <View style={styles.aiSection}>
            <View style={styles.aiSectionHeader}>
              <Ionicons name="cube-outline" size={14} color="#3B82F6" />
              <Text style={[styles.aiSectionTitle, isDark ? styles.subtitleLight : styles.subtitleDark]}>{t('productToPitch')}</Text>
            </View>
            <Text style={[styles.aiSectionContent, isDark ? styles.textLight : styles.textDark]}>
              {language === 'hi' ? aiRecommendation.productToPitchHi : aiRecommendation.productToPitch}
            </Text>
          </View>

          {/* Promotional Mechanic */}
          <View style={styles.aiSection}>
            <View style={styles.aiSectionHeader}>
              <Ionicons name="pricetag-outline" size={14} color="#F59E0B" />
              <Text style={[styles.aiSectionTitle, isDark ? styles.subtitleLight : styles.subtitleDark]}>{t('promotionalMechanic')}</Text>
            </View>
            <Text style={[styles.aiSectionContent, isDark ? styles.textLight : styles.textDark]}>
              {language === 'hi' ? aiRecommendation.promotionalMechanicHi : aiRecommendation.promotionalMechanic}
            </Text>
          </View>

          {/* Agronomic Advice */}
          <View style={styles.aiSection}>
            <View style={styles.aiSectionHeader}>
              <Ionicons name="leaf-outline" size={14} color="#4ADE80" />
              <Text style={[styles.aiSectionTitle, isDark ? styles.subtitleLight : styles.subtitleDark]}>{t('agronomicAdvice')}</Text>
            </View>
            <Text style={[styles.aiSectionContent, isDark ? styles.textLight : styles.textDark]}>
              {language === 'hi' ? aiRecommendation.agronomicAdviceHi : aiRecommendation.agronomicAdvice}
            </Text>
          </View>

          {/* Explainable AI */}
          <View style={styles.explainableBox}>
            <View style={styles.explainableHeader}>
              <Ionicons name="help-circle" size={14} color="#8B5CF6" />
              <Text style={styles.explainableTitle}>{t('whyRecommendation')}</Text>
            </View>
            <Text style={styles.explainableText}>
              {language === 'hi' ? aiRecommendation.explainableAIHi : aiRecommendation.explainableAI}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Start Visit Button */}
      <View style={[styles.footer, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]}>
        <TouchableOpacity
          style={styles.startVisitBtn}
          onPress={() => router.push(`/visit-log/${entity.id}`)}
        >
          <Ionicons name="play-circle" size={20} color="#0A1628" />
          <Text style={styles.startVisitText}>{t('startVisit')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  darkBg: {
    backgroundColor: '#0A1628',
  },
  lightBg: {
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  card: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  cardDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
  },
  entityHeader: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  entityIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entityInfo: {
    flex: 1,
    marginLeft: 12,
  },
  entityName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  entityAddress: {
    fontSize: 11,
    marginBottom: 2,
  },
  entityPhone: {
    fontSize: 11,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  callBtn: {
    backgroundColor: '#4ADE80',
  },
  whatsappBtn: {
    backgroundColor: '#25D366',
  },
  directionsBtn: {
    backgroundColor: '#3B82F6',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  healthContainer: {
    marginBottom: 8,
  },
  healthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  healthTitle: {
    fontSize: 13,
    fontWeight: '600',
  },
  healthBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  healthBarBg: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBgDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  progressBgLight: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  healthBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  healthScore: {
    fontSize: 14,
    fontWeight: '700',
  },
  ndviGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 3,
  },
  ndviCell: {
    width: '18%',
    aspectRatio: 1,
    borderRadius: 4,
  },
  cropInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  cropLabel: {
    fontSize: 11,
  },
  cropValue: {
    fontSize: 11,
    fontWeight: '500',
  },
  inventoryContainer: {},
  inventoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  inventoryTitle: {
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  inventoryValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  inventoryBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  inventoryFill: {
    height: '100%',
    borderRadius: 4,
  },
  lowInventoryAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    padding: 8,
    borderRadius: 6,
  },
  lowInventoryText: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '500',
  },
  restockBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F59E0B',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
    gap: 6,
  },
  restockBtnText: {
    color: '#0A1628',
    fontSize: 12,
    fontWeight: '600',
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  historyItem: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  historyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
    marginRight: 10,
  },
  historyContent: {
    flex: 1,
  },
  historyAction: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 2,
  },
  historyTime: {
    fontSize: 11,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  aiTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  aiSection: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  aiSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  aiSectionTitle: {
    fontSize: 11,
    fontWeight: '600',
  },
  aiSectionContent: {
    fontSize: 12,
    lineHeight: 18,
  },
  explainableBox: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 8,
    padding: 10,
  },
  explainableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  explainableTitle: {
    color: '#8B5CF6',
    fontSize: 11,
    fontWeight: '600',
  },
  explainableText: {
    color: '#8B5CF6',
    fontSize: 11,
    lineHeight: 16,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 32,
  },
  startVisitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4ADE80',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  startVisitText: {
    color: '#0A1628',
    fontSize: 15,
    fontWeight: '600',
  },
  disabledBtn: {
    opacity: 0.4,
  },
  batterySaverNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    padding: 8,
    borderRadius: 6,
  },
  batterySaverText: {
    color: '#F59E0B',
    fontSize: 10,
    fontWeight: '500',
  },
  distributorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distributorItem: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  distributorIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  distributorLabel: {
    fontSize: 10,
  },
  distributorValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  distributorDivider: {
    width: 1,
    height: 50,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
});
