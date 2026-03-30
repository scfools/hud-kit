import * as _angular_core from '@angular/core';

interface RadarAxis {
    label: string;
    value: number;
    display?: string;
}
declare class EdgeRadarChartComponent {
    readonly axes: _angular_core.InputSignal<RadarAxis[]>;
    readonly color: _angular_core.InputSignal<"primary" | "secondary" | "tertiary">;
    readonly size: _angular_core.InputSignal<number>;
    readonly rings: _angular_core.InputSignal<number>;
    protected readonly center: _angular_core.Signal<number>;
    protected readonly maxRadius: _angular_core.Signal<number>;
    protected readonly ringRadii: _angular_core.Signal<number[]>;
    private axisAngle;
    protected readonly polygonPoints: _angular_core.Signal<string>;
    labelPos(index: number): {
        x: number;
        y: number;
    };
    labelTransform(index: number): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<EdgeRadarChartComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<EdgeRadarChartComponent, "hud-edge-radar-chart, edge-radar-chart", never, { "axes": { "alias": "axes"; "required": true; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "rings": { "alias": "rings"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class EdgeCircleGraphComponent {
    readonly value: _angular_core.InputSignal<number>;
    readonly sublabel: _angular_core.InputSignal<string | undefined>;
    readonly color: _angular_core.InputSignal<"primary" | "secondary" | "tertiary">;
    readonly size: _angular_core.InputSignal<number>;
    readonly strokeWidth: _angular_core.InputSignal<number>;
    readonly viewBox = 100;
    readonly center = 50;
    readonly radius = 45;
    readonly circumference: number;
    protected readonly clampedValue: _angular_core.Signal<number>;
    protected readonly dashOffset: _angular_core.Signal<number>;
    protected readonly displayValue: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<EdgeCircleGraphComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<EdgeCircleGraphComponent, "hud-edge-circle-graph, edge-circle-graph", never, { "value": { "alias": "value"; "required": true; "isSignal": true; }; "sublabel": { "alias": "sublabel"; "required": false; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "strokeWidth": { "alias": "strokeWidth"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class EdgeProgressBarComponent {
    readonly value: _angular_core.InputSignal<number>;
    readonly label: _angular_core.InputSignal<string | undefined>;
    readonly color: _angular_core.InputSignal<"primary" | "secondary" | "tertiary">;
    protected readonly clampedValue: _angular_core.Signal<number>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<EdgeProgressBarComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<EdgeProgressBarComponent, "hud-edge-progress-bar, edge-progress-bar", never, { "value": { "alias": "value"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class EdgeBadgeComponent {
    readonly label: _angular_core.InputSignal<string>;
    readonly variant: _angular_core.InputSignal<"size" | "grade" | "status" | "critical">;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<EdgeBadgeComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<EdgeBadgeComponent, "hud-edge-badge, edge-badge", never, { "label": { "alias": "label"; "required": true; "isSignal": true; }; "variant": { "alias": "variant"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class EdgeStatCardComponent {
    readonly icon: _angular_core.InputSignal<string>;
    readonly label: _angular_core.InputSignal<string>;
    readonly value: _angular_core.InputSignal<string | number>;
    readonly unit: _angular_core.InputSignal<string | undefined>;
    readonly trend: _angular_core.InputSignal<number | undefined>;
    readonly barValue: _angular_core.InputSignal<number | undefined>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<EdgeStatCardComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<EdgeStatCardComponent, "hud-edge-stat-card, edge-stat-card", never, { "icon": { "alias": "icon"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": true; "isSignal": true; }; "value": { "alias": "value"; "required": true; "isSignal": true; }; "unit": { "alias": "unit"; "required": false; "isSignal": true; }; "trend": { "alias": "trend"; "required": false; "isSignal": true; }; "barValue": { "alias": "barValue"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class EdgeBentoCardComponent {
    readonly title: _angular_core.InputSignal<string>;
    readonly icon: _angular_core.InputSignal<string | undefined>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<EdgeBentoCardComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<EdgeBentoCardComponent, "hud-edge-bento-card, edge-bento-card", never, { "title": { "alias": "title"; "required": true; "isSignal": true; }; "icon": { "alias": "icon"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

declare class EdgeGlassPanelComponent {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<EdgeGlassPanelComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<EdgeGlassPanelComponent, "hud-edge-glass-panel, edge-glass-panel", never, {}, {}, never, ["*"], true, never>;
}

declare class EdgeInlineAlertComponent {
    readonly message: _angular_core.InputSignal<string>;
    readonly severity: _angular_core.InputSignal<"info" | "warning" | "error">;
    readonly severityIcon: _angular_core.Signal<"info" | "warning" | "error">;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<EdgeInlineAlertComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<EdgeInlineAlertComponent, "hud-edge-inline-alert, edge-inline-alert", never, { "message": { "alias": "message"; "required": true; "isSignal": true; }; "severity": { "alias": "severity"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

export { EdgeBadgeComponent, EdgeBentoCardComponent, EdgeCircleGraphComponent, EdgeGlassPanelComponent, EdgeInlineAlertComponent, EdgeProgressBarComponent, EdgeRadarChartComponent, EdgeStatCardComponent };
export type { RadarAxis };
