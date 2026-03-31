import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { notifications } from '../components/tellgo/mock-data';
import { AppShell } from '../components/tellgo/app-shell';
import { TellgoHeader, TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
export default function NotificationScreen() {
    return (<AppShell>
      <TellgoHeader backHref="/(tabs)/home" title="Notification"/>

      <View style={styles.list}>
        {notifications.map((item, index) => (<View key={item.title} style={styles.item}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <View style={styles.banner}>
              <Text style={styles.bannerTitle}>{item.subtitle}</Text>
            </View>
            <TellgoButton href={index === 0 ? '/black-friday' : '/checkout'} label={item.buttonLabel} style={item.darkButton ? styles.darkButton : undefined}/>
          </View>))}

        <View style={styles.textOnlyBlock}>
          <Text style={styles.listText}>Scan your card to earn or redeem points every time you shop.</Text>
          <Text style={styles.listText}>Check our new Items!</Text>
          <Link href="/go-points" asChild>
            <Pressable>
              <Text style={styles.link}>Open GO Points</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </AppShell>);
}
const styles = StyleSheet.create({
    list: {
        gap: TellgoSpacing.lg,
    },
    item: {
        gap: TellgoSpacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: TellgoColors.border,
        paddingBottom: TellgoSpacing.lg,
    },
    itemTitle: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '700',
        lineHeight: 22,
    },
    banner: {
        height: 140,
        borderRadius: TellgoRadius.lg,
        backgroundColor: '#8A98B9',
        padding: TellgoSpacing.lg,
        justifyContent: 'flex-end',
    },
    bannerTitle: {
        color: '#FFFFFF',
        fontSize: 30,
        fontWeight: '800',
    },
    darkButton: {
        backgroundColor: '#5A5A5A',
    },
    textOnlyBlock: {
        gap: TellgoSpacing.md,
    },
    listText: {
        color: TellgoColors.textMuted,
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 22,
    },
    link: {
        color: TellgoColors.purple,
        fontSize: 15,
        fontWeight: '700',
    },
});
