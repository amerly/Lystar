import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Video, Mic, Users, Gift, Heart, MessageCircle, Settings, X, Zap } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';

interface LiveRoom {
  id: string;
  title: string;
  host: string;
  avatar: string;
  viewers: number;
  type: 'voice' | 'video' | 'pk';
  thumbnail: string;
  isVip: boolean;
  isSVip: boolean;
  gifts: number;
}

export default function LiveScreen() {
  const { user, isAdmin } = useAuth();
  const router = useRouter();
  const [selectedRoom, setSelectedRoom] = useState<LiveRoom | null>(null);
  const [liveRooms, setLiveRooms] = useState<LiveRoom[]>([]);
  const [gifts, setGifts] = useState(0);
  const [isInRoom, setIsInRoom] = useState(false);

  useEffect(() => {
    loadLiveRooms();
  }, []);

  const loadLiveRooms = () => {
    const mockRooms: LiveRoom[] = [
      {
        id: '1',
        title: 'غرفة الشعر والأدب الليبي',
        host: 'أحمد_الشاعر',
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
        viewers: 245,
        type: 'voice',
        thumbnail: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
        isVip: true,
        isSVip: false,
        gifts: 1250
      },
      {
        id: '2',
        title: 'بث مباشر من طرابلس - ليلة ليبية',
        host: 'فاطمة_طرابلس',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
        viewers: 567,
        type: 'video',
        thumbnail: 'https://images.pexels.com/photos/3571551/pexels-photo-3571551.jpeg',
        isVip: false,
        isSVip: true,
        gifts: 2100
      },
      {
        id: '3',
        title: 'تحدي PK - المالوف الليبي',
        host: 'محمد_المالوف',
        avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg',
        viewers: 1234,
        type: 'pk',
        thumbnail: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg',
        isVip: true,
        isSVip: true,
        gifts: 3400
      }
    ];
    setLiveRooms(mockRooms);
  };

  const joinRoom = (room: LiveRoom) => {
    setSelectedRoom(room);
    setIsInRoom(true);
    setGifts(room.gifts);
  };

  const leaveRoom = () => {
    setSelectedRoom(null);
    setIsInRoom(false);
    setGifts(0);
  };

  const sendGift = () => {
    if (!user || user.balance < 10) {
      Alert.alert('رصيد غير كافي', 'تحتاج إلى 10 عملات على الأقل لإرسال هدية');
      return;
    }
    
    setGifts(prev => prev + 10);
    Alert.alert('تم إرسال الهدية', 'تم إرسال هدية بقيمة 10 عملات بنجاح!');
  };

  const renderLiveRoom = (room: LiveRoom) => (
    <TouchableOpacity key={room.id} style={styles.roomCard} onPress={() => joinRoom(room)}>
      <View style={styles.roomThumbnail}>
        <Image source={{ uri: room.thumbnail }} style={styles.roomImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.roomGradient}
        />
        
        {/* مؤشر البث المباشر */}
        <View style={styles.liveIndicator}>
          <Text style={styles.liveText}>مباشر</Text>
        </View>

        {/* نوع الغرفة */}
        <View style={styles.roomTypeIcon}>
          {room.type === 'voice' && <Mic size={16} color="#FFF" />}
          {room.type === 'video' && <Video size={16} color="#FFF" />}
          {room.type === 'pk' && <Zap size={16} color="#FFF" />}
        </View>

        {/* عدد المشاهدين */}
        <View style={styles.viewersCount}>
          <Users size={12} color="#FFF" />
          <Text style={styles.viewersText}>{room.viewers}</Text>
        </View>

        {/* الهدايا */}
        <View style={styles.giftCount}>
          <Gift size={12} color="#FFD700" />
          <Text style={styles.giftText}>{room.gifts}</Text>
        </View>
      </View>

      <View style={styles.roomInfo}>
        <View style={styles.hostInfo}>
          <Image source={{ uri: room.avatar }} style={styles.hostAvatar} />
          <View style={styles.hostBadges}>
            {room.isVip && <View style={styles.vipBadge} />}
            {room.isSVip && <View style={styles.svipBadge} />}
          </View>
        </View>
        <View style={styles.roomDetails}>
          <Text style={styles.roomTitle} numberOfLines={2}>{room.title}</Text>
          <Text style={styles.hostName}>{room.host}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderLiveInterface = () => {
    if (!selectedRoom) return null;

    return (
      <View style={styles.liveInterface}>
        {/* رأس البث */}
        <LinearGradient colors={['rgba(0,0,0,0.8)', 'transparent']} style={styles.liveHeader}>
          <View style={styles.liveHostInfo}>
            <Image source={{ uri: selectedRoom.avatar }} style={styles.liveHostAvatar} />
            <View>
              <Text style={styles.liveHostName}>{selectedRoom.host}</Text>
              <View style={styles.liveStats}>
                <Users size={14} color="#FFF" />
                <Text style={styles.liveStatsText}>{selectedRoom.viewers}</Text>
                <Gift size={14} color="#FFD700" />
                <Text style={styles.liveStatsText}>{gifts}</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.leaveButton} onPress={leaveRoom}>
            <X size={24} color="#FFF" />
          </TouchableOpacity>
        </LinearGradient>

        {/* محتوى البث */}
        <View style={styles.liveContent}>
          <Image source={{ uri: selectedRoom.thumbnail }} style={styles.liveVideo} />
          {selectedRoom.type === 'voice' && (
            <View style={styles.voiceInterface}>
              <View style={styles.voiceAvatar}>
                <Image source={{ uri: selectedRoom.avatar }} style={styles.voiceImage} />
                <View style={styles.voiceWave} />
              </View>
              <Text style={styles.voiceTitle}>{selectedRoom.title}</Text>
            </View>
          )}
          {selectedRoom.type === 'pk' && (
            <View style={styles.pkInterface}>
              <Text style={styles.pkTitle}>تحدي PK</Text>
              <View style={styles.pkBar}>
                <View style={[styles.pkSide, { backgroundColor: '#FF6B6B', flex: 0.6 }]} />
                <View style={[styles.pkSide, { backgroundColor: '#4ECDC4', flex: 0.4 }]} />
              </View>
            </View>
          )}
        </View>

        {/* أدوات التحكم */}
        <View style={styles.liveControls}>
          <TouchableOpacity style={styles.controlButton}>
            <Heart size={24} color="#FF6B6B" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton}>
            <MessageCircle size={24} color="#4ECDC4" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton} onPress={sendGift}>
            <Gift size={24} color="#FFD700" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton}>
            <Mic size={24} color="#FFF" />
          </TouchableOpacity>
          {isAdmin && (
            <TouchableOpacity style={styles.controlButton}>
              <Settings size={24} color="#FF6B6B" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  if (isInRoom && selectedRoom) {
    return (
      <View style={styles.container}>
        {renderLiveInterface()}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* هيدر البث المباشر */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>البث المباشر</Text>
        <Text style={styles.headerSubtitle}>انضم إلى الغرف المباشرة</Text>
      </View>

      {/* فئات البث */}
      <View style={styles.categories}>
        <TouchableOpacity style={[styles.categoryButton, styles.activeCategoryButton]}>
          <Video size={18} color="#FFF" />
          <Text style={[styles.categoryText, styles.activeCategoryText]}>الكل</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryButton}>
          <Mic size={18} color="#666" />
          <Text style={styles.categoryText}>صوتي</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryButton}>
          <Video size={18} color="#666" />
          <Text style={styles.categoryText}>مرئي</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryButton}>
          <Zap size={18} color="#666" />
          <Text style={styles.categoryText}>PK</Text>
        </TouchableOpacity>
      </View>

      {/* قائمة الغرف المباشرة */}
      <ScrollView style={styles.roomsList} showsVerticalScrollIndicator={false}>
        <View style={styles.roomsGrid}>
          {liveRooms.map(renderLiveRoom)}
        </View>

        {/* نصائح البث */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 نصائح البث المباشر</Text>
          <View style={styles.tipsList}>
            <Text style={styles.tipItem}>• تفاعل مع المشاهدين باستمرار</Text>
            <Text style={styles.tipItem}>• استخدم عنوان جذاب للغرفة</Text>
            <Text style={styles.tipItem}>• حافظ على جودة الصوت والصورة</Text>
            <Text style={styles.tipItem}>• شارك محتوى مفيد وممتع</Text>
          </View>
        </View>
      </ScrollView>

      {/* زر إنشاء بث جديد */}
      <TouchableOpacity style={styles.createLiveButton}>
        <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.createLiveGradient}>
          <Video size={24} color="#FFF" />
          <Text style={styles.createLiveText}>ابدأ البث المباشر</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  categories: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 8,
  },
  activeCategoryButton: {
    backgroundColor: '#FF6B6B',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeCategoryText: {
    color: '#FFF',
  },
  roomsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  roomsGrid: {
    gap: 15,
  },
  roomCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    overflow: 'hidden',
  },
  roomThumbnail: {
    height: 200,
    position: 'relative',
  },
  roomImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  roomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
  },
  liveIndicator: {
    position: 'absolute',
    top: 15,
    left: 15,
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
  roomTypeIcon: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 15,
    padding: 8,
  },
  viewersCount: {
    position: 'absolute',
    bottom: 15,
    left: 15,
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
  giftCount: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  giftText: {
    color: '#FFD700',
    fontSize: 10,
    fontWeight: 'bold',
  },
  roomInfo: {
    flexDirection: 'row',
    padding: 15,
    gap: 12,
  },
  hostInfo: {
    position: 'relative',
  },
  hostAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  hostBadges: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    flexDirection: 'row',
    gap: 2,
  },
  vipBadge: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFD700',
  },
  svipBadge: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF6B6B',
  },
  roomDetails: {
    flex: 1,
  },
  roomTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  hostName: {
    color: '#666',
    fontSize: 14,
  },
  tipsSection: {
    marginTop: 30,
    marginBottom: 100,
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
  createLiveButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    borderRadius: 15,
    overflow: 'hidden',
  },
  createLiveGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  createLiveText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // واجهة البث المباشر
  liveInterface: {
    flex: 1,
    position: 'relative',
  },
  liveHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    zIndex: 10,
  },
  liveHostInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  liveHostAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  liveHostName: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  liveStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 5,
  },
  liveStatsText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  leaveButton: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 25,
    padding: 10,
  },
  liveContent: {
    flex: 1,
    position: 'relative',
  },
  liveVideo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  voiceInterface: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  voiceAvatar: {
    position: 'relative',
    marginBottom: 30,
  },
  voiceImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  voiceWave: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: '#4ECDC4',
    top: -10,
    left: -10,
  },
  voiceTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  pkInterface: {
    position: 'absolute',
    top: 120,
    left: 20,
    right: 20,
  },
  pkTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  pkBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  pkSide: {
    height: '100%',
  },
  liveControls: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: 25,
    paddingVertical: 15,
  },
  controlButton: {
    padding: 10,
  },
});