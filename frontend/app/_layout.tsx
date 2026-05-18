import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GlobalProvider, useGlobal } from '../src/context/GlobalContext';
import { View, StyleSheet } from 'react-native';

function RootLayoutNav() {
  const { sunlightMode } = useGlobal();
  
  return (
    <View style={[styles.container, sunlightMode && styles.sunlightContainer]}>
      <StatusBar style={sunlightMode ? 'dark' : 'light'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { 
            backgroundColor: sunlightMode ? '#FFFFFF' : '#0A1628' 
          },
          animation: 'slide_from_right',
        }}
      />
    </View>
  );
}

export default function RootLayout() {
  return (
    <GlobalProvider>
      <RootLayoutNav />
    </GlobalProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1628',
  },
  sunlightContainer: {
    backgroundColor: '#FFFFFF',
  },
});
