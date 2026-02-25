import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';

const { height } = Dimensions.get('window');

export default function SplashScreen({ onComplete }) {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -height,
          duration: 600,
          useNativeDriver: true,
        })
      ]).start(() => {
        onComplete();
      });
    }, 2500);
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      <View style={styles.logoGrid}>
        <View style={[styles.logoSquare, { backgroundColor: '#f25022' }]} />
        <View style={[styles.logoSquare, { backgroundColor: '#7fbb00' }]} />
        <View style={[styles.logoSquare, { backgroundColor: '#00a4ef' }]} />
        <View style={[styles.logoSquare, { backgroundColor: '#ffb900' }]} />
      </View>
      <Text style={styles.title}>medipocket</Text>
      <Text style={styles.subtitle}>Healthcare AI Agent</Text>
      <Text style={styles.footer}>Powered by Microsoft Azure</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  logoGrid: {
    width: 52,
    height: 52,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignContent: 'space-between',
    marginBottom: 24,
  },
  logoSquare: { width: 24, height: 24 },
  title: { fontSize: 32, fontWeight: '800', color: '#201f1e' },
  subtitle: { fontSize: 16, color: '#605e5c', letterSpacing: 2, marginTop: 4, fontWeight: '600' },
  footer: { position: 'absolute', bottom: 50, fontSize: 14, color: '#a19f9d' }
});
