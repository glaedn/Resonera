import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Svg, { Path, Circle, G, Line, Rect } from 'react-native-svg';
import { useStore } from '../../state/store';
import { tokens } from '../../ui/tokens';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { Icon } from '../../ui/Icons';
export default function MapScreen() {
    const { mapNodes, activeThread, showPlainGraph, togglePlainGraph } = useStore();
    const [selectedNodeId, setSelectedNodeId] = useState('node_2');
    const selectedNode = mapNodes.find((n) => n.id === selectedNodeId) || mapNodes[0];
    // Calculate region progress
    const completedCount = mapNodes.filter((n) => n.status === 'completed').length;
    const progressPercent = Math.round((completedCount / mapNodes.length) * 100);
    return (_jsx(View, { style: styles.root, children: _jsx(ScreenScaffold, { scrollable: true, children: _jsxs(View, { style: styles.content, children: [_jsxs(View, { style: styles.header, children: [_jsxs(View, { children: [_jsx(Text, { style: styles.regionTitle, children: "Realm: Whispering Woods" }), _jsx(Text, { style: styles.regionDesc, children: "The primary workstream region of Cami's alignment journey." })] }), _jsxs(Pressable, { style: styles.toggleBtn, onPress: togglePlainGraph, children: [_jsx(Icon, { name: showPlainGraph ? 'world.companion' : 'world.archive', size: "sm", tone: "resonance" }), _jsx(Text, { style: styles.toggleText, children: showPlainGraph ? 'Resonera View' : 'Technical Graph' })] })] }), _jsxs(View, { style: styles.progressBox, children: [_jsxs(View, { style: styles.progressHeader, children: [_jsx(Text, { style: styles.progressLabel, children: "Region Harmonization Progress" }), _jsxs(Text, { style: styles.progressVal, children: [progressPercent, "%"] })] }), _jsx(View, { style: styles.progressBarTrack, children: _jsx(View, { style: [styles.progressBarFill, { width: `${progressPercent}%` }] }) })] }), _jsxs(View, { style: styles.mapContainer, children: [_jsx(Text, { style: styles.canvasHelp, children: "Pannable World Canvas (SVG Grid)" }), _jsx(View, { style: styles.svgWrapper, children: _jsxs(Svg, { width: "100%", height: "220", viewBox: "0 0 100 100", style: styles.svg, children: [!showPlainGraph ? (_jsxs(_Fragment, { children: [_jsx(Path, { d: "M20 70 Q 32 50, 45 50", stroke: mapNodes[1].status === 'completed' ? tokens.colors.tone.success : tokens.colors.tone.resonance, strokeWidth: "1.5", fill: "none", strokeDasharray: mapNodes[1].status === 'locked' ? '2 2' : undefined }), _jsx(Path, { d: "M45 50 Q 60 40, 75 35", stroke: tokens.colors.tone.danger, strokeWidth: "1.5", fill: "none", strokeDasharray: "2 2" }), _jsx(Path, { d: "M20 70 Q 25 50, 30 30", stroke: tokens.colors.tone.essence, strokeWidth: "1", fill: "none" })] })) : (_jsxs(_Fragment, { children: [_jsx(Line, { x1: "20", y1: "70", x2: "45", y2: "50", stroke: tokens.colors.text.secondary, strokeWidth: "1" }), _jsx(Line, { x1: "45", y1: "50", x2: "75", y2: "35", stroke: tokens.colors.text.tertiary, strokeWidth: "1", strokeDasharray: "2 2" }), _jsx(Line, { x1: "20", y1: "70", x2: "30", y2: "30", stroke: tokens.colors.text.secondary, strokeWidth: "0.8" })] })), mapNodes.map((node) => {
                                            const isSelected = node.id === selectedNodeId;
                                            // Define node color
                                            let strokeColor = tokens.colors.text.secondary;
                                            let fillColor = tokens.colors.surface.panelStrong;
                                            if (node.status === 'completed') {
                                                strokeColor = tokens.colors.tone.success;
                                                fillColor = 'rgba(132, 204, 22, 0.2)';
                                            }
                                            else if (node.status === 'unlocked') {
                                                strokeColor = tokens.colors.tone.resonance;
                                                fillColor = 'rgba(168, 85, 247, 0.2)';
                                            }
                                            else {
                                                strokeColor = tokens.colors.text.tertiary;
                                                fillColor = '#15101a';
                                            }
                                            if (isSelected) {
                                                strokeColor = '#ffffff';
                                            }
                                            return (_jsxs(G, { onPress: () => setSelectedNodeId(node.id), children: [_jsx(Circle, { cx: node.x, cy: node.y, r: "8", fill: "transparent" }), showPlainGraph ? (
                                                    // Sleek tech box for Technical Graph Mode
                                                    _jsx(Rect, { x: node.x - 6, y: node.y - 4, width: "12", height: "8", rx: "1", fill: fillColor, stroke: strokeColor, strokeWidth: isSelected ? '1.5' : '0.8' })) : (
                                                    // Magical instrument circular node
                                                    _jsx(Circle, { cx: node.x, cy: node.y, r: isSelected ? '6' : '5', fill: fillColor, stroke: strokeColor, strokeWidth: isSelected ? '2' : '1.2' })), _jsx(Circle, { cx: node.x, cy: node.y, r: "2", fill: node.status === 'completed' ? tokens.colors.tone.success : tokens.colors.text.secondary, opacity: 0.8 })] }, node.id));
                                        })] }) }), _jsxs(View, { style: styles.legendRow, children: [_jsxs(View, { style: styles.legendItem, children: [_jsx(View, { style: [styles.dot, { backgroundColor: tokens.colors.tone.success }] }), _jsx(Text, { style: styles.legendLabel, children: "Harmonized" })] }), _jsxs(View, { style: styles.legendItem, children: [_jsx(View, { style: [styles.dot, { backgroundColor: tokens.colors.tone.resonance }] }), _jsx(Text, { style: styles.legendLabel, children: "Unlocked" })] }), _jsxs(View, { style: styles.legendItem, children: [_jsx(View, { style: [styles.dot, { backgroundColor: tokens.colors.text.tertiary }] }), _jsx(Text, { style: styles.legendLabel, children: "Silent (Locked)" })] })] })] }), selectedNode && (_jsxs(View, { style: styles.detailsCard, children: [_jsxs(View, { style: styles.cardHeader, children: [_jsxs(View, { style: styles.nodeTypeRow, children: [_jsx(Icon, { name: selectedNode.type === 'gateway'
                                                    ? 'world.gateway'
                                                    : selectedNode.type === 'sanctuary'
                                                        ? 'resonera.resonance'
                                                        : 'world.companion', size: "sm", tone: selectedNode.status === 'completed'
                                                    ? 'success'
                                                    : selectedNode.status === 'unlocked'
                                                        ? 'resonance'
                                                        : 'muted' }), _jsxs(Text, { style: styles.nodeType, children: [selectedNode.type.toUpperCase(), " \u2022 ", selectedNode.status.toUpperCase()] })] }), selectedNode.status === 'locked' && (_jsxs(View, { style: styles.lockBadge, children: [_jsx(Icon, { name: "utility.info", size: "xs", tone: "danger" }), _jsx(Text, { style: styles.lockBadgeText, children: "Blocked" })] }))] }), _jsx(Text, { style: styles.nodeName, children: selectedNode.name }), _jsx(Text, { style: styles.nodeDesc, children: selectedNode.description }), _jsxs(View, { style: styles.metaRow, children: [_jsxs(View, { style: styles.metaItem, children: [_jsx(Text, { style: styles.metaTitle, children: "TECHNICAL ID" }), _jsx(Text, { style: styles.metaValue, children: selectedNode.id })] }), _jsxs(View, { style: styles.metaItem, children: [_jsx(Text, { style: styles.metaTitle, children: "COORDINATES" }), _jsxs(Text, { style: styles.metaValue, children: ["X: ", selectedNode.x, ", Y: ", selectedNode.y] })] })] }), selectedNode.status === 'unlocked' && selectedNode.id === 'node_2' && (_jsxs(View, { style: styles.actionBlock, children: [_jsxs(View, { style: styles.activeThreadSummary, children: [_jsx(Icon, { name: "resonera.thread", size: "sm", tone: "resonance" }), _jsxs(Text, { style: styles.summaryText, children: ["Bound to Thread: \"", activeThread.narrativeTitle, "\""] })] }), _jsx(Text, { style: styles.blockerExplanation, children: "*Gate Block Rule: Synthesizing interviews clears this gateway, opening the Whispering Sanctum." })] }))] }))] }) }) }));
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
        alignItems: 'center',
        marginBottom: tokens.spacing.md,
    },
    regionTitle: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.h1,
        fontWeight: 'bold',
    },
    regionDesc: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        marginTop: 2,
    },
    toggleBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens.colors.surface.panelStrong,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: tokens.radii.md,
        paddingHorizontal: tokens.spacing.sm,
        paddingVertical: tokens.spacing.xs,
        gap: tokens.spacing.xs,
    },
    toggleText: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: '600',
    },
    progressBox: {
        backgroundColor: tokens.colors.surface.panelStrong,
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.md,
        marginBottom: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.03)',
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: tokens.spacing.sm,
    },
    progressLabel: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.label,
    },
    progressVal: {
        color: tokens.colors.tone.success,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
    },
    progressBarTrack: {
        height: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: tokens.radii.full,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: tokens.colors.tone.success,
        borderRadius: tokens.radii.full,
    },
    mapContainer: {
        backgroundColor: '#07050a',
        borderRadius: tokens.radii.xl,
        padding: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(168, 85, 247, 0.1)',
        marginBottom: tokens.spacing.md,
        justifyContent: 'center',
    },
    canvasHelp: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        textAlign: 'center',
        marginBottom: tokens.spacing.sm,
        textTransform: 'uppercase',
    },
    svgWrapper: {
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: tokens.radii.lg,
        backgroundColor: '#0a0812',
        overflow: 'hidden',
    },
    svg: {
        alignSelf: 'center',
    },
    legendRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: tokens.spacing.md,
        marginTop: tokens.spacing.md,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: tokens.radii.full,
        marginRight: 4,
    },
    legendLabel: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
    },
    detailsCard: {
        backgroundColor: 'rgba(30, 24, 42, 0.6)',
        borderRadius: tokens.radii.xl,
        padding: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: tokens.spacing.sm,
    },
    nodeTypeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing.xs,
    },
    nodeType: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
    },
    lockBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderRadius: tokens.radii.sm,
        paddingHorizontal: tokens.spacing.xs,
        paddingVertical: 2,
        gap: 4,
    },
    lockBadgeText: {
        color: tokens.colors.tone.danger,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
    },
    nodeName: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.h2,
        fontWeight: 'bold',
        marginBottom: tokens.spacing.xs,
    },
    nodeDesc: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.body,
        lineHeight: 18,
        marginBottom: tokens.spacing.md,
    },
    metaRow: {
        flexDirection: 'row',
        gap: tokens.spacing.lg,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.03)',
        paddingTop: tokens.spacing.sm,
        marginBottom: tokens.spacing.sm,
    },
    metaItem: {
        flex: 1,
    },
    metaTitle: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    metaValue: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.caption,
    },
    actionBlock: {
        backgroundColor: 'rgba(168, 85, 247, 0.05)',
        borderRadius: tokens.radii.lg,
        padding: tokens.spacing.sm,
        borderWidth: 1,
        borderColor: 'rgba(168, 85, 247, 0.1)',
        marginTop: tokens.spacing.sm,
    },
    activeThreadSummary: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing.xs,
        marginBottom: 4,
    },
    summaryText: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.caption,
        fontWeight: '600',
    },
    blockerExplanation: {
        color: tokens.colors.text.secondary,
        fontSize: tokens.typography.sizes.caption,
        fontStyle: 'italic',
    },
});
