import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { accountMenu } from '../../components/tellgo/mock-data';
import { ProfileAvatar } from '../../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../../constants/tellgo-theme';
export default function AccountTabScreen() {
    return (<SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.profileRow}>
          <ProfileAvatar size={76}/>
          <View style={styles.profileContent}>
            <Text style={styles.greeting}>Hello,</Text>
            <Text style={styles.name}>Hamdan!</Text>
            <View style={styles.walletPill}>
              <Text style={styles.walletPillText}>Wallet KD 1667.00</Text>
            </View>
          </View>
        </View>

        <Text style={styles.heading}>My Account</Text>

        <View style={styles.menu}>
          {accountMenu.map((item) => (<Pressable key={`${item.label}-${item.value}`} onPress={() => router.push(item.route)} style={styles.menuRow}>
                <View style={styles.menuLeft}>
                  <View style={styles.menuIcon}>
                    <Ionicons color={TellgoColors.textMuted} name="ellipse-outline" size={18}/>
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                </View>
                {item.value ? <Text style={styles.menuValue}>{item.value}</Text> : null}
                <Ionicons color={TellgoColors.textMuted} name="chevron-forward" size={18}/>
              </Pressable>))}
        </View>

        <Pressable onPress={() => router.replace('/login')} style={styles.signOutRow}>
          <Ionicons color={TellgoColors.danger} name="log-out-outline" size={20}/>
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>);
}
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: TellgoColors.background,
    },
    container: {
        flex: 1,
        backgroundColor: TellgoColors.background,
    },
    content: {
        paddingHorizontal: TellgoSpacing.lg,
        paddingTop: TellgoSpacing.lg,
        paddingBottom: TellgoSpacing.xxl,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.md,
        marginBottom: TellgoSpacing.lg,
    },
    profileContent: {
        flex: 1,
    },
    greeting: {
        color: TellgoColors.textMuted,
        fontSize: 16,
    },
    name: {
        color: TellgoColors.text,
        fontSize: 34,
        fontWeight: '800',
        lineHeight: 38,
    },
    walletPill: {
        marginTop: TellgoSpacing.sm,
        alignSelf: 'flex-start',
        backgroundColor: TellgoColors.purple,
        borderRadius: TellgoRadius.pill,
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    walletPillText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
    },
    heading: {
        color: TellgoColors.text,
        fontSize: 36,
        fontWeight: '800',
        marginBottom: TellgoSpacing.md,
    },
    menu: {
        gap: TellgoSpacing.sm,
    },
    menuRow: {
        minHeight: 64,
        backgroundColor: '#FFF',
        borderRadius: TellgoRadius.lg,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        paddingHorizontal: TellgoSpacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
        shadowColor: TellgoColors.shadow,
        shadowOpacity: 1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
        flex: 1,
    },
    menuIcon: {
        width: 28,
        height: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuLabel: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '600',
    },
    menuValue: {
        color: TellgoColors.purple,
        fontSize: 18,
        fontWeight: '800',
    },
    signOutRow: {
        marginTop: TellgoSpacing.xl,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: TellgoSpacing.sm,
    },
    signOutText: {
        color: TellgoColors.danger,
        fontSize: 18,
        fontWeight: '700',
    },
});
