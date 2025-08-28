import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, Video, Mic, Users, Radio, Zap, Play, Plus } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

export default function CreateScreen() {
  const { user, isAdmin } = useAuth();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const createOptions = [
    {
      id: 'video',
      title: 'إنشاء فيديو',
      subtitle: 'اصنع فيديو قصير مبدع',
      icon: Video,
      color: '#FF6B6B',
      disabled: false
    },
    {
      id: 'live_video',
      title: 'بث مرئي مباشر',
      subtitle: 'ابدأ بث مرئي مباشر',
      icon: Camera,
      color: '#4ECDC4',
      disabled: false
    },
    {
      id: 'live_audio',
      title: 'بث صوتي مباشر',
      subtitle: 'ابدأ بث صوتي مباشر',
      icon: Mic,
      color: '#FFD700',
      disabled: false
    },
    {
      id: 'voice_room',
      title: 'غرفة صوتية',
      subtitle: 'أنشئ غرفة للمحادثة الصوتية',
      icon: Users,
      color: '#9B59B6',
      disabled: false
    },
    {
      id: 'camera_room',
      title: 'غرفة مرئية',
      subtitle: 'أنشئ غرفة للمحادثة المرئية',
      icon: Radio,
      color: '#E74C3C',
      disabled: false
    },
    {
      id: 'pk_audio',
      title: 'PK صوتي',
      subtitle: 'تحدي صوتي مع مستخدم آخر',
      icon: Zap,
      color: '#F39C12',
      disabled: false
    },
    {
      id: 'pk_video',
      title: 'PK مرئي',
      subtitle: 'تحدي مرئي مع مستخدم آخر',
      icon: Play,
      color: '#1ABC9C',
      disabled: false
    }
  ];

  const handleOptionSelect = (optionId: string) => {
    const option = createOptions.find(opt => opt.id === optionId);
    if (!option) return;

    if (option.disabled) {
      Alert.alert('غير متاح', 'هذه الميزة غير متاحة حالياً');
      return;
    }

    setSelectedOption(optionId);

    // محاكاة إنشاء المحتوى
    setTimeout(() => {
      Alert.alert(
        'تم بنجاح',
        `تم إنشاء ${option.title} بنجاح!`,
        [
          {
            text: 'حسناً',
            onPress: () => setSelectedOption(null)
          }
        ]
      );
    }, 1500);
  };

  const renderCreateOption = (option: any) => (
    <TouchableOpacity
      key={option.id}
      style={[
        styles.optionCard,
        selectedOption === option.id && styles.selectedOption,
        option.disabled && styles.disabledOption
      ]}
      onPress={() => handleOptionSelect(option.id)}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={option.disabled ? ['#333', '#555'] : [option.color, `${option.color}99`]}
        style={styles.optionGradient}
      >
        <View style={styles.optionIcon}>
          <option.icon size={32} color="#FFF" />
        </View>
        <View style={styles.optionContent}>
          <Text style={styles.optionTitle}>{option.title}</Text>
          <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
        </View>
        {selectedOption === option.id && (
          <View style={styles.loadingIndicator}>
            <Text style={styles.loadingText}>جارٍ الإنشاء...</Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActions}>
      <Text style={styles.sectionTitle}>إجراءات سريعة</Text>
      <View style={styles.quickActionsRow}>
        <TouchableOpacity style={styles.quickAction}>
          <View style={[styles.quickActionIcon, { backgroundColor: '#FF6B6B' }]}>
            <Camera size={24} color="#FFF" />
          </View>
          <Text style={styles.quickActionText}>كاميرا</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickAction}>
          <View style={[styles.quickActionIcon, { backgroundColor: '#4ECDC4' }]}>
            <Video size={24} color="#FFF" />
          </View>
          <Text style={styles.quickActionText}>فيديو</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickAction}>
          <View style={[styles.quickActionIcon, { backgroundColor: '#FFD700' }]}>
            <Mic size={24} color="#FFF" />
          </View>
          <Text style={styles.quickActionText}>صوت</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickAction}>
          <View style={[styles.quickActionIcon, { backgroundColor: '#9B59B6' }]}>
            <Plus size={24} color="#FFF" />
          </View>
          <Text style={styles.quickActionText}>المزيد</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderAdminFeatures = () => {
    if (!isAdmin) return null;

    return (
      <View style={styles.adminSection}>
        <Text style={styles.sectionTitle}>مميزات المالك</Text>
        <View style={styles.adminFeatures}>
          <TouchableOpacity style={[styles.optionCard, styles.adminCard]}>
            <LinearGradient colors={['#FF6B6B', '#E74C3C']} style={styles.optionGradient}>
              <View style={styles.optionIcon}>
                <Radio size={32} color="#FFF" />
              </View>
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>إدارة البث</Text>
                <Text style={styles.optionSubtitle}>تحكم كامل في جميع البثوث</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.optionCard, styles.adminCard]}>
            <LinearGradient colors={['#4ECDC4', '#1ABC9C']} style={styles.optionGradient}>
              <View style={styles.optionIcon}>
                <Users size={32} color="#FFF" />
              </View>
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>إدارة الغرف</Text>
                <Text style={styles.optionSubtitle}>إنشاء وإدارة الغرف الخاصة</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* الهيدر */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>إنشاء محتوى</Text>
        <Text style={styles.headerSubtitle}>اختر نوع المحتوى الذي تريد إنشاؤه</Text>
      </View>

      {/* الإجراءات السريعة */}
      {renderQuickActions()}

      {/* خيارات الإنشاء */}
      <View style={styles.optionsSection}>
        <Text style={styles.sectionTitle}>خيارات الإنشاء</Text>
        {createOptions.map(renderCreateOption)}
      </View>

      {/* مميزات المالك */}
      {renderAdminFeatures()}

      {/* نصائح */}
      <View style={styles.tips}>
        <Text style={styles.tipsTitle}>💡 نصائح للإبداع</Text>
        <View style={styles.tipsList}>
          <Text style={styles.tipItem}>• استخدم الإضاءة الطبيعية للحصول على أفضل جودة</Text>
          <Text style={styles.tipItem}>• اختر موضوعاً يهم الجمهور الليبي</Text>
          <Text style={styles.tipItem}>• تفاعل مع المشاهدين أثناء البث المباشر</Text>
          <Text style={styles.tipItem}>• استخدم الهاشتاغات المناسبة لزيادة الوصول</Text>
        </View>
      </View>
    </ScrollView>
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
    paddingBottom: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  quickActions: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 15,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 15,
  },
  quickAction: {
    alignItems: 'center',
    gap: 10,
  },
  quickActionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  optionsSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  optionCard: {
    borderRadius: 20,
    marginBottom: 15,
    overflow: 'hidden',
  },
  selectedOption: {
    transform: [{ scale: 0.98 }],
  },
  disabledOption: {
    opacity: 0.5,
  },
  optionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    minHeight: 100,
  },
  optionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.9,
  },
  loadingIndicator: {
    position: 'absolute',
    right: 20,
    top: '50%',
    marginTop: -10,
  },
  loadingText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  adminSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  adminFeatures: {
    gap: 15,
  },
  adminCard: {
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  tips: {
    paddingHorizontal: 20,
    paddingBottom: 40,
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
});