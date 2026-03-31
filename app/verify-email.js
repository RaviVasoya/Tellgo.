import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StatusBar } from 'expo-status-bar';
import { Link } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthShell } from '../components/tellgo/auth-shell';
import { TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';
export default function VerifyEmailScreen() {
    return (<AuthShell>
      <StatusBar style="light"/>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Link href="/register" asChild>
            <Pressable style={styles.topIcon}>
              <MaterialCommunityIcons color="#FFF" name="chevron-left" size={24}/>
            </Pressable>
          </Link>
          <Text style={styles.title}>Register</Text>
          <View style={styles.topActions}>
            <Pressable style={styles.helpButton}>
              <Text style={styles.helpText}>?</Text>
            </Pressable>
            <View style={styles.languageChip}>
              <Text style={styles.languageText}>EN</Text>
            </View>
          </View>
        </View>

        <View style={styles.centerWrap}>
          <Text style={styles.heading}>Verify your Email</Text>
          <Text style={styles.subheading}>We sent a code to abdullah.jamal.h96@gmail.com.</Text>

          <View style={styles.codeRow}>
            <Text style={styles.codeDigit}>2</Text>
            <Text style={styles.codeDigit}>8</Text>
            <View style={styles.codeDot}/>
            <View style={styles.codeDot}/>
          </View>

          <Pressable onPress={() => Alert.alert('Code sent', 'A new verification code was sent to your email.')}>
            <Text style={styles.resend}>Send me a new code</Text>
          </Pressable>
        </View>

        <TellgoButton href="/enable-notifications" label="Verify Email" style={styles.registerButton} variant="white"/>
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
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    topIcon: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: TellgoColors.authText,
        fontSize: 32,
        fontWeight: '700',
    },
    topActions: {
        alignItems: 'center',
        gap: 10,
    },
    helpButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: TellgoColors.authOutline,
        alignItems: 'center',
        justifyContent: 'center',
    },
    helpText: {
        color: TellgoColors.authText,
        fontWeight: '700',
    },
    languageChip: {
        borderWidth: 1,
        borderColor: TellgoColors.authOutline,
        borderRadius: 14,
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    languageText: {
        color: TellgoColors.authText,
        fontSize: 12,
        fontWeight: '600',
    },
    centerWrap: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    heading: {
        color: TellgoColors.authText,
        fontSize: 30,
        fontWeight: '700',
        marginBottom: TellgoSpacing.sm,
    },
    subheading: {
        color: TellgoColors.authTextMuted,
        fontSize: 17,
        marginBottom: TellgoSpacing.xxl,
    },
    codeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.lg,
        marginBottom: TellgoSpacing.xxl,
    },
    codeDigit: {
        color: TellgoColors.authText,
        fontSize: 50,
        fontWeight: '300',
    },
    codeDot: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.85)',
    },
    resend: {
        color: TellgoColors.authTextMuted,
        fontSize: 16,
    },
    registerButton: {
        alignSelf: 'center',
        width: '76%',
        minHeight: 52,
        maxWidth: 270,
    },
});
