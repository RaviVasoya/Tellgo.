import { StyleSheet, Text } from 'react-native';

import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';

export default function ReturnPolicyScreen() {
  return (
    <AppShell>
      <TellgoHeader backHref="/(tabs)/account" title="Return & Refund Policy" />

      <AppCard style={styles.card}>
        <Text style={styles.heading}>Refund Eligibility</Text>
        <Text style={styles.body}>
          Refunds are available for duplicate payments, failed activations caused by unsupported
          devices, or orders that remain unused and uninstalled.
        </Text>

        <Text style={styles.heading}>Non-refundable Cases</Text>
        <Text style={styles.body}>
          Activated eSIMs, partially used plans, and purchases completed with incorrect customer
          information are not refundable.
        </Text>

        <Text style={styles.heading}>Review Window</Text>
        <Text style={styles.body}>
          Our billing team reviews requests within 3 to 7 business days. Approved refunds are sent
          back to the original payment method.
        </Text>

        <Text style={styles.heading}>Required Details</Text>
        <Text style={styles.body}>
          Please include your order ID, registered email address, and a short explanation of the
          issue when contacting support.
        </Text>
      </AppCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: TellgoSpacing.sm,
  },
  heading: {
    color: TellgoColors.text,
    fontSize: 17,
    fontWeight: '800',
    marginTop: TellgoSpacing.xs,
  },
  body: {
    color: TellgoColors.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
});
