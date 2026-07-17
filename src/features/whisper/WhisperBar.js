import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Text, StyleSheet, Pressable } from 'react-native';
// @ts-ignore
import { useRouter } from 'expo-router';
import { tokens } from '../../ui/tokens';
import { Icon } from '../../ui/Icons';
export const WhisperBar = () => {
    const router = useRouter();
    return (_jsxs(Pressable, { style: styles.container, onPress: () => router.push('/whisper'), children: [_jsxs(View, { style: styles.avatarWrapper, children: [_jsx(Text, { style: styles.avatar, children: "\uD83E\uDD89" }), _jsx(View, { style: styles.pulseDot })] }), _jsxs(View, { style: styles.textContainer, children: [_jsx(Text, { style: styles.role, children: "Kamiya \u2022 Lorekeeper" }), _jsx(Text, { style: styles.prompt, children: "\"The Echo Gateway is quiet. Speak with me to attune...\"" })] }), _jsxs(View, { style: styles.inputIndicator, children: [_jsx(Icon, { name: "utility.microphone", size: "sm", tone: "muted" }), _jsx(View, { style: { width: tokens.spacing.sm } }), _jsx(Icon, { name: "resonera.resonance", size: "sm", tone: "resonance" })] })] }));
};
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(26, 20, 38, 0.95)',
        borderRadius: tokens.radii.xl,
        paddingHorizontal: tokens.spacing.md,
        paddingVertical: tokens.spacing.sm,
        borderWidth: 1,
        borderColor: 'rgba(168, 85, 247, 0.3)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
        marginHorizontal: tokens.spacing.md,
        position: 'absolute',
        bottom: 80, // Sits elegantly right above the bottom tab bar
        left: 0,
        right: 0,
    },
    avatarWrapper: {
        position: 'relative',
        marginRight: tokens.spacing.sm,
    },
    avatar: {
        fontSize: 24,
    },
    pulseDot: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 8,
        height: 8,
        borderRadius: tokens.radii.full,
        backgroundColor: tokens.colors.tone.resonance,
        borderWidth: 1.5,
        borderColor: tokens.colors.surface.night,
    },
    textContainer: {
        flex: 1,
    },
    role: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.label,
        fontWeight: 'bold',
    },
    prompt: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        fontStyle: 'italic',
    },
    inputIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});
