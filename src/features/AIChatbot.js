import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, StyleSheet, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { X, Send, Sparkles } from 'lucide-react-native';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "안녕하세요! 무엇이든 물어보세요. 처방전 분석이나 오늘의 건강 상태에 대해 답변해 드릴게요.", sender: 'ai' }
  ]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef(null);

  const handleSend = () => {
    if (!inputText.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), text: inputText, sender: 'user' }]);
    setInputText('');
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: "현재 복용 중이신 '아모디핀'은 자몽 주스와 함께 드시면 혈압이 너무 낮아질 수 있으니 주의가 필요해요.", 
        sender: 'ai' 
      }]);
    }, 1000);
  };

  return (
    <>
      <TouchableOpacity style={styles.fab} onPress={() => setIsOpen(true)}>
        <Sparkles size={28} color="white" />
      </TouchableOpacity>

      <Modal visible={isOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.chatWindow}>
            <View style={styles.header}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={styles.aiAvatar}><Sparkles size={16} color="white" /></View>
                <Text style={styles.headerTitle}>AI 건강 상담사</Text>
              </View>
              <TouchableOpacity onPress={() => setIsOpen(false)}><X size={24} color="white" /></TouchableOpacity>
            </View>

            <ScrollView 
              style={styles.messageArea} 
              contentContainerStyle={{ padding: 20 }}
              ref={scrollViewRef}
              onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            >
              {messages.map(msg => (
                <View key={msg.id} style={[styles.msgContainer, msg.sender === 'user' ? styles.msgRight : styles.msgLeft]}>
                  <View style={[styles.bubble, msg.sender === 'user' ? styles.bubbleUser : styles.bubbleAi]}>
                    <Text style={msg.sender === 'user' ? styles.textUser : styles.textAi}>{msg.text}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>

            <View style={styles.inputArea}>
              <TextInput
                style={styles.input}
                value={inputText}
                onChangeText={setInputText}
                placeholder="질문을 입력하세요..."
              />
              <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                <Send size={20} color="white" />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fab: { position: 'absolute', bottom: 100, right: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: '#0078d4', justifyContent: 'center', alignItems: 'center', elevation: 5 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  chatWindow: { height: '85%', backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden' },
  header: { backgroundColor: '#0078d4', padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  aiAvatar: { width: 32, height: 32, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  headerTitle: { color: 'white', fontWeight: '700', fontSize: 16 },
  messageArea: { flex: 1, backgroundColor: '#f8f9fa' },
  msgContainer: { marginBottom: 16, flexDirection: 'row' },
  msgRight: { justifyContent: 'flex-end' },
  msgLeft: { justifyContent: 'flex-start' },
  bubble: { maxWidth: '80%', padding: 14, borderRadius: 20 },
  bubbleUser: { backgroundColor: '#0078d4', borderBottomRightRadius: 4 },
  bubbleAi: { backgroundColor: '#fff', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#e1dfdd' },
  textUser: { color: 'white', fontSize: 15, lineHeight: 22 },
  textAi: { color: '#201f1e', fontSize: 15, lineHeight: 22 },
  inputArea: { padding: 16, flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e1dfdd' },
  input: { flex: 1, backgroundColor: '#f3f2f1', borderRadius: 20, paddingHorizontal: 16, fontSize: 15, marginRight: 12 },
  sendBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#0078d4', justifyContent: 'center', alignItems: 'center' },
});
