import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { ArrowLeft, Info, AlertTriangle, CheckCircle2, Pill } from 'lucide-react-native';

export default function PrescriptionDetail({ onBack }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={{ padding: 8 }}>
          <ArrowLeft size={24} color="#201f1e" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI 분석 결과</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <View style={styles.topAlert}>
          <CheckCircle2 size={24} color="#107c10" />
          <Text style={styles.topAlertText}>처방전 분석이 올바르게 완료되었습니다.</Text>
        </View>

        <View style={styles.mainInfo}>
          <Text style={styles.hospitalName}>🏥 연세내과의원</Text>
          <Text style={styles.dateText}>처방 일자: 2026. 02. 25</Text>
        </View>

        <Text style={styles.sectionTitle}>처방된 약 정보</Text>
        <View style={styles.pillList}>
          <PillItem 
            name="아모디핀정" purpose="혈압 강하제" desc="혈압을 낮추고 심장의 부담을 줄여줍니다." warning="자몽 주스와 함께 복용하지 마세요."
          />
          <PillItem 
            name="리피토정" purpose="고지혈증 치료제" desc="콜레스테롤 수치를 조절합니다."
          />
        </View>

        <View style={styles.aiInsight}>
          <View style={styles.insightHeader}>
            <View style={styles.badge}><Text style={styles.badgeText}>AI INSIGHT</Text></View>
            <AlertTriangle size={18} color="#d97706" />
          </View>
          <Text style={styles.insightText}>
            현재 복용 중인 <Text style={{fontWeight: '700'}}>비타민 K</Text> 영양제는 처방받으신 혈압약의 효과를 약화시킬 수 있습니다. 전문의와 상담을 권장드려요.
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={onBack}>
          <Text style={styles.buttonText}>내 복약 수첩에 저장</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const PillItem = ({ name, purpose, desc, warning }) => (
  <View style={styles.pillItem}>
    <View style={styles.pillHeader}>
      <View style={styles.pillIcon}><Pill size={20} color="#0078d4" /></View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.pillName}>{name}</Text>
        <Text style={styles.purposeTag}>{purpose}</Text>
      </View>
    </View>
    <Text style={styles.pillDesc}>{desc}</Text>
    {warning && (
      <View style={styles.warningBox}>
        <Info size={16} color="#92400e" />
        <Text style={styles.warningText}>{warning}</Text>
      </View>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 50, paddingBottom: 16, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#e1dfdd' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#201f1e' },
  topAlert: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0fdf4', padding: 16, borderRadius: 12, marginBottom: 24 },
  topAlertText: { marginLeft: 12, color: '#166534', fontWeight: '600' },
  mainInfo: { marginBottom: 32 },
  hospitalName: { fontSize: 26, fontWeight: '700', marginBottom: 8, color: '#201f1e' },
  dateText: { color: '#605e5c', fontSize: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16, color: '#201f1e' },
  pillList: { marginBottom: 32 },
  pillItem: { padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#e1dfdd', marginBottom: 16 },
  pillHeader: { flexDirection: 'row', alignItems: 'flex-start' },
  pillIcon: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#eff6fc', justifyContent: 'center', alignItems: 'center' },
  pillName: { fontSize: 18, fontWeight: '700', color: '#201f1e' },
  purposeTag: { color: '#0078d4', fontSize: 13, fontWeight: '700', marginTop: 4 },
  pillDesc: { marginTop: 12, fontSize: 14, color: '#605e5c', lineHeight: 20 },
  warningBox: { flexDirection: 'row', alignItems: 'center', marginTop: 12, padding: 12, backgroundColor: '#fffbeb', borderRadius: 8 },
  warningText: { color: '#92400e', fontSize: 13, marginLeft: 8, flex: 1 },
  aiInsight: { backgroundColor: '#f8f9fa', padding: 24, borderRadius: 20, borderLeftWidth: 5, borderLeftColor: '#0078d4', marginBottom: 32 },
  insightHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  badge: { backgroundColor: '#000', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginRight: 8 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  insightText: { fontSize: 15, lineHeight: 24, color: '#201f1e' },
  button: { width: '100%', padding: 18, backgroundColor: '#0078d4', borderRadius: 16, alignItems: 'center', marginBottom: 40 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 18 },
});
