import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { ArrowLeft, TrendingDown, Activity, Heart } from 'lucide-react-native';
import Svg, { Line, Path, Circle } from 'react-native-svg';

export default function HealthReport({ onBack }) {
  const data = [135, 132, 138, 130, 128, 125, 124];
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={{ padding: 8 }}>
          <ArrowLeft size={24} color="#201f1e" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>건강 리포트</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <View style={styles.summaryCard}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <Text style={styles.summaryLabel}>최근 혈압 추세</Text>
              <Text style={styles.summaryValue}>안정적임</Text>
            </View>
            <TrendingDown size={40} color="#107c10" />
          </View>
          <Text style={styles.summaryDesc}>
            지난주보다 평균 혈압이 <Text style={{fontWeight: '700'}}>5% 감소</Text>했습니다.{"\n"}꾸준한 복약 덕분이에요!
          </Text>
        </View>

        <Text style={styles.sectionTitle}>혈압 변화 (최근 7일)</Text>
        <View style={styles.chartArea}>
          <Svg height="150" width="100%" viewBox="0 0 300 150">
            <Line x1="0" y1="20" x2="300" y2="20" stroke="#eee" strokeDasharray="4" />
            <Line x1="0" y1="75" x2="300" y2="75" stroke="#eee" strokeDasharray="4" />
            <Line x1="0" y1="130" x2="300" y2="130" stroke="#eee" strokeDasharray="4" />
            
            <Path
              d={`M ${data.map((v, i) => `${(i * 300) / 6},${150 - (v - 110) * 3}`).join(' L ')}`}
              fill="none"
              stroke="#0078d4"
              strokeWidth="4"
            />
            {data.map((v, i) => (
              <Circle 
                key={i}
                cx={(i * 300) / 6} 
                cy={150 - (v - 110) * 3} 
                r="5" 
                fill="white" 
                stroke="#0078d4" 
                strokeWidth="2" 
              />
            ))}
          </Svg>
          <View style={styles.xAxis}>
            <Text style={styles.axisLabel}>7일 전</Text>
            <Text style={styles.axisLabel}>오늘</Text>
          </View>
        </View>

        <View style={styles.grid}>
          <View style={styles.metricCard}>
            <Heart size={24} color="#d13438" />
            <Text style={styles.metricLabel}>평균 심박수</Text>
            <Text style={styles.metricValue}>72 bpm</Text>
          </View>
          <View style={styles.metricCard}>
            <Activity size={24} color="#0078d4" />
            <Text style={styles.metricLabel}>활동량</Text>
            <Text style={styles.metricValue}>4,200 걸음</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f2f1' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 50, paddingBottom: 16, paddingHorizontal: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e1dfdd' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#201f1e' },
  summaryCard: { backgroundColor: '#fff', padding: 24, borderRadius: 20, marginBottom: 24, elevation: 2 },
  summaryLabel: { color: '#605e5c', fontSize: 14 },
  summaryValue: { fontSize: 24, color: '#107c10', fontWeight: '700', marginTop: 4 },
  summaryDesc: { marginTop: 12, fontSize: 15, lineHeight: 22, color: '#201f1e' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16, color: '#201f1e' },
  chartArea: { backgroundColor: '#fff', padding: 24, borderRadius: 20, marginBottom: 24 },
  xAxis: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  axisLabel: { color: '#605e5c', fontSize: 12 },
  grid: { flexDirection: 'row', justifyContent: 'space-between' },
  metricCard: { backgroundColor: '#fff', padding: 16, borderRadius: 16, width: '48%' },
  metricLabel: { fontSize: 14, color: '#605e5c', marginTop: 8 },
  metricValue: { fontSize: 18, fontWeight: '700', marginTop: 4, color: '#201f1e' },
});
