import * as _angular_core from '@angular/core';

/** A single named value with a color */
interface ChartEntry {
    name: string;
    value: number;
    color: string;
}
/** A group of entries sharing a label (e.g., "Total DPS" with 3 ship values) */
interface ChartGroup {
    label: string;
    entries: ChartEntry[];
}
/** A stacked segment within a bar */
interface StackSegment {
    label: string;
    value: number;
    color: string;
}
/** A stacked bar with segments (e.g., damage breakdown by type) */
interface StackedBarEntry {
    name: string;
    segments: StackSegment[];
    total: number;
    color: string;
}
/** A cell in a grid/heatmap */
interface HeatmapCell {
    value: number | string;
    intensity: number;
    color: string;
}
/** A row in a heatmap grid */
interface HeatmapRow {
    label: string;
    cells: HeatmapCell[];
}
/** Radar/spider chart axis */
interface RadarAxis {
    label: string;
    max: number;
}
/** Radar chart data series */
interface RadarSeries {
    name: string;
    values: number[];
    color: string;
}
/** Bubble/gauge entry */
interface BubbleEntry {
    name: string;
    value: number;
    label: string;
    sublabel?: string;
    color: string;
}
/** Balance beam entry (gen vs draw) */
interface BalanceEntry {
    name: string;
    left: number;
    right: number;
    leftColor: string;
    rightColor: string;
    deltaLabel: string;
}
/** Flow diagram consumer segment */
interface FlowSegment {
    label: string;
    value: number;
    color: string;
}
/** Flow diagram entry (source -> consumers) */
interface FlowEntry {
    name: string;
    total: number;
    segments: FlowSegment[];
}
/** Thermometer entry */
interface ThermometerEntry {
    name: string;
    fill: number;
    threshold: number;
    headroomLabel: string;
    color: string;
}
/** Scatter plot point */
interface ScatterPoint {
    name: string;
    x: number;
    y: number;
    size: number;
    color: string;
}
/** Stealth meter entry */
interface StealthEntry {
    name: string;
    position: number;
    color: string;
}
/** Directional thrust entry */
interface ThrustEntry {
    name: string;
    forward: number;
    retro: number;
    left: number;
    right: number;
    color: string;
}
/** Key-value pairs for utility cards */
interface UtilityCard {
    name: string;
    color: string;
    rows: {
        key: string;
        value: string;
    }[];
}
/** Score ring entry */
interface ScoreEntry {
    name: string;
    score: number;
    label: string;
    color: string;
}
/** Line chart point */
interface LinePoint {
    x: number;
    y: number;
}
/** Line chart series */
interface LineSeries {
    name: string;
    points: LinePoint[];
    color: string;
    fill?: boolean;
    dashed?: boolean;
}
/** Spectrum bar segment */
interface SpectrumSegment {
    label: string;
    value: number;
    color: string;
}
/** Bubble plot point */
interface BubblePoint {
    name: string;
    x: number;
    y: number;
    size: number;
    color: string;
}
/** Horizontal bar entry */
interface HBarEntry {
    label: string;
    value: number;
    max: number;
    color: string;
    valueLabel?: string;
}

