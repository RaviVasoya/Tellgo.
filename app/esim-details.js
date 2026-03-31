import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, router } from 'expo-router';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { AppShell } from '../components/tellgo/app-shell';
import { TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
export default function EsimDetailsScreen() {
    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
            return;
        }
        router.replace('/(tabs)/data-plans');
    };
    const handleShareEsim = async () => {
        await Share.share({
            message: 'Tellgo eSIM\nCoverage: Egypt\nICCID: 7774827348434920101929\nRemaining data: 2 GB of 2 GB',
        });
    };
    return (<AppShell contentStyle={styles.content}>
      <TellgoHeader showProfile/>

      <View style={styles.pageRow}>
        <Pressable onPress={handleBack} style={styles.backButton}>
          <Ionicons color={TellgoColors.text} name="chevron-back" size={20}/>
        </Pressable>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>Giza Mobile 2GB / 7 Days</Text>
          <View style={styles.statusRow}>
            <View style={styles.statusDot}/>
            <Text style={styles.statusText}>Pending</Text>
          </View>
        </View>
      </View>

      <View style={styles.metaBlock}>
        <Text style={styles.label}>Order ID</Text>
        <Text style={styles.value}>65273784</Text>

        <Text style={styles.label}>ICCID Number</Text>
        <Text style={styles.value}>8501982849499398829382938</Text>

        <Text style={styles.label}>Coverage</Text>
        <Text style={styles.value}>Egypt</Text>
      </View>

      <Text style={styles.sectionTitle}>eSIM Installation</Text>
      <TellgoButton href={{ pathname: '/esim-instructions', params: { mode: 'direct' } }} label="Direct Install eSIM" style={styles.spacedButton}/>
      <TellgoButton href={{ pathname: '/esim-instructions', params: { mode: 'qr' } }} label="Activate by QR Code" style={styles.spacedButton}/>

      <View style={styles.infoCard}>
        <View style={styles.infoTop}>
          <View style={styles.infoText}>
            <View style={styles.nameRow}>
              <Text style={styles.infoName}>Name Abdullah Hamdan</Text>
              <Text style={styles.editText}>Edit</Text>
            </View>
            <Text style={styles.infoLine}>ICCID 7774827348434920101929</Text>
            <Text style={styles.infoLine}>Coverage Egypt</Text>
            <Text style={styles.infoLine}>Data Giza Mobile 2GB / 7 Days</Text>
            <Text style={styles.infoLine}>Mobile No. 00965 9887 3177</Text>
          </View>

          <View style={styles.sideActions}>
            <View style={styles.pendingPill}>
              <View style={styles.pendingDot}/>
              <Text style={styles.pendingText}>Pending</Text>
            </View>
            <Pressable onPress={() => router.push({ pathname: '/esim-instructions', params: { mode: 'direct' } })} style={[styles.sideButton, styles.sideButtonSuccess]}>
              <Text style={styles.sideButtonTextLight}>Activate</Text>
            </Pressable>
            <Pressable onPress={handleShareEsim} style={[styles.sideButton, styles.sideButtonMuted]}>
              <Text style={styles.sideButtonTextLight}>Share eSim</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.remainingRow}>
          <Text style={styles.remainingLabel}>Remaining Internet</Text>
          <Text style={styles.remainingValue}>2 GB of 2GB</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={styles.progressFill}/>
        </View>

        <View style={styles.metricRow}>
          <MetricCard label="Local Calls" value="100 min"/>
          <MetricCard label="International Calls" value="0"/>
          <MetricCard label="Messages" value="500"/>
        </View>
      </View>

      <Text style={styles.detailsHeading}>Details</Text>
      <Link href="/esim-additional" asChild>
        <Pressable>
          <Text style={styles.additionalLink}>Additional Information</Text>
        </Pressable>
      </Link>

      <TellgoButton href="/esim-additional" label="More Details" style={[styles.spacedButton, styles.moreButton]}/>
      <TellgoButton href="/checkout" label="Top Up"/>
    </AppShell>);
}
function MetricCard({ label, value }) {
    return (<View style={styles.metricCard}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>);
}
const styles = StyleSheet.create({
    content: {
        paddingBottom: 120,
    },
    pageRow: {
        flexDirection: 'row',
        gap: TellgoSpacing.sm,
        alignItems: 'flex-start',
        marginBottom: TellgoSpacing.md,
    },
    backButton: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
    },
    titleBlock: {
        flex: 1,
    },
    title: {
        color: TellgoColors.text,
        fontSize: 24,
        fontWeight: '800',
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 6,
    },
    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 3.5,
        backgroundColor: '#E0C12E',
    },
    statusText: {
        color: TellgoColors.textMuted,
        fontSize: 12,
        fontWeight: '600',
    },
    metaBlock: {
        marginBottom: TellgoSpacing.md,
    },
    label: {
        color: TellgoColors.text,
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        marginBottom: 3,
    },
    value: {
        color: TellgoColors.text,
        fontSize: 12,
        marginBottom: 8,
    },
    sectionTitle: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
        marginBottom: TellgoSpacing.sm,
    },
    spacedButton: {
        marginBottom: TellgoSpacing.sm,
    },
    infoCard: {
        marginTop: TellgoSpacing.md,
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
    infoTop: {
        flexDirection: 'row',
        gap: TellgoSpacing.sm,
    },
    infoText: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 6,
    },
    infoName: {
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
    infoLine: {
        color: TellgoColors.text,
        fontSize: 11,
        marginBottom: 4,
    },
    sideActions: {
        width: 96,
        gap: 8,
    },
    pendingPill: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        minHeight: 28,
        borderRadius: TellgoRadius.pill,
        backgroundColor: '#F5F1AD',
    },
    pendingDot: {
        width: 7,
        height: 7,
        borderRadius: 3.5,
        backgroundColor: '#DDBF2E',
    },
    pendingText: {
        color: TellgoColors.text,
        fontSize: 11,
        fontWeight: '700',
    },
    sideButton: {
        minHeight: 28,
        borderRadius: TellgoRadius.pill,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    sideButtonSuccess: {
        backgroundColor: '#3DCE68',
    },
    sideButtonMuted: {
        backgroundColor: '#7E7E7E',
    },
    sideButtonTextLight: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '700',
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
        width: '100%',
        height: '100%',
        borderRadius: 999,
        backgroundColor: TellgoColors.purple,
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
    detailsHeading: {
        color: TellgoColors.text,
        fontSize: 22,
        fontWeight: '800',
        marginTop: TellgoSpacing.lg,
        marginBottom: TellgoSpacing.xs,
    },
    additionalLink: {
        color: TellgoColors.textSoft,
        fontSize: 13,
        textAlign: 'center',
        marginBottom: TellgoSpacing.sm,
    },
    moreButton: {
        backgroundColor: '#7E7E7E',
    },
});
