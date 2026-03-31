import { useLocalSearchParams } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';
import { Share, StyleSheet, Text, View } from 'react-native';
import { formatCredit, formatKwd, getCheckoutSnapshot } from '../components/tellgo/order-data';
import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';

export default function ReceiptScreen() {
  const params = useLocalSearchParams();
  const order = getCheckoutSnapshot(params);

  const handleShare = async () => {
    await Share.share({
      message: [
        'Tellgo Receipt',
        `Order ID: ${order.orderId}`,
        `Plan: ${order.product}`,
        `Subtotal: ${formatKwd(order.subtotal)}`,
        `Wallet: ${formatCredit(order.walletCredit)}`,
        `Points: ${formatCredit(order.pointsCredit)}`,
        `Total Amount: ${formatKwd(order.total)}`,
      ].join('\n'),
    });
  };

  return (
    <AppShell>
      <TellgoHeader backHref="/orders" title="Receipt" />

      <AppCard style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Tellgo</Text>
          <Feather color={TellgoColors.success} name="check-circle" size={20} />
        </View>

        <Text style={styles.status}>Payment completed on Mar 01, 2024 at 11:40 PM</Text>
        <Text style={styles.orderId}>Order ID: {order.orderId}</Text>

        <View style={styles.divider} />

        <ReceiptRow label="Plan" value={order.product} />
        <ReceiptRow label="Validity" value="30 Days" />
        <ReceiptRow label="Subtotal" value={formatKwd(order.subtotal)} />
        <ReceiptRow label="Wallet" value={formatCredit(order.walletCredit)} />
        <ReceiptRow label="Points" value={formatCredit(order.pointsCredit)} />
        <ReceiptRow label="Total Amount" value={formatKwd(order.total)} strong />
      </AppCard>

      <TellgoButton label="Share Receipt" onPress={handleShare} style={styles.shareButton} variant="muted" />
      <TellgoButton href="/orders" label="Back to Orders" />
    </AppShell>
  );
}

function ReceiptRow({ label, value, strong = false }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.label, strong && styles.strongText]}>{label}</Text>
      <Text style={[styles.value, strong && styles.strongText]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: TellgoSpacing.xl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: TellgoSpacing.sm,
  },
  title: {
    color: TellgoColors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  status: {
    color: TellgoColors.success,
    fontSize: 14,
    fontWeight: '700',
  },
  orderId: {
    color: TellgoColors.text,
    fontSize: 14,
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: TellgoColors.border,
    marginVertical: TellgoSpacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: TellgoSpacing.md,
    marginBottom: TellgoSpacing.sm,
  },
  label: {
    color: TellgoColors.textMuted,
    fontSize: 14,
    flex: 1,
  },
  value: {
    color: TellgoColors.text,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'right',
  },
  strongText: {
    color: TellgoColors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  shareButton: {
    marginBottom: TellgoSpacing.sm,
  },
});
