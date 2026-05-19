import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useGlobal, EntityType, VisitStatus, Entity } from '../../src/context/GlobalContext';
import SkeletonLoader from '../../src/components/SkeletonLoader';

type FilterType = 'retailer' | 'farmer' | 'distributor';

export default function RouteScreen() {
  const { t, language, sunlightMode, entities, isLoading } = useGlobal();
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
    // Format Retailer ID
    let displayTitle = language === 'hi' ? item.nameHi : item.name;
    if (item.type === 'retailer') {
      const match = item.id.match(/(RET_)?(\w+)/);
      if (match && match[2]) {
        displayTitle = `Store #${match[2]}`;
      }
    }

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
            <Ionicons name={getEntityIcon(item.type) as any} size={22} color="#4ADE80" />
          </View>
          <View style={styles.entityInfo}>
            <Text style={[styles.entityName, isDark ? styles.textLight : styles.textDark]}>
              {displayTitle}
            </Text>
            <Text style={[styles.entityAddress, isDark ? styles.subtitleLight : styles.subtitleDark]} numberOfLines={1}>
              {address}
            </Text>
          </View>
          <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.aiPriority) }]}>
            <Text style={styles.priorityText}>{item.aiPriority}</Text>
          </View>
        </View>

        <View style={[styles.aiInsightBox, isDark ? styles.aiInsightBoxDark : styles.aiInsightBoxLight]}>
          <View style={styles.aiHeader}>
            <Ionicons name="information-circle" size={16} color="#0EA5E9" />
            <Text style={[styles.aiLabel, { color: '#0EA5E9' }]}>{t('aiInsight')}</Text>
          </View>
          <Text style={[styles.aiReason, { color: isDark ? '#E0F2FE' : '#0369A1' }]} numberOfLines={3}>
            {aiReason}
          </Text>
        </View>

        <View style={styles.entityFooter}>
          <View style={styles.lastVisitRow}>
            <Ionicons name="time-outline" size={14} color={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'} />
            <Text style={[styles.lastVisitText, isDark ? styles.subtitleLight : styles.subtitleDark]}>
              {t('lastVisit')}: {item.lastVisit}
            </Text>
          </View>
          <Ionicons name="chevron-forward-circle" size={24} color={isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'} />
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
          <Ionicons name="search" size={18} color={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'} />
          <TextInput
            style={[styles.searchInput, isDark ? styles.textLight : styles.textDark]}
            placeholder={t('searchPlaceholder')}
            placeholderTextColor={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Entity List */}
      {isLoading ? (
        <View style={styles.listContent}>
          {[1, 2, 3, 4].map((item) => (
            <View key={item} style={[styles.entityCard, isDark ? styles.cardDark : styles.cardLight]}>
              <View style={styles.entityHeader}>
                <SkeletonLoader width={44} height={44} borderRadius={22} isDark={isDark} />
                <View style={styles.entityInfo}>
                  <SkeletonLoader width={120} height={16} isDark={isDark} style={{ marginBottom: 8 }} />
                  <SkeletonLoader width={180} height={12} isDark={isDark} />
                </View>
                <SkeletonLoader width={30} height={30} borderRadius={15} isDark={isDark} />
              </View>
              <SkeletonLoader width="100%" height={60} borderRadius={12} isDark={isDark} style={{ marginBottom: 16 }} />
              <View style={styles.entityFooter}>
                <SkeletonLoader width={100} height={14} isDark={isDark} />
                <SkeletonLoader width={24} height={24} borderRadius={12} isDark={isDark} />
              </View>
            </View>
          ))}
        </View>
      ) : (
        <FlatList
          data={filteredEntities}
          renderItem={renderEntity}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="calendar-outline" size={64} color={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} />
              <Text style={[styles.emptyText, isDark ? styles.subtitleLight : styles.subtitleDark]}>
                {t('noVisitsToday')}
              </Text>
            </View>
          }
        />
      )}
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
    padding: 20,
    gap: 16,
  },
  filterRow: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 6,
  },
  filterRowDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  filterRowLight: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  filterTabActive: {
    backgroundColor: '#4ADE80',
    elevation: 2,
    shadowColor: '#4ADE80',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  filterTextActive: {
    color: '#0A1628',
    fontWeight: '700',
  },
  statusToggle: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 4,
  },
  statusTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  statusTabActive: {
    backgroundColor: 'rgba(74, 222, 128, 0.15)',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  statusTextActive: {
    color: '#4ADE80',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    gap: 10,
  },
  searchBarDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  searchBarLight: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    height: '100%',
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
  listContent: {
    padding: 20,
    paddingTop: 0,
    paddingBottom: 40,
  },
  entityCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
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
    marginBottom: 16,
  },
  entityIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entityInfo: {
    flex: 1,
    marginLeft: 12,
  },
  entityName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  entityAddress: {
    fontSize: 13,
    fontWeight: '500',
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  priorityText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  aiInsightBox: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  aiInsightBoxLight: {
    backgroundColor: '#F0F9FF',
    borderWidth: 1,
    borderColor: '#E0F2FE',
  },
  aiInsightBoxDark: {
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(14, 165, 233, 0.2)',
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  aiLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  aiReason: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  entityFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(150,150,150,0.15)',
  },
  lastVisitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  lastVisitText: {
    fontSize: 12,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
