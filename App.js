import React, { useState } from 'react';
import { SafeAreaView, View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar, Platform } from 'react-native';
import { Home, ClipboardList, Pill, User, Bell, Info } from 'lucide-react-native';

// 컴포넌트 임포트 (경로 명확화)
import SplashScreen from './src/components/SplashScreen.js';
import PrescriptionScanner from './src/features/PrescriptionScanner.js';
import HealthReport from './src/features/HealthReport.js';
import PrescriptionDetail from './src/features/PrescriptionDetail.js';
import AIChatbot from './src/features/AIChatbot.js';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [isSplashComplete, setIsSplashComplete] = useState(false);

  // 스플래시 화면 처리
  if (!isSplashComplete) {
    return <SplashScreen onComplete={() => setIsSplashComplete(true)} />;
  }

  // 화면 전환 처리 (Navigation 시뮬레이션)
  if (currentView === 'report') return <HealthReport onBack={() => setCurrentView('home')} />;
  if (currentView === 'detail') return <PrescriptionDetail onBack={() => setCurrentView('home')} />;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>헬스케어 AI</Text>
            <Text style={styles.headerSubtitle}>마이크로소프트와 함께하는 건강 관리</Text>
          </View>
          <TouchableOpacity style={styles.notificationBadge}>
            <Bell size={24} color="#201f1e" />
            <View style={styles.badgeDot} />
          </TouchableOpacity>
        </View>

        {/* Medication Alert Card */}
        <View style={styles.medCard}>
          <View style={styles.medCardTop}>
            <View style={styles.pillIconCircle}>
              <Pill size={24} color="white" />
            </View>
            <View style={{ flex: 1, marginHorizontal: 12 }}>
              <Text style={styles.medCardHint}>지금 복용하세요</Text>
              <Text style={styles.medCardName}>점심 식후 약</Text>
            </View>
            <Text style={styles.medCardTime}>13:30</Text>
          </View>
          <TouchableOpacity style={styles.checkButton} activeOpacity={0.8}>
            <Text style={styles.checkButtonText}>복용 완료</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Access Grid */}
        <View style={styles.grid}>
          <TouchableOpacity 
            style={styles.actionCard} 
            onPress={() => setCurrentView('detail')}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>📄</Text>
            <Text style={styles.actionTitle}>처방전{"\n"}분석 결과</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionCard} 
            onPress={() => setCurrentView('report')}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>📊</Text>
            <Text style={styles.actionTitle}>건강{"\n"}리포트</Text>
          </TouchableOpacity>
        </View>

        {/* Scanner Section */}
        <Text style={styles.sectionTitle}>처방전 등록하기</Text>
        <PrescriptionScanner />

        {/* AI Insight Card */}
        <View style={styles.insightCard}>
          <Info size={20} color="#0078d4" style={{ marginTop: 2 }} />
          <Text style={styles.insightText}>
            AI가 분석한 최근 혈압 데이터에 따르면,{"\n"}
            <Text style={{ fontWeight: '700' }}>나트륨 섭취를 조금만 줄여보시는 건 어떨까요?</Text>
          </Text>
        </View>
      </ScrollView>

      {/* Floating UI Elements */}
      <AIChatbot />

      {/* Navigation Bar */}
      <View style={styles.bottomNav}>
        <NavItem icon={<Home size={24} color="#0078d4" />} label="홈" active />
        <NavItem icon={<ClipboardList size={24} color="#605e5c" />} label="기록" onPress={() => setCurrentView('report')} />
        <NavItem icon={<Pill size={24} color="#605e5c" />} label="복약" />
        <NavItem icon={<User size={24} color="#605e5c" />} label="내 정보" />
      </View>
    </SafeAreaView>
  );
}

const NavItem = ({ icon, label, active, onPress }) => (
  <TouchableOpacity style={styles.navItem} onPress={onPress}>
    {icon}
    <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f2f1' },
  scrollContent: { 
    padding: 24, 
    paddingBottom: 120, // 하단 내비게이션 여백
    paddingTop: Platform.OS === 'android' ? 40 : 10 
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#201f1e' },
  headerSubtitle: { fontSize: 14, color: '#605e5c', marginTop: 4 },
  notificationBadge: { backgroundColor: '#e1dfdd', padding: 10, borderRadius: 12 },
  badgeDot: { position: 'absolute', top: 8, right: 8, width: 10, height: 10, borderRadius: 5, backgroundColor: '#d13438', borderWidth: 2, borderColor: '#fff' },
  medCard: { backgroundColor: '#eff6fc', padding: 20, borderRadius: 20, marginBottom: 28, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  medCardTop: { flexDirection: 'row', alignItems: 'center' },
  pillIconCircle: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#0078d4', justifyContent: 'center', alignItems: 'center' },
  medCardHint: { color: '#005a9e', fontWeight: '700', fontSize: 13 },
  medCardName: { fontSize: 18, fontWeight: '700', marginTop: 4, color: '#201f1e' },
  medCardTime: { fontSize: 18, fontWeight: '700', color: '#201f1e' },
  checkButton: { backgroundColor: '#0078d4', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 16 },
  checkButtonText: { color: 'white', fontWeight: '700', fontSize: 16 },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 28 },
  actionCard: { backgroundColor: '#fff', width: '48%', padding: 20, borderRadius: 20, alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  emoji: { fontSize: 32 },
  actionTitle: { marginTop: 8, fontSize: 16, fontWeight: '700', textAlign: 'center', color: '#201f1e' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#201f1e', marginBottom: 8 },
  insightCard: { backgroundColor: '#fff', padding: 16, borderRadius: 16, flexDirection: 'row', marginTop: 24, elevation: 1 },
  insightText: { fontSize: 14, lineHeight: 22, color: '#201f1e', marginLeft: 12, flex: 1 },
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, backgroundColor: 'rgba(255,255,255,0.98)', borderTopWidth: 1, borderTopColor: '#e1dfdd', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingBottom: Platform.OS === 'ios' ? 20 : 0 },
  navItem: { alignItems: 'center' },
  navLabel: { fontSize: 12, marginTop: 4, color: '#605e5c' },
  navLabelActive: { color: '#0078d4', fontWeight: '700' },
});
