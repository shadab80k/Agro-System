import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useGlobal, Alert } from '../../src/context/GlobalContext';

export default function AlertsScreen() {
  const { t, language, sunlightMode, alerts } = useGlobal();
  const isDark = !sunlightMode;

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'pest': return 'bug';
      case 'demand': return 'trending-up';
      case 'competitor': return 'people';
      case 'weather': return 'rainy';
      case 'price': return 'pricetag';
      default: return 'alert-circle';
    }
  };

  const getAlertColor = (type: Alert['type']) => {
    switch (type) {
      case 'pest': return '#EF4444';
      case 'demand': return '#3B82F6';
      case 'competitor': return '#8B5CF6';
      case 'weather': return '#06B6D4';
      case 'price': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#4ADE80';
    }
  };

  const renderAlert = ({ item }: { item: Alert }) => {
    const title = language === 'hi' ? item.titleHi : item.title;
    const description = language === 'hi' ? item.descriptionHi : item.description;
    const iconColor = getAlertColor(item.type);
    const severityColor = getSeverityColor(item.severity);

    return (
      <TouchableOpacity
        style={[styles.alertCard, isDark ? styles.cardDark : styles.cardLight]}
        onPress={() => item.entityId && router.push(`/entity/${item.entityId}`)}
        activeOpacity={item.entityId ? 0.7 : 1}
      >
        <View style={styles.alertHeader}>
          <View style={[styles.alertIcon, { backgroundColor: `${iconColor}20` }]}>
            <Ionicons name={getAlertIcon(item.type) as any} size={18} color={iconColor} />
          </View>
          <View style={styles.alertInfo}>
            <Text style={[styles.alertTitle, isDark ? styles.textLight : styles.textDark]}>
              {title}
            </Text>
            <View style={styles.alertMeta}>
              <View style={[styles.severityBadge, { backgroundColor: `${severityColor}20` }]}>
                <View style={[styles.severityDot, { backgroundColor: severityColor }]} />
                <Text style={[styles.severityText, { color: severityColor }]}>
                  {t(item.severity)}
                </Text>
              </View>
              <Text style={[styles.timeText, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                {item.timestamp}
              </Text>
            </View>
          </View>
        </View>

        <Text style={[styles.alertDesc, isDark ? styles.subtitleLight : styles.subtitleDark]}>
          {description}
        </Text>

        {item.entityId && (
          <View style={styles.actionRow}>
            <View style={styles.linkedEntity}>
              <Ionicons name="link" size={12} color="#4ADE80" />
              <Text style={styles.linkedText}>{t('viewEntity')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'} />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, isDark ? styles.textLight : styles.textDark]}>
          {t('alerts')}
        </Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{alerts.length}</Text>
        </View>
      </View>

      <FlatList
        data={alerts}
        renderItem={renderAlert}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  countBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 11,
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
  listContent: {
    padding: 16,
    paddingTop: 4,
  },
  alertCard: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  cardDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
  },
  alertHeader: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  alertIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertInfo: {
    flex: 1,
    marginLeft: 10,
  },
  alertTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  alertMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  severityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 4,
  },
  severityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  severityText: {
    fontSize: 9,
    fontWeight: '600',
  },
  timeText: {
    fontSize: 10,
  },
  alertDesc: {
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 10,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
  linkedEntity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  linkedText: {
    color: '#4ADE80',
    fontSize: 11,
    fontWeight: '500',
  },
});
