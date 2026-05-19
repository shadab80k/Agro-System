import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useGlobal } from '../../src/context/GlobalContext';
import AnimatedCounter from '../../src/components/AnimatedCounter';
import SkeletonLoader from '../../src/components/SkeletonLoader';

export default function DashboardScreen() {
  const {
    t, language, sunlightMode, setSunlightMode,
    batterySaverMode, setBatterySaverMode,
    dailyTarget, weather, alerts, isLoading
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
          <View style={styles.iconCircle}>
            <Ionicons name="flame" size={24} color="#F59E0B" />
          </View>
          <AnimatedCounter 
            targetValue={12} 
            style={[styles.gamificationValue, isDark ? styles.textLight : styles.textDark]} 
          />
          <Text style={[styles.gamificationLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            {t('streak')}
          </Text>
        </View>
        <View style={[styles.gamificationCard, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.iconCircle}>
            <Ionicons name={rank.icon as any} size={24} color={rank.color} />
          </View>
          <AnimatedCounter 
            targetValue={totalProgress} 
            suffix="%" 
            style={[styles.gamificationValue, { color: rank.color }]} 
          />
          <Text style={[styles.gamificationLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
            {rank.label}
          </Text>
        </View>
        <View style={[styles.gamificationCard, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.iconCircle}>
            <Ionicons name="trophy" size={24} color="#8B5CF6" />
          </View>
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
            <View style={[styles.smallIconCircle, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
              <Ionicons name="sunny" size={18} color="#F59E0B" />
            </View>
            <Text style={[styles.toggleLabel, isDark ? styles.textLight : styles.textDark]}>
              {t('sunlightMode')}
            </Text>
          </View>
          <Switch
            value={sunlightMode}
            onValueChange={setSunlightMode}
            trackColor={{ false: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)', true: '#4ADE80' }}
            thumbColor="#FFFFFF"
            ios_backgroundColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
          />
        </View>
        <View style={[styles.toggleCard, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.toggleHeader}>
            <View style={[styles.smallIconCircle, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
              <Ionicons name="battery-half" size={18} color="#EF4444" />
            </View>
            <Text style={[styles.toggleLabel, isDark ? styles.textLight : styles.textDark]}>
              {t('batterySaver')}
            </Text>
          </View>
          <Switch
            value={batterySaverMode}
            onValueChange={setBatterySaverMode}
            trackColor={{ false: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)', true: '#EF4444' }}
            thumbColor="#FFFFFF"
            ios_backgroundColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
          />
        </View>
      </View>

      {/* Daily Targets */}
      <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
        <Text style={[styles.cardTitle, isDark ? styles.textLight : styles.textDark]}>
          {t('todaysTargets')}
        </Text>
        
        {isLoading ? (
          <View style={styles.targetRow}>
            <View style={styles.targetItem}>
               <SkeletonLoader width={60} height={16} isDark={isDark} style={{ marginBottom: 8 }} />
               <SkeletonLoader width={40} height={24} isDark={isDark} style={{ marginBottom: 8 }} />
               <SkeletonLoader width="85%" height={6} borderRadius={3} isDark={isDark} />
            </View>
            <View style={styles.targetItem}>
               <SkeletonLoader width={60} height={16} isDark={isDark} style={{ marginBottom: 8 }} />
               <SkeletonLoader width={40} height={24} isDark={isDark} style={{ marginBottom: 8 }} />
               <SkeletonLoader width="85%" height={6} borderRadius={3} isDark={isDark} />
            </View>
            <View style={styles.targetItem}>
               <SkeletonLoader width={60} height={16} isDark={isDark} style={{ marginBottom: 8 }} />
               <SkeletonLoader width={60} height={24} isDark={isDark} style={{ marginBottom: 8 }} />
               <SkeletonLoader width="85%" height={6} borderRadius={3} isDark={isDark} />
            </View>
          </View>
        ) : (
          <View style={styles.targetRow}>
            <View style={styles.targetItem}>
              <View style={styles.targetHeader}>
                <Ionicons name="footsteps" size={16} color="#4ADE80" />
                <Text style={[styles.targetLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                  {t('visits')}
                </Text>
              </View>
              <View style={styles.counterRow}>
                <AnimatedCounter 
                  targetValue={dailyTarget.visits.current} 
                  style={[styles.targetValue, isDark ? styles.textLight : styles.textDark]} 
                />
                <Text style={[styles.targetValueSuffix, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                  /{dailyTarget.visits.target}
                </Text>
              </View>
              <ProgressBar current={dailyTarget.visits.current} target={dailyTarget.visits.target} color="#4ADE80" />
            </View>
            
            <View style={styles.targetItem}>
              <View style={styles.targetHeader}>
                <Ionicons name="cart" size={16} color="#3B82F6" />
                <Text style={[styles.targetLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                  {t('orders')}
                </Text>
              </View>
              <View style={styles.counterRow}>
                <AnimatedCounter 
                  targetValue={dailyTarget.orders.current} 
                  style={[styles.targetValue, isDark ? styles.textLight : styles.textDark]} 
                />
                <Text style={[styles.targetValueSuffix, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                  /{dailyTarget.orders.target}
                </Text>
              </View>
              <ProgressBar current={dailyTarget.orders.current} target={dailyTarget.orders.target} color="#3B82F6" />
            </View>
            
            <View style={styles.targetItem}>
              <View style={styles.targetHeader}>
                <Ionicons name="cash" size={16} color="#F59E0B" />
                <Text style={[styles.targetLabel, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                  {t('revenue')}
                </Text>
              </View>
              <View style={styles.counterRow}>
                <Text style={[styles.targetValue, isDark ? styles.textLight : styles.textDark]}>₹</Text>
                <AnimatedCounter 
                  targetValue={Math.round(dailyTarget.revenue.current / 1000)} 
                  suffix="K"
                  style={[styles.targetValue, isDark ? styles.textLight : styles.textDark]} 
                />
              </View>
              <ProgressBar current={dailyTarget.revenue.current} target={dailyTarget.revenue.target} color="#F59E0B" />
            </View>
          </View>
        )}
      </View>

      {/* Weather Card */}
      {!batterySaverMode && (
        <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
          <View style={styles.weatherHeader}>
            <Ionicons name="partly-sunny" size={20} color="#F59E0B" />
            <Text style={[styles.cardTitle, isDark ? styles.textLight : styles.textDark, { marginLeft: 10 }]}>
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
            <Ionicons name="information-circle" size={18} color="#4ADE80" />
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
        
        {isLoading ? (
          <View>
            {[1, 2, 3].map((item) => (
              <View key={item} style={styles.alertItem}>
                <SkeletonLoader width={10} height={10} borderRadius={5} isDark={isDark} style={{ marginTop: 4, marginRight: 12 }} />
                <View style={styles.alertContent}>
                  <SkeletonLoader width={200} height={16} isDark={isDark} style={{ marginBottom: 6 }} />
                  <SkeletonLoader width="100%" height={14} isDark={isDark} style={{ marginBottom: 4 }} />
                  <SkeletonLoader width="80%" height={14} isDark={isDark} style={{ marginBottom: 8 }} />
                  <SkeletonLoader width={80} height={12} isDark={isDark} />
                </View>
              </View>
            ))}
          </View>
        ) : (
          urgentAlerts.map((alert) => (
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
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  darkBg: {
    backgroundColor: '#0A1628', // pure black for sunlight mode handled dynamically via styles
  },
  lightBg: {
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 20, // Increased padding
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  name: {
    fontSize: 22,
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
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#4ADE80',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  avatarText: {
    color: '#0A1628',
    fontSize: 16,
    fontWeight: '700',
  },
  togglesRow: {
    flexDirection: 'column',
    gap: 16,
    marginBottom: 20,
  },
  gamificationRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  gamificationCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  smallIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gamificationValue: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  gamificationLabel: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  toggleCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardDark: {
    backgroundColor: '#112540',
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
  },
  toggleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  toggleLabel: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 16,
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
    gap: 6,
    marginBottom: 8,
  },
  targetLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  targetValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  targetValueSuffix: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 2,
  },
  progressBg: {
    width: '85%',
    height: 6,
    borderRadius: 3,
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
    borderRadius: 3,
  },
  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  weatherContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  tempText: {
    fontSize: 42,
    fontWeight: '800',
    marginRight: 16,
    letterSpacing: -1,
  },
  weatherDetails: {
    justifyContent: 'center',
  },
  conditionText: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  humidityText: {
    fontSize: 13,
    fontWeight: '500',
  },
  advisoryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(74, 222, 128, 0.15)',
    padding: 12,
    borderRadius: 12,
    gap: 10,
  },
  advisoryText: {
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
    letterSpacing: 0.3,
  },
  alertsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllText: {
    color: '#4ADE80',
    fontSize: 14,
    fontWeight: '600',
  },
  alertItem: {
    flexDirection: 'row',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  alertDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  alertDesc: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 8,
  },
  alertTime: {
    fontSize: 11,
    fontWeight: '500',
  },
});
