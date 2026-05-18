import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useGlobal, EntityType, VisitStatus, Entity } from '../../src/context/GlobalContext';

type FilterType = 'retailer' | 'farmer' | 'distributor';

export default function RouteScreen() {
  const { t, language, sunlightMode, entities } = useGlobal();
  const [activeFilter, setActiveFilter] = useState<FilterType>('retailer');
  const [statusFilter, setStatusFilter] = useState<VisitStatus>('pending');
  const [searchQuery, setSearchQuery] = useState('');

  const isDark = !sunlightMode;

  const filters: { key: FilterType; label: string }[] = [
    { key: 'retailer', label: t('retailers') },
    { key: 'farmer', label: t('farmers') },
    { key: 'distributor', label: t('distributors') },
  ];

  const filteredEntities = useMemo(() => {
    return entities
      .filter(e => e.type === activeFilter)
      .filter(e => e.status === statusFilter)
      .filter(e => {
        if (!searchQuery) return true;
        const name = language === 'hi' ? e.nameHi : e.name;
        return name.toLowerCase().includes(searchQuery.toLowerCase());
      })
      .sort((a, b) => b.aiPriority - a.aiPriority);
  }, [entities, activeFilter, statusFilter, searchQuery, language]);

  const getPriorityColor = (priority: number) => {
    if (priority >= 80) return '#EF4444';
    if (priority >= 50) return '#F59E0B';
    return '#4ADE80';
  };

  const getEntityIcon = (type: EntityType) => {
    switch (type) {
      case 'retailer': return 'storefront';
      case 'farmer': return 'leaf';
      case 'distributor': return 'business';
    }
  };

  const renderEntity = ({ item }: { item: Entity }) => {
    const name = language === 'hi' ? item.nameHi : item.name;
    const address = language === 'hi' ? item.addressHi : item.address;
    const aiReason = language === 'hi' ? item.aiReasonHi : item.aiReason;

    return (
      <TouchableOpacity
        style={[styles.entityCard, isDark ? styles.cardDark : styles.cardLight]}
        onPress={() => router.push(`/entity/${item.id}`)}
        activeOpacity={0.7}
      >
        <View style={styles.entityHeader}>
          <View style={[styles.entityIcon, { backgroundColor: 'rgba(74, 222, 128, 0.15)' }]}>
            <Ionicons name={getEntityIcon(item.type) as any} size={18} color="#4ADE80" />
          </View>
          <View style={styles.entityInfo}>
            <Text style={[styles.entityName, isDark ? styles.textLight : styles.textDark]}>
              {name}
            </Text>
            <Text style={[styles.entityAddress, isDark ? styles.subtitleLight : styles.subtitleDark]} numberOfLines={1}>
              {address}
            </Text>
          </View>
          <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.aiPriority) }]}>
            <Text style={styles.priorityText}>{item.aiPriority}</Text>
          </View>
        </View>

        <View style={styles.aiInsightBox}>
          <View style={styles.aiHeader}>
            <Ionicons name="sparkles" size={12} color="#4ADE80" />
            <Text style={styles.aiLabel}>{t('aiInsight')}</Text>
          </View>
          <Text style={[styles.aiReason, isDark ? styles.subtitleLight : styles.subtitleDark]} numberOfLines={2}>
            {aiReason}
          </Text>
        </View>

        <View style={styles.entityFooter}>
          <View style={styles.lastVisitRow}>
            <Ionicons name="time-outline" size={12} color={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'} />
            <Text style={[styles.lastVisitText, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {t('lastVisit')}: {item.lastVisit}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}>
      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <View style={[styles.filterRow, isDark ? styles.filterRowDark : styles.filterRowLight]}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterTab,
                activeFilter === filter.key && styles.filterTabActive,
              ]}
              onPress={() => setActiveFilter(filter.key)}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === filter.key ? styles.filterTextActive : (isDark ? styles.subtitleLight : styles.subtitleDark),
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Status Toggle */}
        <View style={[styles.statusToggle, isDark ? styles.filterRowDark : styles.filterRowLight]}>
          <TouchableOpacity
            style={[
              styles.statusTab,
              statusFilter === 'pending' && styles.statusTabActive,
            ]}
            onPress={() => setStatusFilter('pending')}
          >
            <Text
              style={[
                styles.statusText,
                statusFilter === 'pending' ? styles.statusTextActive : (isDark ? styles.subtitleLight : styles.subtitleDark),
              ]}
            >
              {t('pending')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.statusTab,
              statusFilter === 'completed' && styles.statusTabActive,
            ]}
            onPress={() => setStatusFilter('completed')}
          >
            <Text
              style={[
                styles.statusText,
                statusFilter === 'completed' ? styles.statusTextActive : (isDark ? styles.subtitleLight : styles.subtitleDark),
              ]}
            >
              {t('completed')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchBar, isDark ? styles.searchBarDark : styles.searchBarLight]}>
          <Ionicons name="search" size={16} color={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'} />
          <TextInput
            style={[styles.searchInput, isDark ? styles.textLight : styles.textDark]}
            placeholder={t('searchPlaceholder')}
            placeholderTextColor={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={16} color={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Entity List */}
      <FlatList
        data={filteredEntities}
        renderItem={renderEntity}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={48} color={isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'} />
            <Text style={[styles.emptyText, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {t('noVisitsToday')}
            </Text>
          </View>
        }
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
  filterContainer: {
    padding: 12,
    gap: 10,
  },
  filterRow: {
    flexDirection: 'row',
    borderRadius: 10,
    padding: 4,
  },
  filterRowDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  filterRowLight: {
    backgroundColor: '#FFFFFF',
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  filterTabActive: {
    backgroundColor: '#4ADE80',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#0A1628',
  },
  statusToggle: {
    flexDirection: 'row',
    borderRadius: 8,
    padding: 3,
  },
  statusTab: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    borderRadius: 6,
  },
  statusTabActive: {
    backgroundColor: 'rgba(74, 222, 128, 0.2)',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '500',
  },
  statusTextActive: {
    color: '#4ADE80',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
    gap: 8,
  },
  searchBarDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  searchBarLight: {
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    height: '100%',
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
    padding: 12,
    paddingTop: 0,
  },
  entityCard: {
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
  entityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  entityIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entityInfo: {
    flex: 1,
    marginLeft: 10,
  },
  entityName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  entityAddress: {
    fontSize: 11,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  aiInsightBox: {
    backgroundColor: 'rgba(74, 222, 128, 0.08)',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  aiLabel: {
    color: '#4ADE80',
    fontSize: 10,
    fontWeight: '600',
  },
  aiReason: {
    fontSize: 11,
    lineHeight: 16,
  },
  entityFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastVisitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  lastVisitText: {
    fontSize: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 13,
  },
});
