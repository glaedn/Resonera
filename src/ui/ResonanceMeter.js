import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from './tokens';
import { Icon } from './Icons';
export const ResonanceMeter = ({ value, max, title = 'Alignment Resonance', }) => {
    const percent = Math.min(100, Math.max(0, (value / max) * 100));
    return (_jsxs(View, { style: styles.container, children: [_jsxs(View, { style: styles.header, children: [_jsxs(View, { style: styles.titleRow, children: [_jsx(Icon, { name: "resonera.resonance", size: "sm", tone: "resonance" }), _jsx(Text, { style: styles.title, children: title })] }), _jsxs(Text, { style: styles.values, children: [value, " / ", max] })] }), _jsx(View, { style: styles.track, children: _jsx(View, { style: [styles.bar, { width: `${percent}%` }], children: _jsx(View, { style: styles.glow }) }) }), _jsx(View, { style: styles.footer, children: _jsx(Text, { style: styles.footerText, children: "Harmony Flow: Steady Alignment" }) })] }));
};
const styles = StyleSheet.create({
    container: {
        backgroundColor: tokens.colors.surface.panel,
        borderRadius: tokens.radii.xl,
        padding: tokens.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(168, 85, 247, 0.15)', // semi-transparent resonance violet
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: tokens.spacing.sm,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: '600',
        marginLeft: tokens.spacing.xs,
    },
    values: {
        color: tokens.colors.tone.resonance,
        fontSize: tokens.typography.sizes.label,
        fontWeight: 'bold',
    },
    track: {
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: tokens.radii.full,
        overflow: 'hidden',
    },
    bar: {
        height: '100%',
        backgroundColor: tokens.colors.tone.resonance,
        borderRadius: tokens.radii.full,
        position: 'relative',
    },
    glow: {
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        width: 15,
        backgroundColor: '#fff',
        opacity: 0.5,
    },
    footer: {
        marginTop: tokens.spacing.xs,
    },
    footerText: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
        fontStyle: 'italic',
    },
});
