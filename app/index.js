import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AuthShell } from '../components/tellgo/auth-shell';
import { TellgoColors } from '../constants/tellgo-theme';
export default function SplashScreen() {
    const router = useRouter();
    useEffect(() => {
        const timer = setTimeout(() => {
            router.replace('/welcome');
        }, 1200);
        return () => clearTimeout(timer);
    }, [router]);
    return (<AuthShell>
      <StatusBar style="light"/>
      <View style={styles.container}>
        <Text style={styles.logo}>
          tell<Text style={styles.logoAccent}>go.</Text>
        </Text>
      </View>
    </AuthShell>);
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        fontSize: 52,
        fontWeight: '800',
        color: TellgoColors.authText,
        letterSpacing: -1,
    },
    logoAccent: {
        color: '#C410FF',
    },
});
