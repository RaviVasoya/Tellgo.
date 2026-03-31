import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';

const stars = [1, 2, 3, 4, 5];

export default function RateAppScreen() {
  return (
    <AppShell>
      <TellgoHeader backHref="/(tabs)/account" title="Rate App" />

      <AppCard style={styles.card}>
        <Text style={styles.heading}>How was your Tellgo experience?</Text>
        <Text style={styles.body}>
          Your rating helps us improve onboarding, payments, and the eSIM installation flow.
        </Text>

        <View style={styles.starsRow}>
          {stars.map((star) => (
            <Pressable key={star} style={styles.starWrap}>
              <Ionicons color={TellgoColors.warning} name="star" size={30} />
            </Pressable>
          ))}
        </View>

        <Text style={styles.note}>
          Thanks for testing the app. This is a dummy review page for the current frontend build.
        </Text>
      </AppCard>

      <TellgoButton href="/notification" label="Submit Rating" />
    </AppShell>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    marginBottom: TellgoSpacing.xl,
  },
  heading: {
    color: TellgoColors.text,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: TellgoSpacing.sm,
  },
  body: {
    color: TellgoColors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: TellgoSpacing.lg,
  },
  starsRow: {
    flexDirection: 'row',
    gap: TellgoSpacing.sm,
    marginBottom: TellgoSpacing.lg,
  },
  starWrap: {
    padding: 4,
  },
  note: {
    color: TellgoColors.textSoft,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
});
