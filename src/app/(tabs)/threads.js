import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Text, StyleSheet, Pressable } from 'react-native';
// @ts-ignore
import { useRouter } from 'expo-router';
import { useActiveThread } from '../../state/hooks';
import { tokens } from '../../ui/tokens';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { Icon } from '../../ui/Icons';
export default function ThreadsScreen() {
    const router = useRouter();
    const { activeThread, todayThreads, completeActiveThreadStep } = useActiveThread();
    return (_jsx(View, { style: styles.root, children: _jsx(ScreenScaffold, { scrollable: true, children: _jsxs(View, { style: styles.content, children: [_jsxs(View, { style: styles.section, children: [_jsx(Text, { style: styles.sectionTitle, children: "Current Campaign Thread" }), _jsxs(View, { style: styles.activeDetailsCard, children: [_jsxs(View, { style: styles.headerRow, children: [_jsxs(View, { style: styles.genreBadge, children: [_jsx(Icon, { name: "resonera.thread", size: "sm", tone: "resonance" }), _jsx(Text, { style: styles.genreText, children: "Civic & Technical Alignment" })] }), _jsx(Text, { style: styles.statusLabel, children: activeThread.completed ? 'Harmonized' : 'In Alignment' })] }), _jsx(Text, { style: styles.threadTitle, children: activeThread.narrativeTitle }), _jsx(Text, { style: styles.threadDesc, children: activeThread.plainObjective }), _jsxs(Text, { style: styles.whyText, children: ["Why this matters: ", activeThread.whyItMatters] }), _jsxs(View, { style: styles.stepsContainer, children: [_jsx(Text, { style: styles.stepsTitle, children: "Preparation Steps Required:" }), activeThread.steps.map((step) => (_jsxs(Pressable, { style: styles.stepRow, accessibilityLabel: `Step: ${step.label}. ${step.completed ? 'Completed' : 'Tap to complete'}`, accessibilityRole: "checkbox", accessibilityState: { checked: step.completed }, onPress: () => {
                                                    if (!step.completed) {
                                                        completeActiveThreadStep(step.id);
                                                    }
                                                }, children: [_jsx(Icon, { name: step.completed ? 'utility.check' : 'resonera.thread', size: "sm", tone: step.completed ? 'success' : 'muted' }), _jsx(Text, { style: [styles.stepText, step.completed && styles.lineThrough], children: step.label }), !step.completed && (_jsx(View, { style: styles.tapToComplete, children: _jsx(Text, { style: styles.tapToCompleteText, children: "Tap to Complete" }) }))] }, step.id)))] }), _jsxs(View, { style: styles.proofCard, children: [_jsx(Icon, { name: "resonera.echo", size: "sm", tone: "muted" }), _jsxs(View, { style: styles.proofInfo, children: [_jsx(Text, { style: styles.proofTitle, children: "Expected Echo Offering (Proof):" }), _jsx(Text, { style: styles.proofText, children: "Markdown synthesis of findings + source codebase repository link." })] })] }), _jsxs(View, { style: styles.rewardsBox, children: [_jsx(Text, { style: styles.rewardsTitle, children: "Reward Payoffs upon Harmonization:" }), _jsxs(View, { style: styles.rewardsRow, children: [_jsxs(View, { style: styles.rewardItem, children: [_jsx(Text, { style: styles.rewardVal, children: "+150" }), _jsx(Text, { style: styles.rewardLabel, children: "Harmonics" })] }), _jsxs(View, { style: styles.rewardItem, children: [_jsx(Text, { style: styles.rewardVal, children: "+25" }), _jsx(Text, { style: styles.rewardLabel, children: "Insight" })] }), _jsxs(View, { style: styles.rewardItem, children: [_jsx(Text, { style: styles.rewardVal, children: "+15" }), _jsx(Text, { style: styles.rewardLabel, children: "Resonance" })] })] })] }), _jsxs(Pressable, { style: [
                                            styles.ctaButton,
                                            activeThread.completed && { backgroundColor: tokens.colors.surface.panelStrong },
                                        ], accessibilityLabel: activeThread.completed ? 'View Character Attunement' : 'Prepare and Submit Echoes', accessibilityRole: "button", onPress: () => {
                                            if (activeThread.completed) {
                                                router.push('/(tabs)/attune');
                                            }
                                            else {
                                                router.push(`/completion/${activeThread.id}`);
                                            }
                                        }, children: [_jsx(Text, { style: styles.ctaText, children: activeThread.completed ? 'Harmonized! View Growth Tree' : 'Prepare and Submit Echoes' }), _jsx(Icon, { name: activeThread.completed ? 'resonera.attune' : 'utility.check', size: "sm", tone: activeThread.completed ? 'success' : 'resonance' })] })] })] }), _jsxs(View, { style: styles.section, children: [_jsx(Text, { style: styles.sectionTitle, children: "Daily Personal Threads" }), todayThreads.map((thread) => (_jsxs(View, { style: styles.todayCard, children: [_jsxs(View, { style: styles.todayCardHeader, children: [_jsxs(View, { style: styles.todayTitleRow, children: [_jsx(Icon, { name: thread.completed ? 'utility.check' : 'resonera.thread', size: "sm", tone: thread.completed ? 'success' : 'muted' }), _jsx(Text, { style: [styles.todayTitle, thread.completed && styles.lineThrough], children: thread.title })] }), _jsx(View, { style: [styles.badgeTiny, thread.completed ? styles.badgeSuccess : styles.badgeActive], children: _jsx(Text, { style: styles.badgeTinyText, children: thread.completed ? 'Done' : 'Active' }) })] }), _jsx(Text, { style: styles.todayDesc, children: thread.objective })] }, thread.id)))] })] }) }) }));
}
const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: tokens.colors.surface.void,
    },
    content: {
        padding: tokens.spacing.md,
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
    activeDetailsCard: {
        backgroundColor: 'rgba(30, 24, 42, 0.7)',
        borderRadius: tokens.radii.xl,
        padding: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(168, 85, 247, 0.25)',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: tokens.spacing.md,
    },
    genreBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        borderRadius: tokens.radii.sm,
        paddingHorizontal: tokens.spacing.xs,
        paddingVertical: 2,
        gap: 4,
    },
    genreText: {
        color: tokens.colors.tone.resonance,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
    },
    statusLabel: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
    },
    threadTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.h1,
        fontWeight: 'bold',
        marginBottom: tokens.spacing.xs,
    },
    threadDesc: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.body,
        lineHeight: 20,
        marginBottom: tokens.spacing.sm,
    },
    whyText: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        fontStyle: 'italic',
        lineHeight: 16,
        marginBottom: tokens.spacing.md,
    },
    stepsContainer: {
        backgroundColor: tokens.colors.surface.panelStrong,
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        marginBottom: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.02)',
    },
    stepsTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
        marginBottom: tokens.spacing.sm,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: tokens.spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.03)',
    },
    stepText: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.body,
        marginLeft: tokens.spacing.md,
        flex: 1,
    },
    lineThrough: {
        textDecorationLine: 'line-through',
        color: tokens.colors.text.tertiary,
    },
    tapToComplete: {
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        borderRadius: tokens.radii.sm,
        paddingHorizontal: tokens.spacing.xs,
        paddingVertical: 2,
    },
    tapToCompleteText: {
        color: tokens.colors.tone.resonance,
        fontSize: 10,
        fontWeight: 'bold',
    },
    proofCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: tokens.colors.surface.archive,
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        marginBottom: tokens.spacing.md,
        gap: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    proofInfo: {
        flex: 1,
    },
    proofTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.label,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    proofText: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        lineHeight: 16,
    },
    rewardsBox: {
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        marginBottom: tokens.spacing.lg,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.03)',
    },
    rewardsTitle: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
        marginBottom: tokens.spacing.sm,
    },
    rewardsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    rewardItem: {
        alignItems: 'center',
    },
    rewardVal: {
        color: tokens.colors.tone.resonance,
        fontSize: tokens.typography.sizes.h2,
        fontWeight: 'bold',
    },
    rewardLabel: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        marginTop: 2,
    },
    ctaButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens.colors.tone.resonance,
        borderRadius: tokens.radii.lg,
        paddingVertical: tokens.spacing.md,
        gap: tokens.spacing.md,
    },
    ctaText: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
    },
    todayCard: {
        backgroundColor: tokens.colors.surface.panelStrong,
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        marginBottom: tokens.spacing.sm,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.03)',
    },
    todayCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    todayTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing.sm,
    },
    todayTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: '600',
    },
    badgeTiny: {
        borderRadius: tokens.radii.sm,
        paddingHorizontal: tokens.spacing.xs,
        paddingVertical: 1,
    },
    badgeSuccess: {
        backgroundColor: 'rgba(132, 204, 22, 0.1)',
    },
    badgeActive: {
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
    },
    badgeTinyText: {
        fontSize: 9,
        fontWeight: 'bold',
        color: tokens.colors.text.primary,
    },
    todayDesc: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        marginLeft: tokens.spacing.xl,
    },
});
