import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Pressable, StyleSheet, Text, TextInput, View, } from 'react-native';
import { router } from 'expo-router';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../../constants/tellgo-theme';
export function TellgoButton({ label, onPress, href, variant = 'primary', style, }) {
    const handlePress = () => {
        onPress?.();
        if (href) {
            router.push(href);
        }
    };
    return (<Pressable onPress={href || onPress ? handlePress : undefined} style={({ pressed }) => [
            styles.button,
            variant === 'primary' && styles.buttonPrimary,
            variant === 'white' && styles.buttonWhite,
            variant === 'outline' && styles.buttonOutline,
            variant === 'muted' && styles.buttonMuted,
            pressed && styles.buttonPressed,
            style,
        ]}>
      <Text style={[
            styles.buttonText,
            variant === 'primary' && styles.buttonTextOnPrimary,
            variant === 'outline' && styles.buttonTextOnOutline,
            variant === 'muted' && styles.buttonTextOnMuted,
        ]}>
        {label}
      </Text>
    </Pressable>);
}
export function TellgoHeader({ title, backHref, showProfile = false }) {
    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
            return;
        }
        if (backHref) {
            router.replace(backHref);
        }
    };
    return (<View style={styles.headerRow}>
      <View style={styles.headerLeft}>
        {backHref ? (<Pressable onPress={handleBack} style={styles.iconButton}>
              <Ionicons color={TellgoColors.text} name="chevron-back" size={20}/>
            </Pressable>) : (<View style={styles.iconButtonPlaceholder}/>)}
        {showProfile && (<>
            <ProfileAvatar size={42}/>
            <View>
              <Text style={styles.smallText}>Hello,</Text>
              <Text style={styles.headerName}>Hamdan!</Text>
            </View>
          </>)}
        {!!title && !showProfile && <Text style={styles.headerTitle}>{title}</Text>}
      </View>

      {showProfile ? (<View style={styles.headerRight}>
          <View style={styles.balancePill}>
            <Text style={styles.balancePillText}>20.00KD</Text>
          </View>
          <Pressable onPress={() => router.push('/notification')} style={styles.iconWrap}>
            <Ionicons color={TellgoColors.purpleDeep} name="notifications-outline" size={20}/>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </Pressable>
        </View>) : (<View style={styles.iconButtonPlaceholder}/>)}
    </View>);
}
export function SegmentedTabs({ options, value, onChange }) {
    return (<View style={styles.tabs}>
      {options.map((option) => {
            const active = option.key === value;
            return (<Pressable key={option.key} onPress={() => onChange(option.key)} style={[styles.tab, active && styles.tabActive]}>
            <Text style={[styles.tabText, active && styles.tabTextActive]}>{option.label}</Text>
          </Pressable>);
        })}
    </View>);
}
export function AppCard({ children, style }) {
    return <View style={[styles.card, style]}>{children}</View>;
}
export function DetailRow({ label, value }) {
    return (<View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>);
}
export function LabeledField({ label, ...props }) {
    return (<View style={styles.fieldWrap}>
      {label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
      <TextInput placeholderTextColor={TellgoColors.textSoft} style={styles.input} {...props}/>
    </View>);
}
export function BottomTabIcon({ icon, label, active, }) {
    return (<View style={styles.tabIconWrap}>
      <MaterialCommunityIcons color={active ? TellgoColors.purple : TellgoColors.textMuted} name={icon} size={20}/>
      <Text style={[styles.tabIconLabel, active && styles.tabIconLabelActive]}>{label}</Text>
    </View>);
}
export function ProfileAvatar({ size = 42, style, initials = 'AH' }) {
    return (<View style={[
            styles.avatarBase,
            {
                width: size,
                height: size,
                borderRadius: size / 2,
            },
            style,
        ]}>
      <Text style={[styles.avatarInitials, { fontSize: Math.max(12, size * 0.32) }]}>{initials}</Text>
      <View style={[
            styles.avatarAccent,
            {
                width: Math.max(10, size * 0.28),
                height: Math.max(10, size * 0.28),
                borderRadius: Math.max(5, size * 0.14),
            },
        ]}/>
    </View>);
}
const styles = StyleSheet.create({
    button: {
        minHeight: 54,
        borderRadius: TellgoRadius.pill,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: TellgoSpacing.lg,
    },
    buttonPrimary: {
        backgroundColor: TellgoColors.purple,
    },
    buttonWhite: {
        backgroundColor: '#FFFFFF',
    },
    buttonOutline: {
        borderWidth: 1,
        borderColor: TellgoColors.authOutline,
        backgroundColor: 'transparent',
    },
    buttonMuted: {
        backgroundColor: TellgoColors.purpleLight,
    },
    buttonPressed: {
        opacity: 0.9,
    },
    buttonText: {
        fontSize: 15,
        fontWeight: '700',
        color: TellgoColors.text,
        textAlign: 'center',
    },
    buttonTextOnPrimary: {
        color: '#FFFFFF',
    },
    buttonTextOnOutline: {
        color: '#FFFFFF',
    },
    buttonTextOnMuted: {
        color: TellgoColors.purpleDeep,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 44,
        marginBottom: TellgoSpacing.md,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
        flex: 1,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
    },
    iconButton: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconButtonPlaceholder: {
        width: 32,
    },
    avatarBase: {
        backgroundColor: '#D8C9F0',
        borderWidth: 1,
        borderColor: 'rgba(122,79,176,0.18)',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    avatarInitials: {
        color: TellgoColors.purpleDeep,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    avatarAccent: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        backgroundColor: TellgoColors.purple,
        opacity: 0.18,
    },
    smallText: {
        fontSize: 12,
        color: TellgoColors.textMuted,
    },
    headerName: {
        fontSize: 22,
        fontWeight: '700',
        color: TellgoColors.text,
        lineHeight: 26,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: TellgoColors.text,
    },
    balancePill: {
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: TellgoRadius.pill,
        backgroundColor: TellgoColors.purpleLight,
    },
    balancePillText: {
        fontSize: 12,
        fontWeight: '700',
        color: TellgoColors.purpleDeep,
    },
    iconWrap: {
        width: 28,
        height: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badge: {
        position: 'absolute',
        right: -5,
        top: -4,
        minWidth: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: TellgoColors.danger,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 3,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    tabs: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: TellgoColors.border,
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 10,
    },
    tabActive: {
        borderBottomWidth: 3,
        borderBottomColor: TellgoColors.purple,
    },
    tabText: {
        fontSize: 13,
        color: TellgoColors.textMuted,
        fontWeight: '500',
    },
    tabTextActive: {
        color: TellgoColors.text,
        fontWeight: '700',
    },
    card: {
        backgroundColor: TellgoColors.card,
        borderRadius: TellgoRadius.lg,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        padding: TellgoSpacing.md,
        shadowColor: TellgoColors.shadow,
        shadowOpacity: 1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
    },
    detailRow: {
        marginBottom: TellgoSpacing.sm,
    },
    detailLabel: {
        fontSize: 11,
        color: TellgoColors.textSoft,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    detailValue: {
        marginTop: 4,
        fontSize: 13,
        color: TellgoColors.text,
        fontWeight: '500',
        lineHeight: 18,
    },
    fieldWrap: {
        marginBottom: TellgoSpacing.sm,
    },
    fieldLabel: {
        marginBottom: 6,
        fontSize: 12,
        color: TellgoColors.textMuted,
        fontWeight: '600',
    },
    input: {
        minHeight: 48,
        borderRadius: TellgoRadius.md,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: TellgoSpacing.md,
        color: TellgoColors.text,
        fontSize: 14,
    },
    tabIconWrap: {
        alignItems: 'center',
        gap: 4,
    },
    tabIconLabel: {
        fontSize: 11,
        color: TellgoColors.textMuted,
        fontWeight: '500',
    },
    tabIconLabelActive: {
        color: TellgoColors.purple,
        fontWeight: '700',
    },
});
