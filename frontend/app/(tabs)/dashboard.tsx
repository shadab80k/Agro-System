import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useGlobal } from '../../src/context/GlobalContext';

export default function DashboardScreen() {
  const {
    t, language, sunlightMode, setSunlightMode,
    batterySaverMode, setBatterySaverMode,
    dailyTarget, weather, alerts,
  } = useGlobal();

  const isDark = !sunlightMode;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('goodMorning');
    if (hour < 17) return t('goodAfternoon');
    return t('goodEvening');
  };

  const ProgressBar = ({ current, target, color }: { current: number; target: number; color: string }) => {
    const percentage = Math.min((current / target) * 100, 100);
    return (
      <View style={[styles.progressBg, isDark ? styles.progressBgDark : styles.progressBgLight]}>
        <View style={[styles.progressFill, { width: `${percentage}%`, backgroundColor: color }]} />
      </View>
    );
  };

  const urgentAlerts = alerts.filter(a => a.severity === 'high').slice(0, 3);

  const totalProgress = Math.round(
    ((dailyTarget.visits.current / dailyTarget.visits.target) +
    (dailyTarget.orders.current / dailyTarget.orders.target) +
    (dailyTarget.revenue.current / dailyTarget.revenue.target)) / 3 * 100
  );

  const getRank = () => {
    if (totalProgress >= 80) return { label: t('starPerformer'), icon: 'star', color: '#F59E0B' };
    if (totalProgress >= 50) return { label: t('rank') + ' A', icon: 'trending-up', color: '#4ADE80' };
    return { label: t('rank') + ' B', icon: 'arrow-up', color: '#3B82F6' };
  };
  const rank = getRank();

  return (
    <ScrollView
      style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            {getGreeting()}
          </Text>
          <Text style={[styles.name, isDark ? styles.textLight : styles.textDark]}>
            Rajesh Kumar
          </Text>
        </View>
        <View style={[styles.avatarCircle, { backgroundColor: '#4ADE80' }]}>
          <Text style={styles.avatarText}>RK</Text>
        </View>
      </View>

      {/* Gamification Row */}
      <View style={styles.gamificationRow}>
        <View style={[styles.gamificationCard, isDark ? styles.cardDark : styles.cardLight]}>
          <Ionicons name="flame" size={20} color="#F59E0B" />
          <Text style={[styles.gamificationValue, isDark ? styles.textLight : styles.textDark]}>12</Text>
          <Text style={[styles.gamificationLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            {t('streak')}
          </Text>
        </View>
        <View style={[styles.gamificationCard, isDark ? styles.cardDark : styles.cardLight]}>
          <Ionicons name={rank.icon as any} size={20} color={rank.color} />
          <Text style={[styles.gamificationValue, { color: rank.color }]}>{totalProgress}%</Text>
          <Text style={[styles.gamificationLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            {rank.label}
          </Text>
        </View>
        <View style={[styles.gamificationCard, isDark ? styles.cardDark : styles.cardLight]}>
          <Ionicons name="trophy" size={20} color="#8B5CF6" />
          <Text style={[styles.gamificationValue, isDark ? styles.textLight : styles.textDark]}>#3</Text>
          <Text style={[styles.gamificationLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            {t('rank')}
          </Text>
        </View>
      </View>

      {/* Quick Toggles */}
      <View style={styles.togglesRow}>
        <View style={[styles.toggleCard, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.toggleHeader}>
            <Ionicons name="sunny" size={16} color="#F59E0B" />
            <Text style={[styles.toggleLabel, isDark ? styles.textLight : styles.textDark]}>
              {t('sunlightMode')}
            </Text>
          </View>
          <Switch
            value={sunlightMode}
            onValueChange={setSunlightMode}
            trackColor={{ false: 'rgba(255,255,255,0.2)', true: '#4ADE80' }}
            thumbColor="#FFFFFF"
          />
        </View>
        <View style={[styles.toggleCard, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.toggleHeader}>
            <Ionicons name="battery-half" size={16} color="#EF4444" />
            <Text style={[styles.toggleLabel, isDark ? styles.textLight : styles.textDark]}>
              {t('batterySaver')}
            </Text>
          </View>
          <Switch
            value={batterySaverMode}
            onValueChange={setBatterySaverMode}
            trackColor={{ false: 'rgba(255,255,255,0.2)', true: '#4ADE80' }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      {/* Daily Targets */}
      <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
        <Text style={[styles.cardTitle, isDark ? styles.textLight : styles.textDark]}>
          {t('todaysTargets')}
        </Text>
        
        <View style={styles.targetRow}>
          <View style={styles.targetItem}>
            <View style={styles.targetHeader}>
              <Ionicons name="footsteps" size={14} color="#4ADE80" />
              <Text style={[styles.targetLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                {t('visits')}
              </Text>
            </View>
            <Text style={[styles.targetValue, isDark ? styles.textLight : styles.textDark]}>
              {dailyTarget.visits.current}/{dailyTarget.visits.target}
            </Text>
            <ProgressBar current={dailyTarget.visits.current} target={dailyTarget.visits.target} color="#4ADE80" />
          </View>
          
          <View style={styles.targetItem}>
            <View style={styles.targetHeader}>
              <Ionicons name="cart" size={14} color="#3B82F6" />
              <Text style={[styles.targetLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                {t('orders')}
              </Text>
            </View>
            <Text style={[styles.targetValue, isDark ? styles.textLight : styles.textDark]}>
              {dailyTarget.orders.current}/{dailyTarget.orders.target}
            </Text>
            <ProgressBar current={dailyTarget.orders.current} target={dailyTarget.orders.target} color="#3B82F6" />
          </View>
          
          <View style={styles.targetItem}>
            <View style={styles.targetHeader}>
              <Ionicons name="cash" size={14} color="#F59E0B" />
              <Text style={[styles.targetLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                {t('revenue')}
              </Text>
            </View>
            <Text style={[styles.targetValue, isDark ? styles.textLight : styles.textDark]}>
              ₹{(dailyTarget.revenue.current / 1000).toFixed(0)}K
            </Text>
            <ProgressBar current={dailyTarget.revenue.current} target={dailyTarget.revenue.target} color="#F59E0B" />
          </View>
        </View>
      </View>

      {/* Weather Card */}
      {!batterySaverMode && (
        <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.weatherHeader}>
            <Ionicons name="partly-sunny" size={18} color="#F59E0B" />
            <Text style={[styles.cardTitle, isDark ? styles.textLight : styles.textDark, { marginLeft: 8 }]}>
              {t('weather')}
            </Text>
          </View>
          <View style={styles.weatherContent}>
            <Text style={[styles.tempText, isDark ? styles.textLight : styles.textDark]}>
              {weather.temp}°C
            </Text>
            <View style={styles.weatherDetails}>
              <Text style={[styles.conditionText, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                {language === 'hi' ? weather.conditionHi : weather.condition}
              </Text>
              <Text style={[styles.humidityText, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                Humidity: {weather.humidity}%
              </Text>
            </View>
          </View>
          <View style={styles.advisoryBox}>
            <Ionicons name="information-circle" size={14} color="#4ADE80" />
            <Text style={[styles.advisoryText, { color: '#4ADE80' }]}>
              {language === 'hi' ? weather.advisoryHi : weather.advisory}
            </Text>
          </View>
        </View>
      )}

      {/* Urgent Alerts */}
      <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.alertsHeader}>
          <Text style={[styles.cardTitle, isDark ? styles.textLight : styles.textDark]}>
            {t('urgentAlerts')}
          </Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/alerts')}>
            <Text style={styles.viewAllText}>{t('viewAll')}</Text>
          </TouchableOpacity>
        </View>
        
        {urgentAlerts.map((alert) => (
          <View key={alert.id} style={styles.alertItem}>
            <View style={[styles.alertDot, { backgroundColor: '#EF4444' }]} />
            <View style={styles.alertContent}>
              <Text style={[styles.alertTitle, isDark ? styles.textLight : styles.textDark]}>
                {language === 'hi' ? alert.titleHi : alert.title}
              </Text>
              <Text style={[styles.alertDesc, isDark ? styles.subtitleLight : styles.subtitleDark]} numberOfLines={2}>
                {language === 'hi' ? alert.descriptionHi : alert.description}
              </Text>
              <Text style={[styles.alertTime, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                {alert.timestamp}
              </Text>
            </View>
          </View>
        ))}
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
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 12,
  },
  name: {
    fontSize: 18,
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
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#0A1628',
    fontSize: 14,
    fontWeight: '600',
  },
  togglesRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  gamificationRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  gamificationCard: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 4,
  },
  gamificationValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  gamificationLabel: {
    fontSize: 9,
    textAlign: 'center',
  },
  toggleCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 12,
  },
  cardDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
  },
  toggleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  toggleLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  card: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  targetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  targetItem: {
    flex: 1,
    alignItems: 'center',
  },
  targetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  targetLabel: {
    fontSize: 10,
  },
  targetValue: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  progressBg: {
    width: '80%',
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
  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  weatherContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  tempText: {
    fontSize: 32,
    fontWeight: '700',
    marginRight: 12,
  },
  weatherDetails: {
    paddingBottom: 4,
  },
  conditionText: {
    fontSize: 12,
    marginBottom: 2,
  },
  humidityText: {
    fontSize: 11,
  },
  advisoryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(74, 222, 128, 0.1)',
    padding: 10,
    borderRadius: 8,
    gap: 8,
  },
  advisoryText: {
    fontSize: 11,
    flex: 1,
  },
  alertsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  viewAllText: {
    color: '#4ADE80',
    fontSize: 12,
    fontWeight: '500',
  },
  alertItem: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  alertDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
    marginRight: 10,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 2,
  },
  alertDesc: {
    fontSize: 11,
    lineHeight: 16,
    marginBottom: 4,
  },
  alertTime: {
    fontSize: 10,
  },
});
