import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { tokens } from './tokens';
import { Icon } from './Icons';
export const ResourceChip = ({ name, amount, label, tone, onPress, }) => {
    // Safe helper to get color token safely avoiding indexing error on 'default' which is not in tokens.colors.tone
    const getToneColor = (t) => {
        if (t === 'default')
            return tokens.colors.text.primary;
        return tokens.colors.tone[t];
    };
    const getIconTone = (t) => {
        if (t === 'harmonics')
            return 'resonance'; // Use resonance color as icon tone fallback for harmonics
        return t;
    };
    return (_jsxs(Pressable, { style: styles.container, onPress: onPress, children: [_jsx(View, { style: [styles.iconWrapper, { backgroundColor: `${getToneColor(tone)}20` }], children: _jsx(Icon, { name: name, size: "sm", tone: getIconTone(tone) }) }), _jsxs(View, { style: styles.textWrapper, children: [_jsx(Text, { style: styles.amount, children: amount }), _jsx(Text, { style: styles.label, children: label })] })] }));
};
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens.colors.surface.panelStrong,
        borderRadius: tokens.radii.lg,
        paddingHorizontal: tokens.spacing.sm,
        paddingVertical: tokens.spacing.xs,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    iconWrapper: {
        borderRadius: tokens.radii.md,
        padding: tokens.spacing.xs,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textWrapper: {
        marginLeft: tokens.spacing.sm,
    },
    amount: {
        color: tokens.colors.text.primary,
        fontSize: tokens.typography.sizes.body,
        fontWeight: 'bold',
    },
    label: {
        color: tokens.colors.text.tertiary,
        fontSize: tokens.typography.sizes.caption,
    },
});
