import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Send, Smile, Gift, Image as ImageIcon, Mic, Camera, Phone, Video, MoveHorizontal as MoreHorizontal, ArrowLeft } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  type: 'text' | 'image' | 'gift' | 'voice';
  timestamp: string;
  isMe: boolean;
}

interface ChatUser {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

export default function ChatScreen() {
  const { user, isAdmin } = useAuth();
  const router = useRouter();
  const [selectedChat, setSelectedChat] = useState<ChatUser | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatUsers, setChatUsers] = useState<ChatUser[]>([]);

  useEffect(() => {
    loadChatUsers();
  }, []);

  useEffect(() => {
    if (selectedChat) {
      loadMessages(selectedChat.id);
    }
  }, [selectedChat]);

  const loadChatUsers = () => {
    const mockUsers: ChatUser[] = [
      {
        id: '1',
        name: 'أحمد_الليبي',
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
        isOnline: true,
        lastMessage: 'شكراً لك على المساعدة',
        timestamp: '5 دقائق',
        unreadCount: 2
      },
      {
        id: '2',
        name: 'فاطمة_طرابلس',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
        isOnline: true,
        lastMessage: 'هل يمكننا التحدث الآن؟',
        timestamp: '15 دقيقة',
        unreadCount: 0
      },
      {
        id: '3',
        name: 'محمد_الفزان',
        avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg',
        isOnline: false,
        lastMessage: 'تم إرسال الهدية بنجاح',
        timestamp: '1 ساعة',
        unreadCount: 1
      },
      {
        id: '4',
        name: 'سارة_بنغازي',
        avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
        isOnline: true,
        lastMessage: 'متى البث القادم؟',
        timestamp: '2 ساعة',
        unreadCount: 3
      }
    ];
    setChatUsers(mockUsers);
  };

  const loadMessages = (userId: string) => {
    const mockMessages: ChatMessage[] = [
      {
        id: '1',
        senderId: userId,
        senderName: 'أحمد_الليبي',
        senderAvatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
        content: 'السلام عليكم، كيف الحال؟',
        type: 'text',
        timestamp: '10:30',
        isMe: false
      },
      {
        id: '2',
        senderId: user?.id || '',
        senderName: user?.username || '',
        senderAvatar: user?.avatar || '',
        content: 'وعليكم السلام، الحمد لله بخير',
        type: 'text',
        timestamp: '10:32',
        isMe: true
      },
      {
        id: '3',
        senderId: userId,
        senderName: 'أحمد_الليبي',
        senderAvatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
        content: '🎁 أرسل هدية بقيمة 50 عملة',
        type: 'gift',
        timestamp: '10:35',
        isMe: false
      },
      {
        id: '4',
        senderId: user?.id || '',
        senderName: user?.username || '',
        senderAvatar: user?.avatar || '',
        content: 'شكراً جزيلاً لك على الهدية',
        type: 'text',
        timestamp: '10:36',
        isMe: true
      }
    ];
    setMessages(mockMessages);
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      senderId: user?.id || '',
      senderName: user?.username || '',
      senderAvatar: user?.avatar || '',
      content: newMessage,
      type: 'text',
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const renderChatUser = (chatUser: ChatUser) => (
    <TouchableOpacity
      key={chatUser.id}
      style={[styles.chatUserCard, selectedChat?.id === chatUser.id && styles.selectedChatUser]}
      onPress={() => setSelectedChat(chatUser)}
    >
      <View style={styles.userAvatarContainer}>
        <Image source={{ uri: chatUser.avatar }} style={styles.userAvatar} />
        {chatUser.isOnline && <View style={styles.onlineIndicator} />}
      </View>
      <View style={styles.chatUserInfo}>
        <View style={styles.chatUserHeader}>
          <Text style={styles.chatUserName}>{chatUser.name}</Text>
          <Text style={styles.messageTime}>{chatUser.timestamp}</Text>
        </View>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {chatUser.lastMessage}
        </Text>
      </View>
      {chatUser.unreadCount > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadCount}>{chatUser.unreadCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderMessage = (message: ChatMessage) => (
    <View key={message.id} style={[styles.messageContainer, message.isMe && styles.myMessage]}>
      {!message.isMe && (
        <Image source={{ uri: message.senderAvatar }} style={styles.messageAvatar} />
      )}
      <View style={[styles.messageBubble, message.isMe ? styles.myMessageBubble : styles.otherMessageBubble]}>
        {message.type === 'gift' ? (
          <View style={styles.giftMessage}>
            <Gift size={20} color="#FFD700" />
            <Text style={styles.giftText}>{message.content}</Text>
          </View>
        ) : (
          <Text style={[styles.messageText, message.isMe && styles.myMessageText]}>
            {message.content}
          </Text>
        )}
        <Text style={[styles.messageTimestamp, message.isMe && styles.myMessageTimestamp]}>
          {message.timestamp}
        </Text>
      </View>
      {message.isMe && (
        <Image source={{ uri: message.senderAvatar }} style={styles.messageAvatar} />
      )}
    </View>
  );

  const renderChatHeader = () => (
    <View style={styles.chatHeader}>
      <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.chatHeaderGradient}>
        <TouchableOpacity style={styles.backButton} onPress={() => setSelectedChat(null)}>
          <ArrowLeft size={24} color="#FFF" />
        </TouchableOpacity>
        
        <View style={styles.chatHeaderInfo}>
          <Image source={{ uri: selectedChat?.avatar }} style={styles.chatHeaderAvatar} />
          <View>
            <Text style={styles.chatHeaderName}>{selectedChat?.name}</Text>
            <Text style={styles.chatHeaderStatus}>
              {selectedChat?.isOnline ? 'متصل الآن' : 'آخر ظهور منذ ساعة'}
            </Text>
          </View>
        </View>

        <View style={styles.chatHeaderActions}>
          <TouchableOpacity style={styles.headerActionButton}>
            <Phone size={20} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerActionButton}>
            <Video size={20} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerActionButton}>
            <MoreHorizontal size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );

