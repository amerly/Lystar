import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Search, TrendingUp, Users, Music, Camera, Mic, Play } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

interface TrendingItem {
  id: string;
  title: string;
  type: 'hashtag' | 'sound' | 'challenge';
  count: number;
  preview?: string;
}

interface LiveRoom {
  id: string;
  title: string;
  host: string;
  avatar: string;
  viewers: number;
  type: 'voice' | 'video';
  thumbnail: string;
}

export default function DiscoverScreen() {
  const { user } = useAuth();
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('trending');
  const [trending, setTrending] = useState<TrendingItem[]>([]);
  const [liveRooms, setLiveRooms] = useState<LiveRoom[]>([]);

  useEffect(() => {
    loadTrendingContent();
    loadLiveRooms();
  }, []);

  const loadTrendingContent = () => {
    const mockTrending: TrendingItem[] = [
      {
        id: '1',
        title: '#ليبيا_جميلة',
        type: 'hashtag',
        count: 15420,
      },
      {
        id: '2',
        title: 'أغنية شعبية ليبية',
        type: 'sound',
        count: 8930,
        preview: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg'
      },
      {
        id: '3',
        title: '#تحدي_الطبخ_الليبي',
        type: 'challenge',
        count: 12540,
      },
      {
        id: '4',
        title: '#بنغازي',
        type: 'hashtag',
        count: 9870,
      },
      {
        id: '5',
        title: 'موسيقى تراثية',
        type: 'sound',
        count: 6750,
        preview: 'https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg'
      }
    ];
    setTrending(mockTrending);
  };

  const loadLiveRooms = () => {
    const mockLiveRooms: LiveRoom[] = [
      {
        id: '1',
        title: 'غرفة الشعر والأدب',
        host: 'أحمد الشاعر',
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
        viewers: 245,
        type: 'voice',
        thumbnail: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg'
      },
      {
        id: '2',
        title: 'بث مباشر من طرابلس',
        host: 'فاطمة_طرابلس',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
        viewers: 567,
        type: 'video',
        thumbnail: 'https://images.pexels.com/photos/3571551/pexels-photo-3571551.jpeg'
      },
      {
        id: '3',
        title: 'تحدي PK - المالوف الليبي',
        host: 'محمد_المالوف',
        avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg',
        viewers: 1234,
        type: 'video',
        thumbnail: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg'
      },
      {
        id: '4',
        title: 'صوتية - قصص ليبية',
        host: 'أم_سلمى',
        avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
        viewers: 89,
        type: 'voice',
        thumbnail: 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg'
      }
    ];
    setLiveRooms(mockLiveRooms);
  };

  const renderTrendingItem = (item: TrendingItem) => (
    <TouchableOpacity key={item.id} style={styles.trendingItem}>
      <View style={styles.trendingIcon}>
        {item.type === 'hashtag' && <TrendingUp size={24} color="#FF6B6B" />}
        {item.type === 'sound' && <Music size={24} color="#4ECDC4" />}
        {item.type === 'challenge' && <Camera size={24} color="#FFD700" />}
      </View>
      <View style={styles.trendingContent}>
        <Text style={styles.trendingTitle}>{item.title}</Text>
        <Text style={styles.trendingCount}>
          {item.count.toLocaleString()} {item.type === 'hashtag' ? 'منشور' : item.type === 'sound' ? 'استخدام' : 'مشاركة'}
        </Text>
      </View>
      {item.preview && (
        <Image source={{ uri: item.preview }} style={styles.trendingPreview} />
      )}
    </TouchableOpacity>
  );

  const renderLiveRoom = (room: LiveRoom) => (
    <TouchableOpacity key={room.id} style={styles.liveRoom}>
      <View style={styles.liveRoomThumbnail}>
        <Image source={{ uri: room.thumbnail }} style={styles.roomImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.roomGradient}
        />
        <View style={styles.liveIndicator}>
          <Text style={styles.liveText}>مباشر</Text>
        </View>
        <View style={styles.viewersCount}>
          <Users size={12} color="#FFF" />
          <Text style={styles.viewersText}>{room.viewers}</Text>
        </View>
        <View style={styles.roomTypeIcon}>
          {room.type === 'voice' ? (
            <Mic size={16} color="#FFF" />
          ) : (
            <Camera size={16} color="#FFF" />
          )}
        </View>
      </View>
      <View style={styles.roomDetails}>
        <View style={styles.hostInfo}>
          <Image source={{ uri: room.avatar }} style={styles.hostAvatar} />
          <View>
            <Text style={styles.roomTitle}>{room.title}</Text>
            <Text style={styles.hostName}>{room.host}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'trending':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>الترندات الحالية</Text>
            {trending.map(renderTrendingItem)}
          </View>
        );
      case 'live':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>البث المباشر</Text>
            <View style={styles.liveRoomsGrid}>
              {liveRooms.map(renderLiveRoom)}
            </View>
          </View>
        );
      case 'sounds':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>الأصوات الشائعة</Text>
            {trending.filter(item => item.type === 'sound').map(renderTrendingItem)}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* شريط البحث */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="ابحث عن المحتوى، المستخدمين، الأصوات..."
            placeholderTextColor="#666"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      {/* التبويبات */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'trending' && styles.activeTab]}
          onPress={() => setActiveTab('trending')}
        >
          <TrendingUp size={18} color={activeTab === 'trending' ? '#FFF' : '#666'} />
          <Text style={[styles.tabText, activeTab === 'trending' && styles.activeTabText]}>
            الترندات
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'live' && styles.activeTab]}
          onPress={() => setActiveTab('live')}
        >
          <Play size={18} color={activeTab === 'live' ? '#FFF' : '#666'} />
          <Text style={[styles.tabText, activeTab === 'live' && styles.activeTabText]}>
            البث المباشر
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'sounds' && styles.activeTab]}
          onPress={() => setActiveTab('sounds')}
        >
          <Music size={18} color={activeTab === 'sounds' ? '#FFF' : '#666'} />
          <Text style={[styles.tabText, activeTab === 'sounds' && styles.activeTabText]}>
            الأصوات
          </Text>
        </TouchableOpacity>
      </View>

      {/* المحتوى */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderTabContent()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  searchSection: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 15,
  },
  searchInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 16,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 5,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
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
  content: {
    flex: 1,
  },
  tabContent: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 20,
  },
  trendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
  },
  trendingIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  trendingContent: {
    flex: 1,
  },
  trendingTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  trendingCount: {
    color: '#666',
    fontSize: 14,
  },
  trendingPreview: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  liveRoomsGrid: {
    gap: 15,
  },
  liveRoom: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 15,
  },
  liveRoomThumbnail: {
    height: 160,
    position: 'relative',
  },
  roomImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  roomGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },
  liveIndicator: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#FF6B6B',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  liveText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  viewersCount: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  viewersText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  roomTypeIcon: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 15,
    padding: 8,
  },
  roomDetails: {
    padding: 15,
  },
  hostInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hostAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  roomTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  hostName: {
    color: '#666',
    fontSize: 12,
  },
});