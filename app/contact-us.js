import Ionicons from '@expo/vector-icons/Ionicons';
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';

const contactItems = [
  {
    label: 'Email',
    value: 'support@tellgo.app',
    icon: 'mail-outline',
    url: 'mailto:support@tellgo.app',
  },
  {
    label: 'Phone',
    value: '+965 2200 4567',
    icon: 'call-outline',
    url: 'tel:+96522004567',
  },
  {
    label: 'WhatsApp',
    value: '+965 9887 3177',
    icon: 'logo-whatsapp',
    url: 'https://wa.me/96598873177',
  },
];

export default function ContactUsScreen() {
  const openChannel = async (item) => {
    const supported = await Linking.canOpenURL(item.url);
    if (!supported) {
      Alert.alert('Unavailable', `${item.label} is not available on this device.`);
      return;
    }
    await Linking.openURL(item.url);
  };

  return (
    <AppShell>
      <TellgoHeader backHref="/(tabs)/account" title="Contact Us" />

      <Text style={styles.lead}>
        Reach our support team for activation help, billing questions, and general assistance.
      </Text>

      {contactItems.map((item) => (
        <Pressable key={item.label} onPress={() => openChannel(item)}>
          <AppCard style={styles.card}>
            <View style={styles.row}>
              <Ionicons color={TellgoColors.purple} name={item.icon} size={20} />
              <View style={styles.textWrap}>
                <Text style={styles.label}>{item.label}</Text>
                <Text style={styles.value}>{item.value}</Text>
              </View>
              <Ionicons color={TellgoColors.textSoft} name="chevron-forward" size={18} />
            </View>
          </AppCard>
        </Pressable>
      ))}

      <AppCard style={styles.hoursCard}>
        <Text style={styles.hoursTitle}>Support Hours</Text>
        <Text style={styles.hoursText}>Sunday to Thursday: 9:00 AM to 9:00 PM</Text>
        <Text style={styles.hoursText}>Friday and Saturday: 11:00 AM to 6:00 PM</Text>
      </AppCard>

      <TellgoButton label="Start WhatsApp Chat" onPress={() => openChannel(contactItems[2])} />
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
