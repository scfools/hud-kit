import * as _angular_core from '@angular/core';

interface ComparisonValue {
    label: string;
    value: string | number;
}
interface ComparisonRowData {
    metric: string;
    values: ComparisonValue[];
}
interface ShipCardMiniStat {
    label: string;
    value: string;
}
interface TelemetryRow {
    id: string;
    status: string;
    statusVariant: 'ok' | 'warn' | 'crit';
    throughput: string;
    action?: string;
}
interface FleetCard {
    id: string;
    label: string;
    name: string;
    score: string;
    unit: string;
}

declare class HudComparisonRow {
    readonly data: _angular_core.InputSignal<ComparisonRowData[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudComparisonRow, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudComparisonRow, "hud-comparison-row", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudShipComparisonCard {
    readonly name: _angular_core.InputSignal<string>;
    readonly className: _angular_core.InputSignal<string | undefined>;
    readonly imageUrl: _angular_core.InputSignal<string | undefined>;
    readonly miniStats: _angular_core.InputSignal<ShipCardMiniStat[]>;
    readonly showClose: _angular_core.InputSignal<boolean>;
    readonly showExpand: _angular_core.InputSignal<boolean>;
    readonly close: _angular_core.OutputEmitterRef<void>;
    readonly expand: _angular_core.OutputEmitterRef<void>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudShipComparisonCard, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudShipComparisonCard, "hud-ship-comparison-card", never, { "name": { "alias": "name"; "required": true; "isSignal": true; }; "className": { "alias": "className"; "required": false; "isSignal": true; }; "imageUrl": { "alias": "imageUrl"; "required": false; "isSignal": true; }; "miniStats": { "alias": "miniStats"; "required": false; "isSignal": true; }; "showClose": { "alias": "showClose"; "required": false; "isSignal": true; }; "showExpand": { "alias": "showExpand"; "required": false; "isSignal": true; }; }, { "close": "close"; "expand": "expand"; }, never, never, true, never>;
}

declare class HudTelemetryTable {
    readonly columns: _angular_core.InputSignal<string[]>;
    readonly rows: _angular_core.InputSignal<TelemetryRow[]>;
    readonly actionClick: _angular_core.OutputEmitterRef<{
        rowId: string;
        action: string;
    }>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudTelemetryTable, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudTelemetryTable, "hud-telemetry-table", never, { "columns": { "alias": "columns"; "required": true; "isSignal": true; }; "rows": { "alias": "rows"; "required": true; "isSignal": true; }; }, { "actionClick": "actionClick"; }, never, never, true, never>;
}

declare class HudFleetHubCard {
    readonly card: _angular_core.InputSignal<FleetCard>;
    readonly highlighted: _angular_core.InputSignal<boolean>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudFleetHubCard, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudFleetHubCard, "hud-fleet-hub-card", never, { "card": { "alias": "card"; "required": true; "isSignal": true; }; "highlighted": { "alias": "highlighted"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

export { HudComparisonRow, HudFleetHubCard, HudShipComparisonCard, HudTelemetryTable };
export type { ComparisonRowData, ComparisonValue, FleetCard, ShipCardMiniStat, TelemetryRow };
