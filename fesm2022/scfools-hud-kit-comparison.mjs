import * as i0 from '@angular/core';
import { input, Component, output } from '@angular/core';

class HudComparisonRow {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudComparisonRow, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudComparisonRow, isStandalone: true, selector: "hud-comparison-row", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (row of data(); track row.metric; let i = $index) {
      <div class="row" [class.alt]="i % 2 === 1">
        <span class="metric">{{ row.metric }}</span>
        @for (val of row.values; track val.label) {
          <span class="cell">{{ val.value }}</span>
        }
      </div>
    }
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono)}.row{display:grid;grid-template-columns:1fr repeat(var(--hud-comparison-cols, 2),1fr);gap:8px;padding:6px 12px;align-items:center}.row.alt{background:var(--hud-surface-mid)}.metric{font-size:11px;color:var(--hud-text-muted);text-transform:uppercase;letter-spacing:.04em}.cell{font-size:12px;color:var(--hud-text);text-align:center}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudComparisonRow, decorators: [{
            type: Component,
            args: [{ selector: 'hud-comparison-row', standalone: true, template: `
    @for (row of data(); track row.metric; let i = $index) {
      <div class="row" [class.alt]="i % 2 === 1">
        <span class="metric">{{ row.metric }}</span>
        @for (val of row.values; track val.label) {
          <span class="cell">{{ val.value }}</span>
        }
      </div>
    }
  `, styles: [":host{display:block;font-family:var(--hud-font-mono)}.row{display:grid;grid-template-columns:1fr repeat(var(--hud-comparison-cols, 2),1fr);gap:8px;padding:6px 12px;align-items:center}.row.alt{background:var(--hud-surface-mid)}.metric{font-size:11px;color:var(--hud-text-muted);text-transform:uppercase;letter-spacing:.04em}.cell{font-size:12px;color:var(--hud-text);text-align:center}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class HudShipComparisonCard {
    name = input.required(...(ngDevMode ? [{ debugName: "name" }] : []));
    className = input(...(ngDevMode ? [undefined, { debugName: "className" }] : []));
    imageUrl = input(...(ngDevMode ? [undefined, { debugName: "imageUrl" }] : []));
    miniStats = input([], ...(ngDevMode ? [{ debugName: "miniStats" }] : []));
    showClose = input(true, ...(ngDevMode ? [{ debugName: "showClose" }] : []));
    showExpand = input(true, ...(ngDevMode ? [{ debugName: "showExpand" }] : []));
    close = output();
    expand = output();
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudShipComparisonCard, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudShipComparisonCard, isStandalone: true, selector: "hud-ship-comparison-card", inputs: { name: { classPropertyName: "name", publicName: "name", isSignal: true, isRequired: true, transformFunction: null }, className: { classPropertyName: "className", publicName: "className", isSignal: true, isRequired: false, transformFunction: null }, imageUrl: { classPropertyName: "imageUrl", publicName: "imageUrl", isSignal: true, isRequired: false, transformFunction: null }, miniStats: { classPropertyName: "miniStats", publicName: "miniStats", isSignal: true, isRequired: false, transformFunction: null }, showClose: { classPropertyName: "showClose", publicName: "showClose", isSignal: true, isRequired: false, transformFunction: null }, showExpand: { classPropertyName: "showExpand", publicName: "showExpand", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { close: "close", expand: "expand" }, ngImport: i0, template: `
    <div class="card">
      @if (imageUrl()) {
        <div class="image" [style.background-image]="'url(' + imageUrl() + ')'">
          <div class="overlay">
            @for (stat of miniStats(); track stat.label) {
              <div class="mini-stat">
                <span class="mini-label">{{ stat.label }}</span>
                <span class="mini-value">{{ stat.value }}</span>
              </div>
            }
          </div>
        </div>
      }
      <div class="info">
        <span class="name">{{ name() }}</span>
        @if (className()) {
          <span class="class-name">{{ className() }}</span>
        }
      </div>
      <div class="controls">
        @if (showExpand()) {
          <button class="ctrl-btn" (click)="expand.emit()" title="Expand">
            <span class="ctrl-icon">&#x2197;</span>
          </button>
        }
        @if (showClose()) {
          <button class="ctrl-btn close" (click)="close.emit()" title="Remove">
            <span class="ctrl-icon">&times;</span>
          </button>
        }
      </div>
    </div>
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono)}.card{background:var(--hud-surface-low);border:1px solid var(--hud-border);overflow:hidden;position:relative}.image{height:120px;background-size:cover;background-position:center;position:relative}.overlay{position:absolute;bottom:0;left:0;right:0;display:flex;gap:12px;padding:6px 10px;background:linear-gradient(transparent,#000c)}.mini-stat{display:flex;flex-direction:column;gap:1px}.mini-label{font-size:8px;color:var(--hud-text-muted);text-transform:uppercase}.mini-value{font-size:11px;color:var(--hud-secondary)}.info{padding:8px 10px;display:flex;flex-direction:column;gap:2px}.name{font-size:13px;font-weight:700;color:var(--hud-text);text-transform:uppercase}.class-name{font-size:10px;color:var(--hud-text-muted)}.controls{position:absolute;top:6px;right:6px;display:flex;gap:4px}.ctrl-btn{background:#00000080;border:1px solid var(--hud-border);color:var(--hud-text-muted);width:24px;height:24px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.ctrl-btn:hover{color:var(--hud-text)}.ctrl-btn.close:hover{color:var(--hud-danger)}.ctrl-icon{font-size:14px;line-height:1}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudShipComparisonCard, decorators: [{
            type: Component,
            args: [{ selector: 'hud-ship-comparison-card', standalone: true, template: `
    <div class="card">
      @if (imageUrl()) {
        <div class="image" [style.background-image]="'url(' + imageUrl() + ')'">
          <div class="overlay">
            @for (stat of miniStats(); track stat.label) {
              <div class="mini-stat">
                <span class="mini-label">{{ stat.label }}</span>
                <span class="mini-value">{{ stat.value }}</span>
              </div>
            }
          </div>
        </div>
      }
      <div class="info">
        <span class="name">{{ name() }}</span>
        @if (className()) {
          <span class="class-name">{{ className() }}</span>
        }
      </div>
      <div class="controls">
        @if (showExpand()) {
          <button class="ctrl-btn" (click)="expand.emit()" title="Expand">
            <span class="ctrl-icon">&#x2197;</span>
          </button>
        }
        @if (showClose()) {
          <button class="ctrl-btn close" (click)="close.emit()" title="Remove">
            <span class="ctrl-icon">&times;</span>
          </button>
        }
      </div>
    </div>
  `, styles: [":host{display:block;font-family:var(--hud-font-mono)}.card{background:var(--hud-surface-low);border:1px solid var(--hud-border);overflow:hidden;position:relative}.image{height:120px;background-size:cover;background-position:center;position:relative}.overlay{position:absolute;bottom:0;left:0;right:0;display:flex;gap:12px;padding:6px 10px;background:linear-gradient(transparent,#000c)}.mini-stat{display:flex;flex-direction:column;gap:1px}.mini-label{font-size:8px;color:var(--hud-text-muted);text-transform:uppercase}.mini-value{font-size:11px;color:var(--hud-secondary)}.info{padding:8px 10px;display:flex;flex-direction:column;gap:2px}.name{font-size:13px;font-weight:700;color:var(--hud-text);text-transform:uppercase}.class-name{font-size:10px;color:var(--hud-text-muted)}.controls{position:absolute;top:6px;right:6px;display:flex;gap:4px}.ctrl-btn{background:#00000080;border:1px solid var(--hud-border);color:var(--hud-text-muted);width:24px;height:24px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.ctrl-btn:hover{color:var(--hud-text)}.ctrl-btn.close:hover{color:var(--hud-danger)}.ctrl-icon{font-size:14px;line-height:1}\n"] }]
        }], propDecorators: { name: [{ type: i0.Input, args: [{ isSignal: true, alias: "name", required: true }] }], className: [{ type: i0.Input, args: [{ isSignal: true, alias: "className", required: false }] }], imageUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "imageUrl", required: false }] }], miniStats: [{ type: i0.Input, args: [{ isSignal: true, alias: "miniStats", required: false }] }], showClose: [{ type: i0.Input, args: [{ isSignal: true, alias: "showClose", required: false }] }], showExpand: [{ type: i0.Input, args: [{ isSignal: true, alias: "showExpand", required: false }] }], close: [{ type: i0.Output, args: ["close"] }], expand: [{ type: i0.Output, args: ["expand"] }] } });

class HudTelemetryTable {
    columns = input.required(...(ngDevMode ? [{ debugName: "columns" }] : []));
    rows = input.required(...(ngDevMode ? [{ debugName: "rows" }] : []));
    actionClick = output();
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudTelemetryTable, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudTelemetryTable, isStandalone: true, selector: "hud-telemetry-table", inputs: { columns: { classPropertyName: "columns", publicName: "columns", isSignal: true, isRequired: true, transformFunction: null }, rows: { classPropertyName: "rows", publicName: "rows", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { actionClick: "actionClick" }, ngImport: i0, template: `
    <div class="header-row">
      @for (col of columns(); track col) {
        <span class="col-header">{{ col }}</span>
      }
    </div>
    @for (row of rows(); track row.id) {
      <div class="data-row">
        <span class="cell id">{{ row.id }}</span>
        <span class="cell status" [class]="row.statusVariant">
          <span class="status-dot"></span>
          {{ row.status }}
        </span>
        <span class="cell throughput">{{ row.throughput }}</span>
        @if (row.action) {
          <button class="action-btn" (click)="actionClick.emit({ rowId: row.id, action: row.action! })">
            {{ row.action }}
          </button>
        }
      </div>
    }
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono)}.header-row,.data-row{display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:8px;padding:6px 12px;align-items:center}.header-row{border-bottom:1px solid var(--hud-border)}.col-header{font-size:9px;text-transform:uppercase;letter-spacing:.06em;color:var(--hud-text-muted)}.data-row{border-bottom:1px solid rgba(255,255,255,.03)}.data-row:hover{background:var(--hud-surface-mid)}.cell{font-size:11px;color:var(--hud-text)}.cell.id{color:var(--hud-text-muted)}.status{display:flex;align-items:center;gap:6px}.status-dot{width:6px;height:6px;flex-shrink:0}.status.ok{color:var(--hud-secondary)}.status.ok .status-dot{background:var(--hud-secondary)}.status.warn{color:var(--hud-primary)}.status.warn .status-dot{background:var(--hud-primary)}.status.crit{color:var(--hud-danger)}.status.crit .status-dot{background:var(--hud-danger)}.action-btn{background:none;border:1px solid var(--hud-border);color:var(--hud-secondary);font-family:var(--hud-font-mono);font-size:9px;text-transform:uppercase;padding:2px 8px;cursor:pointer}.action-btn:hover{background:var(--hud-surface-high)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudTelemetryTable, decorators: [{
            type: Component,
            args: [{ selector: 'hud-telemetry-table', standalone: true, template: `
    <div class="header-row">
      @for (col of columns(); track col) {
        <span class="col-header">{{ col }}</span>
      }
    </div>
    @for (row of rows(); track row.id) {
      <div class="data-row">
        <span class="cell id">{{ row.id }}</span>
        <span class="cell status" [class]="row.statusVariant">
          <span class="status-dot"></span>
          {{ row.status }}
        </span>
        <span class="cell throughput">{{ row.throughput }}</span>
        @if (row.action) {
          <button class="action-btn" (click)="actionClick.emit({ rowId: row.id, action: row.action! })">
            {{ row.action }}
          </button>
        }
      </div>
    }
  `, styles: [":host{display:block;font-family:var(--hud-font-mono)}.header-row,.data-row{display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:8px;padding:6px 12px;align-items:center}.header-row{border-bottom:1px solid var(--hud-border)}.col-header{font-size:9px;text-transform:uppercase;letter-spacing:.06em;color:var(--hud-text-muted)}.data-row{border-bottom:1px solid rgba(255,255,255,.03)}.data-row:hover{background:var(--hud-surface-mid)}.cell{font-size:11px;color:var(--hud-text)}.cell.id{color:var(--hud-text-muted)}.status{display:flex;align-items:center;gap:6px}.status-dot{width:6px;height:6px;flex-shrink:0}.status.ok{color:var(--hud-secondary)}.status.ok .status-dot{background:var(--hud-secondary)}.status.warn{color:var(--hud-primary)}.status.warn .status-dot{background:var(--hud-primary)}.status.crit{color:var(--hud-danger)}.status.crit .status-dot{background:var(--hud-danger)}.action-btn{background:none;border:1px solid var(--hud-border);color:var(--hud-secondary);font-family:var(--hud-font-mono);font-size:9px;text-transform:uppercase;padding:2px 8px;cursor:pointer}.action-btn:hover{background:var(--hud-surface-high)}\n"] }]
        }], propDecorators: { columns: [{ type: i0.Input, args: [{ isSignal: true, alias: "columns", required: true }] }], rows: [{ type: i0.Input, args: [{ isSignal: true, alias: "rows", required: true }] }], actionClick: [{ type: i0.Output, args: ["actionClick"] }] } });

class HudFleetHubCard {
    card = input.required(...(ngDevMode ? [{ debugName: "card" }] : []));
    highlighted = input(false, ...(ngDevMode ? [{ debugName: "highlighted" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudFleetHubCard, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: HudFleetHubCard, isStandalone: true, selector: "hud-fleet-hub-card", inputs: { card: { classPropertyName: "card", publicName: "card", isSignal: true, isRequired: true, transformFunction: null }, highlighted: { classPropertyName: "highlighted", publicName: "highlighted", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class.highlighted": "highlighted()" } }, ngImport: i0, template: `
    <div class="label">{{ card().label }}</div>
    <div class="name">{{ card().name }}</div>
    <div class="score-row">
      <span class="score">{{ card().score }}</span>
      <span class="unit">{{ card().unit }}</span>
    </div>
  `, isInline: true, styles: [":host{display:block;background:var(--hud-surface-low);border:1px solid var(--hud-border);padding:12px 14px;font-family:var(--hud-font-mono);transition:border-color .15s}:host(.highlighted){border-color:var(--hud-primary);background:#f3e6000a}.label{font-size:9px;text-transform:uppercase;letter-spacing:.06em;color:var(--hud-text-muted);margin-bottom:4px}.name{font-size:13px;font-weight:700;color:var(--hud-text);text-transform:uppercase;margin-bottom:8px}.score-row{display:flex;align-items:baseline;gap:4px}.score{font-size:20px;font-weight:700;color:var(--hud-secondary)}.unit{font-size:10px;color:var(--hud-text-muted)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudFleetHubCard, decorators: [{
            type: Component,
            args: [{ selector: 'hud-fleet-hub-card', standalone: true, template: `
    <div class="label">{{ card().label }}</div>
    <div class="name">{{ card().name }}</div>
    <div class="score-row">
      <span class="score">{{ card().score }}</span>
      <span class="unit">{{ card().unit }}</span>
    </div>
  `, host: {
                        '[class.highlighted]': 'highlighted()',
                    }, styles: [":host{display:block;background:var(--hud-surface-low);border:1px solid var(--hud-border);padding:12px 14px;font-family:var(--hud-font-mono);transition:border-color .15s}:host(.highlighted){border-color:var(--hud-primary);background:#f3e6000a}.label{font-size:9px;text-transform:uppercase;letter-spacing:.06em;color:var(--hud-text-muted);margin-bottom:4px}.name{font-size:13px;font-weight:700;color:var(--hud-text);text-transform:uppercase;margin-bottom:8px}.score-row{display:flex;align-items:baseline;gap:4px}.score{font-size:20px;font-weight:700;color:var(--hud-secondary)}.unit{font-size:10px;color:var(--hud-text-muted)}\n"] }]
        }], propDecorators: { card: [{ type: i0.Input, args: [{ isSignal: true, alias: "card", required: true }] }], highlighted: [{ type: i0.Input, args: [{ isSignal: true, alias: "highlighted", required: false }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { HudComparisonRow, HudFleetHubCard, HudShipComparisonCard, HudTelemetryTable };
//# sourceMappingURL=scfools-hud-kit-comparison.mjs.map
