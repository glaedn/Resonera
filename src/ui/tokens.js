export const tokens = {
    colors: {
        surface: {
            void: '#09070f',
            night: '#0d0a14',
            panel: 'rgba(25, 20, 35, 0.65)',
            panelStrong: '#1a1426',
            archive: '#231d2f',
            scrim: 'rgba(0, 0, 0, 0.75)',
        },
        text: {
            primary: '#f5ebe0',
            secondary: '#a9a2b5',
            tertiary: '#726a80',
            inverse: '#0d0a14',
            link: '#a855f7',
        },
        tone: {
            resonance: '#a855f7',
            harmonics: '#c084fc',
            insight: '#fbbf24',
            essence: '#38bdf8',
            growth: '#10b981',
            memory: '#14b8a6',
            gateway: '#6366f1',
            success: '#84cc16',
            warning: '#fbbf24',
            danger: '#ef4444',
        },
    },
    spacing: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 20,
        xxl: 24,
        xxxl: 32,
        huge: 40,
        massive: 48,
    },
    radii: {
        sm: 4,
        md: 8,
        lg: 12,
        xl: 16,
        full: 9999,
    },
    typography: {
        families: {
            display: 'System', // Fallback to System on Native, serif feel on Web if Cormorant Garamond is available
            interface: 'System',
        },
        sizes: {
            display: 28,
            h1: 22,
            h2: 18,
            h3: 15,
            body: 14,
            label: 12,
            caption: 10,
        },
    },
};
