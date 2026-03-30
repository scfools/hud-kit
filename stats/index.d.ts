import * as _angular_core from '@angular/core';

type HudAccentColor = 'primary' | 'secondary' | 'danger' | 'dim';
type HudBorderPosition = 'top' | 'left' | 'none';
type HudStatSize = 'normal' | 'compact';
interface HudOverlayItem {
    label: string;
    value: string;
}
interface HudCombatSegment {
    color: string;
}

declare class HudKpiCard {
    readonly value: _angular_core.InputSignal<string | number>;
    readonly label: _angular_core.InputSignal<string>;
    readonly unit: _angular_core.InputSignal<string | undefined>;
    readonly delta: _angular_core.InputSignal<number | undefined>;
    readonly deltaLabel: _angular_core.InputSignal<string | undefined>;
    readonly deltaPositive: _angular_core.InputSignal<boolean | undefined>;
    readonly accentColor: _angular_core.InputSignal<HudAccentColor>;
    readonly borderPosition: _angular_core.InputSignal<HudBorderPosition>;
    isDeltaPositive(): boolean;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudKpiCard, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudKpiCard, "hud-kpi-card", never, { "value": { "alias": "value"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": true; "isSignal": true; }; "unit": { "alias": "unit"; "required": false; "isSignal": true; }; "delta": { "alias": "delta"; "required": false; "isSignal": true; }; "deltaLabel": { "alias": "deltaLabel"; "required": false; "isSignal": true; }; "deltaPositive": { "alias": "deltaPositive"; "required": false; "isSignal": true; }; "accentColor": { "alias": "accentColor"; "required": false; "isSignal": true; }; "borderPosition": { "alias": "borderPosition"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudCompactStat {
    readonly value: _angular_core.InputSignal<string | number>;
    readonly label: _angular_core.InputSignal<string>;
    readonly valueColor: _angular_core.InputSignal<string | undefined>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudCompactStat, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudCompactStat, "hud-compact-stat", never, { "value": { "alias": "value"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": true; "isSignal": true; }; "valueColor": { "alias": "valueColor"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudStatUnderbar {
    readonly value: _angular_core.InputSignal<string | number>;
    readonly label: _angular_core.InputSignal<string>;
    readonly unit: _angular_core.InputSignal<string | undefined>;
    readonly delta: _angular_core.InputSignal<number | undefined>;
    readonly deltaLabel: _angular_core.InputSignal<string | undefined>;
    readonly accentColor: _angular_core.InputSignal<HudAccentColor>;
    readonly borderPosition: _angular_core.InputSignal<HudBorderPosition>;
    readonly barWidth: _angular_core.InputSignal<number>;
    readonly barColor: _angular_core.InputSignal<string | undefined>;
    readonly deltaPositive: _angular_core.Signal<boolean>;
    readonly barColorResolved: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudStatUnderbar, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudStatUnderbar, "hud-stat-underbar", never, { "value": { "alias": "value"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": true; "isSignal": true; }; "unit": { "alias": "unit"; "required": false; "isSignal": true; }; "delta": { "alias": "delta"; "required": false; "isSignal": true; }; "deltaLabel": { "alias": "deltaLabel"; "required": false; "isSignal": true; }; "accentColor": { "alias": "accentColor"; "required": false; "isSignal": true; }; "borderPosition": { "alias": "borderPosition"; "required": false; "isSignal": true; }; "barWidth": { "alias": "barWidth"; "required": false; "isSignal": true; }; "barColor": { "alias": "barColor"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudDelta {
    readonly value: _angular_core.InputSignal<number>;
    readonly invert: _angular_core.InputSignal<boolean>;
    readonly isPositive: _angular_core.Signal<boolean>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudDelta, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudDelta, "hud-delta", never, { "value": { "alias": "value"; "required": true; "isSignal": true; }; "invert": { "alias": "invert"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudRingGauge {
    readonly value: _angular_core.InputSignal<string | number>;
    readonly fill: _angular_core.InputSignal<number>;
    readonly unit: _angular_core.InputSignal<string | undefined>;
    readonly color: _angular_core.InputSignal<string>;
    readonly size: _angular_core.InputSignal<number>;
    readonly center: _angular_core.Signal<number>;
    readonly strokeWidth: _angular_core.Signal<number>;
    readonly radius: _angular_core.Signal<number>;
    readonly circumference: _angular_core.Signal<number>;
    readonly viewBox: _angular_core.Signal<string>;
    readonly dashArray: _angular_core.Signal<string>;
    readonly dashOffset: _angular_core.Signal<number>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudRingGauge, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudRingGauge, "hud-ring-gauge", never, { "value": { "alias": "value"; "required": true; "isSignal": true; }; "fill": { "alias": "fill"; "required": true; "isSignal": true; }; "unit": { "alias": "unit"; "required": false; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudDigitalReadout {
    readonly value: _angular_core.InputSignal<string>;
    readonly label: _angular_core.InputSignal<string | undefined>;
    readonly color: _angular_core.InputSignal<string>;
    readonly size: _angular_core.InputSignal<HudStatSize>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudDigitalReadout, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudDigitalReadout, "hud-digital-readout", never, { "value": { "alias": "value"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudOverlayReadout {
    readonly items: _angular_core.InputSignal<HudOverlayItem[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudOverlayReadout, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudOverlayReadout, "hud-overlay-readout", never, { "items": { "alias": "items"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudSegmentedBar {
    readonly filled: _angular_core.InputSignal<number>;
    readonly total: _angular_core.InputSignal<number>;
    readonly label: _angular_core.InputSignal<string | undefined>;
    readonly valueLabel: _angular_core.InputSignal<string | undefined>;
    readonly color: _angular_core.InputSignal<string>;
    readonly segmentArray: _angular_core.Signal<boolean[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudSegmentedBar, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudSegmentedBar, "hud-segmented-bar", never, { "filled": { "alias": "filled"; "required": true; "isSignal": true; }; "total": { "alias": "total"; "required": false; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; "valueLabel": { "alias": "valueLabel"; "required": false; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudControlSurfaceRow {
    readonly label: _angular_core.InputSignal<string>;
    readonly level: _angular_core.InputSignal<number | undefined>;
    readonly warning: _angular_core.InputSignal<string | undefined>;
    readonly segments: _angular_core.Signal<boolean[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudControlSurfaceRow, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudControlSurfaceRow, "hud-control-surface-row", never, { "label": { "alias": "label"; "required": true; "isSignal": true; }; "level": { "alias": "level"; "required": false; "isSignal": true; }; "warning": { "alias": "warning"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudCombatRating {
    readonly segments: _angular_core.InputSignal<HudCombatSegment[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudCombatRating, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudCombatRating, "hud-combat-rating", never, { "segments": { "alias": "segments"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

export { HudCombatRating, HudCompactStat, HudControlSurfaceRow, HudDelta, HudDigitalReadout, HudKpiCard, HudOverlayReadout, HudRingGauge, HudSegmentedBar, HudStatUnderbar };
export type { HudAccentColor, HudBorderPosition, HudCombatSegment, HudOverlayItem, HudStatSize };
