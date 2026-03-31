import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StatusBar } from 'expo-status-bar';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthShell } from '../components/tellgo/auth-shell';
import { LabeledField, TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';
export default function RegisterScreen() {
    return (<AuthShell>
      <StatusBar style="light"/>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Link href="/login" asChild>
            <Pressable style={styles.topIcon}>
              <MaterialCommunityIcons color="#FFF" name="chevron-left" size={24}/>
            </Pressable>
          </Link>
          <Text style={styles.title}>Registar</Text>
          <View style={styles.topActions}>
            <Pressable style={styles.helpButton}>
              <Text style={styles.helpText}>?</Text>
            </Pressable>
            <View style={styles.languageChip}>
              <Text style={styles.languageText}>EN</Text>
            </View>
          </View>
        </View>

        <View style={styles.avatarWrap}>
          <View style={styles.avatarOuter}>
            <View style={styles.avatarInner}/>
          </View>
          <Text style={styles.addPhoto}>Add your Photo</Text>
        </View>

        <LabeledField placeholder="First Name*"/>
        <LabeledField placeholder="Last Name*"/>
        <LabeledField keyboardType="email-address" placeholder="Email Address*"/>

        <View style={styles.row}>
          <View style={styles.countryField}>
            <LabeledField placeholder="Select"/>
          </View>
          <View style={styles.mobileField}>
            <LabeledField keyboardType="phone-pad" placeholder="Mobile Number*"/>
          </View>
        </View>

        <LabeledField placeholder="Password*" secureTextEntry/>
        <View style={styles.passwordHints}>
          <Text style={styles.passwordHint}>*8+ characters</Text>
          <Text style={styles.passwordHint}>*1 uppercase</Text>
          <Text style={styles.passwordHint}>*1 symbols</Text>
          <Text style={styles.passwordHint}>*1 number</Text>
        </View>

        <LabeledField placeholder="Re-Type Password*" secureTextEntry/>

        <View style={styles.submitWrap}>
          <TellgoButton href="/verify-email" label="Register" style={styles.registerButton} variant="white"/>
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
    avatarWrap: {
        alignItems: 'center',
        marginVertical: TellgoSpacing.lg,
    },
    avatarOuter: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: TellgoSpacing.sm,
    },
    avatarInner: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: TellgoColors.purple,
    },
    addPhoto: {
        color: TellgoColors.authText,
        fontSize: 20,
        fontWeight: '600',
    },
    row: {
        flexDirection: 'row',
        gap: TellgoSpacing.sm,
    },
    countryField: {
        width: 84,
    },
    mobileField: {
        flex: 1,
    },
    passwordHints: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: -6,
        marginBottom: 10,
        rowGap: 4,
    },
    passwordHint: {
        color: TellgoColors.authTextMuted,
        fontSize: 11,
        width: '48%',
    },
    submitWrap: {
        marginTop: TellgoSpacing.lg,
    },
    registerButton: {
        alignSelf: 'center',
        width: '76%',
        minHeight: 52,
        maxWidth: 270,
    },
});