declare class GroupedBarsComponent {
    readonly data: _angular_core.InputSignal<ChartGroup[]>;
    pct(value: number, group: ChartGroup): number;
    fmt(value: number): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<GroupedBarsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<GroupedBarsComponent, "hud-grouped-bars, app-chart-grouped-bars", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class StackedBarsComponent {
    readonly data: _angular_core.InputSignal<StackedBarEntry[]>;
    fmt(value: number): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<StackedBarsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<StackedBarsComponent, "hud-stacked-bars, app-chart-stacked-bars", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class BulletChartComponent {
    readonly data: _angular_core.InputSignal<ChartGroup[]>;
    readonly classAvg: _angular_core.InputSignal<number | undefined>;
    pct(value: number, group: ChartGroup): number;
    avgPct(group: ChartGroup): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BulletChartComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BulletChartComponent, "hud-bullet-chart, app-chart-bullet", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; "classAvg": { "alias": "classAvg"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class DotPlotComponent {
    readonly data: _angular_core.InputSignal<ChartGroup[]>;
    pct(value: number, group: ChartGroup): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<DotPlotComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<DotPlotComponent, "hud-dot-plot, app-chart-dot-plot", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class StealthMeterComponent {
    readonly data: _angular_core.InputSignal<StealthEntry[]>;
    readonly label: _angular_core.InputSignal<string | undefined>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<StealthMeterComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<StealthMeterComponent, "hud-stealth-meter, app-chart-stealth-meter", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class TtkBarsComponent {
    readonly data: _angular_core.InputSignal<ChartEntry[]>;
    readonly note: _angular_core.InputSignal<string | undefined>;
    private max;
    pct(value: number): number;
    fmtTime(seconds: number): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<TtkBarsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<TtkBarsComponent, "hud-ttk-bars, app-chart-ttk-bars", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; "note": { "alias": "note"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class ShieldBubblesComponent {
    readonly data: _angular_core.InputSignal<BubbleEntry[]>;
    size(value: number): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ShieldBubblesComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ShieldBubblesComponent, "hud-shield-bubbles, app-chart-shield-bubbles", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class GaugeRingsComponent {
    readonly data: _angular_core.InputSignal<BubbleEntry[]>;
    readonly label: _angular_core.InputSignal<string | undefined>;
    readonly ringSize: _angular_core.InputSignal<number>;
    gradient(b: BubbleEntry): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<GaugeRingsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<GaugeRingsComponent, "hud-gauge-rings, app-chart-gauge-rings", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; "ringSize": { "alias": "ringSize"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class ScoreRingsComponent {
    readonly data: _angular_core.InputSignal<ScoreEntry[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ScoreRingsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ScoreRingsComponent, "hud-score-rings, app-chart-score-rings", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HeatmapGridComponent {
    readonly data: _angular_core.InputSignal<HeatmapRow[]>;
    readonly columns: _angular_core.InputSignal<string[]>;
    gridCols(): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HeatmapGridComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HeatmapGridComponent, "hud-heatmap-grid, app-chart-heatmap-grid", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; "columns": { "alias": "columns"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class WaterfallBarsComponent {
    readonly data: _angular_core.InputSignal<StackedBarEntry[]>;
    segPct(value: number): number;
    fmt(value: number): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<WaterfallBarsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<WaterfallBarsComponent, "hud-waterfall-bars, app-chart-waterfall", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class BalanceBeamComponent {
    readonly data: _angular_core.InputSignal<BalanceEntry[]>;
    halfPct(value: number): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BalanceBeamComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BalanceBeamComponent, "hud-balance-beam, app-chart-balance-beam", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class PowerFlowComponent {
    readonly data: _angular_core.InputSignal<FlowEntry[]>;
    fmt(value: number): string;
    pct(value: number, total: number): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PowerFlowComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<PowerFlowComponent, "hud-power-flow, app-chart-power-flow", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class ThermometerComponent {
    readonly data: _angular_core.InputSignal<ThermometerEntry[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ThermometerComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ThermometerComponent, "hud-thermometer, app-chart-thermometer", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class RadarChartComponent {
    readonly axes: _angular_core.InputSignal<RadarAxis[]>;
    readonly seriesData: _angular_core.InputSignal<RadarSeries[]>;
    readonly svgSize: _angular_core.InputSignal<number>;
    readonly axisIndices: _angular_core.Signal<number[]>;
    center(): number;
    radius(): number;
    axisAngle(i: number): number;
    axisPoint(i: number, fraction: number): [number, number];
    labelPoint(i: number): [number, number];
    gridPoints(fraction: number): string;
    seriesPoints(series: RadarSeries): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<RadarChartComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<RadarChartComponent, "hud-radar-chart, app-chart-radar", never, { "axes": { "alias": "axes"; "required": true; "isSignal": true; }; "seriesData": { "alias": "seriesData"; "required": true; "isSignal": true; }; "svgSize": { "alias": "svgSize"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class ScatterPlotComponent {
    readonly data: _angular_core.InputSignal<ScatterPoint[]>;
    readonly xLabel: _angular_core.InputSignal<string>;
    readonly yLabel: _angular_core.InputSignal<string>;
    readonly height: _angular_core.InputSignal<number>;
    xPct(x: number): number;
    yPct(y: number): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ScatterPlotComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ScatterPlotComponent, "hud-scatter-plot, app-chart-scatter", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; "xLabel": { "alias": "xLabel"; "required": false; "isSignal": true; }; "yLabel": { "alias": "yLabel"; "required": false; "isSignal": true; }; "height": { "alias": "height"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class DetectionRingsComponent {
    readonly groups: _angular_core.InputSignal<{
        label: string;
        entries: BubbleEntry[];
    }[]>;
    sortedEntries(entries: BubbleEntry[]): BubbleEntry[];
    ringInset(value: number, entries: BubbleEntry[]): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<DetectionRingsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<DetectionRingsComponent, "hud-detection-rings, app-chart-detection-rings", never, { "groups": { "alias": "groups"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class QtTravelComponent {
    readonly data: _angular_core.InputSignal<ChartEntry[]>;
    pct(value: number): number;
    fmtTime(seconds: number): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<QtTravelComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<QtTravelComponent, "hud-qt-travel, app-chart-qt-travel", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class ThrustProfileComponent {
    readonly data: _angular_core.InputSignal<ThrustEntry[]>;
    private maxVal;
    barH(val: number): number;
    barW(val: number): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ThrustProfileComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ThrustProfileComponent, "hud-thrust-profile, app-chart-thrust-profile", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UtilityCardsComponent {
    readonly data: _angular_core.InputSignal<UtilityCard[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UtilityCardsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UtilityCardsComponent, "hud-utility-cards, app-chart-utility-cards", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class LineAreaChartComponent {
    readonly series: _angular_core.InputSignal<LineSeries[]>;
    readonly annotations: _angular_core.InputSignal<{
        x: number;
        y: number;
        label: string;
    }[]>;
    readonly xLabel: _angular_core.InputSignal<string | undefined>;
    readonly yLabel: _angular_core.InputSignal<string | undefined>;
    readonly width: _angular_core.InputSignal<number>;
    readonly height: _angular_core.InputSignal<number>;
    readonly pad: {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
    readonly viewBox: _angular_core.Signal<string>;
    innerRight(): number;
    innerBottom(): number;
    readonly bounds: _angular_core.Signal<{
        xMin: number;
        xMax: number;
        yMin: number;
        yMax: number;
    }>;
    xScale(v: number): number;
    yScale(v: number): number;
    linePath(s: LineSeries): string;
    areaPath(s: LineSeries): string;
    readonly yTicks: _angular_core.Signal<number[]>;
    readonly xTicks: _angular_core.Signal<number[]>;
    fmtTick(v: number): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<LineAreaChartComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<LineAreaChartComponent, "hud-line-area-chart", never, { "series": { "alias": "series"; "required": true; "isSignal": true; }; "annotations": { "alias": "annotations"; "required": false; "isSignal": true; }; "xLabel": { "alias": "xLabel"; "required": false; "isSignal": true; }; "yLabel": { "alias": "yLabel"; "required": false; "isSignal": true; }; "width": { "alias": "width"; "required": false; "isSignal": true; }; "height": { "alias": "height"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class StackedBarVerticalComponent {
    readonly data: _angular_core.InputSignal<StackedBarEntry[]>;
    readonly height: _angular_core.InputSignal<number>;
    private readonly maxTotal;
    barHeight(entry: StackedBarEntry): number;
    segPct(value: number, total: number): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<StackedBarVerticalComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<StackedBarVerticalComponent, "hud-stacked-bar-vertical", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; "height": { "alias": "height"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class SpectrumBarComponent {
    readonly segments: _angular_core.InputSignal<SpectrumSegment[]>;
    readonly height: _angular_core.InputSignal<number>;
    readonly showLabels: _angular_core.InputSignal<boolean>;
    private readonly total;
    pct(value: number): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SpectrumBarComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SpectrumBarComponent, "hud-spectrum-bar", never, { "segments": { "alias": "segments"; "required": true; "isSignal": true; }; "height": { "alias": "height"; "required": false; "isSignal": true; }; "showLabels": { "alias": "showLabels"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class BubblePlotComponent {
    readonly points: _angular_core.InputSignal<BubblePoint[]>;
    readonly xLabel: _angular_core.InputSignal<string | undefined>;
    readonly yLabel: _angular_core.InputSignal<string | undefined>;
    readonly width: _angular_core.InputSignal<number>;
    readonly height: _angular_core.InputSignal<number>;
    readonly pad: {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
    readonly viewBox: _angular_core.Signal<string>;
    innerRight(): number;
    innerBottom(): number;
    readonly bounds: _angular_core.Signal<{
        xMin: number;
        xMax: number;
        yMin: number;
        yMax: number;
    }>;
    xScale(v: number): number;
    yScale(v: number): number;
    readonly yTicks: _angular_core.Signal<number[]>;
    readonly xTicks: _angular_core.Signal<number[]>;
    fmtTick(v: number): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BubblePlotComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BubblePlotComponent, "hud-bubble-plot", never, { "points": { "alias": "points"; "required": true; "isSignal": true; }; "xLabel": { "alias": "xLabel"; "required": false; "isSignal": true; }; "yLabel": { "alias": "yLabel"; "required": false; "isSignal": true; }; "width": { "alias": "width"; "required": false; "isSignal": true; }; "height": { "alias": "height"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HorizontalBarChartComponent {
    readonly data: _angular_core.InputSignal<HBarEntry[]>;
    pct(entry: HBarEntry): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HorizontalBarChartComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HorizontalBarChartComponent, "hud-horizontal-bar-chart", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class OffensivePanelComponent {
    readonly barData: _angular_core.InputSignal<ChartGroup[]>;
    readonly damageBreakdown: _angular_core.InputSignal<StackedBarEntry[]>;
    readonly weaponSlots: _angular_core.InputSignal<HeatmapRow[]>;
    readonly slotColumns: _angular_core.InputSignal<string[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<OffensivePanelComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<OffensivePanelComponent, "hud-offensive-panel, app-panel-offensive", never, { "barData": { "alias": "barData"; "required": true; "isSignal": true; }; "damageBreakdown": { "alias": "damageBreakdown"; "required": false; "isSignal": true; }; "weaponSlots": { "alias": "weaponSlots"; "required": false; "isSignal": true; }; "slotColumns": { "alias": "slotColumns"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class DefensivePanelComponent {
    readonly shieldData: _angular_core.InputSignal<BubbleEntry[]>;
    readonly ttkData: _angular_core.InputSignal<ChartEntry[]>;
    readonly faceData: _angular_core.InputSignal<HeatmapRow[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<DefensivePanelComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<DefensivePanelComponent, "hud-defensive-panel, app-panel-defensive", never, { "shieldData": { "alias": "shieldData"; "required": true; "isSignal": true; }; "ttkData": { "alias": "ttkData"; "required": true; "isSignal": true; }; "faceData": { "alias": "faceData"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class PowerPanelComponent {
    readonly balanceData: _angular_core.InputSignal<BalanceEntry[]>;
    readonly usageData: _angular_core.InputSignal<StackedBarEntry[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PowerPanelComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<PowerPanelComponent, "hud-power-panel, app-panel-power", never, { "balanceData": { "alias": "balanceData"; "required": true; "isSignal": true; }; "usageData": { "alias": "usageData"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class RadarPanelComponent {
    readonly axes: _angular_core.InputSignal<RadarAxis[]>;
    readonly series: _angular_core.InputSignal<RadarSeries[]>;
    readonly stealthData: _angular_core.InputSignal<StealthEntry[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<RadarPanelComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<RadarPanelComponent, "hud-radar-panel, app-panel-radar", never, { "axes": { "alias": "axes"; "required": true; "isSignal": true; }; "series": { "alias": "series"; "required": true; "isSignal": true; }; "stealthData": { "alias": "stealthData"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class FlightPanelComponent {
    readonly flightAxes: _angular_core.InputSignal<RadarAxis[]>;
    readonly flightSeries: _angular_core.InputSignal<RadarSeries[]>;
    readonly speedData: _angular_core.InputSignal<ChartGroup[]>;
    readonly qtData: _angular_core.InputSignal<ChartEntry[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<FlightPanelComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<FlightPanelComponent, "hud-flight-panel, app-panel-flight", never, { "flightAxes": { "alias": "flightAxes"; "required": true; "isSignal": true; }; "flightSeries": { "alias": "flightSeries"; "required": true; "isSignal": true; }; "speedData": { "alias": "speedData"; "required": true; "isSignal": true; }; "qtData": { "alias": "qtData"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

export { BalanceBeamComponent, BubblePlotComponent, BulletChartComponent, DefensivePanelComponent, DetectionRingsComponent, DotPlotComponent, FlightPanelComponent, GaugeRingsComponent, GroupedBarsComponent, HeatmapGridComponent, HorizontalBarChartComponent, LineAreaChartComponent, OffensivePanelComponent, PowerFlowComponent, PowerPanelComponent, QtTravelComponent, RadarChartComponent, RadarPanelComponent, ScatterPlotComponent, ScoreRingsComponent, ShieldBubblesComponent, SpectrumBarComponent, StackedBarVerticalComponent, StackedBarsComponent, StealthMeterComponent, ThermometerComponent, ThrustProfileComponent, TtkBarsComponent, UtilityCardsComponent, WaterfallBarsComponent };
export type { BalanceEntry, BubbleEntry, BubblePoint, ChartEntry, ChartGroup, FlowEntry, FlowSegment, HBarEntry, HeatmapCell, HeatmapRow, LinePoint, LineSeries, RadarAxis, RadarSeries, ScatterPoint, ScoreEntry, SpectrumSegment, StackSegment, StackedBarEntry, StealthEntry, ThermometerEntry, ThrustEntry, UtilityCard };
