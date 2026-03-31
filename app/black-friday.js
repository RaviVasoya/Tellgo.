import { AppShell } from '../components/tellgo/app-shell';
import { TellgoHeader, TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
import { StyleSheet, Text, View } from 'react-native';
export default function BlackFridayScreen() {
    return (<AppShell>
      <TellgoHeader backHref="/notification" title="Black Friday"/>

      <Text style={styles.heading}>Your near to our branch! go and get 20% off now!!</Text>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>LONDON</Text>
        <Text style={styles.bannerSubtitle}>Prepaid eSIM</Text>
      </View>

      <Text style={styles.sectionTitle}>Black friday offer!</Text>
      <Text style={styles.body}>
        20% Discount on all accessories, use code bellow and get the discount
      </Text>

      <View style={styles.codeBox}>
        <Text style={styles.codeText}>Rom20</Text>
      </View>

      <Text style={styles.expire}>Expired in 20 Apr 2024</Text>

      <View style={styles.buttonWrap}>
        <TellgoButton href="/checkout" label="Buy Now"/>
      </View>
    </AppShell>);
}
const styles = StyleSheet.create({
    heading: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '700',
        lineHeight: 26,
        marginBottom: TellgoSpacing.md,
    },
    banner: {
        height: 138,
        borderRadius: TellgoRadius.lg,
        backgroundColor: '#8797B9',
        padding: TellgoSpacing.lg,
        justifyContent: 'center',
        marginBottom: TellgoSpacing.lg,
    },
    bannerTitle: {
        color: '#FFF',
        fontSize: 42,
        fontWeight: '800',
    },
    bannerSubtitle: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: '600',
    },
    sectionTitle: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
        marginBottom: TellgoSpacing.sm,
    },
    body: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 23,
        marginBottom: TellgoSpacing.lg,
    },
    codeBox: {
        minHeight: 54,
        borderRadius: TellgoRadius.md,
        borderWidth: 1,
        borderColor: '#C8B1E4',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: TellgoSpacing.md,
    },
    codeText: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '700',
    },
    expire: {
        color: TellgoColors.danger,
        fontSize: 16,
        fontWeight: '700',
    },
    buttonWrap: {
        marginTop: TellgoSpacing.xl,
    },
});
