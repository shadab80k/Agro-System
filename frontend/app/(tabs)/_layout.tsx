import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform, StatusBar } from 'react-native';
import { useGlobal } from '../../src/context/GlobalContext';

export default function TabLayout() {
  const { t, language, sunlightMode, isOffline, pendingSyncCount, setPendingSyncCount } = useGlobal();
  const isDark = !sunlightMode;

  const tabBarStyle = {
    backgroundColor: isDark ? '#0F1D32' : '#FFFFFF',
    borderTopColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
    borderTopWidth: 1,
    height: 70,
    paddingTop: 8,
    paddingBottom: 12,
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0A1628' : '#F5F5F5' }]}>
      
      {/* Safe Area Spacer — pushes content below system status bar */}
      <View style={[styles.safeAreaSpacer, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]} />

      {/* Offline Banner */}
      {isOffline && (
        <View style={styles.offlineBanner}>
          <Ionicons name="warning" size={16} color="#FFFFFF" />
          <Text style={styles.offlineBannerText}>
            {language === 'hi' ? 'आप ऑफ़लाइन हैं - सिंक बाकी है' : 'You are Offline - Pending Sync'}
          </Text>
        </View>
      )}

      {/* Status Bar */}
      <View style={[styles.statusBar, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]}>
        <View style={styles.statusItem}>
          <Ionicons 
            name={isOffline ? 'cloud-offline' : 'cloud-done'} 
            size={14} 
            color={isOffline ? '#EF4444' : '#4ADE80'} 
          />
          <Text style={[styles.statusText, { color: isOffline ? '#EF4444' : '#4ADE80' }]}>
            {isOffline ? t('offline') : t('online')}
          </Text>
        </View>
        {pendingSyncCount > 0 && (
          <TouchableOpacity 
            style={styles.statusItem}
            activeOpacity={0.7}
            onPress={() => {
              // Simulate syncing process
              if (!isOffline) {
                Alert.alert('Sync', language === 'hi' ? 'सिंकिंग पूर्ण हुई' : 'Sync completed successfully');
                setPendingSyncCount(0);
              } else {
                Alert.alert('Offline', language === 'hi' ? 'ऑफ़लाइन होने पर सिंक नहीं किया जा सकता' : 'Cannot sync while in offline mode');
              }
            }}
          >
            <Ionicons name="sync" size={14} color="#F59E0B" />
            <Text style={[styles.statusText, { color: '#F59E0B' }]}>
              {t('pendingSync')}: {pendingSyncCount}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: tabBarStyle,
          tabBarActiveTintColor: '#4ADE80',
          tabBarInactiveTintColor: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)',
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '500',
          },
        }}
      >
        <Tabs.Screen
          name="dashboard"
          options={{
            title: t('dashboard'),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="grid" size={22} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="route"
          options={{
            title: t('route'),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="navigate" size={22} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="alerts"
          options={{
            title: t('alerts'),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="notifications" size={22} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: t('profile'),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person" size={22} color={color} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeAreaSpacer: {
    // Dynamic paddingTop: uses Android StatusBar height or iOS default (44pt)
    height: Platform.OS === 'android' ? (StatusBar.currentHeight || 36) : 48,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  offlineBanner: {
    backgroundColor: '#EF4444',
    paddingVertical: 8,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    zIndex: 100,
  },
  offlineBannerText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '500',
  },
});
