import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { walletTransactions } from '../components/tellgo/mock-data';
import { AppShell } from '../components/tellgo/app-shell';
import { ProfileAvatar, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
export default function GoPointsScreen() {
    const [expanded, setExpanded] = useState(true);
    return (<AppShell>
      <TellgoHeader backHref="/(tabs)/account" showProfile/>

      <Text style={styles.title}>Go Points</Text>

      <View style={styles.summary}>
        <View style={styles.avatarWrap}>
          <ProfileAvatar size={48}/>
          <Text style={styles.userName}>Abdullah Hamdan</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>Points</Text>
          <Text style={styles.metricValue}>0</Text>
        </View>
        <View style={styles.metricDivider}/>
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>Balance</Text>
          <Text style={styles.metricValue}>20.00 KD</Text>
        </View>
      </View>

      <Text style={styles.heading}>What are tellgo points?</Text>
      <Text style={styles.paragraph}>
        Go Points is the internal points and rewards system of Tellgo Company. Every 200 points
        equal 1 Kuwaiti Dinar and for every Dinar spent on purchasing packages you earn 5 points.
      </Text>

      <Pressable onPress={() => setExpanded((v) => !v)} style={styles.historyHeader}>
        <Text style={styles.historyHeaderText}>Transaction History</Text>
        <Feather color="#FFF" name={expanded ? 'chevron-up' : 'chevron-down'} size={18}/>
      </Pressable>

      {expanded ? (<View style={styles.historyWrap}>
          {walletTransactions.map((item) => (<View key={item.title} style={styles.historyItem}>
              <View style={[
                    styles.icon,
                    item.type === 'up' ? styles.iconPositive : styles.iconNegative,
                ]}>
                <Feather color="#FFF" name={item.type === 'up' ? 'arrow-up' : 'arrow-down'} size={14}/>
              </View>
              <View style={styles.historyText}>
                <Text style={styles.historyTitle}>{item.title}</Text>
                <Text style={styles.historyDate}>3-3-2024, 24:20:29 PM</Text>
              </View>
              <Text style={styles.historyValue}>{item.points}</Text>
            </View>))}
        </View>) : null}
    </AppShell>);
}
const styles = StyleSheet.create({
    title: {
        color: TellgoColors.text,
        fontSize: 30,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: TellgoSpacing.md,
    },
    summary: {
        backgroundColor: '#EFEAF7',
        borderRadius: TellgoRadius.lg,
        padding: TellgoSpacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: TellgoSpacing.lg,
    },
    avatarWrap: {
        flex: 1.3,
        alignItems: 'center',
    },
    userName: {
        color: TellgoColors.text,
        fontSize: 14,
        fontWeight: '700',
        textAlign: 'center',
    },
    metric: {
        flex: 1,
        alignItems: 'center',
    },
    metricLabel: {
        color: TellgoColors.textMuted,
        fontSize: 14,
    },
    metricValue: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
        marginTop: 4,
    },
    metricDivider: {
        width: 1,
        height: 54,
        backgroundColor: '#CFC7DB',
        marginHorizontal: TellgoSpacing.md,
    },
    heading: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
        marginBottom: TellgoSpacing.sm,
    },
    paragraph: {
        color: TellgoColors.textMuted,
        fontSize: 14,
        lineHeight: 20,
        marginBottom: TellgoSpacing.lg,
    },
    historyHeader: {
        minHeight: 52,
        borderRadius: TellgoRadius.pill,
        backgroundColor: TellgoColors.purple,
        paddingHorizontal: TellgoSpacing.lg,
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    historyHeaderText: {
        color: '#FFF',
        fontSize: 15,
        fontWeight: '700',
    },
    historyWrap: {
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
    icon: {
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconPositive: {
        backgroundColor: TellgoColors.success,
    },
    iconNegative: {
        backgroundColor: TellgoColors.danger,
    },
    historyText: {
        flex: 1,
    },
    historyTitle: {
        color: TellgoColors.text,
        fontSize: 12,
        fontWeight: '600',
    },
    historyDate: {
        color: TellgoColors.textMuted,
        fontSize: 10,
        marginTop: 3,
    },
    historyValue: {
        color: TellgoColors.text,
        fontSize: 11,
        fontWeight: '700',
    },
});
