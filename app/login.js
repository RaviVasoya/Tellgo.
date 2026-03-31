import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StatusBar } from 'expo-status-bar';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthShell } from '../components/tellgo/auth-shell';
import { LabeledField, TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';
function SocialButton({ icon, label, backgroundColor, }) {
    return (<Pressable style={[styles.socialButton, { backgroundColor }]}>
      <FontAwesome color="#FFFFFF" name={icon} size={20}/>
      <Text style={styles.socialButtonText}>{label}</Text>
    </Pressable>);
}
export default function LoginScreen() {
    return (<AuthShell>
      <StatusBar style="light"/>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Link href="/welcome" asChild>
            <Pressable style={styles.topIcon}>
              <MaterialCommunityIcons color="#FFF" name="chevron-left" size={24}/>
            </Pressable>
          </Link>
          <Text style={styles.title}>Login</Text>
          <View style={styles.topActions}>
            <Pressable style={styles.helpButton}>
              <Text style={styles.helpText}>?</Text>
            </Pressable>
            <View style={styles.languageChip}>
              <Text style={styles.languageText}>EN</Text>
            </View>
          </View>
        </View>

        <View style={styles.stack}>
          <SocialButton backgroundColor="#000000" icon="apple" label="Continue with Apple"/>
          <SocialButton backgroundColor="#F34B36" icon="google" label="Continue with Google"/>
          <SocialButton backgroundColor="#2D8CFF" icon="facebook" label="Continue with Facebook"/>
          <SocialButton backgroundColor="#14B34B" icon="whatsapp" label="Continue with WhatsApp"/>
        </View>

        <View style={styles.orRow}>
          <View style={styles.line}/>
          <Text style={styles.orText}>OR</Text>
          <View style={styles.line}/>
        </View>

        <LabeledField autoCapitalize="none" keyboardType="email-address" label="EMAIL ADDRESS" placeholder=""/>

        <TellgoButton href="/enable-notifications" label="CONTINUE" variant="white"/>

        <Text style={styles.helperText}>Don&apos;t remember your email?</Text>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don&apos;t have an account?</Text>
          <Link href="/register" asChild>
            <Pressable>
              <Text style={styles.signupLink}>SIGN UP</Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.bottomLine}/>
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
        marginBottom: TellgoSpacing.xxl,
    },
    topIcon: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: TellgoColors.authText,
        fontSize: 34,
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
        fontSize: 14,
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
        fontWeight: '600',
        fontSize: 12,
    },
    stack: {
        gap: TellgoSpacing.sm,
    },
    socialButton: {
        minHeight: 54,
        borderRadius: 999,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: TellgoSpacing.sm,
    },
    socialButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 15,
    },
    orRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: TellgoSpacing.xl,
        gap: TellgoSpacing.sm,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: TellgoColors.authOutline,
    },
    orText: {
        color: TellgoColors.authTextMuted,
        fontSize: 14,
    },
    helperText: {
        marginTop: TellgoSpacing.md,
        textAlign: 'center',
        color: TellgoColors.authTextMuted,
        fontSize: 13,
    },
    signupRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: TellgoSpacing.xs,
        marginTop: TellgoSpacing.xxl,
    },
    signupText: {
        color: TellgoColors.authText,
        fontSize: 17,
    },
    signupLink: {
        color: TellgoColors.authText,
        fontSize: 17,
        fontWeight: '800',
    },
    bottomLine: {
        marginTop: TellgoSpacing.lg,
        height: 1,
        backgroundColor: TellgoColors.authOutline,
    },
});
