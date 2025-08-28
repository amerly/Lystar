import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Heart, MessageCircle, Share, User, Crown, Zap, Eye, EyeOff } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface VideoPost {
  id: string;
  username: string;
  avatar: string;
  description: string;
  video: string;
  likes: number;
  comments: number;
  shares: number;
  isVip: boolean;
  isSVip: boolean;
  supportLevel?: number;
}

export default function HomeScreen() {
  const { user, isAdmin } = useAuth();
  const router = useRouter();
  const [videos, setVideos] = useState<VideoPost[]>([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [ghostMode, setGhostMode] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace('/auth');
      return;
    }
    loadVideos();
  }, [user]);

  const loadVideos = () => {
    const mockVideos: VideoPost[] = [
      {
        id: '1',
        username: 'أحمد_الليبي',
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
        description: 'مشهد جميل من مدينة بنغازي 🇱🇾 #ليبيا #بنغازي',
        video: 'https://images.pexels.com/photos/3571551/pexels-photo-3571551.jpeg',
        likes: 1250,
        comments: 89,
        shares: 45,
        isVip: true,
        isSVip: false,
        supportLevel: 2
      },
      {
        id: '2',
        username: 'فاطمة_طرابلس',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
        description: 'طبخة ليبية أصيلة من المطبخ الطرابلسي 🍲 #طبخ #ليبيا',
        video: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
        likes: 890,
        comments: 156,
        shares: 23,
        isVip: false,
        isSVip: true,
      },
      {
        id: '3',
        username: 'محمد_الفزان',
        avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg',
        description: 'من الصحراء الليبية الجميلة 🏜️ #صحراء #ليبيا #فزان',
        video: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg',
        likes: 2100,
        comments: 234,
        shares: 67,
        isVip: true,
        isSVip: true,
        supportLevel: 3
      }
    ];
    setVideos(mockVideos);
  };

  const toggleGhostMode = () => {
    if (isAdmin) {
      setGhostMode(!ghostMode);
    }
  };

  const renderVideo = (video: VideoPost, index: number) => (
    <View key={video.id} style={styles.videoContainer}>
      <Image source={{ uri: video.video }} style={styles.videoBackground} />
      
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.8)']}
        style={styles.gradient}
      />

      {/* معلومات المستخدم */}
      <View style={styles.userInfo}>
        <TouchableOpacity style={styles.userContainer}>
          <Image source={{ uri: video.avatar }} style={styles.userAvatar} />
          {video.isVip && <Crown size={16} color="#FFD700" style={styles.vipBadge} />}
          {video.isSVip && <Zap size={16} color="#FF6B6B" style={styles.svipBadge} />}
          {video.supportLevel && (
            <View style={[styles.supportBadge, { backgroundColor: video.supportLevel === 3 ? '#FF6B6B' : video.supportLevel === 2 ? '#4ECDC4' : '#FFD700' }]}>
              <Text style={styles.supportText}>دعم {video.supportLevel}</Text>
            </View>
          )}
        </TouchableOpacity>
        
        <View style={styles.videoDetails}>
          <Text style={styles.username}>{video.username}</Text>
          <Text style={styles.description}>{video.description}</Text>
        </View>
      </View>

      {/* أزرار التفاعل */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton}>
          <Heart size={32} color="#FFF" fill={Math.random() > 0.5 ? "#FF6B6B" : "transparent"} />
          <Text style={styles.actionText}>{video.likes}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <MessageCircle size={32} color="#FFF" />
          <Text style={styles.actionText}>{video.comments}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Share size={32} color="#FFF" />
          <Text style={styles.actionText}>{video.shares}</Text>
        </TouchableOpacity>
      </View>

      {/* زر التشغيل */}
      <TouchableOpacity style={styles.playButton}>
        <Play size={24} color="#FFF" />
      </TouchableOpacity>
    </View>
  );

  if (!user) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* هيدر التطبيق */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>تيك ليبيا</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity>
            <User size={24} color="#FFF" />
          </TouchableOpacity>
          {isAdmin && (
            <TouchableOpacity onPress={toggleGhostMode} style={styles.ghostButton}>
              {ghostMode ? <EyeOff size={24} color="#FF6B6B" /> : <Eye size={24} color="#FFF" />}
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* بانر الشحن الداخلي */}
      <TouchableOpacity style={styles.chargeBanner}>
        <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.bannerGradient}>
          <Text style={styles.bannerText}>للشحن الداخلي تواصل معنا: {user?.isAdmin ? '00218915413143' : 'ID: 1'}</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* قائمة الفيديوهات */}
      <ScrollView style={styles.videosContainer} showsVerticalScrollIndicator={false}>
        {videos.map((video, index) => renderVideo(video, index))}
      </ScrollView>

      {/* شريط الحالة للمالك */}
      {isAdmin && (
        <View style={styles.adminStatus}>
          <Text style={styles.adminStatusText}>
            👑 وضع المالك {ghostMode && '👻'}
          </Text>
        </View>
      )}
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
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: '#000',
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 15,
  },
  ghostButton: {
    padding: 5,
  },
  chargeBanner: {
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  bannerGradient: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  bannerText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  videosContainer: {
    flex: 1,
  },
  videoContainer: {
    width: screenWidth,
    height: screenHeight - 180,
    position: 'relative',
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
  },
  videoBackground: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },
  userInfo: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 80,
  },
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  vipBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#000',
    borderRadius: 10,
    padding: 2,
  },
  svipBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: '#000',
    borderRadius: 10,
    padding: 2,
  },
  supportBadge: {
    marginLeft: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  supportText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  videoDetails: {
    flex: 1,
    marginLeft: 15,
  },
  username: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  description: {
    color: '#FFF',
    fontSize: 14,
    lineHeight: 18,
  },
  actionButtons: {
    position: 'absolute',
    right: 20,
    bottom: 120,
    gap: 20,
  },
  actionButton: {
    alignItems: 'center',
    gap: 5,
  },
  actionText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -30,
    marginLeft: -30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  adminStatus: {
    position: 'absolute',
    top: 90,
    right: 20,
    backgroundColor: 'rgba(255, 107, 107, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  adminStatusText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});