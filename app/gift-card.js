import { useState } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { AppShell } from '../components/tellgo/app-shell';
import { TellgoHeader, TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
const amounts = ['5 KD', '10 KD', '15 KD', '20 KD', '25 KD', '30 KD', '40 KD', '50 KD', '100 KD'];
export default function GiftCardScreen() {
    const [selected, setSelected] = useState('25 KD');
    return (<AppShell>
      <TellgoHeader backHref="/wallet" showProfile/>

      <Text style={styles.title}>Gift Card</Text>
      <Text style={styles.subtitle}>Surprise someone with a gift card</Text>

      <View style={styles.grid}>
        {amounts.map((amount) => {
            const active = amount === selected;
            return (<Pressable key={amount} onPress={() => setSelected(amount)} style={[styles.amountCard, active && styles.amountCardActive]}>
              <Text style={[styles.amountText, active && styles.amountTextActive]}>{amount}</Text>
            </Pressable>);
        })}
      </View>

      <View style={styles.buttonWrap}>
        <TellgoButton href="/checkout" label="Proceed"/>
      </View>
    </AppShell>);
}
const styles = StyleSheet.create({
    title: {
        color: TellgoColors.text,
        fontSize: 28,
        fontWeight: '800',
        textAlign: 'center',
        marginTop: TellgoSpacing.md,
    },
    subtitle: {
        color: TellgoColors.text,
        fontSize: 17,
        fontWeight: '500',
        textAlign: 'center',
        marginVertical: TellgoSpacing.xl,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: TellgoSpacing.sm,
    },
    amountCard: {
        width: '31%',
        minHeight: 72,
        borderRadius: TellgoRadius.md,
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: TellgoColors.border,
        alignItems: 'center',
        justifyContent: 'center',
    },
    amountCardActive: {
        backgroundColor: TellgoColors.purpleLight,
        borderColor: TellgoColors.purple,
    },
    amountText: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '700',
    },
    amountTextActive: {
        color: TellgoColors.purpleDeep,
    },
    buttonWrap: {
        marginTop: TellgoSpacing.xl,
    },
});
