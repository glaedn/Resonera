import { jsx as _jsx } from "react/jsx-runtime";
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tokens } from './tokens';
export const ScreenScaffold = ({ children, scrollable = true, style, }) => {
    const Container = scrollable ? ScrollView : View;
    return (_jsx(SafeAreaView, { style: styles.safeArea, children: _jsx(Container, { style: [styles.container, style], contentContainerStyle: scrollable ? styles.scrollContent : undefined, keyboardShouldPersistTaps: "handled", children: children }) }));
};
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: tokens.colors.surface.void,
    },
    container: {
        flex: 1,
        backgroundColor: tokens.colors.surface.night,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 100, // Space for bottom tabs and whisper bar
        maxWidth: Platform.OS === 'web' ? 600 : undefined,
        width: Platform.OS === 'web' ? '100%' : undefined,
        alignSelf: Platform.OS === 'web' ? 'center' : undefined,
    },
});
