import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { walletTransactions } from '../components/tellgo/mock-data';
import { AppShell } from '../components/tellgo/app-shell';
import { TellgoHeader, TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
const amountOptions = Array.from({ length: 9 }).map(() => 'Buy 10 KD\nGet 20 KD');
export default function WalletScreen() {
    const [expanded, setExpanded] = useState(true);
    const [selectedIndex, setSelectedIndex] = useState(4);
    return (<AppShell>
      <TellgoHeader backHref="/(tabs)/account" showProfile/>

      <Text style={styles.title}>Wallet Balance</Text>

      <View style={styles.balancePanel}>
        <Text style={styles.accountName}>Abdullah Hamdan</Text>
        <Text style={styles.balanceLabel}>Balance</Text>
        <Text style={styles.balanceValue}>KD 0.6 Credit</Text>
      </View>

      <TextInput placeholder="Custom Top Up Amount" placeholderTextColor={TellgoColors.textSoft} style={styles.input}/>

      <Text style={styles.sectionLabel}>Select Top Up Amount</Text>
      <View style={styles.amountGrid}>
        {amountOptions.map((item, index) => {
            const active = index === selectedIndex;
            return (<Pressable key={`${item}-${index}`} onPress={() => setSelectedIndex(index)} style={[styles.amountCard, active && styles.amountCardActive]}>
              <View style={styles.discountPill}>
                <Text style={styles.discountText}>-50%</Text>
              </View>
              <Text style={[styles.amountCardText, active && styles.amountCardTextActive]}>{item}</Text>
            </Pressable>);
        })}
      </View>

      <TellgoButton href="/gift-card" label="Proceed" style={styles.proceedButton}/>

      <Pressable onPress={() => setExpanded((value) => !value)} style={styles.historyHeader}>
        <Text style={styles.historyHeaderText}>Transaction History</Text>
        <Feather color="#FFF" name={expanded ? 'chevron-up' : 'chevron-down'} size={18}/>
      </Pressable>

      {expanded ? (<View style={styles.historyList}>
          {walletTransactions.map((item) => (<View key={item.title} style={styles.historyItem}>
              <View style={[
                    styles.historyIcon,
                    item.type === 'up' ? styles.historyIconUp : styles.historyIconDown,
                ]}>
                <Feather color="#FFF" name={item.type === 'up' ? 'arrow-up' : 'arrow-down'} size={16}/>
              </View>
              <View style={styles.historyTextWrap}>
                <Text style={styles.historyTitle}>{item.title}</Text>
                <Text style={styles.historySubtext}>3-3-2024, 24:20:29 PM</Text>
              </View>
              <Text style={styles.historyPoints}>{item.points}</Text>
            </View>))}
        </View>) : null}
    </AppShell>);
}
const styles = StyleSheet.create({
    title: {
        color: TellgoColors.text,
        fontSize: 28,
        fontWeight: '800',
        marginBottom: TellgoSpacing.md,
    },
    balancePanel: {
        alignItems: 'center',
        backgroundColor: '#F1EDF7',
        borderRadius: TellgoRadius.lg,
        paddingVertical: TellgoSpacing.lg,
        marginBottom: TellgoSpacing.md,
    },
    accountName: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '700',
    },
    balanceLabel: {
        marginTop: 4,
        color: TellgoColors.textMuted,
        fontSize: 14,
    },
    balanceValue: {
        color: TellgoColors.text,
        fontSize: 24,
        fontWeight: '800',
    },
    input: {
        minHeight: 50,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        borderRadius: TellgoRadius.md,
        backgroundColor: '#FFF',
        paddingHorizontal: TellgoSpacing.md,
        fontSize: 14,
        color: TellgoColors.text,
        marginBottom: TellgoSpacing.md,
    },
    sectionLabel: {
        color: TellgoColors.text,
        fontSize: 13,
        fontWeight: '700',
        marginBottom: TellgoSpacing.sm,
    },
    amountGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: TellgoSpacing.sm,
    },
    amountCard: {
        width: '31%',
        minHeight: 88,
        borderRadius: TellgoRadius.md,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        backgroundColor: '#FFF',
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    amountCardActive: {
        backgroundColor: TellgoColors.purpleLight,
        borderColor: TellgoColors.purple,
    },
    discountPill: {
        position: 'absolute',
        top: 6,
        right: 6,
        borderRadius: TellgoRadius.pill,
        backgroundColor: TellgoColors.purple,
        paddingHorizontal: 7,
        paddingVertical: 3,
    },
    discountText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '700',
    },
    amountCardText: {
        color: TellgoColors.text,
        fontSize: 12,
        fontWeight: '700',
        textAlign: 'center',
        lineHeight: 16,
    },
    amountCardTextActive: {
        color: TellgoColors.purpleDeep,
    },
    proceedButton: {
        marginTop: TellgoSpacing.lg,
        marginBottom: TellgoSpacing.lg,
    },
    historyHeader: {
        minHeight: 52,
        borderRadius: TellgoRadius.pill,
        backgroundColor: TellgoColors.purple,
        paddingHorizontal: TellgoSpacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    historyHeaderText: {
        color: '#FFF',
        fontSize: 15,
        fontWeight: '700',
    },
    historyList: {
        marginTop: TellgoSpacing.md,
        gap: TellgoSpacing.sm,
    },
    historyItem: {
        backgroundColor: '#FFF',
        borderRadius: TellgoRadius.md,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        padding: TellgoSpacing.sm,
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
    },
    historyIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    historyIconUp: {
        backgroundColor: TellgoColors.success,
    },
    historyIconDown: {
        backgroundColor: TellgoColors.danger,
    },
    historyTextWrap: {
        flex: 1,
    },
    historyTitle: {
        color: TellgoColors.text,
        fontSize: 12,
        fontWeight: '600',
    },
    historySubtext: {
        color: TellgoColors.textMuted,
        fontSize: 10,
        marginTop: 2,
    },
    historyPoints: {
        color: TellgoColors.text,
        fontSize: 11,
        fontWeight: '700',
    },
});
