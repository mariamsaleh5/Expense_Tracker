import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { getCategories, getMonthlySummary } from '@/src/api/expense.api';

type CategoryData = {
  category: string;
  total_transactions: string;
  total_amount: string;
};

type MonthlyData = {
  month: string;
  total: string;
};

const CATEGORY_COLORS: Record<string, { color: string; bg: string; icon: string }> = {
  Food: { color: '#F97316', bg: '#FFF7ED', icon: 'fast-food-outline' },
  Transport: { color: '#3B82F6', bg: '#EFF6FF', icon: 'car-outline' },
  Shopping: { color: '#EC4899', bg: '#FDF2F8', icon: 'bag-outline' },
  Bills: { color: '#EF4444', bg: '#FEF2F2', icon: 'receipt-outline' },
  Entertainment: { color: '#8B5CF6', bg: '#F5F3FF', icon: 'game-controller-outline' },
  Health: { color: '#22C55E', bg: '#F0FDF4', icon: 'medical-outline' },
  Other: { color: '#94A3B8', bg: '#F8FAFC', icon: 'ellipsis-horizontal-circle-outline' },
};

function getCatStyle(cat: string) {
  return CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.Other;
}

export default function StatisticsScreen() {
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [monthly, setMonthly] = useState<MonthlyData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const [catRes, monthRes] = await Promise.all([
        getCategories(),
        getMonthlySummary(),
      ]);
      if (catRes.success) setCategories(catRes.categories);
      if (monthRes.success) setMonthly(monthRes.monthlySummary);
    } catch {
      Alert.alert('Error', 'Could not load statistics. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchStats();
    }, [])
  );

  const totalSpent = categories.reduce((sum, c) => sum + Number(c.total_amount), 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Statistics</Text>
        <Text style={styles.headerSub}>Your spending breakdown</Text>
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#6366F1" />
          <Text style={styles.loadingText}>Loading statistics...</Text>
        </View>
      ) : (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Total card */}
          <View style={styles.totalCard}>
            <Text style={styles.totalLabel}>Total Spent (All Time)</Text>
            <Text style={styles.totalValue}>${totalSpent.toFixed(2)}</Text>
          </View>

          {/* By Category */}
          <Text style={styles.sectionTitle}>By Category</Text>
          {categories.length === 0 ? (
            <View style={styles.emptySection}>
              <Ionicons name="pie-chart-outline" size={48} color="#E2E8F0" />
              <Text style={styles.emptyText}>No data yet</Text>
            </View>
          ) : (
            categories.map(cat => {
              const catStyle = getCatStyle(cat.category);
              const pct = totalSpent > 0 ? (Number(cat.total_amount) / totalSpent) * 100 : 0;
              return (
                <View key={cat.category} style={styles.categoryRow}>
                  <View style={[styles.catIcon, { backgroundColor: catStyle.bg }]}>
                    <Ionicons name={catStyle.icon as any} size={20} color={catStyle.color} />
                  </View>
                  <View style={styles.catInfo}>
                    <View style={styles.catHeader}>
                      <Text style={styles.catName}>{cat.category}</Text>
                      <Text style={styles.catAmount}>
                        ${Number(cat.total_amount).toFixed(2)}
                      </Text>
                    </View>
                    <View style={styles.progressBg}>
                      <View
                        style={[
                          styles.progressBar,
                          { width: `${pct}%` as any, backgroundColor: catStyle.color },
                        ]}
                      />
                    </View>
                    <Text style={styles.catTxns}>
                      {cat.total_transactions} transaction{Number(cat.total_transactions) !== 1 ? 's' : ''} · {pct.toFixed(1)}%
                    </Text>
                  </View>
                </View>
              );
            })
          )}

          {/* Monthly Summary */}
          <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Monthly Breakdown</Text>
          {monthly.length === 0 ? (
            <View style={styles.emptySection}>
              <Ionicons name="calendar-outline" size={48} color="#E2E8F0" />
              <Text style={styles.emptyText}>No monthly data</Text>
            </View>
          ) : (
            monthly.map(m => (
              <View key={m.month} style={styles.monthRow}>
                <View style={styles.monthLeft}>
                  <Ionicons name="calendar-outline" size={18} color="#6366F1" />
                  <Text style={styles.monthName}>{m.month.trim()}</Text>
                </View>
                <Text style={styles.monthTotal}>${Number(m.total).toFixed(2)}</Text>
              </View>
            ))
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#6366F1',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
    backgroundColor: '#6366F1',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  headerSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  scroll: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: '#94A3B8',
  },
  totalCard: {
    backgroundColor: '#6366F1',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 28,
  },
  totalLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  totalValue: {
    fontSize: 38,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 16,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  catIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    marginTop: 2,
  },
  catInfo: {
    flex: 1,
  },
  catHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  catName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  catAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  progressBg: {
    height: 6,
    backgroundColor: '#F1F5F9',
    borderRadius: 3,
    marginBottom: 6,
    overflow: 'hidden',
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  catTxns: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
  },
  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  monthLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  monthName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },
  monthTotal: {
    fontSize: 15,
    fontWeight: '700',
    color: '#6366F1',
  },
  emptySection: {
    alignItems: 'center',
    paddingVertical: 30,
    gap: 10,
  },
  emptyText: {
    fontSize: 14,
    color: '#94A3B8',
  },
});
