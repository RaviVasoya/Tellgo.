import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatCredit, formatKwd, getOrderTotal, primaryOrder } from '../components/tellgo/order-data';
import { AppShell } from '../components/tellgo/app-shell';
import { TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';
export default function OrderDetailsScreen() {
    return (<AppShell>
      <TellgoHeader backHref="/orders" title={`Order ID: ${primaryOrder.id}`}/>

      <View style={styles.productRow}>
        <View style={styles.thumbnail}/>
        <View style={styles.productInfo}>
          <Text style={styles.productTitle}>{primaryOrder.title}</Text>
          <Text style={styles.productSubtitle}>{primaryOrder.subtitle}</Text>
        </View>
        <Text style={styles.productPrice}>{formatKwd(primaryOrder.subtotal)}</Text>
      </View>

      <Text style={styles.statusText}>{primaryOrder.deliveredAt}</Text>
      <Text style={styles.orderId}>Order ID: {primaryOrder.id}</Text>

      <Text style={styles.sectionTitle}>Order Summary</Text>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Plan subtotal</Text>
        <Text style={styles.summaryValue}>{formatKwd(primaryOrder.subtotal)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Wallet</Text>
        <Text style={styles.summaryValue}>{formatCredit(primaryOrder.walletCredit)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Points</Text>
        <Text style={styles.summaryValue}>{formatCredit(primaryOrder.pointsCredit)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryTotal}>Total Amount</Text>
        <Text style={styles.summaryTotal}>{formatKwd(getOrderTotal(primaryOrder))}</Text>
      </View>

      <TellgoButton href="/receipt" label="View Receipt" style={styles.spacedButton}/>
      <TellgoButton href="/esim-details" label="View eSIM Details" style={styles.spacedButton}/>
      <TellgoButton href="/esims" label="View My eSIMs"/>

      <Link href="/contact-us" asChild>
        <Pressable style={styles.helpRow}>
          <Text style={styles.helpText}>Get Help</Text>
        </Pressable>
      </Link>
    </AppShell>);
}
const styles = StyleSheet.create({
    productRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.md,
        paddingBottom: TellgoSpacing.md,
        borderBottomWidth: 1,
        borderBottomColor: TellgoColors.border,
    },
    thumbnail: {
        width: 52,
        height: 52,
        borderRadius: 12,
        backgroundColor: '#E1D1A5',
    },
    productInfo: {
        flex: 1,
    },
    productTitle: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
    },
    productSubtitle: {
        color: TellgoColors.textMuted,
        fontSize: 13,
        marginTop: 2,
    },
    productPrice: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '700',
    },
    statusText: {
        marginTop: TellgoSpacing.md,
        color: TellgoColors.success,
        fontSize: 15,
        fontWeight: '600',
    },
    orderId: {
        color: TellgoColors.text,
        fontSize: 16,
        marginTop: 4,
        marginBottom: TellgoSpacing.lg,
    },
    sectionTitle: {
        color: TellgoColors.text,
        fontSize: 22,
        fontWeight: '800',
        marginBottom: TellgoSpacing.md,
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
    summaryTotal: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
    },
    spacedButton: {
        marginBottom: TellgoSpacing.sm,
    },
    helpRow: {
        alignItems: 'center',
        marginTop: TellgoSpacing.xl,
    },
    helpText: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
});
