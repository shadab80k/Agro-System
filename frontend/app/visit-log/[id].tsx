import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useGlobal } from '../../src/context/GlobalContext';

export default function VisitLogScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, language, sunlightMode, getEntityById, markVisitComplete, isOffline } = useGlobal();
  const isDark = !sunlightMode; // When sunlightMode is TRUE, isDark is FALSE (so we apply stark contrast)

  const entity = getEntityById(id || '');

  const [shopClosed, setShopClosed] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [demoGiven, setDemoGiven] = useState(false);
  const [followUpRequired, setFollowUpRequired] = useState(false);
  const [competitorNotes, setCompetitorNotes] = useState('');
  const [locationVerified, setLocationVerified] = useState(false);
  const [verifying, setVerifying] = useState(true);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    // Simulate location verification
    const timer = setTimeout(() => {
      setVerifying(false);
      setLocationVerified(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleMicPress = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Simulate voice recording
      setTimeout(() => {
        setCompetitorNotes(prev => prev + (prev ? ' ' : '') + 'Competitor offering 15% discount on similar products.');
        setIsRecording(false);
      }, 2000);
    }
  };

  const handleSubmit = () => {
    if (!entity) return;

    markVisitComplete(entity.id, {
      orderPlaced,
      demoGiven,
      followUpRequired,
      shopClosed,
      competitorNotes,
    });

    Alert.alert(
      language === 'hi' ? 'सफल' : 'Success',
      t('visitSubmitted'),
      [
        {
          text: 'OK',
          onPress: () => router.replace('/(tabs)/route'),
        },
      ]
    );
  };

  if (!entity) {
    return (
      <View style={[styles.container, isDark ? styles.darkBg : styles.lightBgStark, styles.centered]}>
        <Text style={[isDark ? styles.textLight : styles.textDarkStark]}>Entity not found</Text>
      </View>
    );
  }

  const name = language === 'hi' ? entity.nameHi : entity.name;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.container, isDark ? styles.darkBg : styles.lightBgStark]}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF', borderBottomWidth: isDark ? 0 : 2, borderBottomColor: '#000000' }]}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={isDark ? '#FFFFFF' : '#000000'} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, isDark ? styles.textLight : styles.textDarkStark]}>
            {t('visitLogger')}
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Entity Info */}
          <View style={[styles.card, isDark ? styles.cardDark : styles.cardLightStark]}>
            <View style={styles.entityRow}>
              <View style={[styles.entityIcon, { backgroundColor: isDark ? 'rgba(74, 222, 128, 0.15)' : '#4ADE80' }]}>
                <Ionicons
                  name={entity.type === 'retailer' ? 'storefront' : entity.type === 'farmer' ? 'leaf' : 'business'}
                  size={24}
                  color={isDark ? '#4ADE80' : '#000000'}
                />
              </View>
              <Text style={[styles.entityName, isDark ? styles.textLight : styles.textDarkStark]}>{name}</Text>
            </View>
          </View>

          {/* Location Verification */}
          <View style={[styles.card, isDark ? styles.cardDark : styles.cardLightStark]}>
            <View style={styles.locationRow}>
              <Ionicons
                name={verifying ? 'locate' : locationVerified ? 'checkmark-circle' : 'close-circle'}
                size={24}
                color={verifying ? '#F59E0B' : locationVerified ? (isDark ? '#4ADE80' : '#059669') : '#EF4444'}
              />
              <Text style={[styles.locationText, { color: verifying ? '#F59E0B' : locationVerified ? (isDark ? '#4ADE80' : '#059669') : '#EF4444' }]}>
                {verifying ? t('verifyingLocation') : t('locationVerified')}
              </Text>
            </View>
          </View>

          {/* Shop Closed Toggle */}
          <View style={[styles.card, isDark ? styles.cardDark : styles.cardLightStark, shopClosed && { borderColor: '#EF4444', borderWidth: 2 }]}>
            <View style={styles.toggleRowLarge}>
              <View style={styles.toggleInfo}>
                <Ionicons name="close-circle" size={28} color="#EF4444" />
                <View>
                  <Text style={[styles.toggleLabelLarge, isDark ? styles.textLight : styles.textDarkStark]}>
                    {t('shopClosed')}
                  </Text>
                  {shopClosed && (
                    <Text style={[styles.shopClosedWarning, isDark ? styles.textLight : styles.textDarkStark]}>
                      Inputs hidden. Visit will be logged as incomplete.
                    </Text>
                  )}
                </View>
              </View>
              <Switch
                value={shopClosed}
                onValueChange={setShopClosed}
                trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)', true: '#EF4444' }}
                thumbColor="#FFFFFF"
                style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
              />
            </View>
          </View>

          {/* Visit Outcome (Hidden if shop closed) */}
          {!shopClosed && (
            <>
              <View style={[styles.card, isDark ? styles.cardDark : styles.cardLightStark]}>
                <Text style={[styles.sectionTitle, isDark ? styles.textLight : styles.textDarkStark]}>
                  {t('visitOutcome')}
                </Text>

                <View style={styles.outcomeRow}>
                  <View style={styles.toggleRow}>
                    <View style={styles.toggleInfo}>
                      <Ionicons name="cart" size={20} color={isDark ? '#3B82F6' : '#2563EB'} />
                      <Text style={[styles.outcomeLabel, isDark ? styles.textLight : styles.textDarkStark]}>
                        {t('orderPlaced')}
                      </Text>
                    </View>
                    <Switch
                      value={orderPlaced}
                      onValueChange={setOrderPlaced}
                      trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)', true: isDark ? '#4ADE80' : '#059669' }}
                      thumbColor="#FFFFFF"
                    />
                  </View>

                  <View style={styles.toggleRow}>
                    <View style={styles.toggleInfo}>
                      <Ionicons name="easel" size={20} color={isDark ? '#8B5CF6' : '#7C3AED'} />
                      <Text style={[styles.outcomeLabel, isDark ? styles.textLight : styles.textDarkStark]}>
                        {t('demoGiven')}
                      </Text>
                    </View>
                    <Switch
                      value={demoGiven}
                      onValueChange={setDemoGiven}
                      trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)', true: isDark ? '#4ADE80' : '#059669' }}
                      thumbColor="#FFFFFF"
                    />
                  </View>

                  <View style={styles.toggleRow}>
                    <View style={styles.toggleInfo}>
                      <Ionicons name="calendar" size={20} color={isDark ? '#F59E0B' : '#D97706'} />
                      <Text style={[styles.outcomeLabel, isDark ? styles.textLight : styles.textDarkStark]}>
                        {t('followUpRequired')}
                      </Text>
                    </View>
                    <Switch
                      value={followUpRequired}
                      onValueChange={setFollowUpRequired}
                      trackColor={{ false: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)', true: isDark ? '#4ADE80' : '#059669' }}
                      thumbColor="#FFFFFF"
                    />
                  </View>
                </View>
              </View>

              {/* Competitor Activity Log */}
              <View style={[styles.card, isDark ? styles.cardDark : styles.cardLightStark]}>
                <Text style={[styles.sectionTitle, isDark ? styles.textLight : styles.textDarkStark]}>
                  {t('competitorLog')}
                </Text>

                <View style={styles.textInputContainer}>
                  <TextInput
                    style={[styles.textInput, isDark ? styles.textInputDark : styles.textInputLightStark]}
                    placeholder={language === 'hi' ? 'बोलने के लिए माइक दबाएं...' : 'Tap mic to dictate notes...'}
                    placeholderTextColor={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.5)'}
                    value={competitorNotes}
                    onChangeText={setCompetitorNotes}
                    multiline
                    textAlignVertical="top"
                  />
                  
                  {/* Huge Circular Mic Button */}
                  <TouchableOpacity
                    style={[styles.massiveMicBtn, isRecording && styles.micBtnActive, !isDark && !isRecording && styles.micBtnStark]}
                    onPress={handleMicPress}
                    activeOpacity={0.8}
                  >
                    <Ionicons 
                      name={isRecording ? "stop" : "mic"} 
                      size={32} 
                      color={isRecording ? '#FFFFFF' : (isDark ? '#0A1628' : '#FFFFFF')} 
                    />
                  </TouchableOpacity>
                </View>
                {isRecording && (
                  <View style={styles.recordingIndicator}>
                    <View style={styles.recordingDot} />
                    <Text style={[styles.recordingText, { color: isDark ? '#EF4444' : '#DC2626' }]}>Recording Field Audio...</Text>
                  </View>
                )}
              </View>
            </>
          )}

          {/* Offline Indicator */}
          {isOffline && (
            <View style={styles.offlineCard}>
              <Ionicons name="cloud-offline" size={20} color="#FFFFFF" />
              <Text style={styles.offlineText}>
                {language === 'hi' ? 'ऑफलाइन मोड - डाटा बाद में सिंक होगा' : 'Offline mode - Data will sync later'}
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Submit Button */}
        <View style={[styles.footer, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF', borderTopWidth: isDark ? 0 : 2, borderTopColor: '#000000' }]}>
          <TouchableOpacity
            style={[styles.submitBtn, !locationVerified && styles.submitBtnDisabled, !isDark && styles.submitBtnStark]}
            onPress={handleSubmit}
            disabled={!locationVerified}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-circle" size={24} color={isDark ? '#0A1628' : '#FFFFFF'} />
            <Text style={[styles.submitBtnText, !isDark && { color: '#FFFFFF' }]}>{t('submitVisit')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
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
  lightBgStark: {
    backgroundColor: '#FFFFFF', // Pure white for stark sunlight contrast
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
  textDarkStark: {
    color: '#000000', // Pitch black
    fontWeight: '800',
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
  cardLightStark: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#000000', // Thicker borders for sunlight mode
  },
  entityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  entityIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entityName: {
    fontSize: 20,
    fontWeight: '800',
    marginLeft: 16,
    letterSpacing: 0.5,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  toggleRowLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  toggleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  toggleLabelLarge: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  shopClosedWarning: {
    fontSize: 11,
    opacity: 0.7,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  outcomeRow: {
    gap: 8,
  },
  outcomeLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  textInputContainer: {
    position: 'relative',
    marginTop: 8,
  },
  textInput: {
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    fontWeight: '500',
    minHeight: 140,
    paddingBottom: 80, // Space for absolute mic button
  },
  textInputDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  textInputLightStark: {
    backgroundColor: '#F9FAFB',
    color: '#000000',
    borderWidth: 2,
    borderColor: '#000000',
  },
  massiveMicBtn: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#4ADE80',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#4ADE80',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  micBtnStark: {
    backgroundColor: '#000000', // Pitch black mic in sunlight mode
    shadowColor: '#000000',
  },
  micBtnActive: {
    backgroundColor: '#EF4444', // Red when recording
    shadowColor: '#EF4444',
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    gap: 8,
  },
  recordingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#EF4444',
  },
  recordingText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  offlineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EF4444',
    padding: 16,
    borderRadius: 12,
    gap: 12,
    elevation: 4,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  offlineText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
    letterSpacing: 0.5,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 36 : 20,
  },
  submitBtn: {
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
  submitBtnStark: {
    backgroundColor: '#000000',
    shadowColor: '#000',
  },
  submitBtnDisabled: {
    opacity: 0.4,
  },
  submitBtnText: {
    color: '#0A1628',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
