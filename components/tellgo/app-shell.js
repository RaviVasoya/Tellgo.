import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TellgoColors, TellgoSpacing } from '../../constants/tellgo-theme';
export function AppShell({ children, scroll = true, contentStyle }) {
    if (scroll) {
        return (<SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView style={styles.scroll} contentContainerStyle={[styles.content, contentStyle]} showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      </SafeAreaView>);
    }
    return (<SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView style={styles.scroll} contentContainerStyle={[styles.content, contentStyle]} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </SafeAreaView>);
}
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: TellgoColors.background,
    },
    scroll: {
        flex: 1,
        backgroundColor: TellgoColors.background,
    },
    content: {
        paddingHorizontal: TellgoSpacing.lg,
        paddingTop: TellgoSpacing.md,
        paddingBottom: TellgoSpacing.xxl,
    },
});
