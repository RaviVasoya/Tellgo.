import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TellgoColors } from '../../constants/tellgo-theme';
const { width, height } = Dimensions.get('window');
export function AuthShell({ children }) {
    return (<LinearGradient colors={[TellgoColors.authStart, TellgoColors.authMid, TellgoColors.authEnd]} start={{ x: 0.1, y: 0 }} end={{ x: 0.95, y: 1 }} style={styles.gradient}>
      <View style={styles.glowTop}/>
      <View style={styles.glowBottom}/>
      <View style={styles.sheen}/>
      <SafeAreaView style={styles.safeArea}>{children}</SafeAreaView>
    </LinearGradient>);
}
const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    glowTop: {
        position: 'absolute',
        width: width * 1.2,
        height: width * 1.2,
        borderRadius: 999,
        top: -width * 0.55,
        right: -width * 0.2,
        backgroundColor: TellgoColors.authGlow,
    },
    glowBottom: {
        position: 'absolute',
        width: width * 1.25,
        height: width * 1.25,
        borderRadius: 999,
        bottom: -width * 0.65,
        left: -width * 0.35,
        backgroundColor: 'rgba(90, 41, 146, 0.34)',
    },
    sheen: {
        position: 'absolute',
        width: width * 1.45,
        height: height * 0.28,
        left: -width * 0.35,
        top: height * 0.08,
        borderRadius: 999,
        backgroundColor: 'rgba(255,255,255,0.06)',
        transform: [{ rotate: '-23deg' }],
    },
});
