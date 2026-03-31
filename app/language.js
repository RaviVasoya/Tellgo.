import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text } from 'react-native';
import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';

const languages = [
  { label: 'English', value: 'EN' },
  { label: 'Arabic', value: 'AR' },
];

export default function LanguageScreen() {
  const [selected, setSelected] = useState('EN');

  return (
    <AppShell>
      <TellgoHeader backHref="/(tabs)/account" title="Language" />

      <Text style={styles.copy}>Choose the app language used for account, checkout, and eSIM instructions.</Text>

      <AppCard>
        {languages.map((language, index) => {
          const active = language.value === selected;
          return (
            <Pressable
              key={language.value}
              onPress={() => setSelected(language.value)}
              style={[styles.optionRow, index !== languages.length - 1 && styles.optionDivider]}
            >
              <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>
                {language.label}
              </Text>
              {active ? <Ionicons color={TellgoColors.purple} name="checkmark-circle" size={20} /> : null}
            </Pressable>
          );
        })}
      </AppCard>

      <TellgoButton
        label="Save Language"
        onPress={() => Alert.alert('Language saved', `The app language is now set to ${selected}.`)}
        style={styles.button}
      />
    </AppShell>
  );
}

const styles = StyleSheet.create({
  copy: {
    color: TellgoColors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: TellgoSpacing.md,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 52,
  },
  optionDivider: {
    borderBottomWidth: 1,
    borderBottomColor: TellgoColors.border,
  },
  optionLabel: {
    color: TellgoColors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  optionLabelActive: {
    color: TellgoColors.purple,
    fontWeight: '700',
  },
  button: {
    marginTop: TellgoSpacing.xl,
  },
});
