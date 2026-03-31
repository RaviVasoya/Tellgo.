import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';

const stars = [1, 2, 3, 4, 5];

export default function RateAppScreen() {
  const [rating, setRating] = useState(4);

  const handleSubmit = () => {
    Alert.alert('Thanks for the feedback', `You rated Tellgo ${rating} out of 5 stars.`);
  };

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
            <Pressable key={star} onPress={() => setRating(star)} style={styles.starWrap}>
              <Ionicons
                color={TellgoColors.warning}
                name={star <= rating ? 'star' : 'star-outline'}
                size={30}
              />
            </Pressable>
          ))}
        </View>

        <Text style={styles.note}>
          {rating >= 4
            ? 'Thanks for the strong rating. We will keep refining the onboarding, payment, and installation flows.'
            : 'Thanks for the honest score. We will focus on the weak parts of the experience next.'}
        </Text>
      </AppCard>

      <TellgoButton label="Submit Rating" onPress={handleSubmit} />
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
