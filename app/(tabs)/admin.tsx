import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Shield, Users, Ban, Gift, Crown, Zap, MessageSquare, Settings, Eye, EyeOff } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

export default function AdminScreen() {
  const { user, blockUser, unblockUser, sendVIP, sendMessageToAll, updateUser } = useAuth();
  const [selectedTab, setSelectedTab] = useState('users');
  const [blockUserId, setBlockUserId] = useState('');
  const [blockPhoneId, setBlockPhoneId] = useState('');
  const [vipUserId, setVipUserId] = useState('');
  const [vipDuration, setVipDuration] = useState('1month');
  const [vipType, setVipType] = useState<'vip' | 'svip'>('vip');
  const [globalMessage, setGlobalMessage] = useState('');
  const [bannerText, setBannerText] = useState('للشحن الداخلي تواصل معنا: 00218915413143');
  const [showBanner, setShowBanner] = useState(true);
  const [ghostMode, setGhostMode] = useState(user?.ghostMode || false);

  const vipDurations = [
    { value: '1day', label: 'يوم واحد' },
    { value: '2days', label: 'يومين' },
    { value: '3days', label: 'ثلاثة أيام' },
    { value: '1week', label: 'أسبوع' },
    { value: '2weeks', label: 'أسبوعين' },
    { value: '3weeks', label: 'ثلاثة أسابيع' },
    { value: '1month', label: 'شهر' },
    { value: '2months', label: 'شهرين' },
    { value: '3months', label: 'ثلاثة أشهر' },
    { value: '1year', label: 'سنة' },
    { value: '2years', label: 'سنتين' },
    { value: '3years', label: 'ثلاث سنوات' }
  ];

  const handleBlockUser = async () => {
    if (!blockUserId && !blockPhoneId) {
      Alert.alert('خطأ', 'يرجى إدخال ID المستخدم أو رقم الهاتف');
      return;
    }

    const success = await blockUser(blockUserId, blockPhoneId);
    if (success) {
      Alert.alert('تم بنجاح', 'تم حظر المستخدم');
      setBlockUserId('');
      setBlockPhoneId('');
    } else {
      Alert.alert('خطأ', 'فشل في حظر المستخدم');
    }
  };

  const handleSendVIP = async () => {
    if (!vipUserId) {
      Alert.alert('خطأ', 'يرجى إدخال ID المستخدم');
      return;
    }

    const success = await sendVIP(vipUserId, vipDuration, vipType);
    if (success) {
      Alert.alert('تم بنجاح', `تم إرسال ${vipType.toUpperCase()} للمستخدم`);
      setVipUserId('');
    } else {
      Alert.alert('خطأ', 'فشل في إرسال VIP');
    }
  };

  const handleSendGlobalMessage = async () => {
    if (!globalMessage.trim()) {
      Alert.alert('خطأ', 'يرجى كتابة الرسالة');
      return;
    }

    const success = await sendMessageToAll(globalMessage);
    if (success) {
      Alert.alert('تم بنجاح', 'تم إرسال الرسالة لجميع المستخدمين');
      setGlobalMessage('');
    } else {
      Alert.alert('خطأ', 'فشل في إرسال الرسالة');
    }
  };

  const toggleGhostMode = () => {
    const newGhostMode = !ghostMode;
    setGhostMode(newGhostMode);
    updateUser({ ghostMode: newGhostMode });
  };

  const renderUsersManagement = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>إدارة المستخدمين</Text>
      
      {/* حظر المستخدم */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>حظر مستخدم</Text>
        <TextInput
          style={styles.input}
          value={blockUserId}
          onChangeText={setBlockUserId}
          placeholder="ID المستخدم"
          placeholderTextColor="#666"
        />
        <Text style={styles.orText}>أو</Text>
        <TextInput
          style={styles.input}
          value={blockPhoneId}
          onChangeText={setBlockPhoneId}
          placeholder="رقم الهاتف"
          placeholderTextColor="#666"
        />
        <TouchableOpacity style={styles.dangerButton} onPress={handleBlockUser}>
          <Ban size={20} color="#FFF" />
          <Text style={styles.buttonText}>حظر المستخدم</Text>
        </TouchableOpacity>
      </View>

      {/* إرسال VIP */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>إرسال VIP/SVIP</Text>
        <TextInput
          style={styles.input}
          value={vipUserId}
          onChangeText={setVipUserId}
          placeholder="ID المستخدم"
          placeholderTextColor="#666"
        />
        
        <View style={styles.vipTypeSelector}>
          <TouchableOpacity
            style={[styles.vipTypeButton, vipType === 'vip' && styles.vipTypeButtonActive]}
            onPress={() => setVipType('vip')}
          >
            <Crown size={16} color={vipType === 'vip' ? '#FFF' : '#FFD700'} />
            <Text style={[styles.vipTypeButtonText, vipType === 'vip' && styles.vipTypeButtonTextActive]}>VIP</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.vipTypeButton, vipType === 'svip' && styles.vipTypeButtonActive]}
            onPress={() => setVipType('svip')}
          >
            <Zap size={16} color={vipType === 'svip' ? '#FFF' : '#FF6B6B'} />
            <Text style={[styles.vipTypeButtonText, vipType === 'svip' && styles.vipTypeButtonTextActive]}>SVIP</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.durationSelector}>
          {vipDurations.map((duration) => (
            <TouchableOpacity
              key={duration.value}
              style={[styles.durationButton, vipDuration === duration.value && styles.durationButtonActive]}
              onPress={() => setVipDuration(duration.value)}
            >
              <Text style={[styles.durationButtonText, vipDuration === duration.value && styles.durationButtonTextActive]}>
                {duration.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity style={styles.primaryButton} onPress={handleSendVIP}>
          <Gift size={20} color="#FFF" />
          <Text style={styles.buttonText}>إرسال {vipType.toUpperCase()}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderMessaging = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>إدارة الرسائل</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>إرسال رسالة لجميع المستخدمين</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={globalMessage}
          onChangeText={setGlobalMessage}
          placeholder="اكتب رسالتك هنا..."
          placeholderTextColor="#666"
          multiline
          numberOfLines={4}
        />
        <TouchableOpacity style={styles.primaryButton} onPress={handleSendGlobalMessage}>
          <MessageSquare size={20} color="#FFF" />
          <Text style={styles.buttonText}>إرسال لجميع المستخدمين</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderSettings = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>إعدادات التطبيق</Text>
      
      {/* إدارة البانر */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>إدارة بانر الشحن</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={bannerText}
          onChangeText={setBannerText}
          placeholder="نص البانر..."
          placeholderTextColor="#666"
          multiline
          numberOfLines={3}
        />
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>إظهار البانر</Text>
          <Switch
            value={showBanner}
            onValueChange={setShowBanner}
            trackColor={{ false: '#333', true: '#FF6B6B' }}
            thumbColor={showBanner ? '#FFF' : '#666'}
          />
        </View>
      </View>

      {/* وضع الشبح */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>وضع الشبح 👻</Text>
        <Text style={styles.cardDescription}>
          عند تفعيل وضع الشبح، لن يتمكن المستخدمون من رؤية نشاطك
        </Text>
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>وضع الشبح</Text>
          <Switch
            value={ghostMode}
            onValueChange={toggleGhostMode}
            trackColor={{ false: '#333', true: '#FF6B6B' }}
            thumbColor={ghostMode ? '#FFF' : '#666'}
          />
        </View>
      </View>

      {/* إحصائيات المالك */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>إحصائيات المالك</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>∞</Text>
            <Text style={styles.statLabel}>العمولات</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>∞</Text>
            <Text style={styles.statLabel}>VIP</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>∞</Text>
            <Text style={styles.statLabel}>SVIP</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>1</Text>
            <Text style={styles.statLabel}>المالك ID</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* هيدر الإدارة */}
      <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.header}>
        <Text style={styles.headerTitle}>لوحة تحكم المالك</Text>
        <Text style={styles.headerSubtitle}>ID: 1 | الهاتف: 00218915413143</Text>
        {ghostMode && <Text style={styles.ghostIndicator}>👻 وضع الشبح مفعل</Text>}
      </LinearGradient>

      {/* تبويبات الإدارة */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'users' && styles.activeTab]}
          onPress={() => setSelectedTab('users')}
        >
          <Users size={20} color={selectedTab === 'users' ? '#FFF' : '#666'} />
          <Text style={[styles.tabText, selectedTab === 'users' && styles.activeTabText]}>المستخدمين</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'messaging' && styles.activeTab]}
          onPress={() => setSelectedTab('messaging')}
        >
          <MessageSquare size={20} color={selectedTab === 'messaging' ? '#FFF' : '#666'} />
          <Text style={[styles.tabText, selectedTab === 'messaging' && styles.activeTabText]}>الرسائل</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'settings' && styles.activeTab]}
          onPress={() => setSelectedTab('settings')}
        >
          <Settings size={20} color={selectedTab === 'settings' ? '#FFF' : '#666'} />
          <Text style={[styles.tabText, selectedTab === 'settings' && styles.activeTabText]}>الإعدادات</Text>
        </TouchableOpacity>
      </View>

      {/* محتوى الإدارة */}
      <ScrollView style={styles.content}>
        {selectedTab === 'users' && renderUsersManagement()}
        {selectedTab === 'messaging' && renderMessaging()}
        {selectedTab === 'settings' && renderSettings()}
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
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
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
    color: '#FFF',
    opacity: 0.8,
  },
  ghostIndicator: {
    fontSize: 12,
    color: '#FFF',
    marginTop: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 15,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 5,
    marginTop: 20,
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
    paddingHorizontal: 20,
  },
  section: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 15,
  },
  cardDescription: {
    fontSize: 14,
    color: '#888',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 15,
    color: '#FFF',
    fontSize: 16,
    marginBottom: 10,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  orText: {
    color: '#666',
    textAlign: 'center',
    marginVertical: 10,
  },
  primaryButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  dangerButton: {
    backgroundColor: '#DC3545',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  vipTypeSelector: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  vipTypeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#333',
    gap: 8,
  },
  vipTypeButtonActive: {
    backgroundColor: '#FF6B6B',
  },
  vipTypeButtonText: {
    color: '#666',
    fontWeight: '600',
  },
  vipTypeButtonTextActive: {
    color: '#FFF',
  },
  durationSelector: {
    marginBottom: 15,
  },
  durationButton: {
    backgroundColor: '#333',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
  },
  durationButtonActive: {
    backgroundColor: '#4ECDC4',
  },
  durationButtonText: {
    color: '#666',
    fontSize: 12,
    fontWeight: '600',
  },
  durationButtonTextActive: {
    color: '#FFF',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  switchLabel: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  statItem: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    backgroundColor: '#333',
    borderRadius: 10,
    paddingVertical: 15,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  statLabel: {
    fontSize: 12,
    color: '#FFF',
    marginTop: 5,
  },
});