import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Text, StyleSheet, Pressable } from 'react-native';
// @ts-ignore
import { useRouter } from 'expo-router';
import { usePlayerAttunement, useActiveThread, useChronicle } from '../../state/hooks';
import { useStore } from '../../state/store';
import { tokens } from '../../ui/tokens';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { ResourceChip } from '../../ui/ResourceChip';
import { ResonanceMeter } from '../../ui/ResonanceMeter';
import { Icon } from '../../ui/Icons';
import { WhisperBar } from '../../features/whisper/WhisperBar';
export default function HomeScreen() {
    const router = useRouter();
    const { player, resources } = usePlayerAttunement();
    const { activeThread, todayThreads } = useActiveThread();
    const { chronicle } = useChronicle();
    const quietHome = useStore((state) => state.quietHome);
    const toggleQuietHome = useStore((state) => state.toggleQuietHome);
    return (_jsxs(View, { style: styles.root, children: [_jsx(ScreenScaffold, { scrollable: true, children: _jsxs(View, { style: styles.content, children: [_jsxs(View, { style: styles.header, children: [_jsxs(View, { style: styles.profileRow, children: [_jsx(View, { style: styles.avatarCircle, children: _jsx(Text, { style: styles.avatarEmoji, children: player.avatar }) }), _jsxs(View, { style: styles.profileInfo, children: [_jsx(Text, { style: styles.name, children: player.name }), _jsx(Text, { style: styles.title, children: player.title }), _jsx(Text, { style: styles.role, children: player.role })] })] }), _jsxs(Pressable, { onPress: toggleQuietHome, accessibilityLabel: "Quiet mode toggle", accessibilityRole: "button", style: [
                                        styles.quietToggle,
                                        quietHome && { backgroundColor: tokens.colors.tone.resonance + '30' },
                                    ], children: [_jsx(Icon, { name: "utility.info", size: "sm", tone: quietHome ? 'resonance' : 'muted' }), _jsx(Text, { style: [styles.quietText, quietHome && { color: tokens.colors.text.primary }], children: quietHome ? 'Focused' : 'Quiet Mode' })] })] }), !quietHome && (_jsxs(View, { style: styles.resourcesRow, children: [_jsx(ResourceChip, { name: "resonera.resonance", amount: resources.resonance, label: "Resonance", tone: "resonance" }), _jsx(ResourceChip, { name: "resonera.echo", amount: resources.harmonics, label: "Harmonics", tone: "harmonics" }), _jsx(ResourceChip, { name: "resonera.attune", amount: resources.insight, label: "Insight", tone: "insight" }), _jsx(ResourceChip, { name: "world.companion", amount: resources.essence, label: "Essence", tone: "essence" })] })), !quietHome && (_jsx(View, { style: styles.section, children: _jsx(ResonanceMeter, { value: resources.resonance, max: 100 }) })), _jsxs(View, { style: [styles.section, styles.activeThreadCard], children: [_jsxs(View, { style: styles.cardHeader, children: [_jsxs(View, { style: styles.badge, children: [_jsx(Icon, { name: "resonera.thread", size: "sm", tone: "resonance" }), _jsx(Text, { style: styles.badgeText, children: "Active Luminous Thread" })] }), activeThread.completed ? (_jsxs(View, { style: styles.completeLabel, children: [_jsx(Icon, { name: "utility.check", size: "xs", tone: "success" }), _jsx(Text, { style: styles.completeLabelText, children: "Harmonized" })] })) : (_jsx(View, { style: styles.pendingLabel, children: _jsx(Text, { style: styles.pendingLabelText, children: "Attuning" }) }))] }), _jsx(Text, { style: styles.threadTitle, children: activeThread.narrativeTitle }), _jsx(Text, { style: styles.threadObjective, children: activeThread.plainObjective }), _jsxs(Text, { style: styles.threadWhy, children: ["Why: ", activeThread.whyItMatters] }), _jsx(View, { style: styles.divider }), _jsx(Text, { style: styles.nextStepTitle, children: "Next Step Alignment:" }), _jsx(Text, { style: styles.nextStepText, children: activeThread.nextStep }), _jsxs(Pressable, { style: [
                                        styles.actionBtn,
                                        activeThread.completed && { backgroundColor: tokens.colors.surface.panelStrong },
                                    ], accessibilityLabel: activeThread.completed ? 'View Character Attunement' : 'Attune Thread and Submit Echoes', accessibilityRole: "button", onPress: () => {
                                        if (activeThread.completed) {
                                            router.push('/(tabs)/attune');
                                        }
                                        else {
                                            router.push(`/completion/${activeThread.id}`);
                                        }
                                    }, children: [_jsx(Text, { style: styles.actionBtnText, children: activeThread.completed ? 'View Character Attunement' : 'Attune Thread / Submit Echoes' }), _jsx(Icon, { name: activeThread.completed ? 'resonera.attune' : 'resonera.echo', size: "sm", tone: activeThread.completed ? 'success' : 'resonance' })] })] }), _jsxs(View, { style: [styles.section, styles.miniMapSection], children: [_jsxs(View, { style: styles.miniMapHeader, children: [_jsxs(View, { style: styles.titleRow, children: [_jsx(Icon, { name: "world.gateway", size: "sm", tone: "gateway" }), _jsx(Text, { style: styles.sectionTitle, children: "Neighborhood Mini-Map" })] }), _jsx(Pressable, { onPress: () => router.push('/(tabs)/map'), accessibilityLabel: "Expand World Map", accessibilityRole: "button", children: _jsx(Text, { style: styles.expandText, children: "Expand Map \u2192" }) })] }), _jsxs(View, { style: styles.miniMapVisual, children: [_jsxs(View, { style: styles.mapGrid, children: [_jsx(View, { style: [styles.miniNode, styles.nodeActive, { top: '30%', left: '20%' }], children: _jsx(Text, { style: styles.miniEmoji, children: "\uD83C\uDFE1" }) }), _jsx(View, { style: styles.miniPath }), _jsx(View, { style: [styles.miniNode, styles.nodeBlocked, { top: '50%', left: '60%' }], children: _jsx(Text, { style: styles.miniEmoji, children: "\uD83D\uDDDD\uFE0F" }) })] }), _jsxs(View, { style: styles.miniMapLegend, children: [_jsx(Text, { style: styles.legendText, children: "Active: Valley of Intention" }), _jsx(Text, { style: styles.legendText, children: "Blocked: Echo Gateway (Requires Synthesis)" })] })] })] }), !quietHome && (_jsxs(View, { style: styles.section, children: [_jsx(Text, { style: styles.sectionTitle, children: "Today's Side Threads" }), todayThreads.map((thread) => (_jsxs(View, { style: styles.threadRow, children: [_jsxs(View, { style: styles.threadRowLeft, children: [_jsx(Icon, { name: thread.completed ? 'utility.check' : 'resonera.thread', size: "sm", tone: thread.completed ? 'success' : 'muted' }), _jsxs(View, { style: styles.threadRowInfo, children: [_jsx(Text, { style: [styles.threadRowTitle, thread.completed && styles.lineThrough], children: thread.title }), _jsx(Text, { style: styles.threadRowObjective, children: thread.objective })] })] }), _jsx(View, { style: [styles.threadStatusChip, thread.completed ? styles.statusSuccess : styles.statusPending], children: _jsx(Text, { style: styles.statusText, children: thread.completed ? 'Harmonized' : 'Active' }) })] }, thread.id)))] })), !quietHome && (_jsxs(View, { style: styles.section, children: [_jsx(Text, { style: styles.sectionTitle, children: "Recent Chronicle Beats" }), chronicle.slice(0, 2).map((item) => (_jsxs(View, { style: styles.chronicleBeat, children: [_jsxs(View, { style: styles.beatHeader, children: [_jsx(Text, { style: styles.beatTitle, children: item.title }), _jsx(Text, { style: styles.beatTime, children: item.timestamp })] }), _jsx(Text, { style: styles.beatText, children: item.text })] }, item.id)))] }))] }) }), _jsx(WhisperBar, {})] }));
}
const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: tokens.colors.surface.void,
    },
    content: {
        padding: tokens.spacing.md,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: tokens.spacing.lg,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    avatarCircle: {
        width: 54,
        height: 54,
        borderRadius: tokens.radii.full,
        backgroundColor: 'rgba(168, 85, 247, 0.15)',
        borderWidth: 1.5,
        borderColor: tokens.colors.tone.resonance,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarEmoji: {
        fontSize: 28,
    },
    profileInfo: {
        marginLeft: tokens.spacing.md,
        flex: 1,
    },
    name: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.h1,
        fontWeight: 'bold',
    },
    title: {
        color: tokens.colors.tone.resonance,
        fontSize: tokens.typography.sizes.label,
        fontWeight: '600',
        marginTop: 2,
    },
    role: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        marginTop: 2,
    },
    quietToggle: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens.colors.surface.panelStrong,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: tokens.radii.md,
        paddingHorizontal: tokens.spacing.sm,
        paddingVertical: tokens.spacing.xs,
    },
    quietText: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        marginLeft: tokens.spacing.xs,
        fontWeight: '500',
    },
    resourcesRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: tokens.spacing.md,
        gap: tokens.spacing.xs,
    },
    section: {
        marginBottom: tokens.spacing.lg,
    },
    sectionTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.h2,
        fontWeight: 'bold',
        marginBottom: tokens.spacing.md,
    },
    activeThreadCard: {
        backgroundColor: 'rgba(30, 24, 42, 0.7)',
        borderRadius: tokens.radii.xl,
        padding: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(168, 85, 247, 0.25)',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: tokens.spacing.sm,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        borderRadius: tokens.radii.sm,
        paddingHorizontal: tokens.spacing.xs,
        paddingVertical: 2,
    },
    badgeText: {
        color: tokens.colors.tone.resonance,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
        marginLeft: tokens.spacing.xs,
    },
    completeLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(132, 204, 22, 0.1)',
        borderRadius: tokens.radii.sm,
        paddingHorizontal: tokens.spacing.xs,
        paddingVertical: 2,
    },
    completeLabelText: {
        color: tokens.colors.tone.success,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
        marginLeft: tokens.spacing.xs,
    },
    pendingLabel: {
        backgroundColor: 'rgba(251, 191, 36, 0.1)',
        borderRadius: tokens.radii.sm,
        paddingHorizontal: tokens.spacing.xs,
        paddingVertical: 2,
    },
    pendingLabelText: {
        color: tokens.colors.tone.warning,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
    },
    threadTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.h2,
        fontWeight: 'bold',
        marginBottom: tokens.spacing.xs,
    },
    threadObjective: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.body,
        marginBottom: tokens.spacing.sm,
    },
    threadWhy: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        fontStyle: 'italic',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        marginVertical: tokens.spacing.md,
    },
    nextStepTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.label,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    nextStepText: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.body,
        marginBottom: tokens.spacing.md,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens.colors.tone.resonance,
        borderRadius: tokens.radii.lg,
        paddingVertical: tokens.spacing.sm,
        gap: tokens.spacing.sm,
    },
    actionBtnText: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
    },
    miniMapSection: {
        backgroundColor: tokens.colors.surface.panelStrong,
        borderRadius: tokens.radii.xl,
        padding: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    miniMapHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: tokens.spacing.sm,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    expandText: {
        color: tokens.colors.tone.resonance,
        fontSize: tokens.typography.sizes.label,
        fontWeight: '600',
    },
    miniMapVisual: {
        backgroundColor: tokens.colors.surface.void,
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.02)',
    },
    mapGrid: {
        height: 120,
        position: 'relative',
        backgroundColor: '#0a0812',
        borderRadius: tokens.radii.md,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.03)',
        marginBottom: tokens.spacing.sm,
        justifyContent: 'center',
        alignItems: 'center',
    },
    miniNode: {
        position: 'absolute',
        width: 32,
        height: 32,
        borderRadius: tokens.radii.full,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
    },
    nodeActive: {
        backgroundColor: '#1e1b4b',
        borderColor: tokens.colors.tone.growth,
    },
    nodeBlocked: {
        backgroundColor: '#31102f',
        borderColor: tokens.colors.tone.danger,
    },
    miniEmoji: {
        fontSize: 16,
    },
    miniPath: {
        position: 'absolute',
        width: '40%',
        height: 2,
        backgroundColor: 'rgba(239, 68, 68, 0.4)', // blocked red line
        top: '40%',
        left: '30%',
        transform: [{ rotate: '15deg' }],
    },
    miniMapLegend: {
        gap: 4,
    },
    legendText: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
    },
    threadRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: tokens.colors.surface.panelStrong,
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        marginBottom: tokens.spacing.sm,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    threadRowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    threadRowInfo: {
        marginLeft: tokens.spacing.md,
        flex: 1,
    },
    threadRowTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: '600',
    },
    threadRowObjective: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        marginTop: 2,
    },
    lineThrough: {
        textDecorationLine: 'line-through',
        color: tokens.colors.text.tertiary,
    },
    threadStatusChip: {
        borderRadius: tokens.radii.sm,
        paddingHorizontal: tokens.spacing.sm,
        paddingVertical: 2,
    },
    statusSuccess: {
        backgroundColor: 'rgba(132, 204, 22, 0.1)',
    },
    statusPending: {
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
    },
    statusText: {
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
        color: tokens.colors.text.primary,
    },
    chronicleBeat: {
        backgroundColor: tokens.colors.surface.panel,
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        marginBottom: tokens.spacing.sm,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.02)',
    },
    beatHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    beatTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
    },
    beatTime: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
    },
    beatText: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        lineHeight: 16,
    },
});
