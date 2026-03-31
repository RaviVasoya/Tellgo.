import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppShell } from '../components/tellgo/app-shell';
import { TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';
function SummaryRows() {
    return (<View style={styles.summary}>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Watch ultra black</Text>
        <Text style={styles.summaryValue}>KD 123.000</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Wallet</Text>
        <Text style={styles.summaryValue}>KD -20.000</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Points</Text>
        <Text style={styles.summaryValue}>KD 0.000</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryTotal}>Total Amount</Text>
        <Text style={styles.summaryTotal}>KD 104.000</Text>
      </View>
    </View>);
}
export default function PaymentSuccessfulScreen() {
    return (<AppShell>
      <TellgoHeader backHref="/cart" title="Payment Successful"/>

      <View style={styles.productRow}>
        <View style={styles.thumbnail}/>
        <View style={styles.productInfo}>
          <Text style={styles.productTitle}>South Africa eSIM</Text>
          <Text style={styles.productSubtitle}>with high level of long battry and mat color</Text>
        </View>
        <Text style={styles.productPrice}>KWD 12.000</Text>
      </View>

      <Text style={styles.statusText}>CompleteMar 01 - 11:40pm</Text>
      <Text style={styles.orderId}>Order ID: 2048348343944</Text>

      <Text style={styles.sectionTitle}>Order Summary</Text>
      <SummaryRows />

      <TellgoButton label="View Receipt" variant="muted" style={styles.receiptButton}/>
      <TellgoButton href="/esim-details" label="Install your eSim now!"/>

      <Link href="/orders" asChild>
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
        fontSize: 24,
        fontWeight: '800',
        marginBottom: TellgoSpacing.md,
    },
    summary: {
        marginBottom: TellgoSpacing.xl,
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
    receiptButton: {
        marginBottom: TellgoSpacing.sm,
        backgroundColor: '#5A5A5A',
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
