import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text } from 'react-native';
import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';

const currencies = [
  { label: 'Kuwaiti Dinar', value: 'KWD' },
  { label: 'US Dollar', value: 'USD' },
  { label: 'Euro', value: 'EUR' },
];

export default function CurrencyScreen() {
  const [selected, setSelected] = useState('KWD');

  return (
    <AppShell>
      <TellgoHeader backHref="/(tabs)/account" title="Currency" />

      <Text style={styles.copy}>Choose the currency used for prices, wallet balance, and order receipts.</Text>

      <AppCard>
        {currencies.map((currency, index) => {
          const active = currency.value === selected;
          return (
            <Pressable
              key={currency.value}
              onPress={() => setSelected(currency.value)}
              style={[styles.optionRow, index !== currencies.length - 1 && styles.optionDivider]}
            >
              <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>
                {currency.label}
              </Text>
              <Text style={[styles.optionValue, active && styles.optionValueActive]}>{currency.value}</Text>
              {active ? <Ionicons color={TellgoColors.purple} name="checkmark-circle" size={20} /> : null}
            </Pressable>
          );
        })}
      </AppCard>

      <TellgoButton
        label="Save Currency"
        onPress={() => Alert.alert('Currency saved', `Prices are now shown in ${selected}.`)}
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
    minHeight: 56,
    gap: TellgoSpacing.sm,
  },
  optionDivider: {
    borderBottomWidth: 1,
    borderBottomColor: TellgoColors.border,
  },
  optionLabel: {
    color: TellgoColors.text,
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  optionLabelActive: {
    color: TellgoColors.purple,
  },
  optionValue: {
    color: TellgoColors.textSoft,
    fontSize: 14,
    fontWeight: '700',
  },
  optionValueActive: {
    color: TellgoColors.purple,
  },
  button: {
    marginTop: TellgoSpacing.xl,
  },
});
