import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Platform } from 'react-native';
// @ts-ignore
import { useRouter } from 'expo-router';
import { useKamiyaSession, useActiveThread } from '../state/hooks';
import { tokens } from '../ui/tokens';
import { Icon } from '../ui/Icons';
export default function WhisperConsole() {
    const router = useRouter();
    const { whisperHistory, sendWhisper, selectChoice } = useKamiyaSession();
    const { activeThread } = useActiveThread();
    const [inputText, setInputText] = useState('');
    const scrollViewRef = useRef(null);
    const handleSend = () => {
        if (!inputText.trim())
            return;
        sendWhisper(inputText);
        setInputText('');
    };
    useEffect(() => {
        // Auto-scroll conversation to bottom
        setTimeout(() => {
            scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 100);
    }, [whisperHistory]);
    return (_jsxs(View, { style: styles.root, children: [_jsxs(View, { style: styles.threadContext, children: [_jsxs(View, { style: styles.threadContextLeft, children: [_jsx(Icon, { name: "resonera.thread", size: "xs", tone: "resonance" }), _jsx(Text, { style: styles.contextLabel, children: "ACTIVE CONTEXT:" }), _jsx(Text, { style: styles.contextTitle, numberOfLines: 1, children: activeThread.narrativeTitle })] }), _jsx(Pressable, { onPress: () => router.back(), accessibilityLabel: "Close Whisper Console", accessibilityRole: "button", style: styles.closeBtn, children: _jsx(Icon, { name: "utility.close", size: "sm", tone: "muted" }) })] }), _jsx(ScrollView, { ref: scrollViewRef, style: styles.chatStream, contentContainerStyle: styles.chatContent, children: whisperHistory.map((msg) => {
                    const isKamiya = msg.sender === 'kamiya';
                    const isSystem = msg.sender === 'system';
                    return (_jsxs(View, { style: styles.msgWrapper, children: [isKamiya && (_jsxs(View, { style: styles.kamiyaHeader, children: [_jsx(Text, { style: styles.kamiyaEmoji, children: "\uD83E\uDD89" }), _jsxs(Text, { style: styles.kamiyaRole, children: ["KAMIYA \u2022 ", msg.role?.toUpperCase()] })] })), _jsx(View, { style: [
                                    styles.bubble,
                                    isKamiya ? styles.bubbleKamiya : isSystem ? styles.bubbleSystem : styles.bubbleUser,
                                ], children: _jsx(Text, { style: styles.msgText, children: msg.text }) }), isKamiya && msg.choices && (_jsx(View, { style: styles.choicesRow, children: msg.choices.map((choice) => (_jsxs(Pressable, { style: styles.choiceCard, accessibilityLabel: `Choice: ${choice.label}`, accessibilityRole: "button", onPress: () => selectChoice(choice.id, choice.action), children: [_jsx(Text, { style: styles.choiceLabel, children: choice.label }), _jsx(View, { style: styles.choiceArrow, children: _jsx(Icon, { name: "resonera.resonance", size: "xs", tone: "resonance" }) })] }, choice.id))) }))] }, msg.id));
                }) }), _jsxs(View, { style: styles.inputConsole, children: [_jsx(View, { style: styles.voiceIndicator, children: _jsx(Icon, { name: "utility.microphone", size: "sm", tone: "muted" }) }), _jsx(TextInput, { style: styles.input, value: inputText, onChangeText: setInputText, placeholder: "Type or whisper your intent...", placeholderTextColor: tokens.colors.text.tertiary, onSubmitEditing: handleSend, ...Platform.select({
                            web: {
                                outlineStyle: 'none',
                            },
                            default: {},
                        }) }), _jsx(Pressable, { style: styles.sendBtn, accessibilityLabel: "Send Whisper message", accessibilityRole: "button", onPress: handleSend, children: _jsx(Icon, { name: "resonera.resonance", size: "sm", tone: "resonance" }) })] })] }));
}
const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: tokens.colors.surface.night,
    },
    threadContext: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: tokens.colors.surface.void,
        paddingHorizontal: tokens.spacing.md,
        paddingVertical: tokens.spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    },
    threadContextLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    contextLabel: {
        color: tokens.colors.text.tertiary,
        fontSize: 10,
        fontWeight: 'bold',
        marginLeft: tokens.spacing.xs,
    },
    contextTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
        marginLeft: 6,
        flex: 1,
    },
    closeBtn: {
        padding: tokens.spacing.xs,
    },
    chatStream: {
        flex: 1,
    },
    chatContent: {
        padding: tokens.spacing.md,
        paddingBottom: 40,
    },
    msgWrapper: {
        marginBottom: tokens.spacing.lg,
    },
    kamiyaHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
        gap: tokens.spacing.xs,
    },
    kamiyaEmoji: {
        fontSize: 16,
    },
    kamiyaRole: {
        color: tokens.colors.text.tertiary,
        fontSize: 9,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    bubble: {
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        maxWidth: '85%',
    },
    bubbleKamiya: {
        backgroundColor: tokens.colors.surface.panel,
        borderWidth: 1,
        borderColor: 'rgba(168, 85, 247, 0.15)',
        alignSelf: 'flex-start',
    },
    bubbleUser: {
        backgroundColor: tokens.colors.surface.panelStrong,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        alignSelf: 'flex-end',
    },
    bubbleSystem: {
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.02)',
        alignSelf: 'center',
    },
    msgText: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        lineHeight: 18,
    },
    choicesRow: {
        marginTop: tokens.spacing.md,
        gap: tokens.spacing.sm,
        maxWidth: '85%',
    },
    choiceCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(168, 85, 247, 0.08)',
        borderWidth: 1,
        borderColor: 'rgba(168, 85, 247, 0.25)',
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
    },
    choiceLabel: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: '500',
        flex: 1,
    },
    choiceArrow: {
        marginLeft: tokens.spacing.sm,
    },
    inputConsole: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens.colors.surface.void,
        paddingHorizontal: tokens.spacing.md,
        paddingVertical: tokens.spacing.sm,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.05)',
    },
    voiceIndicator: {
        padding: tokens.spacing.sm,
    },
    input: {
        flex: 1,
        color: tokens.colors.text.primary,
        backgroundColor: tokens.colors.surface.panelStrong,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: tokens.radii.full,
        paddingHorizontal: tokens.spacing.md,
        paddingVertical: tokens.spacing.sm,
        marginHorizontal: tokens.spacing.sm,
        fontSize: tokens.typography.sizes.body,
    },
    sendBtn: {
        backgroundColor: 'rgba(168, 85, 247, 0.15)',
        borderRadius: tokens.radii.full,
        padding: tokens.spacing.sm,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
