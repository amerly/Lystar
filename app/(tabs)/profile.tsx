import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Settings, CreditCard as Edit, Heart, MessageCircle, Share, Crown, Zap, Eye, Users, Calendar, Phone, Mail, MapPin, Shield, LogOut } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { user, isAdmin, logout, updateUser } = useAuth();
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState('posts');
  const [userStats, setUserStats] = useState({
    posts: 0,
    followers: 0,
    following: 0,
    likes: 0
  });

  useEffect(() => {
    if (user) {
      setUserStats({
        posts: Math.floor(Math.random() * 100) + 50,
        followers: user.followers,
        following: user.following,
        likes: user.likes
      });
    }
  }, [user]);

  const handleLogout = () => {
    Alert.alert(
      'تسجيل الخروج',
      'هل أنت متأكد من تسجيل الخروج؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'تسجيل الخروج', onPress: logout, style: 'destructive' }
      ]
    );
  };

  const getSupportBadge = () => {
    if (!user?.supportLevel) return null;
    
    const colors = {
      1: ['#FFD700', '#F39C12'],
      2: ['#4ECDC4', '#1ABC9C'],
      3: ['#FF6B6B', '#E74C3C']
    };

    return (
      <LinearGradient 
        colors={colors[user.supportLevel]} 
        style={styles.supportBadge}
      >
        <Text style={styles.supportBadgeText}>دعم {user.supportLevel}</Text>
      </LinearGradient>
    );
  };

  const renderUserPosts = () => (
    <View style={styles.postsGrid}>
      {[...Array(6)].map((_, index) => (
        <TouchableOpacity key={index} style={styles.postItem}>
          <Image 
            source={{ 
              uri: `https://images.pexels.com/photos/${[1040880, 415829, 771742, 1181263, 3571551, 1624496][index]}/pexels-photo-${[1040880, 415829, 771742, 1181263, 3571551, 1624496][index]}.jpeg`
            }} 
            style={styles.postImage} 
          />
          <View style={styles.postOverlay}>
            <View style={styles.postStats}>
              <View style={styles.postStat}>
                <Heart size={16} color="#FFF" fill="#FFF" />
                <Text style={styles.postStatText}>{Math.floor(Math.random() * 1000)}</Text>
              </View>
              <View style={styles.postStat}>
                <MessageCircle size={16} color="#FFF" />
                <Text style={styles.postStatText}>{Math.floor(Math.random() * 100)}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderLikedPosts = () => (
    <View style={styles.likedSection}>
      <Text style={styles.sectionInfo}>المنشورات التي أعجبت بها</Text>
      <View style={styles.postsGrid}>
        {[...Array(4)].map((_, index) => (
          <TouchableOpacity key={index} style={styles.postItem}>
            <Image 
              source={{ 
                uri: `https://images.pexels.com/photos/${[1640777, 1407322, 164821, 256381][index]}/pexels-photo-${[1640777, 1407322, 164821, 256381][index]}.jpeg`
              }} 
              style={styles.postImage} 
            />
            <View style={styles.likedOverlay}>
              <Heart size={24} color="#FF6B6B" fill="#FF6B6B" />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  if (!user) {
    return null;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* غطاء الملف الشخصي */}
      <View style={styles.profileHeader}>
        <LinearGradient 
          colors={isAdmin ? ['#FF6B6B', '#E74C3C'] : user.isSVip ? ['#FF6B6B', '#E74C3C'] : user.isVip ? ['#FFD700', '#F39C12'] : ['#333', '#555']} 
          style={styles.coverGradient}
        >
          {isAdmin && (
            <View style={styles.adminIndicator}>
              <Shield size={20} color="#FFF" />
              <Text style={styles.adminText}>المالك</Text>
            </View>
          )}
        </LinearGradient>

        {/* صورة المستخدم */}
        <View style={styles.avatarContainer}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          
          {/* شارات VIP/SVIP */}
          <View style={styles.badges}>
            {user.isVip && (
              <View style={styles.vipBadge}>
                <Crown size={16} color="#FFD700" />
              </View>
            )}
            {user.isSVip && (
              <View style={styles.svipBadge}>
                <Zap size={16} color="#FF6B6B" />
              </View>
            )}
          </View>
        </View>

        {/* معلومات المستخدم */}
        <View style={styles.userInfo}>
          <Text style={styles.username}>{user.username}</Text>
          <Text style={styles.userId}>ID: {user.id}</Text>
          
          {/* شارة الدعم */}
          {getSupportBadge()}

          {/* معلومات الاتصال */}
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Phone size={16} color="#4ECDC4" />
              <Text style={styles.contactText}>{user.phone}</Text>
            </View>
            <View style={styles.contactItem}>
              <Mail size={16} color="#4ECDC4" />
              <Text style={styles.contactText}>{user.email}</Text>
            </View>
            <View style={styles.contactItem}>
              <MapPin size={16} color="#4ECDC4" />
              <Text style={styles.contactText}>{user.country}</Text>
            </View>
          </View>

          {/* إحصائيات المستخدم */}
          <View style={styles.statsContainer}>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{userStats.posts}</Text>
              <Text style={styles.statLabel}>منشور</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{userStats.followers.toLocaleString()}</Text>
              <Text style={styles.statLabel}>متابع</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{userStats.following.toLocaleString()}</Text>
              <Text style={styles.statLabel}>يتابع</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{userStats.likes.toLocaleString()}</Text>
              <Text style={styles.statLabel}>إعجاب</Text>
            </TouchableOpacity>
          </View>

          {/* أزرار الإجراءات */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.editButton}>
              <Edit size={18} color="#FFF" />
              <Text style={styles.editButtonText}>تعديل الملف الشخصي</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButton}>
              <Share size={18} color="#FFF" />
              <Text style={styles.shareButtonText}>مشاركة</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* التبويبات */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'posts' && styles.activeTab]}
          onPress={() => setSelectedTab('posts')}
        >
          <User size={18} color={selectedTab === 'posts' ? '#FFF' : '#666'} />
          <Text style={[styles.tabText, selectedTab === 'posts' && styles.activeTabText]}>
            المنشورات
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'liked' && styles.activeTab]}
          onPress={() => setSelectedTab('liked')}
        >
          <Heart size={18} color={selectedTab === 'liked' ? '#FFF' : '#666'} />
          <Text style={[styles.tabText, selectedTab === 'liked' && styles.activeTabText]}>
            الإعجابات
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'info' && styles.activeTab]}
          onPress={() => setSelectedTab('info')}
        >
          <Eye size={18} color={selectedTab === 'info' ? '#FFF' : '#666'} />
          <Text style={[styles.tabText, selectedTab === 'info' && styles.activeTabText]}>
            معلومات
          </Text>
        </TouchableOpacity>
      </View>

      {/* محتوى التبويبات */}
      <View style={styles.tabContent}>
        {selectedTab === 'posts' && renderUserPosts()}
        {selectedTab === 'liked' && renderLikedPosts()}
        {selectedTab === 'info' && (
          <View style={styles.infoSection}>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>معلومات الحساب</Text>
              <View style={styles.infoItem}>
                <Calendar size={16} color="#4ECDC4" />
                <Text style={styles.infoText}>انضم في يناير 2024</Text>
              </View>
              <View style={styles.infoItem}>
                <Users size={16} color="#4ECDC4" />
                <Text style={styles.infoText}>عضو نشط</Text>
              </View>
              {user.vipEndDate && (
                <View style={styles.infoItem}>
                  <Crown size={16} color="#FFD700" />
                  <Text style={styles.infoText}>VIP حتى {new Date(user.vipEndDate).toLocaleDateString('ar-EG')}</Text>
                </View>
              )}
              {user.svipEndDate && (
                <View style={styles.infoItem}>
                  <Zap size={16} color="#FF6B6B" />
                  <Text style={styles.infoText}>SVIP حتى {new Date(user.svipEndDate).toLocaleDateString('ar-EG')}</Text>
                </View>
              )}
            </View>
          </View>
        )}
      </View>

      {/* زر تسجيل الخروج */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <LogOut size={20} color="#FF6B6B" />
        <Text style={styles.logoutText}>تسجيل الخروج</Text>
      </TouchableOpacity>

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  profileHeader: {
    position: 'relative',
  },
  coverGradient: {
    height: 200,
    position: 'relative',
  },
  adminIndicator: {
    position: 'absolute',
    top: 50,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    gap: 5,
  },
  adminText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  avatarContainer: {
    position: 'absolute',
    top: 120,
    left: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#FFF',
  },
  badges: {
    position: 'absolute',
    top: 0,
    right: 0,
    flexDirection: 'row',
    gap: 5,
  },
  vipBadge: {
    backgroundColor: '#FFD700',
    borderRadius: 15,
    padding: 6,
  },
  svipBadge: {
    backgroundColor: '#FF6B6B',
    borderRadius: 15,
    padding: 6,
  },
  userInfo: {
    paddingTop: 80,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  userId: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  supportBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginBottom: 15,
  },
  supportBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  contactInfo: {
    marginBottom: 20,
    gap: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  contactText: {
    color: '#CCC',
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    paddingVertical: 20,
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B6B',
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  editButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#333',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  shareButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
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
  tabContent: {
    paddingHorizontal: 20,
  },
  postsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  postItem: {
    width: '32%',
    aspectRatio: 1,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  postImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  postOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 8,
  },
  postStats: {
    flexDirection: 'row',
    gap: 10,
  },
  postStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  postStatText: {
    color: '#FFF',
    fontSize: 12,
  },
  likedSection: {
    marginBottom: 20,
  },
  sectionInfo: {
    color: '#666',
    fontSize: 14,
    marginBottom: 15,
    textAlign: 'center',
  },
  likedOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
  infoSection: {
    paddingBottom: 20,
  },
  infoCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  infoText: {
    color: '#CCC',
    fontSize: 14,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 15,
    gap: 10,
    marginTop: 20,
  },
  logoutText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: '600',
  },
});