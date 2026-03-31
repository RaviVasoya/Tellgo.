import { Link } from 'expo-router';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { AppShell } from '../components/tellgo/app-shell';
import { LabeledField, ProfileAvatar, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
export default function AccountInformationScreen() {
    return (<AppShell>
      <TellgoHeader backHref="/(tabs)/account" showProfile/>

      <Text style={styles.title}>Account Information</Text>

      <View style={styles.avatarWrap}>
        <View style={styles.avatarCircle}>
          <ProfileAvatar size={106}/>
        </View>
        <Text style={styles.addPhoto}>Add your Photo</Text>
      </View>

      <LabeledField placeholder="Abdullah"/>
      <LabeledField placeholder="Hamdan"/>
      <LabeledField placeholder="abdullah.jamal.h96@gmail.com"/>
      <LabeledField placeholder="98873177"/>
      <LabeledField placeholder="***************" secureTextEntry/>

      <View style={styles.switchRow}>
        <Switch thumbColor="#FFF" trackColor={{ false: '#CFC7DB', true: TellgoColors.success }} value/>
        <Text style={styles.switchLabel}>I&apos;d like to receive promotional emails.</Text>
      </View>

      <TellgoButton label="Save Changes"/>

      <View style={styles.separator}/>

      <Text style={styles.deleteHeading}>Delete Account</Text>
      <Text style={styles.deleteBody}>
        You can delete your account permanently. This process can take a while and cannot be undone
        after completion.
      </Text>

      <Link href="/login" asChild>
        <Pressable style={styles.deleteButton}>
          <Text style={styles.deleteButtonText}>DELETE ACCOUNT</Text>
        </Pressable>
      </Link>
    </AppShell>);
}
const styles = StyleSheet.create({
    title: {
        color: TellgoColors.text,
        fontSize: 28,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: TellgoSpacing.md,
    },
    avatarWrap: {
        alignItems: 'center',
        marginBottom: TellgoSpacing.md,
    },
    avatarCircle: {
        width: 124,
        height: 124,
        borderRadius: 62,
        borderWidth: 1.5,
        borderColor: TellgoColors.purple,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: TellgoSpacing.sm,
    },
    addPhoto: {
        color: TellgoColors.purple,
        fontSize: 18,
        fontWeight: '700',
    },
    switchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
        marginVertical: TellgoSpacing.md,
    },
    switchLabel: {
        flex: 1,
        color: TellgoColors.text,
        fontSize: 14,
    },
    separator: {
        height: 1,
        backgroundColor: TellgoColors.border,
        marginVertical: TellgoSpacing.xl,
    },
    deleteHeading: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
        marginBottom: TellgoSpacing.sm,
    },
    deleteBody: {
        color: TellgoColors.textMuted,
        fontSize: 13,
        lineHeight: 18,
        marginBottom: TellgoSpacing.md,
    },
    deleteButton: {
        minHeight: 52,
        borderRadius: TellgoRadius.pill,
        borderWidth: 1.5,
        borderColor: TellgoColors.danger,
        alignItems: 'center',
        justifyContent: 'center',
    },
    deleteButtonText: {
        color: TellgoColors.danger,
        fontSize: 15,
        fontWeight: '700',
    },
});
