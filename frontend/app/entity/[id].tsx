import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert, ActivityIndicator, Platform } from 'react-native';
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
          <Ionicons name="leaf" size={20} color={getColor()} />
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
          <View style={styles.ndviSegmentedBar}>
            {[...Array(12)].map((_, i) => {
              const segmentScore = (i / 11) * 100;
              const isActive = segmentScore <= score;
              return (
                <View
                  key={i}
                  style={[
                    styles.ndviSegment,
                    { 
                      backgroundColor: isActive ? (segmentScore > 50 ? '#4ADE80' : segmentScore > 25 ? '#F59E0B' : '#EF4444') : (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'),
                      opacity: isActive ? 1 : 0.3
                    }
                  ]}
                />
              );
            })}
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
          <Ionicons name="cube" size={20} color={getColor()} />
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
            <Ionicons name="warning" size={14} color="#EF4444" />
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
          <Ionicons name="arrow-back" size={24} color={isDark ? '#FFFFFF' : '#0A1628'} />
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
                size={28}
                color="#4ADE80"
              />
            </View>
            <View style={styles.entityInfo}>
              <Text style={[styles.entityName, isDark ? styles.textLight : styles.textDark]}>{name}</Text>
              <Text style={[styles.entityAddress, isDark ? styles.subtitleLight : styles.subtitleDark]}>{address}</Text>
              <Text style={[styles.entityPhone, isDark ? styles.subtitleLight : styles.subtitleDark]}>{entity.phone}</Text>
            </View>
          </View>

          {/* Quick Actions (Pill-shaped) */}
          <View style={styles.quickActions}>
            <TouchableOpacity style={[styles.actionPill, styles.callPill]} onPress={handleCall}>
              <Ionicons name="call" size={20} color="#FFFFFF" />
              <Text style={styles.actionPillText}>{t('call')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionPill, styles.whatsappPill]} onPress={handleWhatsApp}>
              <Ionicons name="logo-whatsapp" size={20} color="#FFFFFF" />
              <Text style={styles.actionPillText}>{t('whatsapp')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionPill, styles.directionsPill, batterySaverMode && styles.disabledBtn]}
              onPress={batterySaverMode ? undefined : handleDirections}
              disabled={batterySaverMode}
            >
              <Ionicons name="navigate" size={20} color="#FFFFFF" />
              <Text style={styles.actionPillText}>{t('directions')}</Text>
            </TouchableOpacity>
          </View>
          {batterySaverMode && (
            <View style={styles.batterySaverNotice}>
              <Ionicons name="battery-half" size={14} color="#F59E0B" />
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
                <Ionicons name="refresh" size={18} color="#0A1628" />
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
                  <Ionicons name="trending-up" size={20} color="#3B82F6" />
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
                  <Ionicons name="card" size={20} color={entity.creditStatus === 'Good' ? '#4ADE80' : '#EF4444'} />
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
            <Ionicons name="time" size={20} color="#3B82F6" />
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
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="sparkles" size={20} color="#4ADE80" />
              <Text style={[styles.aiTitle, isDark ? styles.textLight : styles.textDark]}>
                {t('aiNextBestAction')}
              </Text>
            </View>
            {loadingAi && <ActivityIndicator size="small" color="#4ADE80" />}
          </View>

          {/* Product to Pitch */}
          <View style={styles.aiSection}>
            <View style={styles.aiSectionHeader}>
              <View style={[styles.aiIconBg, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
                <Ionicons name="cube-outline" size={16} color="#3B82F6" />
              </View>
              <Text style={[styles.aiSectionTitle, isDark ? styles.textLight : styles.textDark]}>{t('productToPitch')}</Text>
            </View>
            <Text style={[styles.aiSectionContent, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {language === 'hi' ? aiRecommendation.productToPitchHi : aiRecommendation.productToPitch}
            </Text>
          </View>

          {/* Promotional Mechanic */}
          <View style={styles.aiSection}>
            <View style={styles.aiSectionHeader}>
              <View style={[styles.aiIconBg, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="pricetag-outline" size={16} color="#F59E0B" />
              </View>
              <Text style={[styles.aiSectionTitle, isDark ? styles.textLight : styles.textDark]}>{t('promotionalMechanic')}</Text>
            </View>
            <Text style={[styles.aiSectionContent, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {language === 'hi' ? aiRecommendation.promotionalMechanicHi : aiRecommendation.promotionalMechanic}
            </Text>
          </View>

          {/* Agronomic Advice */}
          <View style={styles.aiSection}>
            <View style={styles.aiSectionHeader}>
              <View style={[styles.aiIconBg, { backgroundColor: 'rgba(74, 222, 128, 0.15)' }]}>
                <Ionicons name="leaf-outline" size={16} color="#4ADE80" />
              </View>
              <Text style={[styles.aiSectionTitle, isDark ? styles.textLight : styles.textDark]}>{t('agronomicAdvice')}</Text>
            </View>
            <Text style={[styles.aiSectionContent, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {language === 'hi' ? aiRecommendation.agronomicAdviceHi : aiRecommendation.agronomicAdvice}
            </Text>
          </View>

          {/* Explainable AI */}
          <View style={styles.explainableBox}>
            <View style={styles.explainableHeader}>
              <Ionicons name="information-circle" size={16} color="#0EA5E9" />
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
          <Ionicons name="play-circle" size={24} color="#0A1628" />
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
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  backBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  textLight: {
    color: '#FFFFFF',
  },
  textDark: {
    color: '#111827',
  },
  subtitleLight: {
    color: 'rgba(255, 255, 255, 0.65)',
  },
  subtitleDark: {
    color: 'rgba(17, 24, 39, 0.65)',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardDark: {
    backgroundColor: '#112540',
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
  },
  entityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  entityIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entityInfo: {
    flex: 1,
    marginLeft: 16,
  },
  entityName: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  entityAddress: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
  },
  entityPhone: {
    fontSize: 13,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 24,
    gap: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  callPill: {
    backgroundColor: '#3B82F6', // Blue
  },
  whatsappPill: {
    backgroundColor: '#25D366', // Green
  },
  directionsPill: {
    backgroundColor: '#8B5CF6', // Purple
  },
  actionPillText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  healthContainer: {
    marginBottom: 12,
  },
  healthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  healthTitle: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  healthBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  healthBarBg: {
    flex: 1,
    height: 10,
    borderRadius: 5,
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
    borderRadius: 5,
  },
  healthScore: {
    fontSize: 16,
    fontWeight: '800',
  },
  ndviSegmentedBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 12,
  },
  ndviSegment: {
    flex: 1,
    marginHorizontal: 2,
    borderRadius: 2,
  },
  cropInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  cropLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  cropValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  inventoryContainer: {},
  inventoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  inventoryTitle: {
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
    letterSpacing: 0.5,
  },
  inventoryValue: {
    fontSize: 16,
    fontWeight: '800',
  },
  inventoryBar: {
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
  },
  inventoryFill: {
    height: '100%',
    borderRadius: 5,
  },
  lowInventoryAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    padding: 10,
    borderRadius: 8,
  },
  lowInventoryText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '600',
  },
  restockBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F59E0B',
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
    gap: 8,
  },
  restockBtnText: {
    color: '#0A1628',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  historyItem: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  historyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 6,
    marginRight: 14,
  },
  historyContent: {
    flex: 1,
  },
  historyAction: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  historyTime: {
    fontSize: 12,
    fontWeight: '500',
  },
  aiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  aiSection: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(150,150,150,0.1)',
  },
  aiSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  aiIconBg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  aiSectionContent: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
    marginLeft: 42, // align with text
  },
  explainableBox: {
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginTop: 4,
    borderWidth: 1,
    borderColor: 'rgba(14, 165, 233, 0.2)',
  },
  explainableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  explainableTitle: {
    color: '#0EA5E9',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  explainableText: {
    color: '#0284C7',
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 36 : 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  startVisitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4ADE80',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 10,
    elevation: 4,
    shadowColor: '#4ADE80',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  startVisitText: {
    color: '#0A1628',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  disabledBtn: {
    opacity: 0.4,
  },
  batterySaverNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    padding: 12,
    borderRadius: 8,
  },
  batterySaverText: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '600',
  },
  distributorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distributorItem: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  distributorIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  distributorLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  distributorValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  distributorDivider: {
    width: 1,
    height: 60,
    backgroundColor: 'rgba(150,150,150,0.2)',
  },
});
