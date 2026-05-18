import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useGlobal } from '../src/context/GlobalContext';

export default function LoginScreen() {
  const { t, sunlightMode, setIsAuthenticated } = useGlobal();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const isDark = !sunlightMode;

  const handleLogin = () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    // Mock authentication
    setError('');
    router.push('/syncing');
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={[styles.container, isDark ? styles.darkBg : styles.lightBg]}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={22} color={isDark ? '#FFFFFF' : '#0A1628'} />
        </TouchableOpacity>

        <View style={styles.header}>
          <View style={[styles.iconCircle, isDark ? styles.iconCircleDark : styles.iconCircleLight]}>
            <Ionicons name="leaf" size={32} color="#4ADE80" />
          </View>
          <Text style={[styles.title, isDark ? styles.textLight : styles.textDark]}>
            {t('welcome')}
          </Text>
          <Text style={[styles.subtitle, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            {t('tagline')}
          </Text>
        </View>

        <View style={styles.form}>
          <View style={[styles.inputContainer, isDark ? styles.inputContainerDark : styles.inputContainerLight]}>
            <Ionicons name="mail-outline" size={18} color={isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)'} />
            <TextInput
              style={[styles.input, isDark ? styles.inputDark : styles.inputLight]}
              placeholder={t('email')}
              placeholderTextColor={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={[styles.inputContainer, isDark ? styles.inputContainerDark : styles.inputContainerLight]}>
            <Ionicons name="lock-closed-outline" size={18} color={isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)'} />
            <TextInput
              style={[styles.input, isDark ? styles.inputDark : styles.inputLight]}
              placeholder={t('password')}
              placeholderTextColor={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons 
                name={showPassword ? 'eye-off-outline' : 'eye-outline'} 
                size={18} 
                color={isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)'} 
              />
            </TouchableOpacity>
          </View>

          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}

          <TouchableOpacity style={styles.forgotButton}>
            <Text style={[styles.forgotText, { color: '#4ADE80' }]}>
              {t('forgotPassword')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.loginButton} 
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.loginButtonText}>{t('login')}</Text>
            <Ionicons name="arrow-forward" size={18} color="#0A1628" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  darkBg: {
    backgroundColor: '#0A1628',
  },
  lightBg: {
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  iconCircleDark: {
    backgroundColor: 'rgba(74, 222, 128, 0.15)',
  },
  iconCircleLight: {
    backgroundColor: 'rgba(74, 222, 128, 0.2)',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  textLight: {
    color: '#FFFFFF',
  },
  textDark: {
    color: '#0A1628',
  },
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
  },
  subtitleLight: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  subtitleDark: {
    color: 'rgba(10, 22, 40, 0.6)',
  },
  form: {
    gap: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    gap: 10,
  },
  inputContainerDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  inputContainerLight: {
    backgroundColor: 'rgba(10, 22, 40, 0.06)',
  },
  input: {
    flex: 1,
    fontSize: 14,
    height: '100%',
  },
  inputDark: {
    color: '#FFFFFF',
  },
  inputLight: {
    color: '#0A1628',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    textAlign: 'center',
  },
  forgotButton: {
    alignSelf: 'flex-end',
  },
  forgotText: {
    fontSize: 12,
    fontWeight: '500',
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4ADE80',
    borderRadius: 12,
    height: 50,
    gap: 8,
    marginTop: 10,
  },
  loginButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0A1628',
  },
});
