import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatCredit, formatKwd, getCheckoutSnapshot } from '../components/tellgo/order-data';
import { AppShell } from '../components/tellgo/app-shell';
import { TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
const methods = [
    { label: 'Apple Pay', type: 'apple' },
    { label: 'KNET', type: 'knet' },
    { label: 'Master Card', type: 'mastercard' },
    { label: 'Master Card', type: 'mastercard' },
    { label: 'Master Card', type: 'mastercard' },
];
export default function CartScreen() {
    const params = useLocalSearchParams();
    const order = getCheckoutSnapshot(params);
    const [selectedMethodIndex, setSelectedMethodIndex] = useState(0);
    return (<AppShell>
      <TellgoHeader backHref="/checkout" title="Cart"/>

      <Text style={styles.sectionTitle}>Pay with</Text>
      <View style={styles.methods}>
        {methods.map((method, index) => (<Pressable key={`${method.label}-${index}`} onPress={() => setSelectedMethodIndex(index)} style={[styles.methodButton, index === selectedMethodIndex && styles.methodButtonActive]}>
            <PaymentMethodLogo active={index === selectedMethodIndex} type={method.type}/>
            <Text style={[styles.methodText, index === selectedMethodIndex && styles.methodTextActive]}>{method.label}</Text>
          </Pressable>))}
      </View>
      <Text style={styles.selectedMethodText}>Selected payment method: {methods[selectedMethodIndex].label}</Text>

      <Text style={styles.summaryTitle}>Payment summary</Text>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Subtotal</Text>
        <Text style={styles.summaryValue}>{formatKwd(order.subtotal)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Wallet</Text>
        <Text style={styles.summaryValue}>{formatCredit(order.walletCredit)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Points</Text>
        <Text style={styles.summaryValue}>{formatCredit(order.pointsCredit)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.totalLabel}>Total Amount</Text>
        <Text style={styles.totalValue}>{formatKwd(order.total)}</Text>
      </View>

      <TellgoButton href={{ pathname: '/payment-success', params }} label="Go To Payment" style={styles.payButton}/>
    </AppShell>);
}
function PaymentMethodLogo({ type, active }) {
    if (type === 'apple') {
        return (<View style={[styles.logoBadge, active && styles.logoBadgeLight]}>
        <Ionicons color="#111111" name="logo-apple" size={16}/>
      </View>);
    }
    if (type === 'knet') {
        return (<View style={[styles.logoBadge, styles.knetBadge]}>
        <Text style={styles.knetBlue}>K</Text>
        <Text style={styles.knetYellow}>NET</Text>
      </View>);
    }
    return (<View style={styles.mastercardWrap}>
      <View style={[styles.mastercardCircle, styles.mastercardOrange]}/>
      <View style={[styles.mastercardCircle, styles.mastercardRed]}/>
    </View>);
}
const styles = StyleSheet.create({
    sectionTitle: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
        marginBottom: TellgoSpacing.md,
    },
    methods: {
        gap: TellgoSpacing.sm,
        marginBottom: TellgoSpacing.xl,
    },
    methodButton: {
        minHeight: 56,
        borderRadius: TellgoRadius.md,
        backgroundColor: '#F1ECF8',
        alignItems: 'center',
        justifyContent: 'flex-start',
        flexDirection: 'row',
        paddingHorizontal: TellgoSpacing.md,
        gap: TellgoSpacing.sm,
    },
    methodButtonActive: {
        backgroundColor: TellgoColors.purple,
    },
    methodText: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '600',
    },
    methodTextActive: {
        color: '#FFF',
    },
    logoBadge: {
        minWidth: 40,
        height: 24,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: TellgoColors.border,
        flexDirection: 'row',
    },
    logoBadgeLight: {
        borderColor: 'rgba(255,255,255,0.3)',
    },
    knetBadge: {
        gap: 1,
    },
    knetBlue: {
        color: '#1E67C6',
        fontSize: 10,
        fontWeight: '800',
    },
    knetYellow: {
        color: '#F5B223',
        fontSize: 10,
        fontWeight: '800',
    },
    mastercardWrap: {
        width: 34,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mastercardCircle: {
        position: 'absolute',
        width: 16,
        height: 16,
        borderRadius: 8,
    },
    mastercardOrange: {
        left: 5,
        backgroundColor: '#F59C1A',
    },
    mastercardRed: {
        right: 5,
        backgroundColor: '#EB4D4B',
    },
    summaryTitle: {
        color: TellgoColors.text,
        fontSize: 24,
        fontWeight: '800',
        marginBottom: TellgoSpacing.md,
        marginTop: TellgoSpacing.lg,
    },
    selectedMethodText: {
        color: TellgoColors.textSoft,
        fontSize: 12,
        marginTop: 4,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: TellgoSpacing.sm,
    },
    summaryLabel: {
        color: TellgoColors.textMuted,
        fontSize: 14,
    },
    summaryValue: {
        color: TellgoColors.text,
        fontSize: 14,
    },
    totalLabel: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
    },
    totalValue: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
    },
    payButton: {
        marginTop: TellgoSpacing.xl,
    },
});
