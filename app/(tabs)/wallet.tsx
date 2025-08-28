import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Wallet, Send, Gift, Crown, Zap, DollarSign, TrendingUp } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

export default function WalletScreen() {
  const { user, isAdmin, transferCommissions, updateUser } = useAuth();
  const [transferAmount, setTransferAmount] = useState('');
  const [targetUserId, setTargetUserId] = useState('');
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = () => {
    // محاكاة المعاملات
    const mockTransactions = [
      {
        id: '1',
        type: 'receive',
        amount: 500,
        from: 'مالك التطبيق',
        date: '2024-01-15',
        description: 'عمولة شهرية'
      },
      {
        id: '2',
        type: 'send',
        amount: 100,
        to: 'أحمد_الليبي',
        date: '2024-01-14',
        description: 'تحويل عمولات'
      }
    ];
    setTransactions(mockTransactions);
  };

  const handleTransfer = async () => {
    if (!transferAmount || !targetUserId) {
      Alert.alert('خطأ', 'يرجى ملء جميع الحقول');
      return;
    }

    const amount = parseInt(transferAmount);
    if (isNaN(amount) || amount <= 0) {
      Alert.alert('خطأ', 'المبلغ غير صحيح');
      return;
    }

    if (!isAdmin && amount > (user?.commissions || 0)) {
      Alert.alert('خطأ', 'رصيد العمولات غير كافي');
      return;
    }

    const success = await transferCommissions(targetUserId, amount);
    if (success) {
      if (!isAdmin) {
        updateUser({ commissions: (user?.commissions || 0) - amount });
      }
      Alert.alert('نجح', 'تم تحويل العمولات بنجاح');
      setTransferAmount('');
      setTargetUserId('');
    } else {
      Alert.alert('خطأ', 'فشل في تحويل العمولات');
    }
  };

  const handleWithdraw = () => {
    Alert.alert(
      'سحب العمولات',
      'سيتم خصم 10% من المبلغ كرسوم إدارية. هل تريد المتابعة؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'نعم', onPress: () => processWithdrawal() }
      ]
    );
  };

  const processWithdrawal = () => {
    const amount = user?.commissions || 0;
    const adminProfit = Math.floor(amount * 0.1);
    const userAmount = amount - adminProfit;
    
    updateUser({ commissions: 0, balance: (user?.balance || 0) + userAmount });
    Alert.alert('تم بنجاح', `تم سحب ${userAmount} عملة إلى حسابك`);
  };

  const renderTransaction = (transaction: any) => (
    <View key={transaction.id} style={styles.transactionCard}>
      <View style={styles.transactionIcon}>
        {transaction.type === 'receive' ? (
          <TrendingUp size={24} color="#4ECDC4" />
        ) : (
          <Send size={24} color="#FF6B6B" />
        )}
      </View>
      <View style={styles.transactionDetails}>
        <Text style={styles.transactionDescription}>{transaction.description}</Text>
        <Text style={styles.transactionDate}>{transaction.date}</Text>
        <Text style={styles.transactionFrom}>
          {transaction.from ? `من: ${transaction.from}` : `إلى: ${transaction.to}`}
        </Text>
      </View>
      <Text style={[
        styles.transactionAmount,
        { color: transaction.type === 'receive' ? '#4ECDC4' : '#FF6B6B' }
      ]}>
        {transaction.type === 'receive' ? '+' : '-'}{transaction.amount}
      </Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* رأس المحفظة */}
      <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.walletHeader}>
        <Text style={styles.headerTitle}>محفظة تيك ليبيا</Text>
        <View style={styles.balanceContainer}>
          <View style={styles.balanceCard}>
            <DollarSign size={24} color="#FFF" />
            <Text style={styles.balanceLabel}>الرصيد الحالي</Text>
            <Text style={styles.balanceAmount}>{user?.balance?.toLocaleString() || 0}</Text>
          </View>
          <View style={styles.balanceCard}>
            <Gift size={24} color="#FFF" />
            <Text style={styles.balanceLabel}>العمولات</Text>
            <Text style={styles.balanceAmount}>{user?.commissions?.toLocaleString() || 0}</Text>
          </View>
        </View>
      </LinearGradient>

      {/* أزرار سريعة */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleWithdraw}>
          <Wallet size={24} color="#4ECDC4" />
          <Text style={styles.actionButtonText}>سحب العمولات</Text>
        </TouchableOpacity>
        
        {isAdmin && (
          <TouchableOpacity style={styles.actionButton}>
            <Crown size={24} color="#FFD700" />
            <Text style={styles.actionButtonText}>إدارة المحفظة</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* نموذج التحويل */}
      <View style={styles.transferSection}>
        <Text style={styles.sectionTitle}>تحويل العمولات</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>ID المستخدم المستقبل</Text>
          <TextInput
            style={styles.input}
            value={targetUserId}
            onChangeText={setTargetUserId}
            placeholder="أدخل ID المستخدم"
            placeholderTextColor="#666"
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>المبلغ</Text>
          <TextInput
            style={styles.input}
            value={transferAmount}
            onChangeText={setTransferAmount}
            placeholder="أدخل المبلغ"
            placeholderTextColor="#666"
            keyboardType="numeric"
          />
        </View>
        <TouchableOpacity style={styles.transferButton} onPress={handleTransfer}>
          <Send size={20} color="#FFF" />
          <Text style={styles.transferButtonText}>تحويل</Text>
        </TouchableOpacity>
      </View>

      {/* عروض VIP */}
      <View style={styles.vipSection}>
        <Text style={styles.sectionTitle}>عروض VIP</Text>
        <View style={styles.vipCards}>
          <TouchableOpacity style={[styles.vipCard, { backgroundColor: '#FFD700' }]}>
            <Crown size={32} color="#FFF" />
            <Text style={styles.vipTitle}>VIP</Text>
            <Text style={styles.vipPrice}>50 عملة/شهر</Text>
            <Text style={styles.vipFeatures}>• مزايا خاصة{'\n'}• دعم مميز</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.vipCard, { backgroundColor: '#FF6B6B' }]}>
            <Zap size={32} color="#FFF" />
            <Text style={styles.vipTitle}>SVIP</Text>
            <Text style={styles.vipPrice}>100 عملة/شهر</Text>
            <Text style={styles.vipFeatures}>• جميع مزايا VIP{'\n'}• إعفاء من الرسوم</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* سجل المعاملات */}
      <View style={styles.transactionsSection}>
        <Text style={styles.sectionTitle}>آخر المعاملات</Text>
        {transactions.map(renderTransaction)}
      </View>

      {/* معلومات إضافية للمالك */}
      {isAdmin && (
        <View style={styles.adminInfo}>
          <Text style={styles.adminInfoTitle}>إحصائيات المالك</Text>
          <View style={styles.adminStats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>∞</Text>
              <Text style={styles.statLabel}>العمولات المتاحة</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>∞</Text>
              <Text style={styles.statLabel}>رصيد VIP</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>∞</Text>
              <Text style={styles.statLabel}>رصيد SVIP</Text>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  walletHeader: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  balanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  balanceCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#FFF',
    fontSize: 14,
    marginTop: 10,
    marginBottom: 5,
  },
  balanceAmount: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 15,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    gap: 10,
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  transferSection: {
    backgroundColor: '#1a1a1a',
    margin: 20,
    borderRadius: 15,
    padding: 20,
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  inputContainer: {
    marginBottom: 15,
  },
  inputLabel: {
    color: '#FFF',
    fontSize: 14,
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 15,
    color: '#FFF',
    fontSize: 16,
  },
  transferButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  transferButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  vipSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  vipCards: {
    flexDirection: 'row',
    gap: 15,
  },
  vipCard: {
    flex: 1,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
  },
  vipTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  vipPrice: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 10,
  },
  vipFeatures: {
    color: '#FFF',
    fontSize: 12,
    textAlign: 'center',
  },
  transactionsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  transactionCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  transactionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  transactionDate: {
    color: '#666',
    fontSize: 12,
    marginTop: 2,
  },
  transactionFrom: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  adminInfo: {
    backgroundColor: '#1a1a1a',
    margin: 20,
    borderRadius: 15,
    padding: 20,
  },
  adminInfoTitle: {
    color: '#FF6B6B',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  adminStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: '#4ECDC4',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#FFF',
    fontSize: 12,
    marginTop: 5,
    textAlign: 'center',
  },
});