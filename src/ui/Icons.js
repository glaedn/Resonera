import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Svg, { Path, Circle } from 'react-native-svg';
import { tokens } from './tokens';
const sizeMap = {
    xs: 12,
    sm: 16,
    md: 20,
    lg: 24,
    xl: 32,
};
export const Icon = ({ name, size = 'md', tone = 'default', accessibilityLabel, }) => {
    const pixelSize = sizeMap[size];
    // Map tone to color
    let color = tokens.colors.text.primary;
    if (tone === 'muted')
        color = tokens.colors.text.secondary;
    else if (tone === 'resonance')
        color = tokens.colors.tone.resonance;
    else if (tone === 'success')
        color = tokens.colors.tone.success;
    else if (tone === 'warning')
        color = tokens.colors.tone.warning;
    else if (tone === 'danger')
        color = tokens.colors.tone.danger;
    else if (tone === 'essence')
        color = tokens.colors.tone.essence;
    else if (tone === 'insight')
        color = tokens.colors.tone.insight;
    else if (tone === 'growth')
        color = tokens.colors.tone.growth;
    else if (tone === 'memory')
        color = tokens.colors.tone.memory;
    else if (tone === 'gateway')
        color = tokens.colors.tone.gateway;
    else if (tone === 'harmonics')
        color = tokens.colors.tone.harmonics;
    const svgProps = {
        width: pixelSize,
        height: pixelSize,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: color,
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        accessibilityLabel,
    };
    switch (name) {
        case 'resonera.resonance':
            // Crystalline tuning diamond with surrounding ripples
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Path, { d: "M12 2L18 12L12 22L6 12Z" }), _jsx(Path, { d: "M12 6L15 12L12 18L9 12Z", strokeWidth: 1.5, opacity: 0.7 }), _jsx(Path, { d: "M12 2v2M12 20v2M2 12h2M20 12h2", opacity: 0.6 })] }));
        case 'resonera.thread':
            // S-curve glowing thread with endpoint rings
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Path, { d: "M4 20c4-12 12-12 16-4" }), _jsx(Circle, { cx: "4", cy: "20", r: "2", fill: color }), _jsx(Circle, { cx: "20", cy: "16", r: "2", fill: "none" })] }));
        case 'resonera.echo':
            // Soundwaves emanating from a point
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Circle, { cx: "12", cy: "12", r: "2", fill: color }), _jsx(Path, { d: "M16.24 7.76a6 6 0 0 1 0 8.49M7.76 7.76a6 6 0 0 0 0 8.49" }), _jsx(Path, { d: "M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14", opacity: 0.6 })] }));
        case 'resonera.attune':
            // Concentric attunement rings with center star
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Circle, { cx: "12", cy: "12", r: "10", strokeDasharray: "4 4" }), _jsx(Circle, { cx: "12", cy: "12", r: "6" }), _jsx(Path, { d: "M12 9l1 2h2l-1.5 1.2.6 2.1-1.1-1.3-1.1 1.3.6-2.1L9 11h2z", fill: color, stroke: "none" })] }));
        case 'world.archive':
            // Elegant book/journal symbol
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Path, { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20" }), _jsx(Path, { d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" }), _jsx(Path, { d: "M8 6h8M8 10h8", opacity: 0.5 })] }));
        case 'world.gateway':
            // Arched botanical gateway
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Path, { d: "M4 22V10a8 8 0 0 1 16 0v12" }), _jsx(Path, { d: "M2 22h20" }), _jsx(Path, { d: "M9 22V12h6v10", strokeWidth: 1.5, opacity: 0.8 }), _jsx(Circle, { cx: "12", cy: "6", r: "1.5", fill: color })] }));
        case 'world.companion':
            // Soft botanical leaf / companion star
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Path, { d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" }), _jsx(Path, { d: "M12 2A10 10 0 0 0 2 12c0 5.5 10 10 10 10s10-4.5 10-10c0-5.5-10-10-10-10z" }), _jsx(Path, { d: "M12 6v12M6 12h12", opacity: 0.5, strokeWidth: 1 })] }));
        case 'utility.search':
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Circle, { cx: "11", cy: "11", r: "8" }), _jsx(Path, { d: "M21 21l-4.35-4.35" })] }));
        case 'utility.close':
            return (_jsx(Svg, { ...svgProps, children: _jsx(Path, { d: "M18 6L6 18M6 6l12 12" }) }));
        case 'utility.camera':
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Path, { d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" }), _jsx(Circle, { cx: "12", cy: "13", r: "4" })] }));
        case 'utility.microphone':
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Path, { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" }), _jsx(Path, { d: "M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8" })] }));
        case 'utility.link':
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Path, { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }), _jsx(Path, { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })] }));
        case 'utility.check':
            return (_jsx(Svg, { ...svgProps, children: _jsx(Path, { d: "M20 6L9 17l-5-5" }) }));
        case 'utility.info':
            return (_jsxs(Svg, { ...svgProps, children: [_jsx(Circle, { cx: "12", cy: "12", r: "10" }), _jsx(Path, { d: "M12 16v-4M12 8h.01" })] }));
        default:
            return null;
    }
};
export default Icon;
