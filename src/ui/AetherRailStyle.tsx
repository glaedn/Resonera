import { useEffect } from 'react';
import { Platform } from 'react-native';

export const aetherRailCss = `
  :root {
    color-scheme: dark;
    scrollbar-color: #7857cf #0b0716;
    scrollbar-width: thin;
  }

  html, body {
    min-height: 100%;
    background: #07051a;
  }

  * {
    scrollbar-color: #7857cf #0b0716;
    scrollbar-width: thin;
  }

  *::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }

  *::-webkit-scrollbar-track {
    background:
      radial-gradient(circle at 50% 18px, rgba(194, 166, 255, 0.22) 0 1px, transparent 2px),
      linear-gradient(90deg, #070510, #171027 50%, #070510);
    background-size: 100% 36px, 100% 100%;
    border-inline: 1px solid rgba(214, 180, 92, 0.16);
  }

  *::-webkit-scrollbar-thumb {
    min-height: 44px;
    border: 2px solid #d6b45c;
    border-radius: 999px;
    background: linear-gradient(180deg, #a879ff 0%, #7050cf 45%, #24d9e8 100%);
    box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.32),
      0 0 10px rgba(135, 91, 230, 0.55),
      0 0 18px rgba(36, 217, 232, 0.22);
  }

  *::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, #c9a9ff 0%, #875be6 42%, #47eef1 100%);
    box-shadow: 0 0 14px rgba(172, 121, 255, 0.72), 0 0 24px rgba(71, 238, 241, 0.3);
  }

  *::-webkit-scrollbar-thumb:active {
    background: linear-gradient(180deg, #f8e9a9 0%, #a879ff 38%, #6ffaff 100%);
  }

  *::-webkit-scrollbar-corner {
    background: #070510;
  }
`;

const STYLE_ID = 'resonera-aether-rail';

export function AetherRailStyle() {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = aetherRailCss;
    document.head.appendChild(style);
    return () => style.remove();
  }, []);

  return null;
}
