import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CountryFlag } from '../../components/tellgo/country-flag';
import { countries } from '../../components/tellgo/mock-data';
import { ProfileAvatar } from '../../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../../constants/tellgo-theme';
const categoryTabs = ['Popular', 'Local', 'Regional', 'tellgo+'];
export default function HomeTabScreen() {
    const [activeTab, setActiveTab] = useState('Popular');
    return (<SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[TellgoColors.authStart, TellgoColors.authMid]} start={{ x: 0.1, y: 0 }} end={{ x: 0.9, y: 1 }} style={styles.hero}>
          <View style={styles.heroGlow}/>
          <Text style={styles.heroLineOne}>Travel Smart,</Text>
          <Text style={styles.heroLineTwo}>Stay Connected.</Text>

          <View style={styles.searchBox}>
            <Ionicons color={TellgoColors.textSoft} name="search" size={16}/>
            <TextInput placeholder="Search data packs for 200+ countries and regions" placeholderTextColor={TellgoColors.textSoft} style={styles.searchInput}/>
          </View>
        </LinearGradient>

        <View style={styles.profileCard}>
          <ProfileAvatar size={42}/>
          <View style={styles.profileText}>
            <Text style={styles.greeting}>Hello,</Text>
            <Text style={styles.name}>Hamdan!</Text>
          </View>
          <View style={styles.balancePill}>
            <Text style={styles.balanceText}>20.00KD</Text>
          </View>
          <Pressable onPress={() => router.push('/notification')} style={styles.bellWrap}>
            <Ionicons color={TellgoColors.purpleDeep} name="notifications-outline" size={20}/>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </Pressable>
        </View>

        <View style={styles.content}>
          <View style={styles.categoryRow}>
            {categoryTabs.map((tab) => {
            const active = tab === activeTab;
            return (<Pressable key={tab} onPress={() => setActiveTab(tab)} style={[styles.categoryTab, active && styles.categoryTabActive]}>
                  <Text style={[styles.categoryText, active && styles.categoryTextActive]}>{tab}</Text>
                </Pressable>);
        })}
          </View>

          <View style={styles.grid}>
            {countries.map((country) => (<Link key={`${country.name}-${country.price}`} href={{ pathname: '/plan-market', params: { country: country.name } }} asChild>
                <Pressable style={styles.countryCard}>
                  <View style={styles.priceTag}>
                    <Text style={styles.priceText}>{country.price}</Text>
                  </View>
                  <CountryFlag country={country.name} size={42} style={styles.flagBadge}/>
                  <Text style={styles.countryName}>{country.name}</Text>
                </Pressable>
              </Link>))}
          </View>

          <TellgoLinkButton href={{ pathname: '/plan-market', params: { country: 'UAE' } }} label="View More"/>

          <Text style={styles.sectionTitle}>Promotions</Text>
          <Link href="/black-friday" asChild>
            <Pressable style={styles.promoCard}>
              <LinearGradient colors={['#9BA7C7', '#7383A6', '#465673']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.promoGradient}>
                <Text style={styles.promoHeadline}>EGYPT</Text>
                <Text style={styles.promoSubhead}>eSIM</Text>
                <Text style={styles.promoBottom}>Unlimited GBs</Text>
              </LinearGradient>
            </Pressable>
          </Link>

          <View style={styles.dots}>
            {[0, 1, 2, 3].map((dot) => (<View key={dot} style={[styles.dot, dot === 1 && styles.dotActive]}/>))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>);
}
function TellgoLinkButton({ href, label }) {
    return (<Link href={href} asChild>
      <Pressable style={styles.linkButton}>
        <Text style={styles.linkButtonText}>{label}</Text>
      </Pressable>
    </Link>);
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
    hero: {
        minHeight: 250,
        paddingHorizontal: TellgoSpacing.lg,
        paddingTop: TellgoSpacing.lg,
        paddingBottom: 80,
        borderBottomLeftRadius: 34,
        borderBottomRightRadius: 34,
        overflow: 'hidden',
    },
    heroGlow: {
        position: 'absolute',
        width: 240,
        height: 240,
        borderRadius: 120,
        backgroundColor: 'rgba(255,255,255,0.08)',
        top: -110,
        left: -30,
        transform: [{ rotate: '-20deg' }],
    },
    heroLineOne: {
        color: '#FFFFFF',
        fontSize: 26,
        fontWeight: '500',
        marginTop: 8,
    },
    heroLineTwo: {
        color: '#FFFFFF',
        fontSize: 40,
        fontWeight: '800',
        marginTop: 4,
        marginBottom: TellgoSpacing.lg,
    },
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: TellgoRadius.pill,
        paddingHorizontal: 14,
        minHeight: 42,
        gap: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 13,
        color: TellgoColors.text,
    },
    profileCard: {
        marginHorizontal: TellgoSpacing.lg,
        marginTop: -34,
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        paddingHorizontal: TellgoSpacing.md,
        paddingVertical: TellgoSpacing.sm,
        flexDirection: 'row',
        alignItems: 'center',
        gap: TellgoSpacing.sm,
        shadowColor: TellgoColors.shadow,
        shadowOpacity: 1,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4,
    },
    profileText: {
        flex: 1,
    },
    greeting: {
        color: TellgoColors.textMuted,
        fontSize: 12,
    },
    name: {
        color: TellgoColors.text,
        fontSize: 22,
        fontWeight: '800',
        lineHeight: 24,
    },
    balancePill: {
        backgroundColor: TellgoColors.purpleLight,
        borderRadius: TellgoRadius.pill,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    balanceText: {
        color: TellgoColors.purpleDeep,
        fontSize: 12,
        fontWeight: '700',
    },
    bellWrap: {
        width: 30,
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badge: {
        position: 'absolute',
        top: 1,
        right: -1,
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: TellgoColors.danger,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '700',
    },
    content: {
        paddingHorizontal: TellgoSpacing.lg,
        paddingTop: TellgoSpacing.lg,
        paddingBottom: TellgoSpacing.xxl,
    },
    categoryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: TellgoSpacing.md,
        borderBottomWidth: 1,
        borderBottomColor: TellgoColors.border,
    },
    categoryTab: {
        paddingBottom: 10,
    },
    categoryTabActive: {
        borderBottomWidth: 3,
        borderBottomColor: TellgoColors.purple,
    },
    categoryText: {
        color: TellgoColors.textMuted,
        fontSize: 15,
    },
    categoryTextActive: {
        color: TellgoColors.text,
        fontWeight: '700',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: TellgoSpacing.sm,
    },
    countryCard: {
        width: '31%',
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        paddingVertical: TellgoSpacing.md,
        alignItems: 'center',
        position: 'relative',
        shadowColor: TellgoColors.shadow,
        shadowOpacity: 1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
    },
    priceTag: {
        position: 'absolute',
        right: 8,
        top: 8,
        backgroundColor: TellgoColors.purple,
        borderRadius: TellgoRadius.pill,
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    priceText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
    flagBadge: {
        marginTop: 8,
        marginBottom: 6,
    },
    countryName: {
        color: TellgoColors.text,
        fontSize: 16,
        fontWeight: '700',
    },
    linkButton: {
        marginTop: TellgoSpacing.lg,
        minHeight: 50,
        borderRadius: TellgoRadius.pill,
        backgroundColor: TellgoColors.purple,
        alignItems: 'center',
        justifyContent: 'center',
    },
    linkButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    sectionTitle: {
        marginTop: TellgoSpacing.lg,
        color: TellgoColors.text,
        fontSize: 30,
        fontWeight: '800',
        marginBottom: TellgoSpacing.sm,
    },
    promoCard: {
        borderRadius: 28,
        overflow: 'hidden',
    },
    promoGradient: {
        height: 148,
        borderRadius: 28,
        padding: TellgoSpacing.lg,
        justifyContent: 'space-between',
    },
    promoHeadline: {
        color: '#FFFFFF',
        fontSize: 54,
        fontWeight: '800',
        letterSpacing: 1,
    },
    promoSubhead: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '600',
        marginTop: -20,
    },
    promoBottom: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '700',
        alignSelf: 'flex-end',
    },
    dots: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
        marginTop: TellgoSpacing.md,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#D2CDDC',
    },
    dotActive: {
        backgroundColor: TellgoColors.purple,
    },
});
