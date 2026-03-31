import Feather from '@expo/vector-icons/Feather';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, TellgoButton, TellgoHeader } from '../components/tellgo/ui';
import { TellgoColors, TellgoRadius, TellgoSpacing } from '../constants/tellgo-theme';
const modeTabs = [
    { key: 'direct', label: 'Direct' },
    { key: 'qr', label: 'QR Code' },
    { key: 'manual', label: 'Manual' },
];
export default function EsimInstructionsScreen() {
    const params = useLocalSearchParams();
    const routeMode = useMemo(() => normalizeMode(params.mode), [params.mode]);
    const [mode, setMode] = useState(routeMode);
    useEffect(() => {
        setMode(routeMode);
    }, [routeMode]);
    const handleShareQr = async () => {
        await Share.share({
            message: 'Tellgo eSIM activation\nSM-DP+ Address: Consumer.e-sim.global\nActivation Code: TN202312831073140FB47C',
        });
    };
    const handleInstall = (installMode) => {
        Alert.alert('Continue on your device', `The ${installMode} installation flow is ready. Follow the on-screen steps to finish activating your eSIM.`);
    };
    return (<AppShell contentStyle={styles.content}>
      <TellgoHeader backHref="/esim-details" title="View Instructions"/>

      <View style={styles.modeTabs}>
        {modeTabs.map((tab) => {
            const active = tab.key === mode;
            return (<Pressable key={tab.key} onPress={() => setMode(tab.key)} style={[styles.modeTab, active && styles.modeTabActive]}>
              <Text style={[styles.modeTabText, active && styles.modeTabTextActive]}>{tab.label}</Text>
            </Pressable>);
        })}
      </View>

      <View style={styles.warningCard}>
        <View style={styles.warningIconWrap}>
          <Feather color={TellgoColors.warning} name="alert-triangle" size={24}/>
        </View>
        <Text style={styles.warningText}>
          WARNING! Most eSIMs can only be installed once. If you remove the eSIM from your device,
          you cannot install it again.
        </Text>
      </View>

      {mode === 'direct' ? <DirectMode onInstall={() => handleInstall('direct')} /> : null}
      {mode === 'qr' ? <QrMode onInstall={() => handleInstall('QR code')} onShare={handleShareQr} /> : null}
      {mode === 'manual' ? <ManualMode onInstall={() => handleInstall('manual')} /> : null}
    </AppShell>);
}
function DirectMode({ onInstall }) {
    return (<>
      <InstructionAccordion title="1 - Steps to Install eSim">
        <Text style={styles.bodyText}>
          1. Note the eSIM installation process must not be interrupted and make sure your device
          has a stable internet connection before installing.
        </Text>
        <Text style={styles.bodyText}>
          2. Tap &quot;Direct Install&quot; from your eSIM plan.
        </Text>
        <Text style={styles.bodyText}>
          3. Choose &quot;Primary&quot; for your default line, then tap Continue.
        </Text>
        <Text style={styles.bodyText}>
          4. Choose &quot;Primary&quot; for your default SMS and FaceTime line.
        </Text>
        <Text style={styles.bodyText}>
          5. Choose your new eSIM plan for cellular/mobile data, then tap Continue.
        </Text>
      </InstructionAccordion>

      <AccessDataAccordion />

      <TellgoButton label="Direct Install eSIM" onPress={onInstall}/>
    </>);
}
function QrMode({ onInstall, onShare }) {
    return (<>
      <AppCard style={styles.qrCard}>
        <View style={styles.qrFrame}>
          <QrMatrix />
        </View>
        <Text style={styles.qrHelp}>
          Scan the QR code by printing it or displaying the code on another device to install your
          eSIM.
        </Text>
        <View style={styles.qrButtonWrap}>
          <TellgoButton label="Share QR Code" onPress={onShare} variant="muted"/>
        </View>
      </AppCard>

      <InstructionAccordion title="1 - Install eSim">
        <Text style={styles.bodyText}>
          1. Go to Settings &gt; Cellular/Mobile Data &gt; Add eSIM or Set up Cellular/Mobile
          Service &gt; Use QR Code on your device.
        </Text>
        <Text style={styles.bodyText}>
          2. Scan the QR code or take a screenshot and import it from your photo library.
        </Text>
        <Text style={styles.bodyText}>
          3. Then tap Continue. Your eSIM will connect to the network. It may take a few minutes.
        </Text>
        <Text style={styles.bodyText}>
          4. Choose &quot;Primary&quot; for your default line, then tap Continue.
        </Text>
      </InstructionAccordion>

      <AccessDataAccordion />

      <TellgoButton label="Install eSIM" onPress={onInstall}/>
    </>);
}
function ManualMode({ onInstall }) {
    return (<>
      <AppCard style={styles.manualCard}>
        <FieldBlock label="SM-DP+ Address" value="Consumer.e-sim.global"/>
        <FieldBlock label="Activation Code" value="TN202312831073140FB47C" withTopBorder/>
        <Text style={styles.manualHint}>
          Copy this information and enter details manually to install your eSIM. Make sure your
          device has a stable internet connection before installing.
        </Text>
      </AppCard>

      <InstructionAccordion title="1 - Install eSim">
        <Text style={styles.bodyText}>
          1. Go to Settings &gt; Cellular/Mobile Data &gt; Add eSIM or Set up Cellular/Mobile
          Service &gt; Use QR Code on your device.
        </Text>
        <Text style={styles.bodyText}>
          2. Select &quot;Enter Details Manually&quot;.
        </Text>
        <Text style={styles.bodyText}>
          3. Paste the address and activation code, then tap Continue.
        </Text>
        <Text style={styles.bodyText}>
          4. Choose your new eSIM plan for cellular/mobile data, then tap Continue.
        </Text>
      </InstructionAccordion>

      <AccessDataAccordion />

      <TellgoButton label="Install eSIM" onPress={onInstall}/>
    </>);
}
function FieldBlock({ label, value, withTopBorder = false, }) {
    return (<View style={[styles.fieldBlock, withTopBorder && styles.fieldBlockBorder]}>
      <View style={styles.fieldHeader}>
        <Text style={styles.fieldLabel}>{label}</Text>
        <Feather color={TellgoColors.textSoft} name="copy" size={15}/>
      </View>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>);
}
function AccessDataAccordion() {
    return (<InstructionAccordion title="2 - Access Data">
      <View style={styles.accessPanel}>
        <AccessRow label="Network" value="Zain"/>
        <AccessRow label="APN" value="The APN is set automatically"/>
        <AccessRow label="Data Roaming" value="ON"/>
      </View>
      <Text style={styles.bodyText}>
        Go to Cellular/Mobile Data, then select the recently downloaded eSIM on your device.
        Enable the &quot;Turn On This Line&quot; toggle, then select your new eSIM plan for cellular/mobile
        data.
      </Text>
      <Text style={styles.bodyText}>
        Tap &quot;Network Selection&quot;, disable the &quot;Automatic&quot; toggle, then select the supported network
        manually if your eSIM has connected to the wrong network.
      </Text>
    </InstructionAccordion>);
}
function AccessRow({ label, value }) {
    return (<View style={styles.accessRow}>
      <Text style={styles.accessLabel}>{label}</Text>
      <Text style={styles.accessValue}>{value}</Text>
    </View>);
}
function InstructionAccordion({ title, children, }) {
    return (<AppCard style={styles.accordion}>
      <View style={styles.accordionHeader}>
        <Text style={styles.accordionTitle}>{title}</Text>
        <Feather color={TellgoColors.textMuted} name="chevron-down" size={18}/>
      </View>
      <View style={styles.accordionBody}>{children}</View>
    </AppCard>);
}
function QrMatrix() {
    const cells = Array.from({ length: 121 }, (_, index) => index);
    return (<View style={styles.qrGrid}>
      {cells.map((cell) => {
            const row = Math.floor(cell / 11);
            const column = cell % 11;
            const dark = isFinder(row, column, 0, 0) ||
                isFinder(row, column, 0, 7) ||
                isFinder(row, column, 7, 0) ||
                ((row * 7 + column * 3) % 5 === 0 && !(row > 3 && row < 7 && column > 3 && column < 7));
            return <View key={cell} style={[styles.qrCell, dark && styles.qrCellDark]}/>;
        })}
    </View>);
}
function isFinder(row, column, startRow, startColumn) {
    if (row < startRow || row > startRow + 2 || column < startColumn || column > startColumn + 2) {
        return false;
    }
    return true;
}
function normalizeMode(mode) {
    const value = Array.isArray(mode) ? mode[0] : mode;
    if (value === 'qr' || value === 'manual') {
        return value;
    }
    return 'direct';
}
const styles = StyleSheet.create({
    content: {
        paddingBottom: 120,
    },
    modeTabs: {
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: TellgoColors.purple,
        borderRadius: TellgoRadius.md,
        overflow: 'hidden',
        marginBottom: TellgoSpacing.md,
    },
    modeTab: {
        flex: 1,
        minHeight: 36,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },
    modeTabActive: {
        backgroundColor: TellgoColors.purple,
    },
    modeTabText: {
        color: TellgoColors.purple,
        fontSize: 12,
        fontWeight: '600',
    },
    modeTabTextActive: {
        color: '#FFFFFF',
    },
    warningCard: {
        flexDirection: 'row',
        gap: TellgoSpacing.sm,
        borderWidth: 1,
        borderColor: '#CFB46B',
        borderRadius: TellgoRadius.md,
        backgroundColor: '#FFFFFF',
        padding: TellgoSpacing.md,
        marginBottom: TellgoSpacing.md,
    },
    warningIconWrap: {
        paddingTop: 2,
    },
    warningText: {
        flex: 1,
        color: TellgoColors.text,
        fontSize: 12,
        fontWeight: '600',
        lineHeight: 17,
    },
    accordion: {
        marginBottom: TellgoSpacing.md,
    },
    accordionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: TellgoSpacing.sm,
    },
    accordionTitle: {
        color: TellgoColors.text,
        fontSize: 14,
        fontWeight: '700',
    },
    accordionBody: {
        gap: 8,
    },
    bodyText: {
        color: TellgoColors.text,
        fontSize: 12,
        lineHeight: 18,
    },
    qrCard: {
        marginBottom: TellgoSpacing.md,
    },
    qrFrame: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: TellgoColors.purple,
        borderRadius: TellgoRadius.md,
        paddingVertical: TellgoSpacing.lg,
        marginBottom: TellgoSpacing.md,
    },
    qrGrid: {
        width: 176,
        height: 176,
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    qrCell: {
        width: 16,
        height: 16,
        backgroundColor: '#FFFFFF',
    },
    qrCellDark: {
        backgroundColor: '#141118',
    },
    qrHelp: {
        color: TellgoColors.textMuted,
        fontSize: 12,
        lineHeight: 17,
        marginBottom: TellgoSpacing.md,
        textAlign: 'center',
    },
    qrButtonWrap: {
        alignItems: 'center',
    },
    manualCard: {
        marginBottom: TellgoSpacing.md,
    },
    fieldBlock: {
        paddingVertical: 4,
    },
    fieldBlockBorder: {
        borderTopWidth: 1,
        borderTopColor: TellgoColors.border,
        paddingTop: TellgoSpacing.md,
        marginTop: TellgoSpacing.md,
    },
    fieldHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    fieldLabel: {
        color: TellgoColors.textSoft,
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    fieldValue: {
        color: TellgoColors.text,
        fontSize: 15,
        fontWeight: '600',
        marginTop: 6,
    },
    manualHint: {
        color: TellgoColors.textMuted,
        fontSize: 11,
        lineHeight: 16,
        marginTop: TellgoSpacing.sm,
    },
    accessPanel: {
        backgroundColor: TellgoColors.purpleLight,
        borderRadius: TellgoRadius.md,
        paddingHorizontal: TellgoSpacing.md,
        paddingVertical: TellgoSpacing.sm,
        marginBottom: TellgoSpacing.xs,
    },
    accessRow: {
        paddingVertical: TellgoSpacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: '#D9D0E7',
    },
    accessLabel: {
        color: TellgoColors.textSoft,
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    accessValue: {
        color: TellgoColors.text,
        fontSize: 12,
        fontWeight: '500',
    },
});
