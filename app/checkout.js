import { useLocalSearchParams } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';
import { formatCredit, formatKwd, getCheckoutSnapshot } from '../components/tellgo/order-data';
import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';
export default function CheckoutScreen() {
    const params = useLocalSearchParams();
    const order = getCheckoutSnapshot(params);
    const backHref = typeof params.orderId === 'string' ? '/orders' : '/plan-market';
    return (<AppShell>
      <TellgoHeader backHref={backHref} title="Check Out"/>

      <View style={styles.productRow}>
        <View>
          <Text style={styles.productTitle}>{order.product}</Text>
          <Text style={styles.productMeta}>{order.meta}</Text>
          <Text style={styles.productMeta}>{formatKwd(order.subtotal)}</Text>
        </View>
        <Text style={styles.productPrice}>{formatKwd(order.subtotal)}</Text>
      </View>

      <View style={styles.quantityRow}>
        <Text style={styles.edit}>EDIT</Text>
        <View style={styles.quantityControls}>
          <View style={styles.qtyButton}>
            <Text style={styles.qtyButtonText}>-</Text>
          </View>
          <Text style={styles.qtyValue}>1</Text>
          <View style={styles.qtyButton}>
            <Text style={styles.qtyButtonText}>+</Text>
          </View>
        </View>
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>TOTAL PRICE</Text>
        <Text style={styles.totalValue}>{formatKwd(order.subtotal)}</Text>
      </View>

      <AppCard style={styles.dropdownCard}>
        <Text style={styles.dropdownText}>Discount codes and Vouchers</Text>
        <Feather color={TellgoColors.textMuted} name="chevron-down" size={18}/>
      </AppCard>

      <Text style={styles.sectionTitle}>Payment Methods</Text>
      <Text style={styles.sectionSubtitle}>Make payment using Wallet or Points</Text>

      <AppCard style={styles.methodCard}>
        <Feather color={TellgoColors.text} name="circle" size={20}/>
        <View>
          <Text style={styles.methodTitle}>Points (41)</Text>
          <Text style={styles.methodMeta}>Equivalent to {formatKwd(order.pointsCredit)}</Text>
        </View>
      </AppCard>

      <AppCard style={[styles.methodCard, styles.methodActive]}>
        <Feather color="#FFFFFF" name="briefcase" size={20}/>
        <View>
          <Text style={styles.methodTitleActive}>Wallet</Text>
          <Text style={styles.methodMetaActive}>{formatCredit(order.walletCredit)}</Text>
        </View>
      </AppCard>

      <View style={styles.payableRow}>
        <Text style={styles.payableLabel}>Payable Amount:</Text>
        <Text style={styles.payableValue}>{formatKwd(order.total)}</Text>
      </View>

      <TellgoButton href={{ pathname: '/cart', params }} label="Go To Payment"/>
    </AppShell>);
}
const styles = StyleSheet.create({
    productRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingBottom: TellgoSpacing.md,
        borderBottomWidth: 1,
        borderBottomColor: TellgoColors.border,
    },
    productTitle: {
        color: TellgoColors.text,
        fontSize: 17,
        fontWeight: '800',
    },
    productMeta: {
        color: TellgoColors.textMuted,
        fontSize: 12,
        marginTop: 3,
    },
    productPrice: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '700',
    },
    quantityRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: TellgoSpacing.md,
    },
    edit: {
        color: TellgoColors.danger,
        fontSize: 12,
        fontWeight: '700',
    },
    quantityControls: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
    },
    qtyButton: {
        width: 22,
        height: 22,
        borderRadius: 8,
        backgroundColor: TellgoColors.purple,
        alignItems: 'center',
        justifyContent: 'center',
    },
    qtyButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    qtyValue: {
        color: TellgoColors.text,
        fontWeight: '700',
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: TellgoSpacing.md,
    },
    totalLabel: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '800',
    },
    totalValue: {
        color: TellgoColors.text,
        fontSize: 26,
        fontWeight: '800',
    },
    dropdownCard: {
        minHeight: 52,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: TellgoSpacing.md,
    },
    dropdownText: {
        color: TellgoColors.text,
        fontSize: 14,
        fontWeight: '600',
    },
    sectionTitle: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '800',
    },
    sectionSubtitle: {
        color: TellgoColors.textMuted,
        fontSize: 12,
        marginBottom: TellgoSpacing.sm,
    },
    methodCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
        marginBottom: TellgoSpacing.sm,
    },
    methodActive: {
        backgroundColor: TellgoColors.purple,
    },
    methodTitle: {
        color: TellgoColors.text,
        fontSize: 15,
        fontWeight: '700',
    },
    methodMeta: {
        color: TellgoColors.textMuted,
        fontSize: 12,
    },
    methodTitleActive: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    methodMetaActive: {
        color: 'rgba(255,255,255,0.82)',
        fontSize: 12,
    },
    payableRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: TellgoSpacing.lg,
    },
    payableLabel: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
    },
    payableValue: {
        color: TellgoColors.text,
        fontSize: 20,
        fontWeight: '800',
    },
});
