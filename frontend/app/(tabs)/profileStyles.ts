import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  darkBg: { backgroundColor: '#0A1628' },
  lightBg: { backgroundColor: '#F0F2F5' },
  content: { padding: 20, paddingBottom: 48 },
  textLight: { color: '#FFFFFF' },
  textDark: { color: '#111827' },
  subLight: { color: 'rgba(255,255,255,0.6)' },
  subDark: { color: 'rgba(17,24,39,0.55)' },
  cardDark: { backgroundColor: '#112540' },
  cardLight: { backgroundColor: '#FFFFFF' },

  // Header
  headerCard: { alignItems: 'center' as const, padding: 28, borderRadius: 20, marginBottom: 20, elevation: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12 },
  avatarRing: { width: 96, height: 96, borderRadius: 48, borderWidth: 3, borderColor: '#4ADE80', alignItems: 'center' as const, justifyContent: 'center' as const, marginBottom: 14 },
  avatarInner: { width: 86, height: 86, borderRadius: 43, backgroundColor: '#4ADE80', alignItems: 'center' as const, justifyContent: 'center' as const },
  avatarText: { color: '#0A1628', fontSize: 28, fontWeight: '800' as const },
  headerName: { fontSize: 22, fontWeight: '700' as const, letterSpacing: 0.5, marginBottom: 4 },
  headerRole: { fontSize: 13, fontWeight: '500' as const, marginBottom: 2 },
  headerTerritory: { fontSize: 12, fontWeight: '500' as const, marginBottom: 4 },
  repIdBadge: { flexDirection: 'row' as const, alignItems: 'center' as const, backgroundColor: 'rgba(74,222,128,0.12)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, marginTop: 8, gap: 6 },
  repIdText: { color: '#4ADE80', fontSize: 11, fontWeight: '700' as const, letterSpacing: 1 },
  editBtn: { flexDirection: 'row' as const, alignItems: 'center' as const, backgroundColor: '#4ADE80', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12, marginTop: 16, gap: 8, elevation: 4, shadowColor: '#4ADE80', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  editBtnText: { color: '#0A1628', fontSize: 14, fontWeight: '700' as const },

  // Section
  sectionTitle: { fontSize: 13, fontWeight: '700' as const, textTransform: 'uppercase' as const, letterSpacing: 1.2, marginBottom: 12, marginTop: 8, marginLeft: 4 },

  // Performance Card
  perfCard: { padding: 20, borderRadius: 20, marginBottom: 20, elevation: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 12 },
  perfHeader: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const, marginBottom: 20 },
  perfHeaderLeft: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 10 },
  perfTitle: { fontSize: 16, fontWeight: '700' as const, letterSpacing: 0.3 },
  perfBadge: { backgroundColor: 'rgba(74,222,128,0.12)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  perfBadgeText: { color: '#4ADE80', fontSize: 10, fontWeight: '700' as const, letterSpacing: 0.5 },
  statsRow: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, gap: 12 },
  statCard: { flex: 1, alignItems: 'center' as const, padding: 14, borderRadius: 14 },
  statCardDark: { backgroundColor: 'rgba(255,255,255,0.04)' },
  statCardLight: { backgroundColor: '#F8FAFC' },
  statValue: { fontSize: 22, fontWeight: '800' as const, marginBottom: 4 },
  statLabel: { fontSize: 10, fontWeight: '600' as const, textAlign: 'center' as const, marginBottom: 8, letterSpacing: 0.5 },
  progBg: { width: '80%' as any, height: 5, borderRadius: 3, overflow: 'hidden' as const },
  progBgDark: { backgroundColor: 'rgba(255,255,255,0.08)' },
  progBgLight: { backgroundColor: 'rgba(0,0,0,0.08)' },
  progFill: { height: '100%' as any, borderRadius: 3 },

  // Visits Progress
  visitProgSection: { marginTop: 20, padding: 16, borderRadius: 14 },
  visitProgHeader: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const, marginBottom: 10 },
  visitProgLabel: { fontSize: 13, fontWeight: '600' as const },
  visitProgCount: { fontSize: 13, fontWeight: '800' as const },
  visitProgBg: { height: 10, borderRadius: 5, overflow: 'hidden' as const },
  visitProgFill: { height: '100%' as any, borderRadius: 5, backgroundColor: '#4ADE80' },

  // Sync Card
  syncCard: { padding: 20, borderRadius: 20, marginBottom: 20, elevation: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 12 },
  syncHeader: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 10, marginBottom: 16 },
  syncTitle: { fontSize: 16, fontWeight: '700' as const, flex: 1 },
  syncStatusRow: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const, padding: 14, borderRadius: 14, marginBottom: 16 },
  syncDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  syncStatusLeft: { flexDirection: 'row' as const, alignItems: 'center' as const },
  syncStatusText: { fontSize: 13, fontWeight: '600' as const },
  syncTime: { fontSize: 12, fontWeight: '500' as const },
  syncBtn: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'center' as const, backgroundColor: '#3B82F6', paddingVertical: 14, borderRadius: 14, gap: 10, elevation: 4, shadowColor: '#3B82F6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  syncBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' as const },
  pendingRow: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'center' as const, marginTop: 12, gap: 6 },
  pendingText: { color: '#F59E0B', fontSize: 12, fontWeight: '600' as const },

  // Settings List
  settingsCard: { borderRadius: 20, overflow: 'hidden' as const, marginBottom: 20, elevation: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 12 },
  settingsItem: { flexDirection: 'row' as const, alignItems: 'center' as const, paddingVertical: 16, paddingHorizontal: 18 },
  settingsIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center' as const, justifyContent: 'center' as const },
  settingsLabel: { flex: 1, fontSize: 15, fontWeight: '600' as const, marginLeft: 14 },
  settingsValue: { fontSize: 13, fontWeight: '500' as const, marginRight: 8 },
  settingsDivider: { height: 1, marginHorizontal: 18 },
  dividerDark: { backgroundColor: 'rgba(255,255,255,0.06)' },
  dividerLight: { backgroundColor: 'rgba(0,0,0,0.06)' },

  // Logout
  logoutBtn: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'center' as const, backgroundColor: 'rgba(239,68,68,0.1)', paddingVertical: 16, borderRadius: 16, marginTop: 8, marginBottom: 20, gap: 10, borderWidth: 1.5, borderColor: 'rgba(239,68,68,0.3)' },
  logoutText: { color: '#EF4444', fontSize: 16, fontWeight: '700' as const },

  // Modals
  modalContainer: { flex: 1 },
  modalHeader: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const, paddingTop: 56, paddingBottom: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.08)' },
  modalTitle: { fontSize: 16, fontWeight: '600' as const },
  modalContent: { padding: 16, paddingBottom: 40 },
  editModalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center' as const, alignItems: 'center' as const, padding: 24 },
  editModalCard: { width: '100%' as any, padding: 28, borderRadius: 20, alignItems: 'center' as const },
  editModalTitle: { fontSize: 18, fontWeight: '700' as const, marginBottom: 10 },
  editModalSub: { fontSize: 13, textAlign: 'center' as const, marginBottom: 24, lineHeight: 20 },
  editModalBtn: { backgroundColor: '#4ADE80', paddingHorizontal: 32, paddingVertical: 12, borderRadius: 12 },
  editModalBtnText: { color: '#0A1628', fontSize: 15, fontWeight: '700' as const },

  // Product Card (kept from original)
  productCard: { borderRadius: 12, padding: 14, marginBottom: 10 },
  productHeader: { flexDirection: 'row' as const, marginBottom: 8 },
  productIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center' as const, justifyContent: 'center' as const },
  productInfo: { flex: 1, marginLeft: 10 },
  productName: { fontSize: 14, fontWeight: '600' as const, marginBottom: 4 },
  productMeta: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 8 },
  categoryBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  categoryText: { fontSize: 9, fontWeight: '600' as const },
  productPrice: { fontSize: 13, fontWeight: '700' as const },
  productDesc: { fontSize: 11, lineHeight: 16, marginBottom: 8 },
  productFooter: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const },
  stockBadge: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
  stockDot: { width: 6, height: 6, borderRadius: 3 },
  offlineBadge: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 3, backgroundColor: 'rgba(59,130,246,0.1)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  offlineBadgeText: { color: '#3B82F6', fontSize: 8, fontWeight: '500' as const },

  // Settings Modal
  settingsGroupTitle: { fontSize: 11, fontWeight: '600' as const, textTransform: 'uppercase' as const, letterSpacing: 1, marginBottom: 8, marginTop: 4 },
  smCard: { borderRadius: 12, marginBottom: 16, overflow: 'hidden' as const },
  settingsRow: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const, padding: 14 },
  settingsRowLeft: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 10 },
  smLabel: { fontSize: 14, fontWeight: '500' as const },
  smDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginHorizontal: 14 },
  langOptionRow: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const, padding: 14 },
  langOptionActive: { backgroundColor: 'rgba(74,222,128,0.06)' },
  langOptionText: { fontSize: 14, fontWeight: '500' as const },
});