  const renderChatInput = () => (
    <View style={styles.chatInputContainer}>
      <View style={styles.chatInput}>
        <TouchableOpacity style={styles.inputAction}>
          <ImageIcon size={20} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.inputAction}>
          <Camera size={20} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.inputAction}>
          <Gift size={20} color="#FFD700" />
        </TouchableOpacity>
        <TextInput
          style={styles.messageInput}
          placeholder="اكتب رسالة..."
          placeholderTextColor="#666"
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
        />
        <TouchableOpacity style={styles.inputAction}>
          <Smile size={20} color="#666" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
        <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.sendButtonGradient}>
          {newMessage.trim() ? (
            <Send size={20} color="#FFF" />
          ) : (
            <Mic size={20} color="#FFF" />
          )}
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  if (selectedChat) {
    return (
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {renderChatHeader()}
        <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
          {messages.map(renderMessage)}
        </ScrollView>
        {renderChatInput()}
      </KeyboardAvoidingView>
    );
  }

  return (
    <View style={styles.container}>
      {/* هيدر المحادثات */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>المحادثات</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerAction}>
            <Camera size={24} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerAction}>
            <MoreHorizontal size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* إحصائيات سريعة */}
      <View style={styles.quickStats}>
        <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.statsGradient}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{chatUsers.length}</Text>
            <Text style={styles.statLabel}>محادثة</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{chatUsers.filter(u => u.isOnline).length}</Text>
            <Text style={styles.statLabel}>متصل</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{chatUsers.reduce((sum, u) => sum + u.unreadCount, 0)}</Text>
            <Text style={styles.statLabel}>غير مقروء</Text>
          </View>
        </LinearGradient>
      </View>

      {/* قائمة المحادثات */}
      <ScrollView style={styles.chatsList} showsVerticalScrollIndicator={false}>
        {chatUsers.map(renderChatUser)}
        
        {/* نصائح المحادثة */}
        <View style={styles.chatTips}>
          <Text style={styles.tipsTitle}>💬 نصائح المحادثة</Text>
          <View style={styles.tipsList}>
            <Text style={styles.tipItem}>• احترم الآخرين في المحادثة</Text>
            <Text style={styles.tipItem}>• لا تشارك معلومات شخصية حساسة</Text>
            <Text style={styles.tipItem}>• استخدم الهدايا للتعبير عن التقدير</Text>
            <Text style={styles.tipItem}>• أبلغ عن أي سلوك غير لائق</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 15,
  },
  headerAction: {
    padding: 8,
  },
  quickStats: {
    marginHorizontal: 20,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
  },
  statsGradient: {
    flexDirection: 'row',
    paddingVertical: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#FFF',
    opacity: 0.8,
    marginTop: 5,
  },
  chatsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  chatUserCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  selectedChatUser: {
    backgroundColor: '#333',
    borderWidth: 1,
    borderColor: '#FF6B6B',
  },
  userAvatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  userAvatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4ECDC4',
    borderWidth: 2,
    borderColor: '#000',
  },
  chatUserInfo: {
    flex: 1,
  },
  chatUserHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  chatUserName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
  },
  messageTime: {
    fontSize: 12,
    color: '#666',
  },
  lastMessage: {
    fontSize: 14,
    color: '#999',
  },
  unreadBadge: {
    backgroundColor: '#FF6B6B',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  unreadCount: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  chatTips: {
    marginTop: 30,
    marginBottom: 30,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4ECDC4',
    marginBottom: 15,
  },
  tipsList: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 20,
    gap: 10,
  },
  tipItem: {
    color: '#FFF',
    fontSize: 14,
    lineHeight: 20,
  },
  // أنماط واجهة المحادثة
  chatHeader: {
    paddingTop: 50,
  },
  chatHeaderGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    marginRight: 15,
  },
  chatHeaderInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  chatHeaderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  chatHeaderName: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  chatHeaderStatus: {
    color: '#FFF',
    fontSize: 12,
    opacity: 0.8,
  },
  chatHeaderActions: {
    flexDirection: 'row',
    gap: 10,
  },
  headerActionButton: {
    padding: 8,
  },
  messagesContainer: {
    flex: 1,
    padding: 20,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'flex-end',
  },
  myMessage: {
    flexDirection: 'row-reverse',
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginHorizontal: 8,
  },
  messageBubble: {
    maxWidth: '70%',
    padding: 12,
    borderRadius: 18,
  },
  myMessageBubble: {
    backgroundColor: '#FF6B6B',
  },
  otherMessageBubble: {
    backgroundColor: '#333',
  },
  messageText: {
    color: '#FFF',
    fontSize: 16,
    lineHeight: 22,
  },
  myMessageText: {
    color: '#FFF',
  },
  messageTimestamp: {
    fontSize: 11,
    color: '#CCC',
    marginTop: 5,
  },
  myMessageTimestamp: {
    color: '#FFF',
    opacity: 0.7,
  },
  giftMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  giftText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  chatInputContainer: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'flex-end',
    gap: 10,
  },
  chatInput: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 10,
  },
  inputAction: {
    padding: 5,
  },
  messageInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 16,
    maxHeight: 100,
    paddingVertical: 5,
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    overflow: 'hidden',
  },
  sendButtonGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});