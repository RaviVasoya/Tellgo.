import { StatusBar } from 'expo-status-bar';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthShell } from '../components/tellgo/auth-shell';
import { TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';
export default function WelcomeScreen() {
    return (<AuthShell>
      <StatusBar style="light"/>
      <View style={styles.container}>
        <View style={styles.topActions}>
          <View />
          <View style={styles.languageChip}>
            <Text style={styles.languageText}>EN</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.logo}>
            tell<Text style={styles.logoAccent}>go.</Text>
          </Text>
          <View style={styles.world}/>
          <Text style={styles.title}>Welcome!</Text>
          <Text style={styles.subtitle}>
            Ready to try eSIMs and change the way you stay connected?
          </Text>
        </View>

        <View style={styles.actions}>
          <TellgoButton href="/login" label="LOGIN" style={styles.loginButton} variant="white"/>
          <Link href="/(tabs)/home" asChild>
            <Pressable style={styles.skipRow}>
              <Text style={styles.skipText}>Skip</Text>
              <Text style={styles.skipArrow}>{'>'}</Text>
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
    topActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    languageChip: {
        borderWidth: 1,
        borderColor: TellgoColors.authOutline,
        borderRadius: 14,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    languageText: {
        color: TellgoColors.authText,
        fontWeight: '600',
    },
    hero: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        fontSize: 52,
        fontWeight: '800',
        color: TellgoColors.authText,
        letterSpacing: -1,
        marginBottom: TellgoSpacing.xl,
    },
    logoAccent: {
        color: '#C410FF',
    },
    world: {
        width: '100%',
        height: 140,
        borderRadius: 999,
        marginBottom: TellgoSpacing.xl,
        backgroundColor: 'rgba(255,255,255,0.08)',
    },
    title: {
        fontSize: 38,
        fontWeight: '700',
        color: TellgoColors.authText,
        marginBottom: TellgoSpacing.sm,
    },
    subtitle: {
        color: TellgoColors.authTextMuted,
        fontSize: 17,
        lineHeight: 24,
        textAlign: 'center',
    },
    actions: {
        gap: TellgoSpacing.lg,
    },
    loginButton: {
        alignSelf: 'center',
        width: '74%',
        minHeight: 52,
        maxWidth: 260,
    },
    skipRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: TellgoSpacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: TellgoColors.authOutline,
    },
    skipText: {
        color: TellgoColors.authText,
        fontSize: 16,
    },
    skipArrow: {
        color: TellgoColors.authText,
        fontSize: 22,
        lineHeight: 22,
        fontWeight: '600',
    },
});
