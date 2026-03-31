import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CountryFlag } from '../components/tellgo/country-flag';
import { esimPlanRows } from '../components/tellgo/mock-data';
import { AppCard, DetailRow, SegmentedTabs, TellgoButton } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
const packageOptions = ['10GB', '20GB', '50GB', '100GB'];
const operatorMap = {
    UAE: 'Etisalat',
    Thailand: 'AIS',
    Turkey: 'Turkcell',
    Morocco: 'Orange',
    Spain: 'Vodafone',
    Germany: 'Telekom',
    USA: 'AT&T',
    Egypt: 'Vodafone Egypt',
};
export default function PlanMarketScreen() {
    const params = useLocalSearchParams();
    const [mode, setMode] = useState('limited');
    const [showCountries, setShowCountries] = useState(false);
    const [selectedAmount, setSelectedAmount] = useState('50GB');
    const country = typeof params.country === 'string' ? params.country : 'UAE';
    const operator = useMemo(() => operatorMap[country] ?? 'Global Partner', [country]);
    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
            return;
        }
        router.replace('/(tabs)/home');
    };
    return (<SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.wrapper}>
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Pressable onPress={handleBack} style={styles.backButton}>
              <Ionicons color={TellgoColors.text} name="chevron-back" size={20}/>
            </Pressable>
            <Text style={styles.title}>{country} eSim</Text>
            <View style={styles.headerSpacer}/>
          </View>

          {mode === 'data' ? (<AppCard style={styles.activationCard}>
              <View style={styles.activationHeader}>
                <MaterialCommunityIcons color={TellgoColors.dark} name="whatsapp" size={24}/>
                <View style={styles.activationText}>
                  <Text style={styles.activationTitle}>{country} Data eSim - Instant Activation</Text>
                  <Text style={styles.activationSubtitle}>
                    Stay online from the moment you land. Choose your data, see your price, and
                    activate in minutes.
                  </Text>
                </View>
              </View>
              <Text style={styles.bullet}>- No roaming fees</Text>
              <Text style={styles.bullet}>- Instant QR delivery</Text>
              <Text style={styles.bullet}>- Works on all eSIM devices</Text>
            </AppCard>) : null}

          <SegmentedTabs onChange={(key) => setMode(key)} options={[
            { key: 'limited', label: 'Limited' },
            { key: 'data', label: 'Data/Calls/SMS' },
            { key: 'unlimited', label: 'Unlimited' },
        ]} value={mode}/>

          {mode === 'data' ? (<>
              <View style={styles.packageHeader}>
                <Text style={styles.packageHeaderText}>Data Packages</Text>
                <Text style={styles.packageHeaderTextBold}>Flex Per GB</Text>
              </View>
              <Text style={styles.mutedLabel}>How much data do you need?</Text>

              <View style={styles.amountStrip}>
                <View style={styles.amountBox}>
                  <Text style={styles.amountValue}>20 GB</Text>
                </View>
                <View style={styles.daysBox}>
                  <Text style={styles.daysValue}>7</Text>
                  <Text style={styles.daysLabel}>Days</Text>
                </View>
              </View>

              <View style={styles.packageGrid}>
                {packageOptions.map((option) => {
                const active = selectedAmount === option;
                return (<Pressable key={option} onPress={() => setSelectedAmount(option)} style={[styles.packagePill, active && styles.packagePillActive]}>
                      <Text style={[styles.packagePillText, active && styles.packagePillTextActive]}>
                        {option}
                      </Text>
                      <Text style={[
                        styles.packagePillSubtext,
                        active && styles.packagePillSubtextActive,
                    ]}>
                        Data
                      </Text>
                    </Pressable>);
            })}
              </View>

              <Text style={styles.totalPrice}>
                Total: <Text style={styles.totalPriceValue}>30$</Text>
              </Text>
            </>) : null}

          <View style={styles.planList}>
            {esimPlanRows[mode].map((row, index) => {
            const active = index === 1;
            return (<View key={`${mode}-${index}`} style={[styles.planRow, active && styles.planRowActive]}>
                  {row.map((cell, cellIndex) => (<View key={`${cell}-${cellIndex}`} style={styles.planCell}>
                      <Text style={[styles.planValue, active && styles.planValueActive]}>{cell}</Text>
                      <Text style={[styles.planLabel, active && styles.planLabelActive]}>
                        {cellIndex === 0
                        ? 'Data'
                        : cellIndex === row.length - 2
                            ? 'Validity'
                            : cellIndex === row.length - 1
                                ? 'Price'
                                : cellIndex === 1 && row.length > 3
                                    ? 'Calls'
                                    : cellIndex === 2 && row.length > 4
                                        ? 'SMS'
                                        : 'Info'}
                      </Text>
                    </View>))}
                  {index !== 0 ? (<View style={styles.discountFlag}>
                      <Text style={styles.discountFlagText}>96%</Text>
                    </View>) : null}
                </View>);
        })}
          </View>

          <AppCard style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Countries & Operators</Text>
            <View style={styles.countryRow}>
              <View style={styles.countryInfo}>
                <CountryFlag country={country} size={24} style={styles.countryFlag}/>
                <Text style={styles.countryText}>{country}</Text>
              </View>
              <Text style={styles.operatorText}>{operator}</Text>
            </View>
            <Pressable onPress={() => setShowCountries(true)} style={styles.allCountries}>
              <Text style={styles.allCountriesText}>All Countries</Text>
            </Pressable>
          </AppCard>

          <AppCard style={styles.sectionCard}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionTitle}>Details</Text>
              <Ionicons color={TellgoColors.textMuted} name="chevron-down" size={18}/>
            </View>
            <DetailRow label="Plan Type" value="Data only eSIM, does not come with a number"/>
            <DetailRow label="Connection Type" value="3G, 4G, LTE, 5G"/>
            <DetailRow label="Activation" value="Starts after purchase or postponed for 365 days"/>
            <DetailRow label="Top-up" value="Not available"/>
          </AppCard>

          <AppCard style={styles.sectionCard}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionTitle}>More Details</Text>
              <Ionicons color={TellgoColors.textMuted} name="chevron-down" size={18}/>
            </View>
            <Text style={styles.internalText}>Internal Data</Text>
          </AppCard>

          <TellgoButton href="/checkout" label="Check Out"/>
        </ScrollView>

        {showCountries ? (<View style={styles.overlay}>
            <View style={styles.overlayCard}>
              <View style={styles.overlayHeader}>
                <Text style={styles.overlayTitle}>Countries & Operators</Text>
                <Pressable onPress={() => setShowCountries(false)}>
                  <Ionicons color="#FFFFFF" name="close" size={18}/>
                </Pressable>
              </View>

              <View style={styles.overlaySearch}>
                <Ionicons color={TellgoColors.textSoft} name="search" size={16}/>
                <TextInput placeholder="Search data packs for 200+ countries and regions" placeholderTextColor={TellgoColors.textSoft} style={styles.overlaySearchInput}/>
              </View>

              {Object.entries(operatorMap).map(([name, carrier]) => (<View key={name} style={styles.overlayCountryRow}>
                  <View style={styles.overlayCountryMain}>
                    <CountryFlag country={name} size={20} style={styles.overlayFlag}/>
                    <Text style={styles.overlayCountryName}>{name}</Text>
                  </View>
                  <Text style={styles.overlayOperator}>{carrier}</Text>
                </View>))}
            </View>
          </View>) : null}
      </View>
    </SafeAreaView>);
}
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: TellgoColors.background,
    },
    wrapper: {
        flex: 1,
        backgroundColor: TellgoColors.background,
    },
    container: {
        flex: 1,
    },
    content: {
        paddingHorizontal: TellgoSpacing.lg,
        paddingTop: TellgoSpacing.md,
        paddingBottom: 120,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: TellgoSpacing.md,
    },
    backButton: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: TellgoColors.text,
        fontSize: 28,
        fontWeight: '800',
    },
    headerSpacer: {
        width: 32,
    },
    activationCard: {
        marginBottom: TellgoSpacing.md,
    },
    activationHeader: {
        flexDirection: 'row',
        gap: TellgoSpacing.sm,
        alignItems: 'flex-start',
    },
    activationText: {
        flex: 1,
    },
    activationTitle: {
        color: TellgoColors.text,
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 4,
    },
    activationSubtitle: {
        color: TellgoColors.textMuted,
        fontSize: 12,
        lineHeight: 17,
        marginBottom: 10,
    },
    bullet: {
        color: TellgoColors.textMuted,
        fontSize: 12,
        lineHeight: 18,
    },
    packageHeader: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 24,
        marginTop: TellgoSpacing.md,
        marginBottom: TellgoSpacing.sm,
    },
    packageHeaderText: {
        color: TellgoColors.textMuted,
        fontSize: 14,
    },
    packageHeaderTextBold: {
        color: TellgoColors.text,
        fontSize: 14,
        fontWeight: '700',
    },
    mutedLabel: {
        color: TellgoColors.textMuted,
        fontSize: 12,
        marginBottom: TellgoSpacing.sm,
    },
    amountStrip: {
        flexDirection: 'row',
        gap: TellgoSpacing.sm,
        marginBottom: TellgoSpacing.sm,
    },
    amountBox: {
        flex: 1,
        minHeight: 54,
        borderRadius: TellgoRadius.md,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    amountValue: {
        color: TellgoColors.text,
        fontSize: 18,
        fontWeight: '700',
    },
    daysBox: {
        width: 92,
        minHeight: 54,
        borderRadius: TellgoRadius.md,
        borderWidth: 1,
        borderColor: TellgoColors.border,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    daysValue: {
        color: TellgoColors.text,
        fontSize: 20,
        fontWeight: '700',
    },
    daysLabel: {
        color: TellgoColors.textMuted,
        fontSize: 12,
    },
    packageGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: TellgoSpacing.sm,
        marginBottom: TellgoSpacing.sm,
    },
    packagePill: {
        flex: 1,
        borderRadius: TellgoRadius.md,
        paddingVertical: 10,
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: TellgoColors.border,
    },
    packagePillActive: {
        backgroundColor: TellgoColors.purple,
        borderColor: TellgoColors.purple,
    },
    packagePillText: {
        color: TellgoColors.text,
        fontSize: 13,
        fontWeight: '700',
    },
    packagePillTextActive: {
        color: '#FFFFFF',
    },
    packagePillSubtext: {
        color: TellgoColors.textSoft,
        fontSize: 10,
    },
    packagePillSubtextActive: {
        color: 'rgba(255,255,255,0.75)',
    },
    totalPrice: {
        color: TellgoColors.textMuted,
        fontSize: 16,
        textAlign: 'center',
        marginBottom: TellgoSpacing.sm,
    },
    totalPriceValue: {
        color: TellgoColors.text,
        fontSize: 26,
        fontWeight: '800',
    },
    planList: {
        marginTop: TellgoSpacing.md,
        gap: TellgoSpacing.sm,
    },
    planRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#F1ECF8',
        borderRadius: TellgoRadius.md,
        paddingVertical: 12,
        paddingHorizontal: 10,
        position: 'relative',
    },
    planRowActive: {
        backgroundColor: TellgoColors.purpleDeep,
    },
    planCell: {
        flex: 1,
        alignItems: 'center',
    },
    planValue: {
        color: TellgoColors.text,
        fontSize: 13,
        fontWeight: '700',
        textAlign: 'center',
    },
    planValueActive: {
        color: '#FFFFFF',
    },
    planLabel: {
        color: TellgoColors.textSoft,
        fontSize: 10,
        marginTop: 3,
    },
    planLabelActive: {
        color: 'rgba(255,255,255,0.75)',
    },
    discountFlag: {
        position: 'absolute',
        right: 6,
        top: 8,
        backgroundColor: TellgoColors.danger,
        borderRadius: TellgoRadius.pill,
        paddingHorizontal: 7,
        paddingVertical: 2,
    },
    discountFlagText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '700',
    },
    sectionCard: {
        marginTop: TellgoSpacing.md,
    },
    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: TellgoSpacing.sm,
    },
    sectionTitle: {
        color: TellgoColors.text,
        fontSize: 13,
        fontWeight: '700',
    },
    countryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: TellgoSpacing.sm,
        gap: TellgoSpacing.md,
    },
    countryInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flex: 1,
    },
    countryFlag: {
        shadowOpacity: 0,
        elevation: 0,
    },
    countryText: {
        color: TellgoColors.text,
        fontSize: 12,
        fontWeight: '700',
        flexShrink: 1,
    },
    operatorText: {
        color: TellgoColors.textMuted,
        fontSize: 12,
        fontWeight: '600',
        textAlign: 'right',
        flex: 1,
    },
    allCountries: {
        alignSelf: 'center',
        backgroundColor: '#8D847A',
        borderRadius: TellgoRadius.pill,
        paddingHorizontal: 18,
        paddingVertical: 8,
    },
    allCountriesText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
    internalText: {
        color: TellgoColors.textMuted,
        fontSize: 12,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(16,16,20,0.28)',
        justifyContent: 'center',
        paddingHorizontal: TellgoSpacing.md,
    },
    overlayCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        overflow: 'hidden',
        maxHeight: '70%',
    },
    overlayHeader: {
        backgroundColor: TellgoColors.purple,
        paddingHorizontal: TellgoSpacing.lg,
        paddingVertical: TellgoSpacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    overlayTitle: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    overlaySearch: {
        margin: TellgoSpacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: TellgoColors.border,
        borderRadius: TellgoRadius.pill,
        paddingHorizontal: 12,
        gap: 8,
        minHeight: 42,
    },
    overlaySearchInput: {
        flex: 1,
        color: TellgoColors.text,
    },
    overlayCountryRow: {
        paddingHorizontal: TellgoSpacing.lg,
        paddingVertical: TellgoSpacing.sm,
        borderTopWidth: 1,
        borderTopColor: TellgoColors.border,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: TellgoSpacing.sm,
    },
    overlayCountryMain: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flex: 1,
    },
    overlayFlag: {
        shadowOpacity: 0,
        elevation: 0,
    },
    overlayCountryName: {
        color: TellgoColors.text,
        fontSize: 13,
        fontWeight: '600',
    },
    overlayOperator: {
        color: TellgoColors.textMuted,
        fontSize: 12,
        flex: 1,
        textAlign: 'right',
    },
});
