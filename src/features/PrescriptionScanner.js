import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Animated } from 'react-native';
import { Camera, CheckCircle, Loader2 } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';

export default function PrescriptionScanner() {
  const [status, setStatus] = useState('idle');
  const [imageUri, setImageUri] = useState(null);
  const scanLineAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (status === 'scanning') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanLineAnim, { toValue: 180, duration: 1500, useNativeDriver: true }),
          Animated.timing(scanLineAnim, { toValue: 0, duration: 1500, useNativeDriver: true })
        ])
      ).start();
      
      setTimeout(() => setStatus('complete'), 3000);
    }
  }, [status]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setStatus('scanning');
    }
  };

  const reset = () => {
    setStatus('idle');
    setImageUri(null);
  };

  if (status === 'idle') {
    return (
      <TouchableOpacity style={styles.box} onPress={pickImage}>
        <View style={styles.iconCircle}>
          <Camera size={32} color="#0078d4" />
        </View>
        <Text style={styles.title}>처방전 찍기</Text>
        <Text style={styles.desc}>사진을 찍거나 갤러리에서 선택하면{"\n"}AI가 자동으로 등록해드려요.</Text>
      </TouchableOpacity>
    );
  }

  if (status === 'scanning') {
    return (
      <View style={styles.box}>
        <View style={styles.previewContainer}>
          {imageUri && <Image source={{ uri: imageUri }} style={styles.imagePreview} />}
          <View style={styles.overlay} />
          <Animated.View style={[styles.scanLine, { transform: [{ translateY: scanLineAnim }] }]} />
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>AI 분석 중...</Text>
          <Text style={styles.desc}>처방전의 약 성분을 읽고 있습니다.</Text>
        </View>
      </View>
    );
  }

  if (status === 'complete') {
    return (
      <View style={[styles.box, styles.completeBox]}>
        <CheckCircle size={56} color="#107c10" />
        <Text style={styles.completeTitle}>분석 완료!</Text>
        <View style={styles.resultCard}>
          <Text style={styles.resultHeader}>💊 등록된 약 정보</Text>
          <Text style={styles.resultItem}>• 혈압약 (아모디핀)</Text>
          <Text style={styles.resultItem}>• 고지혈증약 (리피토)</Text>
          <Text style={styles.resultItem}>• 위장약</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={reset}>
          <Text style={styles.buttonText}>확인했습니다</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e1dfdd',
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 280,
    marginTop: 16,
  },
  completeBox: { backgroundColor: '#f0fdf4', borderColor: '#bbf7d0', borderStyle: 'solid' },
  iconCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#eff6fc', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8, color: '#201f1e' },
  desc: { color: '#605e5c', textAlign: 'center', fontSize: 14, lineHeight: 20 },
  previewContainer: { width: '100%', height: 180, borderRadius: 12, overflow: 'hidden', backgroundColor: '#000' },
  imagePreview: { width: '100%', height: '100%', opacity: 0.7 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,120,212,0.2)' },
  scanLine: { position: 'absolute', left: 0, right: 0, height: 4, backgroundColor: '#0078d4', shadowColor: '#0078d4', elevation: 5 },
  loadingContainer: { marginTop: 20, alignItems: 'center' },
  loadingText: { fontSize: 18, fontWeight: '700', color: '#201f1e' },
  completeTitle: { marginTop: 16, color: '#166534', fontSize: 22, fontWeight: '700' },
  resultCard: { backgroundColor: 'rgba(255, 255, 255, 0.6)', padding: 16, borderRadius: 12, marginTop: 16, width: '100%' },
  resultHeader: { fontWeight: '700', color: '#166534', marginBottom: 8 },
  resultItem: { fontSize: 15, color: '#333', marginTop: 4 },
  button: { width: '100%', marginTop: 24, padding: 16, backgroundColor: '#0078d4', borderRadius: 12, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 16 }
});
