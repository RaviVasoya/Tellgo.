import { Link, router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getOrderTotal, getReorderParams, formatKwd, primaryOrder } from '../components/tellgo/order-data';
import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoSpacing } from '../constants/tellgo-theme';

const orders = [
    { ...primaryOrder, status: 'Complete', statusColor: TellgoColors.success },
    { ...primaryOrder, id: '2048348343945', status: 'Refund', statusColor: TellgoColors.danger },
];
export default function OrdersScreen() {
    return (<AppShell>
      <TellgoHeader backHref="/(tabs)/account" title="My Orders"/>

      <View style={styles.list}>
        {orders.map((order) => (<AppCard key={order.id} style={styles.card}>
            <View style={styles.topRow}>
              <Text style={styles.date}>Delivered Mar 01 - 11:40 PM</Text>
              <View style={styles.statusRow}>
                <View style={[styles.statusDot, { backgroundColor: order.statusColor }]}/>
                <Text style={styles.statusText}>{order.status}</Text>
              </View>
            </View>

            <View style={styles.productRow}>
              <View style={styles.thumbnail}/>
              <View style={styles.productText}>
                <Text style={styles.productTitle}>{order.title}</Text>
                <Text style={styles.productSubtext}>Order ID: {order.id}</Text>
              </View>
              <Pressable onPress={() => router.push({ pathname: '/checkout', params: getReorderParams(order) })} style={styles.outlineButton}>
                <Text style={styles.outlineButtonText}>Order again</Text>
              </Pressable>
            </View>

            <Text style={styles.price}>Total Price: {formatKwd(getOrderTotal(order))}</Text>

            <Link href="/order-details" asChild>
              <Pressable>
                <Text style={styles.details}>View Details</Text>
              </Pressable>
            </Link>

            <View style={styles.rateBar}>
              <Text style={styles.rateLabel}>Rate</Text>
              <Text style={styles.rateStars}>★ ★ ★ ☆ ☆</Text>
            </View>
          </AppCard>))}
      </View>
    </AppShell>);
}
const styles = StyleSheet.create({
    list: {
        gap: TellgoSpacing.md,
    },
    card: {
        gap: TellgoSpacing.sm,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    date: {
        color: TellgoColors.textMuted,
        fontSize: 13,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    statusText: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '700',
    },
    productRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
    },
    thumbnail: {
        width: 58,
        height: 58,
        borderRadius: 12,
        backgroundColor: '#E1D1A5',
    },
    productText: {
        flex: 1,
    },
    productTitle: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '800',
    },
    productSubtext: {
        color: TellgoColors.textMuted,
        fontSize: 13,
        marginTop: 3,
    },
    outlineButton: {
        minHeight: 42,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: TellgoColors.textSoft,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    outlineButtonText: {
        color: TellgoColors.text,
        fontSize: 14,
        fontWeight: '700',
    },
    price: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '700',
    },
    details: {
        color: TellgoColors.text,
        fontSize: 14,
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
    rateBar: {
        backgroundColor: TellgoColors.purple,
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: TellgoSpacing.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    rateLabel: {
        color: '#FFF',
        fontWeight: '700',
    },
    rateStars: {
        color: '#F8E94A',
        fontSize: 16,
        letterSpacing: 1,
    },
});
