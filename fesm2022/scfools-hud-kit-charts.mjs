import * as i0 from '@angular/core';
import { input, Component, computed } from '@angular/core';

// packages/hud-kit/charts/chart.types.ts

class GroupedBarsComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    pct(value, group) {
        const max = Math.max(...group.entries.map(e => e.value));
        return max > 0 ? (value / max) * 100 : 0;
    }
    fmt(value) {
        if (value >= 1000)
            return (value / 1000).toFixed(1) + 'k';
        return value.toFixed(0);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: GroupedBarsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: GroupedBarsComponent, isStandalone: true, selector: "hud-grouped-bars, app-chart-grouped-bars", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (group of data(); track group.label) {
      <div class="group">
        <div class="group-label">{{ group.label }}</div>
        @for (entry of group.entries; track entry.name) {
          <div class="bar-row">
            <span class="bar-name">{{ entry.name }}</span>
            <div class="bar-track">
              <div class="bar-fill" [style.width.%]="pct(entry.value, group)" [style.background]="entry.color"></div>
            </div>
            <span class="bar-value">{{ fmt(entry.value) }}</span>
          </div>
        }
      </div>
    }
  `, isInline: true, styles: [":host{display:block}.group{margin-bottom:8px}.group-label{color:var(--hud-text-muted);font-size:10px;margin-bottom:3px}.bar-row{display:flex;align-items:center;gap:6px;margin-bottom:2px}.bar-name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar-track{flex:1;height:14px;background:var(--hud-surface-high);border-radius:2px;overflow:hidden}.bar-fill{height:100%;border-radius:2px;transition:width .3s}.bar-value{color:var(--hud-text-muted);font-size:10px;width:45px;flex-shrink:0}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: GroupedBarsComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-grouped-bars, app-chart-grouped-bars', standalone: true, template: `
    @for (group of data(); track group.label) {
      <div class="group">
        <div class="group-label">{{ group.label }}</div>
        @for (entry of group.entries; track entry.name) {
          <div class="bar-row">
            <span class="bar-name">{{ entry.name }}</span>
            <div class="bar-track">
              <div class="bar-fill" [style.width.%]="pct(entry.value, group)" [style.background]="entry.color"></div>
            </div>
            <span class="bar-value">{{ fmt(entry.value) }}</span>
          </div>
        }
      </div>
    }
  `, styles: [":host{display:block}.group{margin-bottom:8px}.group-label{color:var(--hud-text-muted);font-size:10px;margin-bottom:3px}.bar-row{display:flex;align-items:center;gap:6px;margin-bottom:2px}.bar-name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar-track{flex:1;height:14px;background:var(--hud-surface-high);border-radius:2px;overflow:hidden}.bar-fill{height:100%;border-radius:2px;transition:width .3s}.bar-value{color:var(--hud-text-muted);font-size:10px;width:45px;flex-shrink:0}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class StackedBarsComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    fmt(value) {
        if (value >= 1000)
            return (value / 1000).toFixed(1) + 'k';
        return value.toFixed(0);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: StackedBarsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: StackedBarsComponent, isStandalone: true, selector: "hud-stacked-bars, app-chart-stacked-bars", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (bar of data(); track bar.name) {
      <div class="row">
        <span class="name">{{ bar.name }}</span>
        <div class="track">
          @for (seg of bar.segments; track seg.label) {
            <div class="seg" [style.flex]="seg.value" [style.background]="seg.color"
              [title]="seg.label + ': ' + seg.value"></div>
          }
        </div>
        <span class="total">{{ fmt(bar.total) }}</span>
      </div>
    }
  `, isInline: true, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:4px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{display:flex;flex:1;height:18px;border-radius:2px;overflow:hidden}.seg{display:flex;align-items:center;justify-content:center;font-size:8px;color:#fff9}.total{color:var(--hud-text-muted);font-size:10px;width:40px;flex-shrink:0}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: StackedBarsComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-stacked-bars, app-chart-stacked-bars', standalone: true, template: `
    @for (bar of data(); track bar.name) {
      <div class="row">
        <span class="name">{{ bar.name }}</span>
        <div class="track">
          @for (seg of bar.segments; track seg.label) {
            <div class="seg" [style.flex]="seg.value" [style.background]="seg.color"
              [title]="seg.label + ': ' + seg.value"></div>
          }
        </div>
        <span class="total">{{ fmt(bar.total) }}</span>
      </div>
    }
  `, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:4px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{display:flex;flex:1;height:18px;border-radius:2px;overflow:hidden}.seg{display:flex;align-items:center;justify-content:center;font-size:8px;color:#fff9}.total{color:var(--hud-text-muted);font-size:10px;width:40px;flex-shrink:0}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class BulletChartComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    classAvg = input(...(ngDevMode ? [undefined, { debugName: "classAvg" }] : []));
    pct(value, group) {
        const max = Math.max(...group.entries.map(e => e.value)) * 1.2;
        return max > 0 ? (value / max) * 100 : 0;
    }
    avgPct(group) {
        const max = Math.max(...group.entries.map(e => e.value)) * 1.2;
        const avg = this.classAvg() ?? 0;
        return max > 0 ? (avg / max) * 100 : 50;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: BulletChartComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: BulletChartComponent, isStandalone: true, selector: "hud-bullet-chart, app-chart-bullet", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null }, classAvg: { classPropertyName: "classAvg", publicName: "classAvg", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    @for (group of data(); track group.label) {
      <div class="row">
        <span class="label">{{ group.label }}</span>
        <div class="track">
          <div class="range-bg"></div>
          <div class="range-mid" [style.width.%]="70"></div>
          @if (classAvg()) {
            <div class="marker" [style.left.%]="avgPct(group)"></div>
          }
          @for (entry of group.entries; track entry.name; let i = $index) {
            <div class="bar" [style.width.%]="pct(entry.value, group)"
              [style.background]="entry.color"
              [style.top.px]="2 + i * 5" [style.height.px]="i === 0 ? 8 : 5"></div>
          }
        </div>
      </div>
    }
  `, isInline: true, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:8px}.label{color:var(--hud-text-muted);font-size:10px;width:60px;text-align:right;flex-shrink:0}.track{flex:1;height:20px;background:var(--hud-surface-high);border-radius:2px;position:relative;overflow:hidden}.range-bg{position:absolute;inset:0;background:var(--hud-surface-high)}.range-mid{position:absolute;height:100%;background:var(--hud-surface-high)}.marker{position:absolute;height:100%;width:2px;background:var(--hud-text)}.bar{position:absolute;left:0;border-radius:1px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: BulletChartComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-bullet-chart, app-chart-bullet', standalone: true, template: `
    @for (group of data(); track group.label) {
      <div class="row">
        <span class="label">{{ group.label }}</span>
        <div class="track">
          <div class="range-bg"></div>
          <div class="range-mid" [style.width.%]="70"></div>
          @if (classAvg()) {
            <div class="marker" [style.left.%]="avgPct(group)"></div>
          }
          @for (entry of group.entries; track entry.name; let i = $index) {
            <div class="bar" [style.width.%]="pct(entry.value, group)"
              [style.background]="entry.color"
              [style.top.px]="2 + i * 5" [style.height.px]="i === 0 ? 8 : 5"></div>
          }
        </div>
      </div>
    }
  `, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:8px}.label{color:var(--hud-text-muted);font-size:10px;width:60px;text-align:right;flex-shrink:0}.track{flex:1;height:20px;background:var(--hud-surface-high);border-radius:2px;position:relative;overflow:hidden}.range-bg{position:absolute;inset:0;background:var(--hud-surface-high)}.range-mid{position:absolute;height:100%;background:var(--hud-surface-high)}.marker{position:absolute;height:100%;width:2px;background:var(--hud-text)}.bar{position:absolute;left:0;border-radius:1px}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], classAvg: [{ type: i0.Input, args: [{ isSignal: true, alias: "classAvg", required: false }] }] } });

class DotPlotComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    pct(value, group) {
        const max = Math.max(...group.entries.map(e => e.value));
        const min = Math.min(...group.entries.map(e => e.value));
        const range = max - min;
        return range > 0 ? ((value - min) / range) * 80 + 10 : 50;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: DotPlotComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: DotPlotComponent, isStandalone: true, selector: "hud-dot-plot, app-chart-dot-plot", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (group of data(); track group.label) {
      <div class="row">
        <span class="label">{{ group.label }}</span>
        <div class="track">
          <div class="line"></div>
          @for (entry of group.entries; track entry.name) {
            <div class="dot" [style.left.%]="pct(entry.value, group)" [style.background]="entry.color"
              [title]="entry.name + ': ' + entry.value"></div>
          }
        </div>
      </div>
    }
  `, isInline: true, styles: [":host{display:block}.row{display:flex;align-items:center;margin-bottom:10px}.label{color:var(--hud-text-muted);font-size:10px;width:60px;text-align:right;margin-right:8px;flex-shrink:0}.track{flex:1;position:relative;height:16px}.line{position:absolute;top:7px;left:0;right:0;height:1px;background:var(--hud-border)}.dot{position:absolute;top:2px;width:12px;height:12px;border-radius:50%;transform:translate(-50%)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: DotPlotComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-dot-plot, app-chart-dot-plot', standalone: true, template: `
    @for (group of data(); track group.label) {
      <div class="row">
        <span class="label">{{ group.label }}</span>
        <div class="track">
          <div class="line"></div>
          @for (entry of group.entries; track entry.name) {
            <div class="dot" [style.left.%]="pct(entry.value, group)" [style.background]="entry.color"
              [title]="entry.name + ': ' + entry.value"></div>
          }
        </div>
      </div>
    }
  `, styles: [":host{display:block}.row{display:flex;align-items:center;margin-bottom:10px}.label{color:var(--hud-text-muted);font-size:10px;width:60px;text-align:right;margin-right:8px;flex-shrink:0}.track{flex:1;position:relative;height:16px}.line{position:absolute;top:7px;left:0;right:0;height:1px;background:var(--hud-border)}.dot{position:absolute;top:2px;width:12px;height:12px;border-radius:50%;transform:translate(-50%)}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class StealthMeterComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    label = input(...(ngDevMode ? [undefined, { debugName: "label" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: StealthMeterComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: StealthMeterComponent, isStandalone: true, selector: "hud-stealth-meter, app-chart-stealth-meter", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    @if (label()) {
      <div class="section-label">{{ label() }}</div>
    }
    @for (entry of data(); track entry.name) {
      <div class="row">
        <span class="name">{{ entry.name }}</span>
        <div class="track">
          <div class="marker" [style.left.%]="entry.position * 100" [style.background]="entry.color"></div>
        </div>
      </div>
    }
    <div class="labels"><span>Ghost</span><span>Loud</span></div>
  `, isInline: true, styles: [":host{display:block}.section-label{color:var(--hud-text-muted);font-size:9px;margin-bottom:4px}.row{display:flex;align-items:center;gap:6px;margin-bottom:4px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:14px;background:linear-gradient(90deg,#1a3a1a,#3a3a1a,#3a1a1a);border-radius:2px;position:relative}.marker{position:absolute;top:-1px;width:3px;height:16px;border-radius:1px}.labels{display:flex;justify-content:space-between;color:var(--hud-text-muted);font-size:8px;padding:0 56px;opacity:.5}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: StealthMeterComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-stealth-meter, app-chart-stealth-meter', standalone: true, template: `
    @if (label()) {
      <div class="section-label">{{ label() }}</div>
    }
    @for (entry of data(); track entry.name) {
      <div class="row">
        <span class="name">{{ entry.name }}</span>
        <div class="track">
          <div class="marker" [style.left.%]="entry.position * 100" [style.background]="entry.color"></div>
        </div>
      </div>
    }
    <div class="labels"><span>Ghost</span><span>Loud</span></div>
  `, styles: [":host{display:block}.section-label{color:var(--hud-text-muted);font-size:9px;margin-bottom:4px}.row{display:flex;align-items:center;gap:6px;margin-bottom:4px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:14px;background:linear-gradient(90deg,#1a3a1a,#3a3a1a,#3a1a1a);border-radius:2px;position:relative}.marker{position:absolute;top:-1px;width:3px;height:16px;border-radius:1px}.labels{display:flex;justify-content:space-between;color:var(--hud-text-muted);font-size:8px;padding:0 56px;opacity:.5}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }] } });

class TtkBarsComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    note = input(...(ngDevMode ? [undefined, { debugName: "note" }] : []));
    max = 0;
    pct(value) {
        const m = Math.max(...this.data().map(e => e.value));
        return m > 0 ? (value / m) * 100 : 0;
    }
    fmtTime(seconds) {
        if (seconds >= 60)
            return Math.floor(seconds / 60) + 'm ' + (seconds % 60).toFixed(0) + 's';
        return seconds.toFixed(1) + 's';
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: TtkBarsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: TtkBarsComponent, isStandalone: true, selector: "hud-ttk-bars, app-chart-ttk-bars", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null }, note: { classPropertyName: "note", publicName: "note", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    @for (entry of data(); track entry.name) {
      <div class="row">
        <span class="name">{{ entry.name }}</span>
        <div class="track">
          <div class="bar" [style.width.%]="pct(entry.value)"
            [style.background]="'linear-gradient(90deg, ' + entry.color + '44, ' + entry.color + ')'">
            <span class="val">{{ fmtTime(entry.value) }}</span>
          </div>
        </div>
      </div>
    }
    @if (note()) {
      <div class="note">{{ note() }}</div>
    }
  `, isInline: true, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:6px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:20px;background:var(--hud-surface-high);border-radius:2px;overflow:hidden}.bar{height:100%;border-radius:2px;display:flex;align-items:center;padding-left:6px}.val{font-size:10px;color:#fffc}.note{color:var(--hud-text-muted);font-size:9px;margin-top:4px;opacity:.6}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: TtkBarsComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-ttk-bars, app-chart-ttk-bars', standalone: true, template: `
    @for (entry of data(); track entry.name) {
      <div class="row">
        <span class="name">{{ entry.name }}</span>
        <div class="track">
          <div class="bar" [style.width.%]="pct(entry.value)"
            [style.background]="'linear-gradient(90deg, ' + entry.color + '44, ' + entry.color + ')'">
            <span class="val">{{ fmtTime(entry.value) }}</span>
          </div>
        </div>
      </div>
    }
    @if (note()) {
      <div class="note">{{ note() }}</div>
    }
  `, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:6px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:20px;background:var(--hud-surface-high);border-radius:2px;overflow:hidden}.bar{height:100%;border-radius:2px;display:flex;align-items:center;padding-left:6px}.val{font-size:10px;color:#fffc}.note{color:var(--hud-text-muted);font-size:9px;margin-top:4px;opacity:.6}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], note: [{ type: i0.Input, args: [{ isSignal: true, alias: "note", required: false }] }] } });

class ShieldBubblesComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    size(value) {
        const max = Math.max(...this.data().map(b => b.value));
        const min = 35;
        const range = 80;
        return max > 0 ? min + (value / max) * range : min;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ShieldBubblesComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: ShieldBubblesComponent, isStandalone: true, selector: "hud-shield-bubbles, app-chart-shield-bubbles", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="row">
      @for (b of data(); track b.name) {
        <div class="item">
          <div class="bubble"
            [style.width.px]="size(b.value)"
            [style.height.px]="size(b.value)"
            [style.background]="b.color + '20'"
            [style.border-color]="b.color + '80'">
            <span class="val" [style.color]="b.color">{{ b.label }}</span>
            @if (b.sublabel) {
              <span class="sub">{{ b.sublabel }}</span>
            }
          </div>
          <span class="name">{{ b.name }}</span>
        </div>
      }
    </div>
  `, isInline: true, styles: [":host{display:block}.row{display:flex;justify-content:center;gap:18px;align-items:flex-end}.item{display:flex;flex-direction:column;align-items:center;gap:4px}.bubble{border-radius:50%;border:2px solid;display:flex;align-items:center;justify-content:center;flex-direction:column}.val{font-size:10px;font-weight:600}.sub{font-size:8px;color:#fff6}.name{color:var(--hud-text-muted);font-size:10px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ShieldBubblesComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-shield-bubbles, app-chart-shield-bubbles', standalone: true, template: `
    <div class="row">
      @for (b of data(); track b.name) {
        <div class="item">
          <div class="bubble"
            [style.width.px]="size(b.value)"
            [style.height.px]="size(b.value)"
            [style.background]="b.color + '20'"
            [style.border-color]="b.color + '80'">
            <span class="val" [style.color]="b.color">{{ b.label }}</span>
            @if (b.sublabel) {
              <span class="sub">{{ b.sublabel }}</span>
            }
          </div>
          <span class="name">{{ b.name }}</span>
        </div>
      }
    </div>
  `, styles: [":host{display:block}.row{display:flex;justify-content:center;gap:18px;align-items:flex-end}.item{display:flex;flex-direction:column;align-items:center;gap:4px}.bubble{border-radius:50%;border:2px solid;display:flex;align-items:center;justify-content:center;flex-direction:column}.val{font-size:10px;font-weight:600}.sub{font-size:8px;color:#fff6}.name{color:var(--hud-text-muted);font-size:10px}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class GaugeRingsComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    label = input(...(ngDevMode ? [undefined, { debugName: "label" }] : []));
    ringSize = input(56, ...(ngDevMode ? [{ debugName: "ringSize" }] : []));
    gradient(b) {
        const max = Math.max(...this.data().map(e => e.value));
        const pct = max > 0 ? (b.value / max) * 100 : 0;
        return `conic-gradient(${b.color} 0% ${pct}%, var(--hud-surface-high) ${pct}% 100%)`;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: GaugeRingsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: GaugeRingsComponent, isStandalone: true, selector: "hud-gauge-rings, app-chart-gauge-rings", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, ringSize: { classPropertyName: "ringSize", publicName: "ringSize", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    @if (label()) {
      <div class="section-label">{{ label() }}</div>
    }
    <div class="row">
      @for (b of data(); track b.name) {
        <div class="item">
          <div class="ring"
            [style.width.px]="ringSize()"
            [style.height.px]="ringSize()"
            [style.background]="gradient(b)">
            <span class="val">{{ b.label }}</span>
          </div>
          <span class="name">{{ b.name }}</span>
        </div>
      }
    </div>
  `, isInline: true, styles: [":host{display:block}.section-label{color:var(--hud-text-muted);font-size:9px;text-align:center;margin-bottom:4px}.row{display:flex;justify-content:space-around}.item{display:flex;flex-direction:column;align-items:center;gap:4px}.ring{border-radius:50%;display:flex;align-items:center;justify-content:center}.val{font-size:12px;font-weight:600;color:var(--hud-text)}.name{color:var(--hud-text-muted);font-size:10px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: GaugeRingsComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-gauge-rings, app-chart-gauge-rings', standalone: true, template: `
    @if (label()) {
      <div class="section-label">{{ label() }}</div>
    }
    <div class="row">
      @for (b of data(); track b.name) {
        <div class="item">
          <div class="ring"
            [style.width.px]="ringSize()"
            [style.height.px]="ringSize()"
            [style.background]="gradient(b)">
            <span class="val">{{ b.label }}</span>
          </div>
          <span class="name">{{ b.name }}</span>
        </div>
      }
    </div>
  `, styles: [":host{display:block}.section-label{color:var(--hud-text-muted);font-size:9px;text-align:center;margin-bottom:4px}.row{display:flex;justify-content:space-around}.item{display:flex;flex-direction:column;align-items:center;gap:4px}.ring{border-radius:50%;display:flex;align-items:center;justify-content:center}.val{font-size:12px;font-weight:600;color:var(--hud-text)}.name{color:var(--hud-text-muted);font-size:10px}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], ringSize: [{ type: i0.Input, args: [{ isSignal: true, alias: "ringSize", required: false }] }] } });

class ScoreRingsComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ScoreRingsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: ScoreRingsComponent, isStandalone: true, selector: "hud-score-rings, app-chart-score-rings", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="row">
      @for (s of data(); track s.name) {
        <div class="item">
          <div class="ring"
            [style.background]="'conic-gradient(' + s.color + ' 0% ' + s.score + '%, var(--hud-surface-high) ' + s.score + '% 100%)'">
            <div class="inner">
              <span class="val" [style.color]="s.color">{{ s.score }}</span>
            </div>
          </div>
          <span class="name">{{ s.name }}</span>
          <span class="label" [style.color]="s.color">{{ s.label }}</span>
        </div>
      }
    </div>
  `, isInline: true, styles: [":host{display:block}.row{display:flex;justify-content:center;gap:24px}.item{display:flex;flex-direction:column;align-items:center;gap:3px}.ring{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center}.inner{width:40px;height:40px;border-radius:50%;background:var(--hud-surface-mid);display:flex;align-items:center;justify-content:center}.val{font-size:16px;font-weight:700}.name{color:var(--hud-text-muted);font-size:10px}.label{font-size:9px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ScoreRingsComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-score-rings, app-chart-score-rings', standalone: true, template: `
    <div class="row">
      @for (s of data(); track s.name) {
        <div class="item">
          <div class="ring"
            [style.background]="'conic-gradient(' + s.color + ' 0% ' + s.score + '%, var(--hud-surface-high) ' + s.score + '% 100%)'">
            <div class="inner">
              <span class="val" [style.color]="s.color">{{ s.score }}</span>
            </div>
          </div>
          <span class="name">{{ s.name }}</span>
          <span class="label" [style.color]="s.color">{{ s.label }}</span>
        </div>
      }
    </div>
  `, styles: [":host{display:block}.row{display:flex;justify-content:center;gap:24px}.item{display:flex;flex-direction:column;align-items:center;gap:3px}.ring{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center}.inner{width:40px;height:40px;border-radius:50%;background:var(--hud-surface-mid);display:flex;align-items:center;justify-content:center}.val{font-size:16px;font-weight:700}.name{color:var(--hud-text-muted);font-size:10px}.label{font-size:9px}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class HeatmapGridComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    columns = input.required(...(ngDevMode ? [{ debugName: "columns" }] : []));
    gridCols() {
        const cols = this.columns().length;
        return `60px repeat(${cols}, 1fr)`;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HeatmapGridComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HeatmapGridComponent, isStandalone: true, selector: "hud-heatmap-grid, app-chart-heatmap-grid", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null }, columns: { classPropertyName: "columns", publicName: "columns", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="grid" [style.grid-template-columns]="gridCols()">
      <!-- Header row -->
      <div class="corner"></div>
      @for (col of columns(); track col) {
        <div class="col-header">{{ col }}</div>
      }
      <!-- Data rows -->
      @for (row of data(); track row.label) {
        <div class="row-label">{{ row.label }}</div>
        @for (cell of row.cells; track $index) {
          <div class="cell"
            [style.background]="cell.color"
            [style.opacity]="0.15 + cell.intensity * 0.65">
            {{ cell.value }}
          </div>
        }
      }
    </div>
  `, isInline: true, styles: [":host{display:block}.grid{display:grid;gap:2px}.col-header{color:var(--hud-text-muted);font-size:9px;text-align:center;display:flex;align-items:center;justify-content:center}.row-label{color:var(--hud-text-muted);font-size:10px;display:flex;align-items:center}.cell{border-radius:3px;height:26px;display:flex;align-items:center;justify-content:center;font-size:10px;color:var(--hud-text)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HeatmapGridComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-heatmap-grid, app-chart-heatmap-grid', standalone: true, template: `
    <div class="grid" [style.grid-template-columns]="gridCols()">
      <!-- Header row -->
      <div class="corner"></div>
      @for (col of columns(); track col) {
        <div class="col-header">{{ col }}</div>
      }
      <!-- Data rows -->
      @for (row of data(); track row.label) {
        <div class="row-label">{{ row.label }}</div>
        @for (cell of row.cells; track $index) {
          <div class="cell"
            [style.background]="cell.color"
            [style.opacity]="0.15 + cell.intensity * 0.65">
            {{ cell.value }}
          </div>
        }
      }
    </div>
  `, styles: [":host{display:block}.grid{display:grid;gap:2px}.col-header{color:var(--hud-text-muted);font-size:9px;text-align:center;display:flex;align-items:center;justify-content:center}.row-label{color:var(--hud-text-muted);font-size:10px;display:flex;align-items:center}.cell{border-radius:3px;height:26px;display:flex;align-items:center;justify-content:center;font-size:10px;color:var(--hud-text)}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], columns: [{ type: i0.Input, args: [{ isSignal: true, alias: "columns", required: true }] }] } });

class WaterfallBarsComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    segPct(value) {
        const max = Math.max(...this.data().map(b => b.total));
        return max > 0 ? (value / max) * 100 : 0;
    }
    fmt(value) {
        if (value >= 1000)
            return (value / 1000).toFixed(1) + 'k';
        return value.toFixed(0);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: WaterfallBarsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: WaterfallBarsComponent, isStandalone: true, selector: "hud-waterfall-bars, app-chart-waterfall", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (bar of data(); track bar.name) {
      <div class="row">
        <span class="name">{{ bar.name }}</span>
        <div class="track">
          @for (seg of bar.segments; track seg.label; let i = $index) {
            <div class="seg" [style.width.%]="segPct(seg.value)" [style.background]="seg.color"
              [title]="seg.label + ': ' + fmt(seg.value)"></div>
          }
        </div>
        <span class="total">{{ fmt(bar.total) }}</span>
      </div>
    }
  `, isInline: true, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:5px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:18px;background:var(--hud-surface-high);border-radius:2px;position:relative;overflow:hidden;display:flex}.seg{height:100%}.total{color:var(--hud-text-muted);font-size:10px;width:40px;flex-shrink:0}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: WaterfallBarsComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-waterfall-bars, app-chart-waterfall', standalone: true, template: `
    @for (bar of data(); track bar.name) {
      <div class="row">
        <span class="name">{{ bar.name }}</span>
        <div class="track">
          @for (seg of bar.segments; track seg.label; let i = $index) {
            <div class="seg" [style.width.%]="segPct(seg.value)" [style.background]="seg.color"
              [title]="seg.label + ': ' + fmt(seg.value)"></div>
          }
        </div>
        <span class="total">{{ fmt(bar.total) }}</span>
      </div>
    }
  `, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:5px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:18px;background:var(--hud-surface-high);border-radius:2px;position:relative;overflow:hidden;display:flex}.seg{height:100%}.total{color:var(--hud-text-muted);font-size:10px;width:40px;flex-shrink:0}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class BalanceBeamComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    halfPct(value) {
        const max = Math.max(...this.data().flatMap(e => [e.left, e.right]));
        return max > 0 ? (value / max) * 48 : 0;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: BalanceBeamComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: BalanceBeamComponent, isStandalone: true, selector: "hud-balance-beam, app-chart-balance-beam", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (entry of data(); track entry.name) {
      <div class="row">
        <span class="name">{{ entry.name }}</span>
        <div class="track">
          <div class="center-line"></div>
          <div class="left-bar" [style.width.%]="halfPct(entry.left)" [style.background]="entry.leftColor"></div>
          <div class="right-bar" [style.width.%]="halfPct(entry.right)" [style.background]="entry.rightColor"></div>
          @if (entry.left > entry.right) {
            <div class="delta-marker" [style.right.%]="50 + halfPct(entry.right)"
              [style.width.%]="halfPct(entry.left) - halfPct(entry.right)">
              <span class="delta-label" [style.color]="entry.leftColor">{{ entry.deltaLabel }}</span>
            </div>
          } @else if (entry.right > entry.left) {
            <div class="delta-marker" [style.left.%]="50 + halfPct(entry.left)"
              [style.width.%]="halfPct(entry.right) - halfPct(entry.left)">
              <span class="delta-label" [style.color]="entry.rightColor">{{ entry.deltaLabel }}</span>
            </div>
          }
        </div>
      </div>
    }
  `, isInline: true, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:8px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:20px;position:relative;background:var(--hud-surface-high);border-radius:2px;overflow:hidden}.center-line{position:absolute;left:50%;width:1px;height:100%;background:var(--hud-border)}.left-bar{position:absolute;right:50%;height:100%;border-radius:2px 0 0 2px;opacity:.5}.right-bar{position:absolute;left:50%;height:100%;border-radius:0 2px 2px 0;opacity:.5}.delta-marker{position:absolute;top:-14px}.delta-label{font-size:9px;font-weight:600}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: BalanceBeamComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-balance-beam, app-chart-balance-beam', standalone: true, template: `
    @for (entry of data(); track entry.name) {
      <div class="row">
        <span class="name">{{ entry.name }}</span>
        <div class="track">
          <div class="center-line"></div>
          <div class="left-bar" [style.width.%]="halfPct(entry.left)" [style.background]="entry.leftColor"></div>
          <div class="right-bar" [style.width.%]="halfPct(entry.right)" [style.background]="entry.rightColor"></div>
          @if (entry.left > entry.right) {
            <div class="delta-marker" [style.right.%]="50 + halfPct(entry.right)"
              [style.width.%]="halfPct(entry.left) - halfPct(entry.right)">
              <span class="delta-label" [style.color]="entry.leftColor">{{ entry.deltaLabel }}</span>
            </div>
          } @else if (entry.right > entry.left) {
            <div class="delta-marker" [style.left.%]="50 + halfPct(entry.left)"
              [style.width.%]="halfPct(entry.right) - halfPct(entry.left)">
              <span class="delta-label" [style.color]="entry.rightColor">{{ entry.deltaLabel }}</span>
            </div>
          }
        </div>
      </div>
    }
  `, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:8px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:20px;position:relative;background:var(--hud-surface-high);border-radius:2px;overflow:hidden}.center-line{position:absolute;left:50%;width:1px;height:100%;background:var(--hud-border)}.left-bar{position:absolute;right:50%;height:100%;border-radius:2px 0 0 2px;opacity:.5}.right-bar{position:absolute;left:50%;height:100%;border-radius:0 2px 2px 0;opacity:.5}.delta-marker{position:absolute;top:-14px}.delta-label{font-size:9px;font-weight:600}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class PowerFlowComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    fmt(value) {
        if (value >= 1000)
            return (value / 1000).toFixed(1) + 'kw';
        return value + 'w';
    }
    pct(value, total) {
        return total > 0 ? Math.round((value / total) * 100).toString() : '0';
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: PowerFlowComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: PowerFlowComponent, isStandalone: true, selector: "hud-power-flow, app-chart-power-flow", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (entry of data(); track entry.name) {
      <div class="flow-row">
        <div class="ship-label">{{ entry.name }} — {{ fmt(entry.total) }}</div>
        <div class="flow">
          <div class="source">{{ fmt(entry.total) }}</div>
          <div class="arrow">\u2192</div>
          <div class="consumers">
            @for (seg of entry.segments; track seg.label) {
              <div class="consumer" [style.flex]="seg.value" [style.background]="seg.color"
                [title]="seg.label + ': ' + pct(seg.value, entry.total) + '%'">
                {{ seg.label }}
              </div>
            }
          </div>
        </div>
      </div>
    }
  `, isInline: true, styles: [":host{display:block}.flow-row{margin-bottom:10px}.ship-label{color:var(--hud-text-muted);font-size:9px;margin-bottom:3px}.flow{display:flex;align-items:center;height:22px}.source{padding:2px 6px;font-size:9px;color:var(--hud-text);background:var(--hud-surface-high);border-radius:2px;white-space:nowrap}.arrow{color:var(--hud-text-muted);font-size:9px;margin:0 3px}.consumers{display:flex;gap:1px;flex:1}.consumer{border-radius:1px;display:flex;align-items:center;justify-content:center;font-size:8px;color:#fff9;overflow:hidden}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: PowerFlowComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-power-flow, app-chart-power-flow', standalone: true, template: `
    @for (entry of data(); track entry.name) {
      <div class="flow-row">
        <div class="ship-label">{{ entry.name }} — {{ fmt(entry.total) }}</div>
        <div class="flow">
          <div class="source">{{ fmt(entry.total) }}</div>
          <div class="arrow">\u2192</div>
          <div class="consumers">
            @for (seg of entry.segments; track seg.label) {
              <div class="consumer" [style.flex]="seg.value" [style.background]="seg.color"
                [title]="seg.label + ': ' + pct(seg.value, entry.total) + '%'">
                {{ seg.label }}
              </div>
            }
          </div>
        </div>
      </div>
    }
  `, styles: [":host{display:block}.flow-row{margin-bottom:10px}.ship-label{color:var(--hud-text-muted);font-size:9px;margin-bottom:3px}.flow{display:flex;align-items:center;height:22px}.source{padding:2px 6px;font-size:9px;color:var(--hud-text);background:var(--hud-surface-high);border-radius:2px;white-space:nowrap}.arrow{color:var(--hud-text-muted);font-size:9px;margin:0 3px}.consumers{display:flex;gap:1px;flex:1}.consumer{border-radius:1px;display:flex;align-items:center;justify-content:center;font-size:8px;color:#fff9;overflow:hidden}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class ThermometerComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ThermometerComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: ThermometerComponent, isStandalone: true, selector: "hud-thermometer, app-chart-thermometer", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="row">
      @for (t of data(); track t.name) {
        <div class="item">
          <div class="tube">
            <div class="fill" [style.height.%]="t.fill * 100"></div>
            <div class="threshold" [style.bottom.%]="t.threshold * 100"></div>
          </div>
          <span class="headroom" [style.color]="t.fill < t.threshold ? 'var(--success)' : 'var(--warning)'">
            {{ t.headroomLabel }}
          </span>
          <span class="name">{{ t.name }}</span>
        </div>
      }
    </div>
  `, isInline: true, styles: [":host{display:block}.row{display:flex;justify-content:space-around}.item{display:flex;flex-direction:column;align-items:center;gap:3px}.tube{width:24px;height:80px;background:var(--hud-surface-high);border-radius:12px;position:relative;overflow:hidden;border:1px solid var(--hud-border)}.fill{position:absolute;bottom:0;width:100%;background:linear-gradient(to top,#ff4a4a,#ff8a4a);border-radius:0 0 12px 12px}.threshold{position:absolute;left:50%;width:16px;height:2px;background:var(--success);transform:translate(-50%)}.headroom{font-size:9px}.name{color:var(--hud-text-muted);font-size:9px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ThermometerComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-thermometer, app-chart-thermometer', standalone: true, template: `
    <div class="row">
      @for (t of data(); track t.name) {
        <div class="item">
          <div class="tube">
            <div class="fill" [style.height.%]="t.fill * 100"></div>
            <div class="threshold" [style.bottom.%]="t.threshold * 100"></div>
          </div>
          <span class="headroom" [style.color]="t.fill < t.threshold ? 'var(--success)' : 'var(--warning)'">
            {{ t.headroomLabel }}
          </span>
          <span class="name">{{ t.name }}</span>
        </div>
      }
    </div>
  `, styles: [":host{display:block}.row{display:flex;justify-content:space-around}.item{display:flex;flex-direction:column;align-items:center;gap:3px}.tube{width:24px;height:80px;background:var(--hud-surface-high);border-radius:12px;position:relative;overflow:hidden;border:1px solid var(--hud-border)}.fill{position:absolute;bottom:0;width:100%;background:linear-gradient(to top,#ff4a4a,#ff8a4a);border-radius:0 0 12px 12px}.threshold{position:absolute;left:50%;width:16px;height:2px;background:var(--success);transform:translate(-50%)}.headroom{font-size:9px}.name{color:var(--hud-text-muted);font-size:9px}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class RadarChartComponent {
    axes = input.required(...(ngDevMode ? [{ debugName: "axes" }] : []));
    seriesData = input.required(...(ngDevMode ? [{ debugName: "seriesData" }] : []));
    svgSize = input(180, ...(ngDevMode ? [{ debugName: "svgSize" }] : []));
    axisIndices = computed(() => this.axes().map((_, i) => i), ...(ngDevMode ? [{ debugName: "axisIndices" }] : []));
    center() { return this.svgSize() / 2; }
    radius() { return this.svgSize() / 2 - 20; }
    axisAngle(i) {
        return (Math.PI * 2 * i) / this.axes().length - Math.PI / 2;
    }
    axisPoint(i, fraction) {
        const angle = this.axisAngle(i);
        return [
            this.center() + Math.cos(angle) * this.radius() * fraction,
            this.center() + Math.sin(angle) * this.radius() * fraction,
        ];
    }
    labelPoint(i) {
        const angle = this.axisAngle(i);
        const r = this.radius() + 12;
        return [this.center() + Math.cos(angle) * r, this.center() + Math.sin(angle) * r + 3];
    }
    gridPoints(fraction) {
        return this.axes().map((_, i) => this.axisPoint(i, fraction).join(',')).join(' ');
    }
    seriesPoints(series) {
        return series.values.map((v, i) => {
            const fraction = this.axes()[i].max > 0 ? v / this.axes()[i].max : 0;
            return this.axisPoint(i, fraction).join(',');
        }).join(' ');
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: RadarChartComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: RadarChartComponent, isStandalone: true, selector: "hud-radar-chart, app-chart-radar", inputs: { axes: { classPropertyName: "axes", publicName: "axes", isSignal: true, isRequired: true, transformFunction: null }, seriesData: { classPropertyName: "seriesData", publicName: "seriesData", isSignal: true, isRequired: true, transformFunction: null }, svgSize: { classPropertyName: "svgSize", publicName: "svgSize", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <svg [attr.width]="svgSize()" [attr.height]="svgSize()" [attr.viewBox]="'0 0 ' + svgSize() + ' ' + svgSize()" style="display:block;margin:0 auto">
      <!-- Grid rings -->
      @for (ring of [0.33, 0.66, 1]; track ring) {
        <polygon [attr.points]="gridPoints(ring)" fill="none" stroke="var(--hud-border)" stroke-width="0.5"/>
      }
      <!-- Axis lines -->
      @for (i of axisIndices(); track i) {
        <line [attr.x1]="center()" [attr.y1]="center()"
          [attr.x2]="axisPoint(i, 1)[0]" [attr.y2]="axisPoint(i, 1)[1]"
          stroke="var(--hud-border)" stroke-width="0.5"/>
        <text [attr.x]="labelPoint(i)[0]" [attr.y]="labelPoint(i)[1]"
          text-anchor="middle" fill="var(--hud-text-muted)" font-size="8">{{ axes()[i].label }}</text>
      }
      <!-- Series polygons -->
      @for (series of seriesData(); track series.name) {
        <polygon [attr.points]="seriesPoints(series)" [attr.fill]="series.color + '18'"
          [attr.stroke]="series.color" stroke-width="1.5"/>
      }
    </svg>
  `, isInline: true, styles: [":host{display:block}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: RadarChartComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-radar-chart, app-chart-radar', standalone: true, template: `
    <svg [attr.width]="svgSize()" [attr.height]="svgSize()" [attr.viewBox]="'0 0 ' + svgSize() + ' ' + svgSize()" style="display:block;margin:0 auto">
      <!-- Grid rings -->
      @for (ring of [0.33, 0.66, 1]; track ring) {
        <polygon [attr.points]="gridPoints(ring)" fill="none" stroke="var(--hud-border)" stroke-width="0.5"/>
      }
      <!-- Axis lines -->
      @for (i of axisIndices(); track i) {
        <line [attr.x1]="center()" [attr.y1]="center()"
          [attr.x2]="axisPoint(i, 1)[0]" [attr.y2]="axisPoint(i, 1)[1]"
          stroke="var(--hud-border)" stroke-width="0.5"/>
        <text [attr.x]="labelPoint(i)[0]" [attr.y]="labelPoint(i)[1]"
          text-anchor="middle" fill="var(--hud-text-muted)" font-size="8">{{ axes()[i].label }}</text>
      }
      <!-- Series polygons -->
      @for (series of seriesData(); track series.name) {
        <polygon [attr.points]="seriesPoints(series)" [attr.fill]="series.color + '18'"
          [attr.stroke]="series.color" stroke-width="1.5"/>
      }
    </svg>
  `, styles: [":host{display:block}\n"] }]
        }], propDecorators: { axes: [{ type: i0.Input, args: [{ isSignal: true, alias: "axes", required: true }] }], seriesData: [{ type: i0.Input, args: [{ isSignal: true, alias: "seriesData", required: true }] }], svgSize: [{ type: i0.Input, args: [{ isSignal: true, alias: "svgSize", required: false }] }] } });

class ScatterPlotComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    xLabel = input('', ...(ngDevMode ? [{ debugName: "xLabel" }] : []));
    yLabel = input('', ...(ngDevMode ? [{ debugName: "yLabel" }] : []));
    height = input(140, ...(ngDevMode ? [{ debugName: "height" }] : []));
    xPct(x) {
        const vals = this.data().map(p => p.x);
        const min = Math.min(...vals);
        const max = Math.max(...vals);
        const range = max - min;
        return range > 0 ? ((x - min) / range) * 70 + 15 : 50;
    }
    yPct(y) {
        const vals = this.data().map(p => p.y);
        const min = Math.min(...vals);
        const max = Math.max(...vals);
        const range = max - min;
        return range > 0 ? ((y - min) / range) * 70 + 15 : 50;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ScatterPlotComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: ScatterPlotComponent, isStandalone: true, selector: "hud-scatter-plot, app-chart-scatter", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null }, xLabel: { classPropertyName: "xLabel", publicName: "xLabel", isSignal: true, isRequired: false, transformFunction: null }, yLabel: { classPropertyName: "yLabel", publicName: "yLabel", isSignal: true, isRequired: false, transformFunction: null }, height: { classPropertyName: "height", publicName: "height", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="wrap" [style.height.px]="height()">
      @for (p of data(); track p.name) {
        <div class="dot"
          [style.left.%]="xPct(p.x)" [style.bottom.%]="yPct(p.y)"
          [style.width.px]="p.size" [style.height.px]="p.size"
          [style.background]="p.color + '30'" [style.border-color]="p.color"
          [title]="p.name">
        </div>
        <div class="label"
          [style.left.%]="xPct(p.x)" [style.bottom.%]="yPct(p.y)"
          [style.color]="p.color">{{ p.name }}</div>
      }
      <div class="axis-x">{{ xLabel() }} \u2192</div>
      <div class="axis-y">{{ yLabel() }} \u2192</div>
    </div>
  `, isInline: true, styles: [":host{display:block}.wrap{position:relative;width:100%;background:var(--hud-surface-high);border-radius:3px;border:1px solid var(--hud-border)}.dot{position:absolute;border-radius:50%;border:2px solid;transform:translate(-50%,50%)}.label{position:absolute;transform:translate(-50%,16px);font-size:9px}.axis-x{position:absolute;bottom:-14px;left:50%;transform:translate(-50%);color:var(--hud-text-muted);font-size:8px}.axis-y{position:absolute;left:-4px;top:50%;transform:translateY(-50%) rotate(-90deg);color:var(--hud-text-muted);font-size:8px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ScatterPlotComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-scatter-plot, app-chart-scatter', standalone: true, template: `
    <div class="wrap" [style.height.px]="height()">
      @for (p of data(); track p.name) {
        <div class="dot"
          [style.left.%]="xPct(p.x)" [style.bottom.%]="yPct(p.y)"
          [style.width.px]="p.size" [style.height.px]="p.size"
          [style.background]="p.color + '30'" [style.border-color]="p.color"
          [title]="p.name">
        </div>
        <div class="label"
          [style.left.%]="xPct(p.x)" [style.bottom.%]="yPct(p.y)"
          [style.color]="p.color">{{ p.name }}</div>
      }
      <div class="axis-x">{{ xLabel() }} \u2192</div>
      <div class="axis-y">{{ yLabel() }} \u2192</div>
    </div>
  `, styles: [":host{display:block}.wrap{position:relative;width:100%;background:var(--hud-surface-high);border-radius:3px;border:1px solid var(--hud-border)}.dot{position:absolute;border-radius:50%;border:2px solid;transform:translate(-50%,50%)}.label{position:absolute;transform:translate(-50%,16px);font-size:9px}.axis-x{position:absolute;bottom:-14px;left:50%;transform:translate(-50%);color:var(--hud-text-muted);font-size:8px}.axis-y{position:absolute;left:-4px;top:50%;transform:translateY(-50%) rotate(-90deg);color:var(--hud-text-muted);font-size:8px}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], xLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "xLabel", required: false }] }], yLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "yLabel", required: false }] }], height: [{ type: i0.Input, args: [{ isSignal: true, alias: "height", required: false }] }] } });

class DetectionRingsComponent {
    groups = input.required(...(ngDevMode ? [{ debugName: "groups" }] : []));
    sortedEntries(entries) {
        return [...entries].sort((a, b) => b.value - a.value);
    }
    ringInset(value, entries) {
        const max = Math.max(...entries.map(e => e.value));
        const fraction = max > 0 ? value / max : 1;
        return Math.round((1 - fraction) * 25);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: DetectionRingsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: DetectionRingsComponent, isStandalone: true, selector: "hud-detection-rings, app-chart-detection-rings", inputs: { groups: { classPropertyName: "groups", publicName: "groups", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="row">
      @for (group of groups(); track group.label) {
        <div class="item">
          <div class="ring-wrap">
            @for (entry of sortedEntries(group.entries); track entry.name) {
              <div class="ring"
                [style.inset.px]="ringInset(entry.value, group.entries)"
                [style.border-color]="entry.color + '50'"
                [style.background]="entry.color + '08'">
              </div>
            }
          </div>
          <span class="label">{{ group.label }}</span>
        </div>
      }
    </div>
  `, isInline: true, styles: [":host{display:block}.row{display:flex;justify-content:center;gap:16px}.item{display:flex;flex-direction:column;align-items:center;gap:4px}.ring-wrap{position:relative;width:60px;height:60px}.ring{position:absolute;border-radius:50%;border:2px solid;display:flex;align-items:center;justify-content:center}.label{color:var(--hud-text-muted);font-size:9px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: DetectionRingsComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-detection-rings, app-chart-detection-rings', standalone: true, template: `
    <div class="row">
      @for (group of groups(); track group.label) {
        <div class="item">
          <div class="ring-wrap">
            @for (entry of sortedEntries(group.entries); track entry.name) {
              <div class="ring"
                [style.inset.px]="ringInset(entry.value, group.entries)"
                [style.border-color]="entry.color + '50'"
                [style.background]="entry.color + '08'">
              </div>
            }
          </div>
          <span class="label">{{ group.label }}</span>
        </div>
      }
    </div>
  `, styles: [":host{display:block}.row{display:flex;justify-content:center;gap:16px}.item{display:flex;flex-direction:column;align-items:center;gap:4px}.ring-wrap{position:relative;width:60px;height:60px}.ring{position:absolute;border-radius:50%;border:2px solid;display:flex;align-items:center;justify-content:center}.label{color:var(--hud-text-muted);font-size:9px}\n"] }]
        }], propDecorators: { groups: [{ type: i0.Input, args: [{ isSignal: true, alias: "groups", required: true }] }] } });

class QtTravelComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    pct(value) {
        const max = Math.max(...this.data().map(e => e.value));
        return max > 0 ? (value / max) * 100 : 0;
    }
    fmtTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = Math.round(seconds % 60);
        return m > 0 ? `${m}m ${s}s` : `${s}s`;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: QtTravelComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: QtTravelComponent, isStandalone: true, selector: "hud-qt-travel, app-chart-qt-travel", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (entry of data(); track entry.name) {
      <div class="row">
        <span class="name">{{ entry.name }}</span>
        <div class="track">
          <div class="bar" [style.width.%]="pct(entry.value)"
            [style.background]="'linear-gradient(90deg, ' + entry.color + '33, ' + entry.color + ')'">
            <span class="val">{{ fmtTime(entry.value) }}</span>
          </div>
        </div>
      </div>
    }
  `, isInline: true, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:6px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:18px;background:var(--hud-surface-high);border-radius:2px;overflow:hidden}.bar{height:100%;border-radius:2px;display:flex;align-items:center;padding-left:6px}.val{font-size:10px;color:#fffc}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: QtTravelComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-qt-travel, app-chart-qt-travel', standalone: true, template: `
    @for (entry of data(); track entry.name) {
      <div class="row">
        <span class="name">{{ entry.name }}</span>
        <div class="track">
          <div class="bar" [style.width.%]="pct(entry.value)"
            [style.background]="'linear-gradient(90deg, ' + entry.color + '33, ' + entry.color + ')'">
            <span class="val">{{ fmtTime(entry.value) }}</span>
          </div>
        </div>
      </div>
    }
  `, styles: [":host{display:block}.row{display:flex;align-items:center;gap:6px;margin-bottom:6px}.name{color:var(--hud-text-muted);font-size:10px;width:50px;text-align:right;flex-shrink:0}.track{flex:1;height:18px;background:var(--hud-surface-high);border-radius:2px;overflow:hidden}.bar{height:100%;border-radius:2px;display:flex;align-items:center;padding-left:6px}.val{font-size:10px;color:#fffc}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class ThrustProfileComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    maxVal() {
        return Math.max(...this.data().flatMap(t => [t.forward, t.retro, t.left, t.right]));
    }
    barH(val) {
        const max = this.maxVal();
        return max > 0 ? 8 + (val / max) * 20 : 8;
    }
    barW(val) {
        const max = this.maxVal();
        return max > 0 ? 8 + (val / max) * 18 : 8;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ThrustProfileComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: ThrustProfileComponent, isStandalone: true, selector: "hud-thrust-profile, app-chart-thrust-profile", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="row">
      @for (t of data(); track t.name) {
        <div class="item">
          <div class="cross">
            <div class="dir top" [style.height.px]="barH(t.forward)" [style.background]="t.color + '66'">{{ t.forward }}g</div>
            <div class="dir bottom" [style.height.px]="barH(t.retro)" [style.background]="t.color + '40'">{{ t.retro }}g</div>
            <div class="dir left" [style.width.px]="barW(t.left)" [style.background]="t.color + '33'">{{ t.left }}g</div>
            <div class="dir right" [style.width.px]="barW(t.right)" [style.background]="t.color + '33'">{{ t.right }}g</div>
            <div class="center" [style.color]="t.color">Fwd</div>
          </div>
          <span class="name" [style.color]="t.color">{{ t.name }}</span>
        </div>
      }
    </div>
  `, isInline: true, styles: [":host{display:block}.row{display:flex;justify-content:center;gap:18px}.item{display:flex;flex-direction:column;align-items:center;gap:3px}.cross{position:relative;width:66px;height:66px}.dir{position:absolute;border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:7px;color:#ffffffb3}.dir.top{top:1px;left:50%;transform:translate(-50%);width:14px}.dir.bottom{bottom:1px;left:50%;transform:translate(-50%);width:14px}.dir.left{left:1px;top:50%;transform:translateY(-50%);height:14px}.dir.right{right:1px;top:50%;transform:translateY(-50%);height:14px}.center{position:absolute;inset:20px;background:var(--hud-surface-mid);border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid var(--hud-border);font-size:8px}.name{font-size:10px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: ThrustProfileComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-thrust-profile, app-chart-thrust-profile', standalone: true, template: `
    <div class="row">
      @for (t of data(); track t.name) {
        <div class="item">
          <div class="cross">
            <div class="dir top" [style.height.px]="barH(t.forward)" [style.background]="t.color + '66'">{{ t.forward }}g</div>
            <div class="dir bottom" [style.height.px]="barH(t.retro)" [style.background]="t.color + '40'">{{ t.retro }}g</div>
            <div class="dir left" [style.width.px]="barW(t.left)" [style.background]="t.color + '33'">{{ t.left }}g</div>
            <div class="dir right" [style.width.px]="barW(t.right)" [style.background]="t.color + '33'">{{ t.right }}g</div>
            <div class="center" [style.color]="t.color">Fwd</div>
          </div>
          <span class="name" [style.color]="t.color">{{ t.name }}</span>
        </div>
      }
    </div>
  `, styles: [":host{display:block}.row{display:flex;justify-content:center;gap:18px}.item{display:flex;flex-direction:column;align-items:center;gap:3px}.cross{position:relative;width:66px;height:66px}.dir{position:absolute;border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:7px;color:#ffffffb3}.dir.top{top:1px;left:50%;transform:translate(-50%);width:14px}.dir.bottom{bottom:1px;left:50%;transform:translate(-50%);width:14px}.dir.left{left:1px;top:50%;transform:translateY(-50%);height:14px}.dir.right{right:1px;top:50%;transform:translateY(-50%);height:14px}.center{position:absolute;inset:20px;background:var(--hud-surface-mid);border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid var(--hud-border);font-size:8px}.name{font-size:10px}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class UtilityCardsComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: UtilityCardsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: UtilityCardsComponent, isStandalone: true, selector: "hud-utility-cards, app-chart-utility-cards", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="grid" [style.grid-template-columns]="'repeat(' + data().length + ', 1fr)'">
      @for (card of data(); track card.name) {
        <div class="card">
          <div class="card-name" [style.color]="card.color">{{ card.name }}</div>
          @for (row of card.rows; track row.key) {
            <div class="card-row">
              <span class="key">{{ row.key }}</span>
              <span class="val">{{ row.value }}</span>
            </div>
          }
        </div>
      }
    </div>
  `, isInline: true, styles: [":host{display:block}.grid{display:grid;gap:12px}.card-name{font-size:10px;margin-bottom:4px;font-weight:500}.card-row{display:flex;justify-content:space-between;margin-bottom:2px}.key,.val{color:var(--hud-text-muted);font-size:10px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: UtilityCardsComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-utility-cards, app-chart-utility-cards', standalone: true, template: `
    <div class="grid" [style.grid-template-columns]="'repeat(' + data().length + ', 1fr)'">
      @for (card of data(); track card.name) {
        <div class="card">
          <div class="card-name" [style.color]="card.color">{{ card.name }}</div>
          @for (row of card.rows; track row.key) {
            <div class="card-row">
              <span class="key">{{ row.key }}</span>
              <span class="val">{{ row.value }}</span>
            </div>
          }
        </div>
      }
    </div>
  `, styles: [":host{display:block}.grid{display:grid;gap:12px}.card-name{font-size:10px;margin-bottom:4px;font-weight:500}.card-row{display:flex;justify-content:space-between;margin-bottom:2px}.key,.val{color:var(--hud-text-muted);font-size:10px}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class LineAreaChartComponent {
    series = input.required(...(ngDevMode ? [{ debugName: "series" }] : []));
    annotations = input([], ...(ngDevMode ? [{ debugName: "annotations" }] : []));
    xLabel = input(...(ngDevMode ? [undefined, { debugName: "xLabel" }] : []));
    yLabel = input(...(ngDevMode ? [undefined, { debugName: "yLabel" }] : []));
    width = input(600, ...(ngDevMode ? [{ debugName: "width" }] : []));
    height = input(200, ...(ngDevMode ? [{ debugName: "height" }] : []));
    pad = { top: 12, right: 12, bottom: 24, left: 40 };
    viewBox = computed(() => `0 0 ${this.width()} ${this.height()}`, ...(ngDevMode ? [{ debugName: "viewBox" }] : []));
    innerRight() { return this.width() - this.pad.right; }
    innerBottom() { return this.height() - this.pad.bottom; }
    bounds = computed(() => {
        const all = this.series().flatMap(s => s.points);
        if (!all.length)
            return { xMin: 0, xMax: 1, yMin: 0, yMax: 1 };
        return {
            xMin: Math.min(...all.map(p => p.x)),
            xMax: Math.max(...all.map(p => p.x)),
            yMin: Math.min(0, Math.min(...all.map(p => p.y))),
            yMax: Math.max(...all.map(p => p.y)),
        };
    }, ...(ngDevMode ? [{ debugName: "bounds" }] : []));
    xScale(v) {
        const b = this.bounds();
        const range = b.xMax - b.xMin || 1;
        return this.pad.left + ((v - b.xMin) / range) * (this.innerRight() - this.pad.left);
    }
    yScale(v) {
        const b = this.bounds();
        const range = b.yMax - b.yMin || 1;
        return this.innerBottom() - ((v - b.yMin) / range) * (this.innerBottom() - this.pad.top);
    }
    linePath(s) {
        return s.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${this.xScale(p.x)},${this.yScale(p.y)}`).join(' ');
    }
    areaPath(s) {
        if (!s.points.length)
            return '';
        const line = s.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${this.xScale(p.x)},${this.yScale(p.y)}`).join(' ');
        const last = s.points[s.points.length - 1];
        const first = s.points[0];
        return `${line} L${this.xScale(last.x)},${this.innerBottom()} L${this.xScale(first.x)},${this.innerBottom()} Z`;
    }
    yTicks = computed(() => {
        const b = this.bounds();
        const steps = 4;
        const step = (b.yMax - b.yMin) / steps;
        return Array.from({ length: steps + 1 }, (_, i) => b.yMin + step * i);
    }, ...(ngDevMode ? [{ debugName: "yTicks" }] : []));
    xTicks = computed(() => {
        const b = this.bounds();
        const steps = 5;
        const step = (b.xMax - b.xMin) / steps;
        return Array.from({ length: steps + 1 }, (_, i) => b.xMin + step * i);
    }, ...(ngDevMode ? [{ debugName: "xTicks" }] : []));
    fmtTick(v) {
        if (Math.abs(v) >= 1000)
            return (v / 1000).toFixed(1) + 'k';
        if (Number.isInteger(v))
            return v.toString();
        return v.toFixed(1);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: LineAreaChartComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: LineAreaChartComponent, isStandalone: true, selector: "hud-line-area-chart", inputs: { series: { classPropertyName: "series", publicName: "series", isSignal: true, isRequired: true, transformFunction: null }, annotations: { classPropertyName: "annotations", publicName: "annotations", isSignal: true, isRequired: false, transformFunction: null }, xLabel: { classPropertyName: "xLabel", publicName: "xLabel", isSignal: true, isRequired: false, transformFunction: null }, yLabel: { classPropertyName: "yLabel", publicName: "yLabel", isSignal: true, isRequired: false, transformFunction: null }, width: { classPropertyName: "width", publicName: "width", isSignal: true, isRequired: false, transformFunction: null }, height: { classPropertyName: "height", publicName: "height", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <svg [attr.width]="width()" [attr.height]="height()" [attr.viewBox]="viewBox()">
      <defs>
        @for (s of series(); track s.name; let i = $index) {
          <linearGradient [attr.id]="'fill-' + i" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" [attr.stop-color]="s.color" stop-opacity="0.3"/>
            <stop offset="100%" [attr.stop-color]="s.color" stop-opacity="0"/>
          </linearGradient>
        }
      </defs>

      <!-- Grid lines -->
      @for (y of yTicks(); track y) {
        <line [attr.x1]="pad.left" [attr.x2]="innerRight()" [attr.y1]="yScale(y)" [attr.y2]="yScale(y)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text [attr.x]="pad.left - 6" [attr.y]="yScale(y) + 3" fill="var(--hud-text-muted)" font-size="9" text-anchor="end" font-family="var(--hud-font-mono)">{{ fmtTick(y) }}</text>
      }

      @for (x of xTicks(); track x) {
        <line [attr.x1]="xScale(x)" [attr.x2]="xScale(x)" [attr.y1]="pad.top" [attr.y2]="innerBottom()" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text [attr.x]="xScale(x)" [attr.y]="innerBottom() + 14" fill="var(--hud-text-muted)" font-size="9" text-anchor="middle" font-family="var(--hud-font-mono)">{{ fmtTick(x) }}</text>
      }

      <!-- Series -->
      @for (s of series(); track s.name; let i = $index) {
        @if (s.fill) {
          <path [attr.d]="areaPath(s)" [attr.fill]="'url(#fill-' + i + ')'" />
        }
        <path [attr.d]="linePath(s)" fill="none" [attr.stroke]="s.color" stroke-width="1.5" [attr.stroke-dasharray]="s.dashed ? '4,3' : 'none'"/>
      }

      <!-- Annotations -->
      @for (a of annotations(); track a.label) {
        <circle [attr.cx]="xScale(a.x)" [attr.cy]="yScale(a.y)" r="3" fill="var(--hud-primary)" stroke="var(--hud-bg)" stroke-width="1"/>
        <text [attr.x]="xScale(a.x)" [attr.y]="yScale(a.y) - 6" fill="var(--hud-text)" font-size="9" text-anchor="middle" font-family="var(--hud-font-mono)">{{ a.label }}</text>
      }

      <!-- Axis labels -->
      @if (xLabel()) {
        <text [attr.x]="(pad.left + innerRight()) / 2" [attr.y]="height() - 2" fill="var(--hud-text-muted)" font-size="10" text-anchor="middle" font-family="var(--hud-font-mono)">{{ xLabel() }}</text>
      }
      @if (yLabel()) {
        <text [attr.x]="10" [attr.y]="(pad.top + innerBottom()) / 2" fill="var(--hud-text-muted)" font-size="10" text-anchor="middle" font-family="var(--hud-font-mono)" [attr.transform]="'rotate(-90, 10, ' + (pad.top + innerBottom()) / 2 + ')'">{{ yLabel() }}</text>
      }
    </svg>
  `, isInline: true, styles: [":host{display:block}svg{overflow:visible}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: LineAreaChartComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-line-area-chart', standalone: true, template: `
    <svg [attr.width]="width()" [attr.height]="height()" [attr.viewBox]="viewBox()">
      <defs>
        @for (s of series(); track s.name; let i = $index) {
          <linearGradient [attr.id]="'fill-' + i" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" [attr.stop-color]="s.color" stop-opacity="0.3"/>
            <stop offset="100%" [attr.stop-color]="s.color" stop-opacity="0"/>
          </linearGradient>
        }
      </defs>

      <!-- Grid lines -->
      @for (y of yTicks(); track y) {
        <line [attr.x1]="pad.left" [attr.x2]="innerRight()" [attr.y1]="yScale(y)" [attr.y2]="yScale(y)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text [attr.x]="pad.left - 6" [attr.y]="yScale(y) + 3" fill="var(--hud-text-muted)" font-size="9" text-anchor="end" font-family="var(--hud-font-mono)">{{ fmtTick(y) }}</text>
      }

      @for (x of xTicks(); track x) {
        <line [attr.x1]="xScale(x)" [attr.x2]="xScale(x)" [attr.y1]="pad.top" [attr.y2]="innerBottom()" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text [attr.x]="xScale(x)" [attr.y]="innerBottom() + 14" fill="var(--hud-text-muted)" font-size="9" text-anchor="middle" font-family="var(--hud-font-mono)">{{ fmtTick(x) }}</text>
      }

      <!-- Series -->
      @for (s of series(); track s.name; let i = $index) {
        @if (s.fill) {
          <path [attr.d]="areaPath(s)" [attr.fill]="'url(#fill-' + i + ')'" />
        }
        <path [attr.d]="linePath(s)" fill="none" [attr.stroke]="s.color" stroke-width="1.5" [attr.stroke-dasharray]="s.dashed ? '4,3' : 'none'"/>
      }

      <!-- Annotations -->
      @for (a of annotations(); track a.label) {
        <circle [attr.cx]="xScale(a.x)" [attr.cy]="yScale(a.y)" r="3" fill="var(--hud-primary)" stroke="var(--hud-bg)" stroke-width="1"/>
        <text [attr.x]="xScale(a.x)" [attr.y]="yScale(a.y) - 6" fill="var(--hud-text)" font-size="9" text-anchor="middle" font-family="var(--hud-font-mono)">{{ a.label }}</text>
      }

      <!-- Axis labels -->
      @if (xLabel()) {
        <text [attr.x]="(pad.left + innerRight()) / 2" [attr.y]="height() - 2" fill="var(--hud-text-muted)" font-size="10" text-anchor="middle" font-family="var(--hud-font-mono)">{{ xLabel() }}</text>
      }
      @if (yLabel()) {
        <text [attr.x]="10" [attr.y]="(pad.top + innerBottom()) / 2" fill="var(--hud-text-muted)" font-size="10" text-anchor="middle" font-family="var(--hud-font-mono)" [attr.transform]="'rotate(-90, 10, ' + (pad.top + innerBottom()) / 2 + ')'">{{ yLabel() }}</text>
      }
    </svg>
  `, styles: [":host{display:block}svg{overflow:visible}\n"] }]
        }], propDecorators: { series: [{ type: i0.Input, args: [{ isSignal: true, alias: "series", required: true }] }], annotations: [{ type: i0.Input, args: [{ isSignal: true, alias: "annotations", required: false }] }], xLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "xLabel", required: false }] }], yLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "yLabel", required: false }] }], width: [{ type: i0.Input, args: [{ isSignal: true, alias: "width", required: false }] }], height: [{ type: i0.Input, args: [{ isSignal: true, alias: "height", required: false }] }] } });

class StackedBarVerticalComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    height = input(160, ...(ngDevMode ? [{ debugName: "height" }] : []));
    maxTotal = computed(() => Math.max(...this.data().map(e => e.total), 1), ...(ngDevMode ? [{ debugName: "maxTotal" }] : []));
    barHeight(entry) {
        const labelSpace = 18;
        return ((entry.total / this.maxTotal()) * (this.height() - labelSpace));
    }
    segPct(value, total) {
        return total > 0 ? (value / total) * 100 : 0;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: StackedBarVerticalComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: StackedBarVerticalComponent, isStandalone: true, selector: "hud-stacked-bar-vertical", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null }, height: { classPropertyName: "height", publicName: "height", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="chart" [style.height.px]="height()">
      @for (entry of data(); track entry.name) {
        <div class="column">
          <div class="bar" [style.height.px]="barHeight(entry)">
            @for (seg of entry.segments; track seg.label) {
              <div
                class="segment"
                [style.flex-basis.%]="segPct(seg.value, entry.total)"
                [style.background]="seg.color"
                [title]="seg.label + ': ' + seg.value">
              </div>
            }
          </div>
          <span class="label" [style.color]="entry.color">{{ entry.name }}</span>
        </div>
      }
    </div>
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono)}.chart{display:flex;align-items:flex-end;gap:8px}.column{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px}.bar{width:100%;display:flex;flex-direction:column-reverse;overflow:hidden}.segment{flex-shrink:0;min-height:2px}.label{font-size:9px;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: StackedBarVerticalComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-stacked-bar-vertical', standalone: true, template: `
    <div class="chart" [style.height.px]="height()">
      @for (entry of data(); track entry.name) {
        <div class="column">
          <div class="bar" [style.height.px]="barHeight(entry)">
            @for (seg of entry.segments; track seg.label) {
              <div
                class="segment"
                [style.flex-basis.%]="segPct(seg.value, entry.total)"
                [style.background]="seg.color"
                [title]="seg.label + ': ' + seg.value">
              </div>
            }
          </div>
          <span class="label" [style.color]="entry.color">{{ entry.name }}</span>
        </div>
      }
    </div>
  `, styles: [":host{display:block;font-family:var(--hud-font-mono)}.chart{display:flex;align-items:flex-end;gap:8px}.column{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px}.bar{width:100%;display:flex;flex-direction:column-reverse;overflow:hidden}.segment{flex-shrink:0;min-height:2px}.label{font-size:9px;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], height: [{ type: i0.Input, args: [{ isSignal: true, alias: "height", required: false }] }] } });

class SpectrumBarComponent {
    segments = input.required(...(ngDevMode ? [{ debugName: "segments" }] : []));
    height = input(24, ...(ngDevMode ? [{ debugName: "height" }] : []));
    showLabels = input(true, ...(ngDevMode ? [{ debugName: "showLabels" }] : []));
    total = computed(() => this.segments().reduce((s, seg) => s + seg.value, 0) || 1, ...(ngDevMode ? [{ debugName: "total" }] : []));
    pct(value) {
        return (value / this.total()) * 100;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: SpectrumBarComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: SpectrumBarComponent, isStandalone: true, selector: "hud-spectrum-bar", inputs: { segments: { classPropertyName: "segments", publicName: "segments", isSignal: true, isRequired: true, transformFunction: null }, height: { classPropertyName: "height", publicName: "height", isSignal: true, isRequired: false, transformFunction: null }, showLabels: { classPropertyName: "showLabels", publicName: "showLabels", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="bar" [style.height.px]="height()">
      @for (seg of segments(); track seg.label) {
        <div
          class="segment"
          [style.flex-basis.%]="pct(seg.value)"
          [style.background]="seg.color"
          [title]="seg.label + ': ' + seg.value">
        </div>
      }
    </div>
    @if (showLabels()) {
      <div class="labels">
        @for (seg of segments(); track seg.label) {
          <div class="label-item" [style.flex-basis.%]="pct(seg.value)">
            <span class="dot" [style.background]="seg.color"></span>
            <span class="label-text">{{ seg.label }}</span>
          </div>
        }
      </div>
    }
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono)}.bar{display:flex;overflow:hidden;gap:1px}.segment{min-width:2px;transition:flex-basis .3s}.labels{display:flex;gap:4px;margin-top:6px}.label-item{display:flex;align-items:center;gap:4px;overflow:hidden}.dot{width:6px;height:6px;flex-shrink:0}.label-text{font-size:9px;color:var(--hud-text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: SpectrumBarComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-spectrum-bar', standalone: true, template: `
    <div class="bar" [style.height.px]="height()">
      @for (seg of segments(); track seg.label) {
        <div
          class="segment"
          [style.flex-basis.%]="pct(seg.value)"
          [style.background]="seg.color"
          [title]="seg.label + ': ' + seg.value">
        </div>
      }
    </div>
    @if (showLabels()) {
      <div class="labels">
        @for (seg of segments(); track seg.label) {
          <div class="label-item" [style.flex-basis.%]="pct(seg.value)">
            <span class="dot" [style.background]="seg.color"></span>
            <span class="label-text">{{ seg.label }}</span>
          </div>
        }
      </div>
    }
  `, styles: [":host{display:block;font-family:var(--hud-font-mono)}.bar{display:flex;overflow:hidden;gap:1px}.segment{min-width:2px;transition:flex-basis .3s}.labels{display:flex;gap:4px;margin-top:6px}.label-item{display:flex;align-items:center;gap:4px;overflow:hidden}.dot{width:6px;height:6px;flex-shrink:0}.label-text{font-size:9px;color:var(--hud-text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n"] }]
        }], propDecorators: { segments: [{ type: i0.Input, args: [{ isSignal: true, alias: "segments", required: true }] }], height: [{ type: i0.Input, args: [{ isSignal: true, alias: "height", required: false }] }], showLabels: [{ type: i0.Input, args: [{ isSignal: true, alias: "showLabels", required: false }] }] } });

class BubblePlotComponent {
    points = input.required(...(ngDevMode ? [{ debugName: "points" }] : []));
    xLabel = input(...(ngDevMode ? [undefined, { debugName: "xLabel" }] : []));
    yLabel = input(...(ngDevMode ? [undefined, { debugName: "yLabel" }] : []));
    width = input(400, ...(ngDevMode ? [{ debugName: "width" }] : []));
    height = input(260, ...(ngDevMode ? [{ debugName: "height" }] : []));
    pad = { top: 12, right: 12, bottom: 24, left: 40 };
    viewBox = computed(() => `0 0 ${this.width()} ${this.height()}`, ...(ngDevMode ? [{ debugName: "viewBox" }] : []));
    innerRight() { return this.width() - this.pad.right; }
    innerBottom() { return this.height() - this.pad.bottom; }
    bounds = computed(() => {
        const pts = this.points();
        if (!pts.length)
            return { xMin: 0, xMax: 1, yMin: 0, yMax: 1 };
        return {
            xMin: Math.min(...pts.map(p => p.x)),
            xMax: Math.max(...pts.map(p => p.x)),
            yMin: Math.min(0, Math.min(...pts.map(p => p.y))),
            yMax: Math.max(...pts.map(p => p.y)),
        };
    }, ...(ngDevMode ? [{ debugName: "bounds" }] : []));
    xScale(v) {
        const b = this.bounds();
        const range = b.xMax - b.xMin || 1;
        return this.pad.left + ((v - b.xMin) / range) * (this.innerRight() - this.pad.left);
    }
    yScale(v) {
        const b = this.bounds();
        const range = b.yMax - b.yMin || 1;
        return this.innerBottom() - ((v - b.yMin) / range) * (this.innerBottom() - this.pad.top);
    }
    yTicks = computed(() => {
        const b = this.bounds();
        const steps = 4;
        const step = (b.yMax - b.yMin) / steps;
        return Array.from({ length: steps + 1 }, (_, i) => b.yMin + step * i);
    }, ...(ngDevMode ? [{ debugName: "yTicks" }] : []));
    xTicks = computed(() => {
        const b = this.bounds();
        const steps = 4;
        const step = (b.xMax - b.xMin) / steps;
        return Array.from({ length: steps + 1 }, (_, i) => b.xMin + step * i);
    }, ...(ngDevMode ? [{ debugName: "xTicks" }] : []));
    fmtTick(v) {
        if (Math.abs(v) >= 1000)
            return (v / 1000).toFixed(1) + 'k';
        if (Number.isInteger(v))
            return v.toString();
        return v.toFixed(1);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: BubblePlotComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: BubblePlotComponent, isStandalone: true, selector: "hud-bubble-plot", inputs: { points: { classPropertyName: "points", publicName: "points", isSignal: true, isRequired: true, transformFunction: null }, xLabel: { classPropertyName: "xLabel", publicName: "xLabel", isSignal: true, isRequired: false, transformFunction: null }, yLabel: { classPropertyName: "yLabel", publicName: "yLabel", isSignal: true, isRequired: false, transformFunction: null }, width: { classPropertyName: "width", publicName: "width", isSignal: true, isRequired: false, transformFunction: null }, height: { classPropertyName: "height", publicName: "height", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <svg [attr.width]="width()" [attr.height]="height()" [attr.viewBox]="viewBox()">
      <!-- Grid -->
      @for (y of yTicks(); track y) {
        <line [attr.x1]="pad.left" [attr.x2]="innerRight()" [attr.y1]="yScale(y)" [attr.y2]="yScale(y)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text [attr.x]="pad.left - 6" [attr.y]="yScale(y) + 3" fill="var(--hud-text-muted)" font-size="9" text-anchor="end" font-family="var(--hud-font-mono)">{{ fmtTick(y) }}</text>
      }
      @for (x of xTicks(); track x) {
        <line [attr.x1]="xScale(x)" [attr.x2]="xScale(x)" [attr.y1]="pad.top" [attr.y2]="innerBottom()" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text [attr.x]="xScale(x)" [attr.y]="innerBottom() + 14" fill="var(--hud-text-muted)" font-size="9" text-anchor="middle" font-family="var(--hud-font-mono)">{{ fmtTick(x) }}</text>
      }

      <!-- Bubbles -->
      @for (pt of points(); track pt.name) {
        <circle [attr.cx]="xScale(pt.x)" [attr.cy]="yScale(pt.y)" [attr.r]="pt.size" [attr.fill]="pt.color" fill-opacity="0.35" [attr.stroke]="pt.color" stroke-width="1"/>
        <text [attr.x]="xScale(pt.x)" [attr.y]="yScale(pt.y) - pt.size - 4" fill="var(--hud-text-muted)" font-size="8" text-anchor="middle" font-family="var(--hud-font-mono)">{{ pt.name }}</text>
      }

      <!-- Axis labels -->
      @if (xLabel()) {
        <text [attr.x]="(pad.left + innerRight()) / 2" [attr.y]="height() - 2" fill="var(--hud-text-muted)" font-size="10" text-anchor="middle" font-family="var(--hud-font-mono)">{{ xLabel() }}</text>
      }
      @if (yLabel()) {
        <text [attr.x]="10" [attr.y]="(pad.top + innerBottom()) / 2" fill="var(--hud-text-muted)" font-size="10" text-anchor="middle" font-family="var(--hud-font-mono)" [attr.transform]="'rotate(-90, 10, ' + (pad.top + innerBottom()) / 2 + ')'">{{ yLabel() }}</text>
      }
    </svg>
  `, isInline: true, styles: [":host{display:block}svg{overflow:visible}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: BubblePlotComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-bubble-plot', standalone: true, template: `
    <svg [attr.width]="width()" [attr.height]="height()" [attr.viewBox]="viewBox()">
      <!-- Grid -->
      @for (y of yTicks(); track y) {
        <line [attr.x1]="pad.left" [attr.x2]="innerRight()" [attr.y1]="yScale(y)" [attr.y2]="yScale(y)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text [attr.x]="pad.left - 6" [attr.y]="yScale(y) + 3" fill="var(--hud-text-muted)" font-size="9" text-anchor="end" font-family="var(--hud-font-mono)">{{ fmtTick(y) }}</text>
      }
      @for (x of xTicks(); track x) {
        <line [attr.x1]="xScale(x)" [attr.x2]="xScale(x)" [attr.y1]="pad.top" [attr.y2]="innerBottom()" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text [attr.x]="xScale(x)" [attr.y]="innerBottom() + 14" fill="var(--hud-text-muted)" font-size="9" text-anchor="middle" font-family="var(--hud-font-mono)">{{ fmtTick(x) }}</text>
      }

      <!-- Bubbles -->
      @for (pt of points(); track pt.name) {
        <circle [attr.cx]="xScale(pt.x)" [attr.cy]="yScale(pt.y)" [attr.r]="pt.size" [attr.fill]="pt.color" fill-opacity="0.35" [attr.stroke]="pt.color" stroke-width="1"/>
        <text [attr.x]="xScale(pt.x)" [attr.y]="yScale(pt.y) - pt.size - 4" fill="var(--hud-text-muted)" font-size="8" text-anchor="middle" font-family="var(--hud-font-mono)">{{ pt.name }}</text>
      }

      <!-- Axis labels -->
      @if (xLabel()) {
        <text [attr.x]="(pad.left + innerRight()) / 2" [attr.y]="height() - 2" fill="var(--hud-text-muted)" font-size="10" text-anchor="middle" font-family="var(--hud-font-mono)">{{ xLabel() }}</text>
      }
      @if (yLabel()) {
        <text [attr.x]="10" [attr.y]="(pad.top + innerBottom()) / 2" fill="var(--hud-text-muted)" font-size="10" text-anchor="middle" font-family="var(--hud-font-mono)" [attr.transform]="'rotate(-90, 10, ' + (pad.top + innerBottom()) / 2 + ')'">{{ yLabel() }}</text>
      }
    </svg>
  `, styles: [":host{display:block}svg{overflow:visible}\n"] }]
        }], propDecorators: { points: [{ type: i0.Input, args: [{ isSignal: true, alias: "points", required: true }] }], xLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "xLabel", required: false }] }], yLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "yLabel", required: false }] }], width: [{ type: i0.Input, args: [{ isSignal: true, alias: "width", required: false }] }], height: [{ type: i0.Input, args: [{ isSignal: true, alias: "height", required: false }] }] } });

class HorizontalBarChartComponent {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : []));
    pct(entry) {
        return entry.max > 0 ? (entry.value / entry.max) * 100 : 0;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HorizontalBarChartComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HorizontalBarChartComponent, isStandalone: true, selector: "hud-horizontal-bar-chart", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (entry of data(); track entry.label) {
      <div class="row">
        <span class="label">{{ entry.label }}</span>
        <div class="bar-track">
          <div class="bar-fill" [style.width.%]="pct(entry)" [style.background]="entry.color"></div>
        </div>
        <span class="value">{{ entry.valueLabel ?? entry.value }}</span>
      </div>
    }
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono)}.row{display:flex;align-items:center;gap:8px;margin-bottom:4px}.label{font-size:10px;color:var(--hud-text-muted);width:80px;flex-shrink:0;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar-track{flex:1;height:16px;background:var(--hud-surface-high);overflow:hidden}.bar-fill{height:100%;transition:width .3s}.value{font-size:10px;color:var(--hud-text);width:50px;flex-shrink:0}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HorizontalBarChartComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-horizontal-bar-chart', standalone: true, template: `
    @for (entry of data(); track entry.label) {
      <div class="row">
        <span class="label">{{ entry.label }}</span>
        <div class="bar-track">
          <div class="bar-fill" [style.width.%]="pct(entry)" [style.background]="entry.color"></div>
        </div>
        <span class="value">{{ entry.valueLabel ?? entry.value }}</span>
      </div>
    }
  `, styles: [":host{display:block;font-family:var(--hud-font-mono)}.row{display:flex;align-items:center;gap:8px;margin-bottom:4px}.label{font-size:10px;color:var(--hud-text-muted);width:80px;flex-shrink:0;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar-track{flex:1;height:16px;background:var(--hud-surface-high);overflow:hidden}.bar-fill{height:100%;transition:width .3s}.value{font-size:10px;color:var(--hud-text);width:50px;flex-shrink:0}\n"] }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }] } });

class OffensivePanelComponent {
    barData = input.required(...(ngDevMode ? [{ debugName: "barData" }] : []));
    damageBreakdown = input([], ...(ngDevMode ? [{ debugName: "damageBreakdown" }] : []));
    weaponSlots = input([], ...(ngDevMode ? [{ debugName: "weaponSlots" }] : []));
    slotColumns = input([], ...(ngDevMode ? [{ debugName: "slotColumns" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: OffensivePanelComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: OffensivePanelComponent, isStandalone: true, selector: "hud-offensive-panel, app-panel-offensive", inputs: { barData: { classPropertyName: "barData", publicName: "barData", isSignal: true, isRequired: true, transformFunction: null }, damageBreakdown: { classPropertyName: "damageBreakdown", publicName: "damageBreakdown", isSignal: true, isRequired: false, transformFunction: null }, weaponSlots: { classPropertyName: "weaponSlots", publicName: "weaponSlots", isSignal: true, isRequired: false, transformFunction: null }, slotColumns: { classPropertyName: "slotColumns", publicName: "slotColumns", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">DPS & Alpha Damage</div>
        <app-chart-grouped-bars [data]="barData()" />
      </div>
      @if (damageBreakdown().length > 0) {
        <div class="chart-block">
          <div class="chart-title">Damage Type Breakdown</div>
          <app-chart-stacked-bars [data]="damageBreakdown()" />
        </div>
      }
      @if (weaponSlots().length > 0) {
        <div class="chart-block">
          <div class="chart-title">Weapon Slots</div>
          <app-chart-heatmap-grid [data]="weaponSlots()" [columns]="slotColumns()" />
        </div>
      }
    </div>
  `, isInline: true, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"], dependencies: [{ kind: "component", type: GroupedBarsComponent, selector: "hud-grouped-bars, app-chart-grouped-bars", inputs: ["data"] }, { kind: "component", type: StackedBarsComponent, selector: "hud-stacked-bars, app-chart-stacked-bars", inputs: ["data"] }, { kind: "component", type: HeatmapGridComponent, selector: "hud-heatmap-grid, app-chart-heatmap-grid", inputs: ["data", "columns"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: OffensivePanelComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-offensive-panel, app-panel-offensive', standalone: true, imports: [GroupedBarsComponent, StackedBarsComponent, HeatmapGridComponent], template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">DPS & Alpha Damage</div>
        <app-chart-grouped-bars [data]="barData()" />
      </div>
      @if (damageBreakdown().length > 0) {
        <div class="chart-block">
          <div class="chart-title">Damage Type Breakdown</div>
          <app-chart-stacked-bars [data]="damageBreakdown()" />
        </div>
      }
      @if (weaponSlots().length > 0) {
        <div class="chart-block">
          <div class="chart-title">Weapon Slots</div>
          <app-chart-heatmap-grid [data]="weaponSlots()" [columns]="slotColumns()" />
        </div>
      }
    </div>
  `, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"] }]
        }], propDecorators: { barData: [{ type: i0.Input, args: [{ isSignal: true, alias: "barData", required: true }] }], damageBreakdown: [{ type: i0.Input, args: [{ isSignal: true, alias: "damageBreakdown", required: false }] }], weaponSlots: [{ type: i0.Input, args: [{ isSignal: true, alias: "weaponSlots", required: false }] }], slotColumns: [{ type: i0.Input, args: [{ isSignal: true, alias: "slotColumns", required: false }] }] } });

class DefensivePanelComponent {
    shieldData = input.required(...(ngDevMode ? [{ debugName: "shieldData" }] : []));
    ttkData = input.required(...(ngDevMode ? [{ debugName: "ttkData" }] : []));
    faceData = input([], ...(ngDevMode ? [{ debugName: "faceData" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: DefensivePanelComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: DefensivePanelComponent, isStandalone: true, selector: "hud-defensive-panel, app-panel-defensive", inputs: { shieldData: { classPropertyName: "shieldData", publicName: "shieldData", isSignal: true, isRequired: true, transformFunction: null }, ttkData: { classPropertyName: "ttkData", publicName: "ttkData", isSignal: true, isRequired: true, transformFunction: null }, faceData: { classPropertyName: "faceData", publicName: "faceData", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">Shield HP</div>
        <app-chart-shield-bubbles [data]="shieldData()" />
      </div>
      <div class="chart-block">
        <div class="chart-title">Time to Kill</div>
        <app-chart-ttk-bars [data]="ttkData()" />
      </div>
      @if (faceData().length > 0) {
        <div class="chart-block">
          <div class="chart-title">Shield Face Breakdown</div>
          <app-chart-heatmap-grid [data]="faceData()" [columns]="['Front', 'Side', 'Rear']" />
        </div>
      }
    </div>
  `, isInline: true, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"], dependencies: [{ kind: "component", type: ShieldBubblesComponent, selector: "hud-shield-bubbles, app-chart-shield-bubbles", inputs: ["data"] }, { kind: "component", type: TtkBarsComponent, selector: "hud-ttk-bars, app-chart-ttk-bars", inputs: ["data", "note"] }, { kind: "component", type: HeatmapGridComponent, selector: "hud-heatmap-grid, app-chart-heatmap-grid", inputs: ["data", "columns"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: DefensivePanelComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-defensive-panel, app-panel-defensive', standalone: true, imports: [ShieldBubblesComponent, TtkBarsComponent, HeatmapGridComponent], template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">Shield HP</div>
        <app-chart-shield-bubbles [data]="shieldData()" />
      </div>
      <div class="chart-block">
        <div class="chart-title">Time to Kill</div>
        <app-chart-ttk-bars [data]="ttkData()" />
      </div>
      @if (faceData().length > 0) {
        <div class="chart-block">
          <div class="chart-title">Shield Face Breakdown</div>
          <app-chart-heatmap-grid [data]="faceData()" [columns]="['Front', 'Side', 'Rear']" />
        </div>
      }
    </div>
  `, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"] }]
        }], propDecorators: { shieldData: [{ type: i0.Input, args: [{ isSignal: true, alias: "shieldData", required: true }] }], ttkData: [{ type: i0.Input, args: [{ isSignal: true, alias: "ttkData", required: true }] }], faceData: [{ type: i0.Input, args: [{ isSignal: true, alias: "faceData", required: false }] }] } });

class PowerPanelComponent {
    balanceData = input.required(...(ngDevMode ? [{ debugName: "balanceData" }] : []));
    usageData = input.required(...(ngDevMode ? [{ debugName: "usageData" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: PowerPanelComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: PowerPanelComponent, isStandalone: true, selector: "hud-power-panel, app-panel-power", inputs: { balanceData: { classPropertyName: "balanceData", publicName: "balanceData", isSignal: true, isRequired: true, transformFunction: null }, usageData: { classPropertyName: "usageData", publicName: "usageData", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">Power Balance</div>
        <app-chart-balance-beam [data]="balanceData()" />
      </div>
      <div class="chart-block">
        <div class="chart-title">Usage by System</div>
        <app-chart-stacked-bars [data]="usageData()" />
      </div>
    </div>
  `, isInline: true, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"], dependencies: [{ kind: "component", type: BalanceBeamComponent, selector: "hud-balance-beam, app-chart-balance-beam", inputs: ["data"] }, { kind: "component", type: StackedBarsComponent, selector: "hud-stacked-bars, app-chart-stacked-bars", inputs: ["data"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: PowerPanelComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-power-panel, app-panel-power', standalone: true, imports: [BalanceBeamComponent, StackedBarsComponent], template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">Power Balance</div>
        <app-chart-balance-beam [data]="balanceData()" />
      </div>
      <div class="chart-block">
        <div class="chart-title">Usage by System</div>
        <app-chart-stacked-bars [data]="usageData()" />
      </div>
    </div>
  `, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"] }]
        }], propDecorators: { balanceData: [{ type: i0.Input, args: [{ isSignal: true, alias: "balanceData", required: true }] }], usageData: [{ type: i0.Input, args: [{ isSignal: true, alias: "usageData", required: true }] }] } });

class RadarPanelComponent {
    axes = input.required(...(ngDevMode ? [{ debugName: "axes" }] : []));
    series = input.required(...(ngDevMode ? [{ debugName: "series" }] : []));
    stealthData = input.required(...(ngDevMode ? [{ debugName: "stealthData" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: RadarPanelComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: RadarPanelComponent, isStandalone: true, selector: "hud-radar-panel, app-panel-radar", inputs: { axes: { classPropertyName: "axes", publicName: "axes", isSignal: true, isRequired: true, transformFunction: null }, series: { classPropertyName: "series", publicName: "series", isSignal: true, isRequired: true, transformFunction: null }, stealthData: { classPropertyName: "stealthData", publicName: "stealthData", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">Signature Profile</div>
        <app-chart-radar [axes]="axes()" [seriesData]="series()" />
      </div>
      <div class="chart-block">
        <div class="chart-title">Stealth Meter</div>
        <app-chart-stealth-meter [data]="stealthData()" label="IR Signature" />
      </div>
    </div>
  `, isInline: true, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"], dependencies: [{ kind: "component", type: RadarChartComponent, selector: "hud-radar-chart, app-chart-radar", inputs: ["axes", "seriesData", "svgSize"] }, { kind: "component", type: StealthMeterComponent, selector: "hud-stealth-meter, app-chart-stealth-meter", inputs: ["data", "label"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: RadarPanelComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-radar-panel, app-panel-radar', standalone: true, imports: [RadarChartComponent, StealthMeterComponent], template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">Signature Profile</div>
        <app-chart-radar [axes]="axes()" [seriesData]="series()" />
      </div>
      <div class="chart-block">
        <div class="chart-title">Stealth Meter</div>
        <app-chart-stealth-meter [data]="stealthData()" label="IR Signature" />
      </div>
    </div>
  `, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"] }]
        }], propDecorators: { axes: [{ type: i0.Input, args: [{ isSignal: true, alias: "axes", required: true }] }], series: [{ type: i0.Input, args: [{ isSignal: true, alias: "series", required: true }] }], stealthData: [{ type: i0.Input, args: [{ isSignal: true, alias: "stealthData", required: true }] }] } });

class FlightPanelComponent {
    flightAxes = input.required(...(ngDevMode ? [{ debugName: "flightAxes" }] : []));
    flightSeries = input.required(...(ngDevMode ? [{ debugName: "flightSeries" }] : []));
    speedData = input.required(...(ngDevMode ? [{ debugName: "speedData" }] : []));
    qtData = input([], ...(ngDevMode ? [{ debugName: "qtData" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: FlightPanelComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: FlightPanelComponent, isStandalone: true, selector: "hud-flight-panel, app-panel-flight", inputs: { flightAxes: { classPropertyName: "flightAxes", publicName: "flightAxes", isSignal: true, isRequired: true, transformFunction: null }, flightSeries: { classPropertyName: "flightSeries", publicName: "flightSeries", isSignal: true, isRequired: true, transformFunction: null }, speedData: { classPropertyName: "speedData", publicName: "speedData", isSignal: true, isRequired: true, transformFunction: null }, qtData: { classPropertyName: "qtData", publicName: "qtData", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">Maneuverability</div>
        <app-chart-radar [axes]="flightAxes()" [seriesData]="flightSeries()" />
      </div>
      <div class="chart-block">
        <div class="chart-title">Speed</div>
        <app-chart-grouped-bars [data]="speedData()" />
      </div>
      @if (qtData().length > 0) {
        <div class="chart-block">
          <div class="chart-title">QT Travel Time</div>
          <app-chart-qt-travel [data]="qtData()" />
        </div>
      }
    </div>
  `, isInline: true, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"], dependencies: [{ kind: "component", type: RadarChartComponent, selector: "hud-radar-chart, app-chart-radar", inputs: ["axes", "seriesData", "svgSize"] }, { kind: "component", type: GroupedBarsComponent, selector: "hud-grouped-bars, app-chart-grouped-bars", inputs: ["data"] }, { kind: "component", type: QtTravelComponent, selector: "hud-qt-travel, app-chart-qt-travel", inputs: ["data"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: FlightPanelComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-flight-panel, app-panel-flight', standalone: true, imports: [RadarChartComponent, GroupedBarsComponent, QtTravelComponent], template: `
    <div class="charts">
      <div class="chart-block">
        <div class="chart-title">Maneuverability</div>
        <app-chart-radar [axes]="flightAxes()" [seriesData]="flightSeries()" />
      </div>
      <div class="chart-block">
        <div class="chart-title">Speed</div>
        <app-chart-grouped-bars [data]="speedData()" />
      </div>
      @if (qtData().length > 0) {
        <div class="chart-block">
          <div class="chart-title">QT Travel Time</div>
          <app-chart-qt-travel [data]="qtData()" />
        </div>
      }
    </div>
  `, styles: [".charts{display:flex;gap:14px;flex-wrap:wrap}.chart-block{flex:1;min-width:200px;background:var(--hud-surface-high);border-radius:6px;padding:10px}.chart-title{color:var(--hud-text-muted);font-size:10px;margin-bottom:8px;font-weight:500}\n"] }]
        }], propDecorators: { flightAxes: [{ type: i0.Input, args: [{ isSignal: true, alias: "flightAxes", required: true }] }], flightSeries: [{ type: i0.Input, args: [{ isSignal: true, alias: "flightSeries", required: true }] }], speedData: [{ type: i0.Input, args: [{ isSignal: true, alias: "speedData", required: true }] }], qtData: [{ type: i0.Input, args: [{ isSignal: true, alias: "qtData", required: false }] }] } });

// Chart types

/**
 * Generated bundle index. Do not edit.
 */

export { BalanceBeamComponent, BubblePlotComponent, BulletChartComponent, DefensivePanelComponent, DetectionRingsComponent, DotPlotComponent, FlightPanelComponent, GaugeRingsComponent, GroupedBarsComponent, HeatmapGridComponent, HorizontalBarChartComponent, LineAreaChartComponent, OffensivePanelComponent, PowerFlowComponent, PowerPanelComponent, QtTravelComponent, RadarChartComponent, RadarPanelComponent, ScatterPlotComponent, ScoreRingsComponent, ShieldBubblesComponent, SpectrumBarComponent, StackedBarVerticalComponent, StackedBarsComponent, StealthMeterComponent, ThermometerComponent, ThrustProfileComponent, TtkBarsComponent, UtilityCardsComponent, WaterfallBarsComponent };
//# sourceMappingURL=scfools-hud-kit-charts.mjs.map
