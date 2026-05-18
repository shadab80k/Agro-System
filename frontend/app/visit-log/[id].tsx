import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useGlobal } from '../../src/context/GlobalContext';

export default function VisitLogScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, language, sunlightMode, getEntityById, markVisitComplete, isOffline } = useGlobal();
  const isDark = !sunlightMode;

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
      <View style={[styles.container, isDark ? styles.darkBg : styles.lightBg, styles.centered]}>
        <Text style={styles.textLight}>Entity not found</Text>
      </View>
    );
  }

  const name = language === 'hi' ? entity.nameHi : entity.name;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color={isDark ? '#FFFFFF' : '#0A1628'} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, isDark ? styles.textLight : styles.textDark]}>
            {t('visitLogger')}
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Entity Info */}
          <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
            <View style={styles.entityRow}>
              <View style={[styles.entityIcon, { backgroundColor: 'rgba(74, 222, 128, 0.15)' }]}>
                <Ionicons
                  name={entity.type === 'retailer' ? 'storefront' : entity.type === 'farmer' ? 'leaf' : 'business'}
                  size={20}
                  color="#4ADE80"
                />
              </View>
              <Text style={[styles.entityName, isDark ? styles.textLight : styles.textDark]}>{name}</Text>
            </View>
          </View>

          {/* Location Verification */}
          <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
            <View style={styles.locationRow}>
              <Ionicons
                name={verifying ? 'locate' : locationVerified ? 'checkmark-circle' : 'close-circle'}
                size={20}
                color={verifying ? '#F59E0B' : locationVerified ? '#4ADE80' : '#EF4444'}
              />
              <Text style={[styles.locationText, { color: verifying ? '#F59E0B' : locationVerified ? '#4ADE80' : '#EF4444' }]}>
                {verifying ? t('verifyingLocation') : t('locationVerified')}
              </Text>
            </View>
          </View>

          {/* Shop Closed Toggle */}
          <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Ionicons name="close-circle" size={18} color="#EF4444" />
                <Text style={[styles.toggleLabel, isDark ? styles.textLight : styles.textDark]}>
                  {t('shopClosed')}
                </Text>
              </View>
              <Switch
                value={shopClosed}
                onValueChange={setShopClosed}
                trackColor={{ false: 'rgba(255,255,255,0.2)', true: '#EF4444' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>

          {/* Visit Outcome (Hidden if shop closed) */}
          {!shopClosed && (
            <>
              <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
                <Text style={[styles.sectionTitle, isDark ? styles.textLight : styles.textDark]}>
                  {t('visitOutcome')}
                </Text>

                <View style={styles.outcomeRow}>
                  <View style={styles.toggleRow}>
                    <View style={styles.toggleInfo}>
                      <Ionicons name="cart" size={16} color="#3B82F6" />
                      <Text style={[styles.outcomeLabel, isDark ? styles.textLight : styles.textDark]}>
                        {t('orderPlaced')}
                      </Text>
                    </View>
                    <Switch
                      value={orderPlaced}
                      onValueChange={setOrderPlaced}
                      trackColor={{ false: 'rgba(255,255,255,0.2)', true: '#4ADE80' }}
                      thumbColor="#FFFFFF"
                    />
                  </View>

                  <View style={styles.toggleRow}>
                    <View style={styles.toggleInfo}>
                      <Ionicons name="easel" size={16} color="#8B5CF6" />
                      <Text style={[styles.outcomeLabel, isDark ? styles.textLight : styles.textDark]}>
                        {t('demoGiven')}
                      </Text>
                    </View>
                    <Switch
                      value={demoGiven}
                      onValueChange={setDemoGiven}
                      trackColor={{ false: 'rgba(255,255,255,0.2)', true: '#4ADE80' }}
                      thumbColor="#FFFFFF"
                    />
                  </View>

                  <View style={styles.toggleRow}>
                    <View style={styles.toggleInfo}>
                      <Ionicons name="calendar" size={16} color="#F59E0B" />
                      <Text style={[styles.outcomeLabel, isDark ? styles.textLight : styles.textDark]}>
                        {t('followUpRequired')}
                      </Text>
                    </View>
                    <Switch
                      value={followUpRequired}
                      onValueChange={setFollowUpRequired}
                      trackColor={{ false: 'rgba(255,255,255,0.2)', true: '#4ADE80' }}
                      thumbColor="#FFFFFF"
                    />
                  </View>
                </View>
              </View>

              {/* Competitor Activity Log */}
              <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
                <Text style={[styles.sectionTitle, isDark ? styles.textLight : styles.textDark]}>
                  {t('competitorLog')}
                </Text>

                <View style={styles.textInputContainer}>
                  <TextInput
                    style={[styles.textInput, isDark ? styles.textInputDark : styles.textInputLight]}
                    placeholder={t('speakToLog')}
                    placeholderTextColor={isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'}
                    value={competitorNotes}
                    onChangeText={setCompetitorNotes}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                  />
                  <TouchableOpacity
                    style={[styles.micBtn, isRecording && styles.micBtnActive]}
                    onPress={handleMicPress}
                  >
                    <Ionicons name="mic" size={20} color={isRecording ? '#FFFFFF' : '#4ADE80'} />
                  </TouchableOpacity>
                </View>
                {isRecording && (
                  <View style={styles.recordingIndicator}>
                    <View style={styles.recordingDot} />
                    <Text style={styles.recordingText}>Recording...</Text>
                  </View>
                )}
              </View>
            </>
          )}

          {/* Offline Indicator */}
          {isOffline && (
            <View style={styles.offlineCard}>
              <Ionicons name="cloud-offline" size={16} color="#F59E0B" />
              <Text style={styles.offlineText}>
                {language === 'hi' ? 'ऑफलाइन मोड - डाटा बाद में सिंक होगा' : 'Offline mode - Data will sync later'}
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Submit Button */}
        <View style={[styles.footer, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]}>
          <TouchableOpacity
            style={[styles.submitBtn, !locationVerified && styles.submitBtnDisabled]}
            onPress={handleSubmit}
            disabled={!locationVerified}
          >
            <Ionicons name="checkmark-circle" size={20} color="#0A1628" />
            <Text style={styles.submitBtnText}>{t('submitVisit')}</Text>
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
  entityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  entityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entityName: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 12,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '500',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  toggleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  toggleLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  outcomeRow: {
    gap: 4,
  },
  outcomeLabel: {
    fontSize: 13,
  },
  textInputContainer: {
    position: 'relative',
  },
  textInput: {
    borderRadius: 10,
    padding: 12,
    paddingRight: 50,
    fontSize: 13,
    minHeight: 100,
  },
  textInputDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    color: '#FFFFFF',
  },
  textInputLight: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    color: '#0A1628',
  },
  micBtn: {
    position: 'absolute',
    right: 10,
    top: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(74, 222, 128, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  micBtnActive: {
    backgroundColor: '#EF4444',
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  recordingText: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '500',
  },
  offlineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    padding: 12,
    borderRadius: 10,
    gap: 8,
  },
  offlineText: {
    color: '#F59E0B',
    fontSize: 12,
    flex: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 32,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4ADE80',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  submitBtnDisabled: {
    opacity: 0.5,
  },
  submitBtnText: {
    color: '#0A1628',
    fontSize: 15,
    fontWeight: '600',
  },
});
