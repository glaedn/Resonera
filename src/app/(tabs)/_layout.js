import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// @ts-ignore
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { tokens } from '../../ui/tokens';
import { Icon } from '../../ui/Icons';
export default function TabsLayout() {
    return (_jsxs(Tabs, { screenOptions: {
            headerShown: true,
            headerStyle: {
                backgroundColor: tokens.colors.surface.void,
                borderBottomWidth: 1,
                borderBottomColor: 'rgba(255, 255, 255, 0.05)',
            },
            headerTintColor: tokens.colors.text.primary,
            tabBarStyle: {
                backgroundColor: tokens.colors.surface.void,
                borderTopWidth: 1,
                borderTopColor: 'rgba(255, 255, 255, 0.05)',
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: 60,
                paddingBottom: 8,
                paddingTop: 8,
                ...Platform.select({
                    web: {
                        maxWidth: 600,
                        alignSelf: 'center',
                    },
                }),
            },
            tabBarActiveTintColor: tokens.colors.tone.resonance,
            tabBarInactiveTintColor: tokens.colors.text.tertiary,
        }, children: [_jsx(Tabs.Screen, { name: "home", options: {
                    title: 'Resonera',
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, focused }) => (_jsx(Icon, { name: "world.companion", size: "md", tone: focused ? 'resonance' : 'muted' })),
                } }), _jsx(Tabs.Screen, { name: "map", options: {
                    title: 'Living Map',
                    tabBarLabel: 'Map',
                    tabBarIcon: ({ color, focused }) => (_jsx(Icon, { name: "world.gateway", size: "md", tone: focused ? 'resonance' : 'muted' })),
                } }), _jsx(Tabs.Screen, { name: "threads", options: {
                    title: 'Your Threads',
                    tabBarLabel: 'Threads',
                    tabBarIcon: ({ color, focused }) => (_jsx(Icon, { name: "resonera.thread", size: "md", tone: focused ? 'resonance' : 'muted' })),
                } }), _jsx(Tabs.Screen, { name: "attune", options: {
                    title: 'Attunement',
                    tabBarLabel: 'Attune',
                    tabBarIcon: ({ color, focused }) => (_jsx(Icon, { name: "resonera.attune", size: "md", tone: focused ? 'resonance' : 'muted' })),
                } }), _jsx(Tabs.Screen, { name: "journal", options: {
                    title: 'Chronicle Journal',
                    tabBarLabel: 'Journal',
                    tabBarIcon: ({ color, focused }) => (_jsx(Icon, { name: "world.archive", size: "md", tone: focused ? 'resonance' : 'muted' })),
                } })] }));
}
