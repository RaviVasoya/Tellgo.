import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';

export default function ContactUsScreen() {
  return (
    <AppShell>
      <TellgoHeader backHref="/(tabs)/account" title="Contact Us" />

      <Text style={styles.lead}>
        Reach our support team for activation help, billing questions, and general assistance.
      </Text>

      <AppCard style={styles.card}>
        <View style={styles.row}>
          <Ionicons color={TellgoColors.purple} name="mail-outline" size={20} />
          <View style={styles.textWrap}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>support@tellgo.app</Text>
          </View>
        </View>
      </AppCard>

      <AppCard style={styles.card}>
        <View style={styles.row}>
          <Ionicons color={TellgoColors.purple} name="call-outline" size={20} />
          <View style={styles.textWrap}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>+965 2200 4567</Text>
          </View>
        </View>
      </AppCard>

      <AppCard style={styles.card}>
        <View style={styles.row}>
          <Ionicons color={TellgoColors.purple} name="logo-whatsapp" size={20} />
          <View style={styles.textWrap}>
            <Text style={styles.label}>WhatsApp</Text>
            <Text style={styles.value}>+965 9887 3177</Text>
          </View>
        </View>
      </AppCard>

      <AppCard style={styles.hoursCard}>
        <Text style={styles.hoursTitle}>Support Hours</Text>
        <Text style={styles.hoursText}>Sunday to Thursday: 9:00 AM to 9:00 PM</Text>
        <Text style={styles.hoursText}>Friday and Saturday: 11:00 AM to 6:00 PM</Text>
      </AppCard>

      <TellgoButton href="/notification" label="Open Notifications" />
    </AppShell>
  );
}

const styles = StyleSheet.create({
  lead: {
    color: TellgoColors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: TellgoSpacing.md,
  },
  card: {
    marginBottom: TellgoSpacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: TellgoSpacing.sm,
  },
  textWrap: {
    flex: 1,
  },
  label: {
    color: TellgoColors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  value: {
    color: TellgoColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  hoursCard: {
    marginTop: TellgoSpacing.md,
    marginBottom: TellgoSpacing.xl,
  },
  hoursTitle: {
    color: TellgoColors.text,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: TellgoSpacing.sm,
  },
  hoursText: {
    color: TellgoColors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 4,
  },
});
