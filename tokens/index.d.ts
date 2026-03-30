declare const HUD_COLORS: {
    readonly primary: "#F3E600";
    readonly secondary: "#00F0FF";
    readonly danger: "#FF003C";
    readonly softRed: "#ffb3b2";
    readonly text: "#e5e2e1";
    readonly textMuted: "rgba(255, 255, 255, 0.4)";
    readonly textDim: "rgba(255, 255, 255, 0.1)";
    readonly surface: "#131313";
    readonly surfaceLow: "#1c1b1b";
    readonly surfaceMid: "#201f1f";
    readonly surfaceHigh: "#2a2a2a";
    readonly surfaceHighest: "#353534";
    readonly border: "rgba(255, 255, 255, 0.1)";
    readonly borderAccent: "rgba(243, 230, 0, 0.2)";
};
type HudColor = keyof typeof HUD_COLORS;
declare const HUD_SERIES_COLORS: readonly ["#F3E600", "#00F0FF", "#FF003C", "#ffb3b2", "#79f4ff", "#d6ca00"];

export { HUD_COLORS, HUD_SERIES_COLORS };
export type { HudColor };
