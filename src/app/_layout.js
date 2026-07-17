import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, StyleSheet, Platform } from 'react-native';
// @ts-ignore
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// @ts-ignore
import { StatusBar } from 'expo-status-bar';
import { tokens } from '../ui/tokens';
export default function RootLayout() {
    return (_jsxs(SafeAreaProvider, { children: [_jsx(StatusBar, { style: "light" }), _jsx(View, { style: styles.webContainer, children: _jsxs(Stack, { screenOptions: {
                        headerStyle: {
                            backgroundColor: tokens.colors.surface.void,
                        },
                        headerTintColor: tokens.colors.text.primary,
                        headerTitleStyle: {
                            fontWeight: '600',
                        },
                        contentStyle: {
                            backgroundColor: tokens.colors.surface.night,
                        },
                        headerShadowVisible: false,
                    }, children: [_jsx(Stack.Screen, { name: "(tabs)", options: { headerShown: false } }), _jsx(Stack.Screen, { name: "whisper", options: {
                                title: 'Whisper Console',
                                presentation: 'modal',
                            } }), _jsx(Stack.Screen, { name: "completion/[threadId]", options: {
                                title: 'Harmonize Thread',
                                presentation: 'modal',
                            } })] }) })] }));
}
const styles = StyleSheet.create({
    webContainer: {
        flex: 1,
        backgroundColor: tokens.colors.surface.void,
        ...Platform.select({
            web: {
                maxWidth: 600,
                width: '100%',
                alignSelf: 'center',
                borderLeftWidth: 1,
                borderRightWidth: 1,
                borderColor: '#1e182a',
                boxShadow: '0 0 40px rgba(0,0,0,0.8)',
            },
        }),
    },
});
