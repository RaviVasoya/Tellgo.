import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { AppShell } from './app-shell';
import { TellgoHeader } from './ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../../constants/tellgo-theme';
const esimCards = [
    {
        status: 'Pending',
        remaining: '2 GB of 2GB',
        local: '100 min',
        international: '0',
        messages: '500',
        primaryLabel: 'Activate',
        primaryHref: '/esim-details',
        primaryVariant: 'success',
        secondaryLabel: 'Share eSim',
        secondaryAction: 'share',
        secondaryVariant: 'neutral',
    },
    {
        status: 'Active',
        remaining: '1.90 GB of 2GB',
        local: '89 min',
        international: '40 min',
        messages: '379',
        primaryLabel: 'Activate',
        primaryHref: '/esim-details',
        primaryVariant: 'neutral',
        secondaryLabel: 'Top Up',
        secondaryHref: '/checkout',
        secondaryVariant: 'purple',
    },
    {
        status: 'Expired',
        remaining: '0.0 GB of 2GB',
        local: '0',
        international: '0',
        messages: '0',
        primaryLabel: 'Activate',
        primaryHref: '/esim-details',
        primaryVariant: 'neutral',
        secondaryLabel: 'Top Up',
        secondaryHref: '/checkout',
        secondaryVariant: 'purple',
    },
];
export function TellgoEsimsScreen({ backHref }) {
    const handleShareEsim = async () => {
        await Share.share({
            message: 'Tellgo eSIM\nCoverage: Egypt\nICCID: 7774827348434920101929\nRemaining data: 2 GB of 2 GB',
        });
    };
    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
            return;
        }
        if (backHref) {
            router.replace(backHref);
        }
    };
    return (<AppShell contentStyle={styles.content}>
      <TellgoHeader showProfile/>

      <View style={styles.pageRow}>
        {backHref ? (<Pressable onPress={handleBack} style={styles.backButton}>
              <Ionicons color={TellgoColors.text} name="chevron-back" size={20}/>
            </Pressable>) : (<View style={styles.backSpacer}/>)}
        <Text style={styles.pageTitle}>Your eSIMs</Text>
        <View style={styles.backSpacer}/>
      </View>

      <View style={styles.list}>
        {esimCards.map((card, index) => (<View key={`${card.status}-${index}`} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.cardMeta}>
                <View style={styles.nameRow}>
                  <Text style={styles.nameText}>Name Abdullah Hamdan</Text>
                  <Text style={styles.editText}>Edit</Text>
                </View>
                <Text style={styles.metaLine}>ICCID 7774827348434920101929</Text>
                <Text style={styles.metaLine}>Coverage Egypt</Text>
                <Text style={styles.metaLine}>Data Giza Mobile 2GB / 7 Days</Text>
                <Text style={styles.metaLine}>Mobile No. 00965 9887 3177</Text>
              </View>

              <View style={styles.cardActions}>
                <View style={styles.statusRow}>
                  <View style={[
                styles.statusDot,
                card.status === 'Pending' && styles.statusPending,
                card.status === 'Active' && styles.statusActive,
                card.status === 'Expired' && styles.statusExpired,
            ]}/>
                  <Text style={styles.statusLabel}>{card.status}</Text>
                </View>

                <SmallActionButton href={card.primaryHref} label={card.primaryLabel} variant={card.primaryVariant}/>
                <SmallActionButton href={card.secondaryHref} label={card.secondaryLabel} onPress={card.secondaryAction === 'share' ? handleShareEsim : undefined} variant={card.secondaryVariant}/>
              </View>
            </View>

            <View style={styles.remainingRow}>
              <Text style={styles.remainingLabel}>Remaining Internet</Text>
              <Text style={styles.remainingValue}>{card.remaining}</Text>
            </View>

            <View style={styles.progressTrack}>
              <View style={[
                styles.progressFill,
                card.status === 'Pending' && { width: '100%' },
                card.status === 'Active' && { width: '78%' },
                card.status === 'Expired' && { width: '12%' },
            ]}/>
            </View>

            <View style={styles.metricRow}>
              <MetricCard label="Local Calls" value={card.local}/>
              <MetricCard label="International Calls" value={card.international}/>
              <MetricCard label="Messages" value={card.messages}/>
            </View>
          </View>))}
      </View>
    </AppShell>);
}
function MetricCard({ label, value }) {
    return (<View style={styles.metricCard}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>);
}
function SmallActionButton({ label, href, onPress, variant, }) {
    const handlePress = () => {
        onPress?.();
        if (href) {
            router.push(href);
        }
    };
    return (<Pressable onPress={href || onPress ? handlePress : undefined} style={[
            styles.actionPill,
            variant === 'success' && styles.actionPillSuccess,
            variant === 'neutral' && styles.actionPillNeutral,
            variant === 'purple' && styles.actionPillPurple,
        ]}>
      <Text style={[
            styles.actionPillText,
            variant === 'success' && styles.actionPillTextLight,
            variant === 'purple' && styles.actionPillTextLight,
        ]}>
        {label}
      </Text>
    </Pressable>);
}
const styles = StyleSheet.create({
    content: {
        paddingBottom: 120,
    },
    pageRow: {
        marginTop: 4,
        marginBottom: TellgoSpacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backButton: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    backSpacer: {
        width: 32,
    },
    pageTitle: {
        flex: 1,
        color: TellgoColors.text,
        fontSize: 24,
        fontWeight: '800',
        textAlign: 'center',
    },
    list: {
        gap: TellgoSpacing.md,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        padding: TellgoSpacing.md,
        shadowColor: TellgoColors.shadow,
        shadowOpacity: 1,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 5 },
        elevation: 4,
    },
    cardTop: {
        flexDirection: 'row',
        gap: TellgoSpacing.sm,
    },
    cardMeta: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 6,
    },
    nameText: {
        color: TellgoColors.text,
        fontSize: 12,
        fontWeight: '700',
    },
    editText: {
        color: TellgoColors.textSoft,
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    metaLine: {
        color: TellgoColors.text,
        fontSize: 11,
        marginBottom: 4,
    },
    cardActions: {
        width: 92,
        alignItems: 'stretch',
        gap: 8,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 6,
        marginBottom: 2,
    },
    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 3.5,
    },
    statusPending: {
        backgroundColor: '#E0C12E',
    },
    statusActive: {
        backgroundColor: TellgoColors.success,
    },
    statusExpired: {
        backgroundColor: TellgoColors.danger,
    },
    statusLabel: {
        color: TellgoColors.textMuted,
        fontSize: 11,
        fontWeight: '600',
    },
    actionPill: {
        minHeight: 28,
        borderRadius: TellgoRadius.pill,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    actionPillSuccess: {
        backgroundColor: '#3DCE68',
    },
    actionPillNeutral: {
        backgroundColor: '#7E7E7E',
    },
    actionPillPurple: {
        backgroundColor: TellgoColors.purple,
    },
    actionPillText: {
        color: TellgoColors.text,
        fontSize: 11,
        fontWeight: '700',
        textAlign: 'center',
    },
    actionPillTextLight: {
        color: '#FFFFFF',
    },
    remainingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: TellgoSpacing.sm,
    },
    remainingLabel: {
        color: TellgoColors.text,
        fontSize: 14,
        fontWeight: '700',
    },
    remainingValue: {
        color: TellgoColors.text,
        fontSize: 14,
        fontWeight: '800',
    },
    progressTrack: {
        height: 4,
        borderRadius: 999,
        backgroundColor: TellgoColors.border,
        marginTop: 8,
        marginBottom: TellgoSpacing.sm,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: TellgoColors.purple,
        borderRadius: 999,
    },
    metricRow: {
        flexDirection: 'row',
        gap: TellgoSpacing.sm,
    },
    metricCard: {
        flex: 1,
        backgroundColor: TellgoColors.purpleDeep,
        borderRadius: TellgoRadius.md,
        paddingVertical: 10,
        paddingHorizontal: 8,
        alignItems: 'center',
    },
    metricLabel: {
        color: 'rgba(255,255,255,0.72)',
        fontSize: 10,
        textAlign: 'center',
    },
    metricValue: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '800',
        marginTop: 5,
    },
});
