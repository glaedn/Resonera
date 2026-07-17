import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Platform, Alert } from 'react-native';
// @ts-ignore
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useActiveThread } from '../../state/hooks';
import { tokens } from '../../ui/tokens';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { Icon } from '../../ui/Icons';
export default function ThreadCompletionScreen() {
    const router = useRouter();
    const { threadId } = useLocalSearchParams();
    const { activeThread, attuneThread } = useActiveThread();
    const [notes, setNotes] = useState('');
    const [sourceLink, setSourceLink] = useState('');
    const [photoSelected, setPhotoSelected] = useState(false);
    const [criteriaChecked, setCriteriaChecked] = useState(false);
    const handleSubmit = () => {
        if (!notes.trim() || !sourceLink.trim() || !criteriaChecked) {
            if (Platform.OS === 'web') {
                window.alert('Please fill out all required echoes fields and check the verification criteria.');
            }
            else {
                Alert.alert('Incomplete Form', 'Please fill out all required echoes fields and check the verification criteria.');
            }
            return;
        }
        // Trigger state harmonization mutation
        attuneThread(notes, sourceLink);
        if (Platform.OS === 'web') {
            window.alert('The thread has been successfully harmonized! Your progression results have been updated in the Chronicle and Character Growth Trees.');
        }
        else {
            Alert.alert('Thread Harmonized', 'The thread has been successfully harmonized! Your progression results have been updated in the Chronicle and Character Growth Trees.');
        }
        router.replace('/(tabs)/home');
    };
    return (_jsx(View, { style: styles.root, children: _jsx(ScreenScaffold, { scrollable: true, children: _jsxs(View, { style: styles.content, children: [_jsx(View, { style: styles.encounterCard, children: _jsxs(View, { style: styles.npcRow, children: [_jsx(Text, { style: styles.npcEmoji, children: "\uD83E\uDD89" }), _jsxs(View, { children: [_jsx(Text, { style: styles.npcName, children: "Kamiya \u2022 Lorekeeper Guide" }), _jsx(Text, { style: styles.npcDialogue, children: "\"The time has arrived, Attuner. Present your verified echoes to the collective loom, so that the Echo Gateway may resonate once more.\"" })] })] }) }), _jsxs(View, { style: styles.metaCard, children: [_jsx(Text, { style: styles.metaLabel, children: "ATTUNING THREAD:" }), _jsx(Text, { style: styles.metaTitle, children: activeThread.narrativeTitle }), _jsx(Text, { style: styles.metaObjective, children: activeThread.plainObjective })] }), _jsx(Text, { style: styles.sectionTitle, children: "Submit Your Echoes (Evidence & Proof)" }), _jsxs(View, { style: styles.formCard, children: [_jsxs(View, { style: styles.formGroup, children: [_jsx(Text, { style: styles.fieldLabel, children: "Echo Notes & Summaries (Required)" }), _jsx(Text, { style: styles.fieldSub, children: "*Plain Label: Personal work summary and description of outcomes" }), _jsx(TextInput, { style: styles.textInput, value: notes, onChangeText: setNotes, placeholder: "Describe your research outcomes and technical learnings...", placeholderTextColor: tokens.colors.text.tertiary, multiline: true, numberOfLines: 3, ...Platform.select({
                                            web: { outlineStyle: 'none' },
                                            default: {},
                                        }) })] }), _jsxs(View, { style: styles.formGroup, children: [_jsx(Text, { style: styles.fieldLabel, children: "Luminous Artifact Link (Required)" }), _jsx(Text, { style: styles.fieldSub, children: "*Plain Label: Source code repository, Pull Request, or document link" }), _jsx(TextInput, { style: styles.input, value: sourceLink, onChangeText: setSourceLink, placeholder: "https://github.com/glaedn/Resonera/pull/1", placeholderTextColor: tokens.colors.text.tertiary, ...Platform.select({
                                            web: { outlineStyle: 'none' },
                                            default: {},
                                        }) })] }), _jsxs(View, { style: styles.formGroup, children: [_jsx(Text, { style: styles.fieldLabel, children: "Echo Image Capture (Optional)" }), _jsx(Text, { style: styles.fieldSub, children: "*Plain Label: Upload a screenshot or photo of completed work" }), _jsxs(Pressable, { style: [
                                            styles.imageUploadBtn,
                                            photoSelected && { borderColor: tokens.colors.tone.success, backgroundColor: 'rgba(132, 204, 22, 0.05)' },
                                        ], accessibilityLabel: "Upload screenshot of completed work", accessibilityRole: "button", onPress: () => setPhotoSelected(!photoSelected), children: [_jsx(Icon, { name: photoSelected ? 'utility.check' : 'utility.camera', size: "sm", tone: photoSelected ? 'success' : 'muted' }), _jsx(Text, { style: [styles.imageUploadText, photoSelected && { color: tokens.colors.tone.success }], children: photoSelected ? 'Screenshot attached successfully' : 'Capture / Select Screenshot Image' })] })] }), _jsxs(View, { style: styles.formGroup, children: [_jsx(Text, { style: styles.fieldLabel, children: "Verification Policy Checklist" }), _jsx(Text, { style: styles.fieldSub, children: "*Plain Label: Verify that work matches acceptance criteria" }), _jsxs(Pressable, { style: styles.checkboxRow, accessibilityLabel: "Confirm compliance with design guidelines checkbox", accessibilityRole: "checkbox", accessibilityState: { checked: criteriaChecked }, onPress: () => setCriteriaChecked(!criteriaChecked), children: [_jsx(View, { style: [styles.checkbox, criteriaChecked && styles.checkboxSelected], children: criteriaChecked && _jsx(Icon, { name: "utility.check", size: "xs", tone: "resonance" }) }), _jsx(Text, { style: styles.checkboxLabel, children: "I confirm the work has been completed in full compliance with the architecture and design systems guidelines." })] })] })] }), _jsx(Text, { style: styles.sectionTitle, children: "Expected Harmonization Payoffs" }), _jsxs(View, { style: styles.rewardsCard, children: [_jsxs(View, { style: styles.rewardItem, children: [_jsx(Icon, { name: "resonera.echo", size: "sm", tone: "harmonics" }), _jsx(Text, { style: styles.rewardVal, children: "+150 Harmonics" })] }), _jsxs(View, { style: styles.rewardItem, children: [_jsx(Icon, { name: "resonera.attune", size: "sm", tone: "insight" }), _jsx(Text, { style: styles.rewardVal, children: "+25 Insight" })] }), _jsxs(View, { style: styles.rewardItem, children: [_jsx(Icon, { name: "resonera.resonance", size: "sm", tone: "resonance" }), _jsx(Text, { style: styles.rewardVal, children: "+15 Resonance" })] })] }), _jsxs(View, { style: styles.actionsBlock, children: [_jsxs(Pressable, { style: styles.submitBtn, accessibilityLabel: "Attune and Harmonize Thread", accessibilityRole: "button", onPress: handleSubmit, children: [_jsx(Icon, { name: "resonera.attune", size: "sm", tone: "resonance" }), _jsx(Text, { style: styles.submitBtnText, children: "Attune & Harmonize Thread" })] }), _jsxs(View, { style: styles.actionRow, children: [_jsxs(Pressable, { style: styles.secondaryBtn, accessibilityLabel: "Ask Kamiya for Advice", accessibilityRole: "button", onPress: () => router.push('/whisper'), children: [_jsx(Icon, { name: "world.companion", size: "sm", tone: "muted" }), _jsx(Text, { style: styles.secondaryBtnText, children: "Ask Kamiya for Advice" })] }), _jsx(Pressable, { style: styles.secondaryBtn, accessibilityLabel: "Return Later", accessibilityRole: "button", onPress: () => router.back(), children: _jsx(Text, { style: [styles.secondaryBtnText, { marginLeft: 0 }], children: "Return Later" }) })] })] })] }) }) }));
}
const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: tokens.colors.surface.night,
    },
    content: {
        padding: tokens.spacing.md,
    },
    encounterCard: {
        backgroundColor: 'rgba(168, 85, 247, 0.05)',
        borderRadius: tokens.radii.xl,
        padding: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(168, 85, 247, 0.25)',
        marginBottom: tokens.spacing.md,
    },
    npcRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: tokens.spacing.md,
    },
    npcEmoji: {
        fontSize: 32,
    },
    npcName: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
    },
    npcDialogue: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        lineHeight: 16,
        marginTop: 4,
        paddingRight: tokens.spacing.lg,
    },
    metaCard: {
        backgroundColor: tokens.colors.surface.panelStrong,
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.03)',
        marginBottom: tokens.spacing.lg,
    },
    metaLabel: {
        color: tokens.colors.text.tertiary,
        fontSize: 9,
        fontWeight: 'bold',
    },
    metaTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
        marginTop: 2,
    },
    metaObjective: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        marginTop: 2,
    },
    sectionTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.h2,
        fontWeight: 'bold',
        marginVertical: tokens.spacing.md,
    },
    formCard: {
        backgroundColor: tokens.colors.surface.panel,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.02)',
        borderRadius: tokens.radii.xl,
        padding: tokens.spacing.md,
        marginBottom: tokens.spacing.md,
    },
    formGroup: {
        marginBottom: tokens.spacing.md,
    },
    fieldLabel: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: '600',
    },
    fieldSub: {
        color: tokens.colors.text.tertiary,
        fontSize: 10,
        marginTop: 2,
        marginBottom: 6,
    },
    textInput: {
        backgroundColor: tokens.colors.surface.void,
        color: tokens.colors.text.primary,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        fontSize: tokens.typography.sizes.body,
        height: 80,
        textAlignVertical: 'top',
    },
    input: {
        backgroundColor: tokens.colors.surface.void,
        color: tokens.colors.text.primary,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        fontSize: tokens.typography.sizes.body,
    },
    imageUploadBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing.sm,
        backgroundColor: tokens.colors.surface.void,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
    },
    imageUploadText: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.body,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: tokens.spacing.md,
        marginTop: 4,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: tokens.radii.sm,
        borderWidth: 1.5,
        borderColor: tokens.colors.text.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 2,
    },
    checkboxSelected: {
        borderColor: tokens.colors.tone.resonance,
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
    },
    checkboxLabel: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        lineHeight: 16,
        flex: 1,
    },
    rewardsCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: tokens.colors.surface.panelStrong,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        marginBottom: tokens.spacing.lg,
    },
    rewardItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing.xs,
    },
    rewardVal: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
    },
    actionsBlock: {
        gap: tokens.spacing.md,
        paddingBottom: 40,
    },
    submitBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens.colors.tone.resonance,
        borderRadius: tokens.radii.lg,
        paddingVertical: tokens.spacing.md,
        gap: tokens.spacing.sm,
    },
    submitBtnText: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
    },
    actionRow: {
        flexDirection: 'row',
        gap: tokens.spacing.md,
    },
    secondaryBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens.colors.surface.panelStrong,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: tokens.radii.lg,
        paddingVertical: tokens.spacing.md,
        gap: tokens.spacing.sm,
    },
    secondaryBtnText: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
    },
});
