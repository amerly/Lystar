import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Lock, Phone, Mail, Globe, LogIn, UserPlus } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';

const COUNTRIES = [
  { code: '+213', name: 'الجزائر', flag: '🇩🇿' },
  { code: '+20', name: 'مصر', flag: '🇪🇬' },
  { code: '+218', name: 'ليبيا', flag: '🇱🇾' },
  { code: '+212', name: 'المغرب', flag: '🇲🇦' },
  { code: '+249', name: 'السودان', flag: '🇸🇩' },
  { code: '+216', name: 'تونس', flag: '🇹🇳' },
  { code: '+966', name: 'السعودية', flag: '🇸🇦' },
  { code: '+971', name: 'الإمارات', flag: '🇦🇪' },
  { code: '+965', name: 'الكويت', flag: '🇰🇼' },
  { code: '+974', name: 'قطر', flag: '🇶🇦' },
  { code: '+973', name: 'البحرين', flag: '🇧🇭' },
  { code: '+968', name: 'عمان', flag: '🇴🇲' },
  { code: '+967', name: 'اليمن', flag: '🇾🇪' },
  { code: '+964', name: 'العراق', flag: '🇮🇶' },
  { code: '+962', name: 'الأردن', flag: '🇯🇴' },
  { code: '+961', name: 'لبنان', flag: '🇱🇧' },
  { code: '+963', name: 'سوريا', flag: '🇸🇾' },
  { code: '+970', name: 'فلسطين', flag: '🇵🇸' },
];

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[2]); // ليبيا افتراضياً
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const router = useRouter();

  const handleAuth = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('خطأ', 'يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    setLoading(true);
    
    try {
      let success = false;
      
      if (isLogin) {
        success = await login({ username, password });
      } else {
        if (!phone.trim() || !email.trim()) {
          Alert.alert('خطأ', 'يرجى ملء جميع الحقول');
          return;
        }
        success = await register({
          username,
          password,
          phone: selectedCountry.code + phone,
          email,
          country: selectedCountry.name
        });
      }

      if (success) {
        router.replace('/(tabs)');
      } else {
        Alert.alert('خطأ', isLogin ? 'بيانات تسجيل الدخول غير صحيحة' : 'فشل في إنشاء الحساب');
      }
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  };

  const renderCountryPicker = () => (
    <View style={styles.countryPicker}>
      <Text style={styles.countryPickerTitle}>اختر الدولة</Text>
      <ScrollView style={styles.countriesList}>
        {COUNTRIES.map((country) => (
          <TouchableOpacity
            key={country.code}
            style={[
              styles.countryItem,
              selectedCountry.code === country.code && styles.selectedCountry
            ]}
            onPress={() => {
              setSelectedCountry(country);
              setShowCountryPicker(false);
            }}
          >
            <Text style={styles.countryFlag}>{country.flag}</Text>
            <Text style={styles.countryName}>{country.name}</Text>
            <Text style={styles.countryCode}>{country.code}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => setShowCountryPicker(false)}
      >
        <Text style={styles.closeButtonText}>إغلاق</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.header}>
        <Text style={styles.appTitle}>تيك ليبيا</Text>
        <Text style={styles.appSubtitle}>منصة المحتوى العربية الأولى</Text>
      </LinearGradient>

      <View style={styles.formContainer}>
        <View style={styles.authToggle}>
          <TouchableOpacity
            style={[styles.toggleButton, isLogin && styles.activeToggle]}
            onPress={() => setIsLogin(true)}
          >
            <LogIn size={18} color={isLogin ? '#FFF' : '#666'} />
            <Text style={[styles.toggleText, isLogin && styles.activeToggleText]}>
              تسجيل دخول
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, !isLogin && styles.activeToggle]}
            onPress={() => setIsLogin(false)}
          >
            <UserPlus size={18} color={!isLogin ? '#FFF' : '#666'} />
            <Text style={[styles.toggleText, !isLogin && styles.activeToggleText]}>
              إنشاء حساب
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <User size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="اسم المستخدم"
              placeholderTextColor="#666"
              value={username}
              onChangeText={setUsername}
            />
          </View>

          <View style={styles.inputContainer}>
            <Lock size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="كلمة المرور"
              placeholderTextColor="#666"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {!isLogin && (
            <>
              <TouchableOpacity
                style={styles.countrySelector}
                onPress={() => setShowCountryPicker(true)}
              >
                <Globe size={20} color="#666" style={styles.inputIcon} />
                <Text style={styles.countrySelectorText}>
                  {selectedCountry.flag} {selectedCountry.name} {selectedCountry.code}
                </Text>
              </TouchableOpacity>

              <View style={styles.inputContainer}>
                <Phone size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="رقم الهاتف"
                  placeholderTextColor="#666"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputContainer}>
                <Mail size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="البريد الإلكتروني"
                  placeholderTextColor="#666"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                />
              </View>
            </>
          )}
        </View>

        <TouchableOpacity
          style={[styles.authButton, loading && styles.disabledButton]}
          onPress={handleAuth}
          disabled={loading}
        >
          <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.buttonGradient}>
            <Text style={styles.authButtonText}>
              {loading ? 'جارٍ التحميل...' : isLogin ? 'تسجيل الدخول' : 'إنشاء الحساب'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.adminHint}>
          <Text style={styles.hintText}>
            💡 للدخول كمالك: المستخدم "مالك" وكلمة المرور "مور"
          </Text>
        </View>
      </View>

      {showCountryPicker && renderCountryPicker()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
  },
  appSubtitle: {
    fontSize: 16,
    color: '#FFF',
    opacity: 0.9,
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  authToggle: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 25,
    padding: 5,
    marginBottom: 30,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 20,
    gap: 8,
  },
  activeToggle: {
    backgroundColor: '#FF6B6B',
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeToggleText: {
    color: '#FFF',
  },
  form: {
    gap: 20,
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  inputIcon: {
    marginRight: 15,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#FFF',
    paddingVertical: 15,
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 18,
  },
  countrySelectorText: {
    flex: 1,
    fontSize: 16,
    color: '#FFF',
    marginLeft: 15,
  },
  authButton: {
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
  },
  disabledButton: {
    opacity: 0.7,
  },
  buttonGradient: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  authButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  adminHint: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
  },
  hintText: {
    color: '#4ECDC4',
    fontSize: 14,
    textAlign: 'center',
  },
  countryPicker: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    zIndex: 1000,
  },
  countryPickerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 20,
  },
  countriesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 10,
    borderRadius: 15,
  },
  selectedCountry: {
    backgroundColor: '#FF6B6B',
  },
  countryFlag: {
    fontSize: 24,
    marginRight: 15,
  },
  countryName: {
    flex: 1,
    color: '#FFF',
    fontSize: 16,
  },
  countryCode: {
    color: '#666',
    fontSize: 14,
  },
  closeButton: {
    backgroundColor: '#FF6B6B',
    marginHorizontal: 20,
    marginBottom: 30,
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});