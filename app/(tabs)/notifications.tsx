import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, Heart, MessageCircle, UserPlus, Gift, Crown, Zap, Check, X } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'gift' | 'vip' | 'message' | 'admin';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  avatar?: string;
  data?: any;
}

export default function NotificationsScreen() {
  const { user, isAdmin } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [selectedTab, setSelectedTab] = useState('all');

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      // تحميل الرسائل العامة من الإدارة
      const globalMessages = await AsyncStorage.getItem('@tiklib_global_messages');
      const messages = globalMessages ? JSON.parse(globalMessages) : [];

      // إنشاء إشعارات تجريبية
      const mockNotifications: Notification[] = [
        ...messages.map((msg: any) => ({
          id: msg.id,
          type: 'admin' as const,
          title: 'رسالة من الإدارة',
          message: msg.message,
          timestamp: msg.timestamp,
          read: false,
          avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg'
        })),
        {
          id: '1',
          type: 'like',
          title: 'إعجاب جديد',
          message: 'أحمد_الليبي أعجب بالفيديو الخاص بك',
          timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
          read: false,
          avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg'
        },
        {
          id: '2',
          type: 'follow',
          title: 'متابع جديد',
          message: 'فاطمة_طرابلس بدأت في متابعتك',
          timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
          read: true,
          avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg'
        },
        {
          id: '3',
          type: 'gift',
          title: 'هدية جديدة',
          message: 'تلقيت هدية بقيمة 50 عملة من محمد_الفزان',
          timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          read: false,
          avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg'
        },
        {
          id: '4',
          type: 'vip',
          title: 'ترقية VIP',
          message: 'تم تفعيل عضوية VIP لحسابك لمدة شهر واحد',
          timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
          read: false
        },
        {
          id: '5',
          type: 'comment',
          title: 'تعليق جديد',
          message: 'علق أحمد_الليبي على الفيديو الخاص بك: "رائع جداً!"',
          timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
          read: true,
          avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg'
        }
      ];

      setNotifications(mockNotifications);
      setUnreadCount(mockNotifications.filter(n => !n.read).length);
    } catch (error) {
      console.error('خطأ في تحميل الإشعارات:', error);
    }
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart size={24} color="#FF6B6B" fill="#FF6B6B" />;
      case 'comment':
        return <MessageCircle size={24} color="#4ECDC4" />;
      case 'follow':
        return <UserPlus size={24} color="#9B59B6" />;
      case 'gift':
        return <Gift size={24} color="#F39C12" />;
      case 'vip':
        return <Crown size={24} color="#FFD700" />;
      case 'admin':
        return <Bell size={24} color="#FF6B6B" />;
      default:
        return <Bell size={24} color="#666" />;
    }
  };

  const formatTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now.getTime() - time.getTime();
    
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'الآن';
    if (minutes < 60) return `منذ ${minutes} دقيقة`;
    if (hours < 24) return `منذ ${hours} ساعة`;
    return `منذ ${days} يوم`;
  };

  const renderNotification = (notification: Notification) => (
    <TouchableOpacity
      key={notification.id}
      style={[
        styles.notificationCard,
        !notification.read && styles.unreadNotification
      ]}
      onPress={() => {
        if (!notification.read) {
          markAsRead(notification.id);
        }
      }}
    >
      <View style={styles.notificationIcon}>
        {notification.avatar ? (
          <View style={styles.avatarContainer}>
            <Image source={{ uri: notification.avatar }} style={styles.avatar} />
            <View style={styles.typeIcon}>
              {getNotificationIcon(notification.type)}
            </View>
          </View>
        ) : (
          getNotificationIcon(notification.type)
        )}
      </View>

      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle}>{notification.title}</Text>
        <Text style={styles.notificationMessage}>{notification.message}</Text>
        <Text style={styles.notificationTime}>{formatTime(notification.timestamp)}</Text>
      </View>

      <View style={styles.notificationActions}>
        {!notification.read && <View style={styles.unreadDot} />}
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => deleteNotification(notification.id)}
        >
          <X size={16} color="#666" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const filteredNotifications = notifications.filter(notification => {
    if (selectedTab === 'all') return true;
    if (selectedTab === 'unread') return !notification.read;
    return notification.type === selectedTab;
  });

  return (
    <View style={styles.container}>
      {/* الهيدر */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>الإشعارات</Text>
        {unreadCount > 0 && (
          <TouchableOpacity style={styles.markAllButton} onPress={markAllAsRead}>
            <Check size={20} color="#4ECDC4" />
            <Text style={styles.markAllText}>قراءة الكل</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* إحصائيات الإشعارات */}
      <View style={styles.statsContainer}>
        <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.statsGradient}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{notifications.length}</Text>
            <Text style={styles.statLabel}>إجمالي</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{unreadCount}</Text>
            <Text style={styles.statLabel}>غير مقروء</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{notifications.filter(n => n.read).length}</Text>
            <Text style={styles.statLabel}>مقروء</Text>
          </View>
        </LinearGradient>
      </View>

      {/* التبويبات */}
      <View style={styles.tabs}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'all' && styles.activeTab]}
            onPress={() => setSelectedTab('all')}
          >
            <Text style={[styles.tabText, selectedTab === 'all' && styles.activeTabText]}>
              الكل
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'unread' && styles.activeTab]}
            onPress={() => setSelectedTab('unread')}
          >
            <Text style={[styles.tabText, selectedTab === 'unread' && styles.activeTabText]}>
              غير مقروء ({unreadCount})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'like' && styles.activeTab]}
            onPress={() => setSelectedTab('like')}
          >
            <Heart size={16} color={selectedTab === 'like' ? '#FFF' : '#666'} />
            <Text style={[styles.tabText, selectedTab === 'like' && styles.activeTabText]}>
              الإعجابات
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'follow' && styles.activeTab]}
            onPress={() => setSelectedTab('follow')}
          >
            <UserPlus size={16} color={selectedTab === 'follow' ? '#FFF' : '#666'} />
            <Text style={[styles.tabText, selectedTab === 'follow' && styles.activeTabText]}>
              المتابعون
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'gift' && styles.activeTab]}
            onPress={() => setSelectedTab('gift')}
          >
            <Gift size={16} color={selectedTab === 'gift' ? '#FFF' : '#666'} />
            <Text style={[styles.tabText, selectedTab === 'gift' && styles.activeTabText]}>
              الهدايا
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'admin' && styles.activeTab]}
            onPress={() => setSelectedTab('admin')}
          >
            <Bell size={16} color={selectedTab === 'admin' ? '#FFF' : '#666'} />
            <Text style={[styles.tabText, selectedTab === 'admin' && styles.activeTabText]}>
              الإدارة
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* قائمة الإشعارات */}
      <ScrollView style={styles.notificationsList} showsVerticalScrollIndicator={false}>
        {filteredNotifications.length === 0 ? (
          <View style={styles.emptyState}>
            <Bell size={64} color="#333" />
            <Text style={styles.emptyTitle}>لا توجد إشعارات</Text>
            <Text style={styles.emptySubtitle}>
              {selectedTab === 'unread' 
                ? 'تمت قراءة جميع الإشعارات' 
                : 'لا توجد إشعارات في هذا القسم'}
            </Text>
          </View>
        ) : (
          filteredNotifications.map(renderNotification)
        )}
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
  markAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 5,
  },
  markAllText: {
    color: '#4ECDC4',
    fontSize: 14,
    fontWeight: '600',
  },
  statsContainer: {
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#FFF',
    opacity: 0.8,
    marginTop: 5,
  },
  tabs: {
    marginBottom: 20,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginLeft: 10,
    gap: 6,
  },
  activeTab: {
    backgroundColor: '#FF6B6B',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#FFF',
  },
  notificationsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  unreadNotification: {
    backgroundColor: '#2a2a2a',
    borderLeftWidth: 3,
    borderLeftColor: '#FF6B6B',
  },
  notificationIcon: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  typeIcon: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: '#000',
    borderRadius: 12,
    padding: 4,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  notificationMessage: {
    color: '#CCC',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  notificationTime: {
    color: '#666',
    fontSize: 12,
  },
  notificationActions: {
    alignItems: 'center',
    gap: 10,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B6B',
  },
  deleteButton: {
    padding: 5,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtitle: {
    color: '#666',
    fontSize: 16,
    textAlign: 'center',
  },
});