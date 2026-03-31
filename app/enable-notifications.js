import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StatusBar } from 'expo-status-bar';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthShell } from '../components/tellgo/auth-shell';
import { TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
export default function EnableNotificationsScreen() {
    return (<AuthShell>
      <StatusBar style="light"/>
      <View style={styles.container}>
        <Link href="/login" asChild>
          <Pressable style={styles.topIcon}>
            <MaterialCommunityIcons color="#FFF" name="chevron-left" size={24}/>
          </Pressable>
        </Link>

        <View style={styles.content}>
          <View style={styles.phoneMock}>
            <Text style={styles.phoneLabel}>Notification</Text>
            <View style={styles.phoneClose}>
              <Text style={styles.phoneCloseText}>{'×'}</Text>
            </View>
            <View style={styles.notificationCard}>
              <View style={styles.notificationIcon}>
                <Text style={styles.notificationIconText}>tg</Text>
              </View>
              <View style={styles.notificationText}>
                <Text style={styles.notificationTitle}>tellgo</Text>
                <Text style={styles.notificationBody}>You have less than 50MB</Text>
                <Text style={styles.notificationBodyFaded}>40% discount only for 1hr</Text>
              </View>
              <Text style={styles.notificationTime}>12 min ago</Text>
            </View>
            <View style={styles.shadowCard}/>
            <View style={styles.shadowCardSmall}/>
          </View>

          <Text style={styles.heading}>Turn on Notification</Text>
          <Text style={styles.subheading}>
            Don&apos;t miss important messages like data usage details, account activity, offers and
            more
          </Text>
          <Text style={styles.note}>You can disable this at any time</Text>
        </View>

        <View style={styles.actions}>
          <TellgoButton href="/(tabs)/home" label="Enable Notification" style={styles.enableButton} variant="white"/>
          <Link href="/(tabs)/home" asChild>
            <Pressable>
              <Text style={styles.skip}>Not now</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </AuthShell>);
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: TellgoSpacing.xl,
        paddingTop: TellgoSpacing.md,
        paddingBottom: TellgoSpacing.xl,
    },
    topIcon: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    phoneMock: {
        width: '92%',
        height: 310,
        borderRadius: TellgoRadius.xl,
        borderWidth: 1,
        borderColor: TellgoColors.authOutline,
        marginBottom: TellgoSpacing.xxl,
        padding: TellgoSpacing.md,
        overflow: 'visible',
    },
    phoneLabel: {
        color: TellgoColors.authTextMuted,
        fontSize: 16,
        marginTop: TellgoSpacing.xl,
    },
    phoneClose: {
        position: 'absolute',
        right: -10,
        top: 110,
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    phoneCloseText: {
        color: TellgoColors.text,
        fontSize: 16,
        lineHeight: 16,
        fontWeight: '600',
    },
    notificationCard: {
        marginTop: 46,
        backgroundColor: '#DDE8EC',
        borderRadius: 18,
        padding: TellgoSpacing.md,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: TellgoSpacing.sm,
    },
    notificationIcon: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: TellgoColors.authMid,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notificationIconText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '700',
    },
    notificationText: {
        flex: 1,
    },
    notificationTitle: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 6,
    },
    notificationBody: {
        color: TellgoColors.text,
        fontSize: 15,
        fontWeight: '600',
    },
    notificationBodyFaded: {
        color: TellgoColors.textSoft,
        fontSize: 14,
    },
    notificationTime: {
        color: TellgoColors.textSoft,
        fontSize: 11,
    },
    shadowCard: {
        width: '86%',
        height: 16,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.3)',
        alignSelf: 'center',
        marginTop: -2,
    },
    shadowCardSmall: {
        width: '72%',
        height: 12,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'center',
        marginTop: -2,
    },
    heading: {
        color: TellgoColors.authText,
        fontSize: 34,
        fontWeight: '700',
        textAlign: 'center',
    },
    subheading: {
        marginTop: TellgoSpacing.md,
        color: TellgoColors.authTextMuted,
        fontSize: 18,
        lineHeight: 24,
        textAlign: 'center',
    },
    note: {
        marginTop: TellgoSpacing.lg,
        color: TellgoColors.authTextMuted,
        fontSize: 16,
    },
    actions: {
        gap: TellgoSpacing.md,
    },
    enableButton: {
        alignSelf: 'center',
        width: '76%',
        minHeight: 52,
        maxWidth: 270,
    },
    skip: {
        color: TellgoColors.authTextMuted,
        fontSize: 14,
        textAlign: 'center',
        textDecorationLine: 'underline',
    },
});
