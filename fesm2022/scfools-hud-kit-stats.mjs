import * as i0 from '@angular/core';
import { input, Component, computed } from '@angular/core';

class HudKpiCard {
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : []));
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : []));
    unit = input(...(ngDevMode ? [undefined, { debugName: "unit" }] : []));
    delta = input(...(ngDevMode ? [undefined, { debugName: "delta" }] : []));
    deltaLabel = input(...(ngDevMode ? [undefined, { debugName: "deltaLabel" }] : []));
    deltaPositive = input(undefined, ...(ngDevMode ? [{ debugName: "deltaPositive" }] : []));
    accentColor = input('dim', ...(ngDevMode ? [{ debugName: "accentColor" }] : []));
    borderPosition = input('top', ...(ngDevMode ? [{ debugName: "borderPosition" }] : []));
    isDeltaPositive() {
        const override = this.deltaPositive();
        if (override !== undefined)
            return override;
        const d = this.delta();
        return d !== undefined && d >= 0;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudKpiCard, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudKpiCard, isStandalone: true, selector: "hud-kpi-card", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, unit: { classPropertyName: "unit", publicName: "unit", isSignal: true, isRequired: false, transformFunction: null }, delta: { classPropertyName: "delta", publicName: "delta", isSignal: true, isRequired: false, transformFunction: null }, deltaLabel: { classPropertyName: "deltaLabel", publicName: "deltaLabel", isSignal: true, isRequired: false, transformFunction: null }, deltaPositive: { classPropertyName: "deltaPositive", publicName: "deltaPositive", isSignal: true, isRequired: false, transformFunction: null }, accentColor: { classPropertyName: "accentColor", publicName: "accentColor", isSignal: true, isRequired: false, transformFunction: null }, borderPosition: { classPropertyName: "borderPosition", publicName: "borderPosition", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class.border-top": "borderPosition() === \"top\"", "class.border-left": "borderPosition() === \"left\"" } }, ngImport: i0, template: `
    <div class="label" [class]="'accent-' + accentColor()">{{ label() }}</div>
    <div class="value">
      {{ value() }}
      @if (unit()) {
        <span class="unit">{{ unit() }}</span>
      }
    </div>
    @if (delta() !== undefined) {
      <div class="delta" [class.positive]="isDeltaPositive()" [class.negative]="!isDeltaPositive()">
        {{ isDeltaPositive() ? '+' : '' }}{{ delta() }}{{ deltaLabel() ? ' ' + deltaLabel() : '' }}
      </div>
    }
  `, isInline: true, styles: [":host{display:block;background:var(--hud-surface-low);padding:12px 16px;font-family:var(--hud-font-mono)}:host(.border-top){border-top:2px solid var(--hud-border)}:host(.border-left){border-left:2px solid var(--hud-border)}.label{font-size:10px;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px}.accent-primary{color:var(--hud-primary)}.accent-secondary{color:var(--hud-secondary)}.accent-danger{color:var(--hud-danger)}.accent-dim{color:var(--hud-text-muted)}.value{font-size:24px;font-weight:700;color:var(--hud-text)}.unit{font-size:12px;color:var(--hud-text-muted);margin-left:2px}.delta{font-size:11px;margin-top:4px}.delta.positive{color:var(--hud-secondary)}.delta.negative{color:var(--hud-danger)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudKpiCard, decorators: [{
            type: Component,
            args: [{ selector: 'hud-kpi-card', standalone: true, template: `
    <div class="label" [class]="'accent-' + accentColor()">{{ label() }}</div>
    <div class="value">
      {{ value() }}
      @if (unit()) {
        <span class="unit">{{ unit() }}</span>
      }
    </div>
    @if (delta() !== undefined) {
      <div class="delta" [class.positive]="isDeltaPositive()" [class.negative]="!isDeltaPositive()">
        {{ isDeltaPositive() ? '+' : '' }}{{ delta() }}{{ deltaLabel() ? ' ' + deltaLabel() : '' }}
      </div>
    }
  `, host: {
                        '[class.border-top]': 'borderPosition() === "top"',
                        '[class.border-left]': 'borderPosition() === "left"',
                    }, styles: [":host{display:block;background:var(--hud-surface-low);padding:12px 16px;font-family:var(--hud-font-mono)}:host(.border-top){border-top:2px solid var(--hud-border)}:host(.border-left){border-left:2px solid var(--hud-border)}.label{font-size:10px;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px}.accent-primary{color:var(--hud-primary)}.accent-secondary{color:var(--hud-secondary)}.accent-danger{color:var(--hud-danger)}.accent-dim{color:var(--hud-text-muted)}.value{font-size:24px;font-weight:700;color:var(--hud-text)}.unit{font-size:12px;color:var(--hud-text-muted);margin-left:2px}.delta{font-size:11px;margin-top:4px}.delta.positive{color:var(--hud-secondary)}.delta.negative{color:var(--hud-danger)}\n"] }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], unit: [{ type: i0.Input, args: [{ isSignal: true, alias: "unit", required: false }] }], delta: [{ type: i0.Input, args: [{ isSignal: true, alias: "delta", required: false }] }], deltaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "deltaLabel", required: false }] }], deltaPositive: [{ type: i0.Input, args: [{ isSignal: true, alias: "deltaPositive", required: false }] }], accentColor: [{ type: i0.Input, args: [{ isSignal: true, alias: "accentColor", required: false }] }], borderPosition: [{ type: i0.Input, args: [{ isSignal: true, alias: "borderPosition", required: false }] }] } });

class HudCompactStat {
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : []));
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : []));
    valueColor = input(...(ngDevMode ? [undefined, { debugName: "valueColor" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudCompactStat, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: HudCompactStat, isStandalone: true, selector: "hud-compact-stat", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, valueColor: { classPropertyName: "valueColor", publicName: "valueColor", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="label">{{ label() }}</div>
    <div class="value" [style.color]="valueColor()">{{ value() }}</div>
  `, isInline: true, styles: [":host{display:block;background:#0006;padding:8px 12px;font-family:var(--hud-font-mono)}.label{font-size:9px;text-transform:uppercase;letter-spacing:.05em;color:var(--hud-text-muted);margin-bottom:2px}.value{font-size:16px;font-weight:600;color:var(--hud-text)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudCompactStat, decorators: [{
            type: Component,
            args: [{ selector: 'hud-compact-stat', standalone: true, template: `
    <div class="label">{{ label() }}</div>
    <div class="value" [style.color]="valueColor()">{{ value() }}</div>
  `, styles: [":host{display:block;background:#0006;padding:8px 12px;font-family:var(--hud-font-mono)}.label{font-size:9px;text-transform:uppercase;letter-spacing:.05em;color:var(--hud-text-muted);margin-bottom:2px}.value{font-size:16px;font-weight:600;color:var(--hud-text)}\n"] }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], valueColor: [{ type: i0.Input, args: [{ isSignal: true, alias: "valueColor", required: false }] }] } });

class HudStatUnderbar {
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : []));
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : []));
    unit = input(...(ngDevMode ? [undefined, { debugName: "unit" }] : []));
    delta = input(...(ngDevMode ? [undefined, { debugName: "delta" }] : []));
    deltaLabel = input(...(ngDevMode ? [undefined, { debugName: "deltaLabel" }] : []));
    accentColor = input('dim', ...(ngDevMode ? [{ debugName: "accentColor" }] : []));
    borderPosition = input('top', ...(ngDevMode ? [{ debugName: "borderPosition" }] : []));
    barWidth = input(60, ...(ngDevMode ? [{ debugName: "barWidth" }] : []));
    barColor = input(...(ngDevMode ? [undefined, { debugName: "barColor" }] : []));
    deltaPositive = computed(() => (this.delta() ?? 0) >= 0, ...(ngDevMode ? [{ debugName: "deltaPositive" }] : []));
    barColorResolved = computed(() => this.barColor() ?? 'var(--hud-primary)', ...(ngDevMode ? [{ debugName: "barColorResolved" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudStatUnderbar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudStatUnderbar, isStandalone: true, selector: "hud-stat-underbar", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, unit: { classPropertyName: "unit", publicName: "unit", isSignal: true, isRequired: false, transformFunction: null }, delta: { classPropertyName: "delta", publicName: "delta", isSignal: true, isRequired: false, transformFunction: null }, deltaLabel: { classPropertyName: "deltaLabel", publicName: "deltaLabel", isSignal: true, isRequired: false, transformFunction: null }, accentColor: { classPropertyName: "accentColor", publicName: "accentColor", isSignal: true, isRequired: false, transformFunction: null }, borderPosition: { classPropertyName: "borderPosition", publicName: "borderPosition", isSignal: true, isRequired: false, transformFunction: null }, barWidth: { classPropertyName: "barWidth", publicName: "barWidth", isSignal: true, isRequired: false, transformFunction: null }, barColor: { classPropertyName: "barColor", publicName: "barColor", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class.border-top": "borderPosition() === \"top\"", "class.border-left": "borderPosition() === \"left\"" } }, ngImport: i0, template: `
    <div class="label" [class]="'accent-' + accentColor()">{{ label() }}</div>
    <div class="value">
      {{ value() }}
      @if (unit()) {
        <span class="unit">{{ unit() }}</span>
      }
    </div>
    @if (delta() !== undefined) {
      <div class="delta" [class.positive]="deltaPositive()" [class.negative]="!deltaPositive()">
        {{ deltaPositive() ? '+' : '' }}{{ delta() }}{{ deltaLabel() ? ' ' + deltaLabel() : '' }}
      </div>
    }
    <div class="bar" [style.width.%]="barWidth()" [style.background]="barColorResolved()"></div>
  `, isInline: true, styles: [":host{display:block;background:var(--hud-surface-low);padding:12px 16px;font-family:var(--hud-font-mono)}:host(.border-top){border-top:2px solid var(--hud-border)}:host(.border-left){border-left:2px solid var(--hud-border)}.label{font-size:10px;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px}.accent-primary{color:var(--hud-primary)}.accent-secondary{color:var(--hud-secondary)}.accent-danger{color:var(--hud-danger)}.accent-dim{color:var(--hud-text-muted)}.value{font-size:24px;font-weight:700;color:var(--hud-text)}.unit{font-size:12px;color:var(--hud-text-muted);margin-left:2px}.delta{font-size:11px;margin-top:4px}.delta.positive{color:var(--hud-secondary)}.delta.negative{color:var(--hud-danger)}.bar{height:3px;margin-top:8px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudStatUnderbar, decorators: [{
            type: Component,
            args: [{ selector: 'hud-stat-underbar', standalone: true, template: `
    <div class="label" [class]="'accent-' + accentColor()">{{ label() }}</div>
    <div class="value">
      {{ value() }}
      @if (unit()) {
        <span class="unit">{{ unit() }}</span>
      }
    </div>
    @if (delta() !== undefined) {
      <div class="delta" [class.positive]="deltaPositive()" [class.negative]="!deltaPositive()">
        {{ deltaPositive() ? '+' : '' }}{{ delta() }}{{ deltaLabel() ? ' ' + deltaLabel() : '' }}
      </div>
    }
    <div class="bar" [style.width.%]="barWidth()" [style.background]="barColorResolved()"></div>
  `, host: {
                        '[class.border-top]': 'borderPosition() === "top"',
                        '[class.border-left]': 'borderPosition() === "left"',
                    }, styles: [":host{display:block;background:var(--hud-surface-low);padding:12px 16px;font-family:var(--hud-font-mono)}:host(.border-top){border-top:2px solid var(--hud-border)}:host(.border-left){border-left:2px solid var(--hud-border)}.label{font-size:10px;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px}.accent-primary{color:var(--hud-primary)}.accent-secondary{color:var(--hud-secondary)}.accent-danger{color:var(--hud-danger)}.accent-dim{color:var(--hud-text-muted)}.value{font-size:24px;font-weight:700;color:var(--hud-text)}.unit{font-size:12px;color:var(--hud-text-muted);margin-left:2px}.delta{font-size:11px;margin-top:4px}.delta.positive{color:var(--hud-secondary)}.delta.negative{color:var(--hud-danger)}.bar{height:3px;margin-top:8px}\n"] }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], unit: [{ type: i0.Input, args: [{ isSignal: true, alias: "unit", required: false }] }], delta: [{ type: i0.Input, args: [{ isSignal: true, alias: "delta", required: false }] }], deltaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "deltaLabel", required: false }] }], accentColor: [{ type: i0.Input, args: [{ isSignal: true, alias: "accentColor", required: false }] }], borderPosition: [{ type: i0.Input, args: [{ isSignal: true, alias: "borderPosition", required: false }] }], barWidth: [{ type: i0.Input, args: [{ isSignal: true, alias: "barWidth", required: false }] }], barColor: [{ type: i0.Input, args: [{ isSignal: true, alias: "barColor", required: false }] }] } });

class HudDelta {
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : []));
    invert = input(false, ...(ngDevMode ? [{ debugName: "invert" }] : []));
    isPositive = computed(() => {
        const v = this.value();
        return this.invert() ? v <= 0 : v >= 0;
    }, ...(ngDevMode ? [{ debugName: "isPositive" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudDelta, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: HudDelta, isStandalone: true, selector: "hud-delta", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, invert: { classPropertyName: "invert", publicName: "invert", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <span class="badge" [class.positive]="isPositive()" [class.negative]="!isPositive()">
      {{ isPositive() ? '+' : '' }}{{ value() }}%
    </span>
  `, isInline: true, styles: [":host{display:inline-block;font-family:var(--hud-font-mono)}.badge{font-size:11px;font-weight:600;padding:2px 6px}.badge.positive{color:var(--hud-secondary)}.badge.negative{color:var(--hud-danger)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudDelta, decorators: [{
            type: Component,
            args: [{ selector: 'hud-delta', standalone: true, template: `
    <span class="badge" [class.positive]="isPositive()" [class.negative]="!isPositive()">
      {{ isPositive() ? '+' : '' }}{{ value() }}%
    </span>
  `, styles: [":host{display:inline-block;font-family:var(--hud-font-mono)}.badge{font-size:11px;font-weight:600;padding:2px 6px}.badge.positive{color:var(--hud-secondary)}.badge.negative{color:var(--hud-danger)}\n"] }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], invert: [{ type: i0.Input, args: [{ isSignal: true, alias: "invert", required: false }] }] } });

class HudRingGauge {
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : []));
    fill = input.required(...(ngDevMode ? [{ debugName: "fill" }] : []));
    unit = input(...(ngDevMode ? [undefined, { debugName: "unit" }] : []));
    color = input('var(--hud-secondary)', ...(ngDevMode ? [{ debugName: "color" }] : []));
    size = input(100, ...(ngDevMode ? [{ debugName: "size" }] : []));
    center = computed(() => this.size() / 2, ...(ngDevMode ? [{ debugName: "center" }] : []));
    strokeWidth = computed(() => Math.max(4, this.size() * 0.08), ...(ngDevMode ? [{ debugName: "strokeWidth" }] : []));
    radius = computed(() => this.center() - this.strokeWidth() / 2, ...(ngDevMode ? [{ debugName: "radius" }] : []));
    circumference = computed(() => 2 * Math.PI * this.radius(), ...(ngDevMode ? [{ debugName: "circumference" }] : []));
    viewBox = computed(() => `0 0 ${this.size()} ${this.size()}`, ...(ngDevMode ? [{ debugName: "viewBox" }] : []));
    dashArray = computed(() => `${this.circumference()}`, ...(ngDevMode ? [{ debugName: "dashArray" }] : []));
    dashOffset = computed(() => this.circumference() * (1 - Math.min(1, Math.max(0, this.fill()))), ...(ngDevMode ? [{ debugName: "dashOffset" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudRingGauge, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudRingGauge, isStandalone: true, selector: "hud-ring-gauge", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, fill: { classPropertyName: "fill", publicName: "fill", isSignal: true, isRequired: true, transformFunction: null }, unit: { classPropertyName: "unit", publicName: "unit", isSignal: true, isRequired: false, transformFunction: null }, color: { classPropertyName: "color", publicName: "color", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <svg [attr.width]="size()" [attr.height]="size()" [attr.viewBox]="viewBox()">
      <circle class="track"
        [attr.cx]="center()" [attr.cy]="center()" [attr.r]="radius()"
        fill="none" stroke="var(--hud-surface-high)" [attr.stroke-width]="strokeWidth()"/>
      <circle class="fill"
        [attr.cx]="center()" [attr.cy]="center()" [attr.r]="radius()"
        fill="none" [attr.stroke]="color()" [attr.stroke-width]="strokeWidth()"
        [attr.stroke-dasharray]="dashArray()" [attr.stroke-dashoffset]="dashOffset()"
        stroke-linecap="butt"
        [attr.transform]="'rotate(-90 ' + center() + ' ' + center() + ')'"/>
      <text [attr.x]="center()" [attr.y]="center()"
        text-anchor="middle" dominant-baseline="central"
        class="center-value" [attr.fill]="color()">
        {{ value() }}
        @if (unit()) {
          <tspan class="center-unit" dy="0">{{ unit() }}</tspan>
        }
      </text>
    </svg>
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono)}svg{overflow:visible}.center-value{font-size:18px;font-weight:700}.center-unit{font-size:10px;fill:var(--hud-text-muted)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudRingGauge, decorators: [{
            type: Component,
            args: [{ selector: 'hud-ring-gauge', standalone: true, template: `
    <svg [attr.width]="size()" [attr.height]="size()" [attr.viewBox]="viewBox()">
      <circle class="track"
        [attr.cx]="center()" [attr.cy]="center()" [attr.r]="radius()"
        fill="none" stroke="var(--hud-surface-high)" [attr.stroke-width]="strokeWidth()"/>
      <circle class="fill"
        [attr.cx]="center()" [attr.cy]="center()" [attr.r]="radius()"
        fill="none" [attr.stroke]="color()" [attr.stroke-width]="strokeWidth()"
        [attr.stroke-dasharray]="dashArray()" [attr.stroke-dashoffset]="dashOffset()"
        stroke-linecap="butt"
        [attr.transform]="'rotate(-90 ' + center() + ' ' + center() + ')'"/>
      <text [attr.x]="center()" [attr.y]="center()"
        text-anchor="middle" dominant-baseline="central"
        class="center-value" [attr.fill]="color()">
        {{ value() }}
        @if (unit()) {
          <tspan class="center-unit" dy="0">{{ unit() }}</tspan>
        }
      </text>
    </svg>
  `, styles: [":host{display:block;font-family:var(--hud-font-mono)}svg{overflow:visible}.center-value{font-size:18px;font-weight:700}.center-unit{font-size:10px;fill:var(--hud-text-muted)}\n"] }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], fill: [{ type: i0.Input, args: [{ isSignal: true, alias: "fill", required: true }] }], unit: [{ type: i0.Input, args: [{ isSignal: true, alias: "unit", required: false }] }], color: [{ type: i0.Input, args: [{ isSignal: true, alias: "color", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }] } });

class HudDigitalReadout {
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : []));
    label = input(...(ngDevMode ? [undefined, { debugName: "label" }] : []));
    color = input('var(--hud-primary)', ...(ngDevMode ? [{ debugName: "color" }] : []));
    size = input('normal', ...(ngDevMode ? [{ debugName: "size" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudDigitalReadout, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudDigitalReadout, isStandalone: true, selector: "hud-digital-readout", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, color: { classPropertyName: "color", publicName: "color", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    @if (label()) {
      <div class="label">{{ label() }}</div>
    }
    <div class="readout" [style.color]="color()" [class.compact]="size() === 'compact'">
      {{ value() }}
    </div>
  `, isInline: true, styles: [":host{display:block;background:var(--hud-bg);padding:8px 12px;font-family:var(--hud-font-mono)}.label{font-size:9px;text-transform:uppercase;letter-spacing:.05em;color:var(--hud-text-muted);margin-bottom:4px}.readout{font-size:20px;font-weight:700;letter-spacing:.1em}.readout.compact{font-size:14px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudDigitalReadout, decorators: [{
            type: Component,
            args: [{ selector: 'hud-digital-readout', standalone: true, template: `
    @if (label()) {
      <div class="label">{{ label() }}</div>
    }
    <div class="readout" [style.color]="color()" [class.compact]="size() === 'compact'">
      {{ value() }}
    </div>
  `, styles: [":host{display:block;background:var(--hud-bg);padding:8px 12px;font-family:var(--hud-font-mono)}.label{font-size:9px;text-transform:uppercase;letter-spacing:.05em;color:var(--hud-text-muted);margin-bottom:4px}.readout{font-size:20px;font-weight:700;letter-spacing:.1em}.readout.compact{font-size:14px}\n"] }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], color: [{ type: i0.Input, args: [{ isSignal: true, alias: "color", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }] } });

class HudOverlayReadout {
    items = input.required(...(ngDevMode ? [{ debugName: "items" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudOverlayReadout, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudOverlayReadout, isStandalone: true, selector: "hud-overlay-readout", inputs: { items: { classPropertyName: "items", publicName: "items", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    @for (item of items(); track item.label) {
      <div class="row">
        <span class="label">{{ item.label }}</span>
        <span class="value">{{ item.value }}</span>
      </div>
    }
  `, isInline: true, styles: [":host{display:block;background:#000c;border-left:2px solid var(--hud-secondary);padding:8px 12px;font-family:var(--hud-font-mono)}.row{display:flex;justify-content:space-between;align-items:baseline;padding:3px 0}.label{font-size:10px;text-transform:uppercase;color:var(--hud-text-muted)}.value{font-size:12px;color:var(--hud-text);font-weight:600}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudOverlayReadout, decorators: [{
            type: Component,
            args: [{ selector: 'hud-overlay-readout', standalone: true, template: `
    @for (item of items(); track item.label) {
      <div class="row">
        <span class="label">{{ item.label }}</span>
        <span class="value">{{ item.value }}</span>
      </div>
    }
  `, styles: [":host{display:block;background:#000c;border-left:2px solid var(--hud-secondary);padding:8px 12px;font-family:var(--hud-font-mono)}.row{display:flex;justify-content:space-between;align-items:baseline;padding:3px 0}.label{font-size:10px;text-transform:uppercase;color:var(--hud-text-muted)}.value{font-size:12px;color:var(--hud-text);font-weight:600}\n"] }]
        }], propDecorators: { items: [{ type: i0.Input, args: [{ isSignal: true, alias: "items", required: true }] }] } });

class HudSegmentedBar {
    filled = input.required(...(ngDevMode ? [{ debugName: "filled" }] : []));
    total = input(10, ...(ngDevMode ? [{ debugName: "total" }] : []));
    label = input(...(ngDevMode ? [undefined, { debugName: "label" }] : []));
    valueLabel = input(...(ngDevMode ? [undefined, { debugName: "valueLabel" }] : []));
    color = input('var(--hud-primary)', ...(ngDevMode ? [{ debugName: "color" }] : []));
    segmentArray = computed(() => Array.from({ length: this.total() }, (_, i) => i < this.filled()), ...(ngDevMode ? [{ debugName: "segmentArray" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudSegmentedBar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudSegmentedBar, isStandalone: true, selector: "hud-segmented-bar", inputs: { filled: { classPropertyName: "filled", publicName: "filled", isSignal: true, isRequired: true, transformFunction: null }, total: { classPropertyName: "total", publicName: "total", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, valueLabel: { classPropertyName: "valueLabel", publicName: "valueLabel", isSignal: true, isRequired: false, transformFunction: null }, color: { classPropertyName: "color", publicName: "color", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    @if (label()) {
      <div class="header">
        <span class="label">{{ label() }}</span>
        @if (valueLabel()) {
          <span class="value-label">{{ valueLabel() }}</span>
        }
      </div>
    }
    <div class="segments">
      @for (seg of segmentArray(); track $index) {
        <div class="segment" [class.filled]="seg" [style.background]="seg ? color() : ''"></div>
      }
    </div>
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono)}.header{display:flex;justify-content:space-between;margin-bottom:4px}.label{font-size:10px;text-transform:uppercase;color:var(--hud-text-muted)}.value-label{font-size:10px;color:var(--hud-text);font-weight:600}.segments{display:flex;gap:2px}.segment{flex:1;height:6px;background:var(--hud-surface-high)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudSegmentedBar, decorators: [{
            type: Component,
            args: [{ selector: 'hud-segmented-bar', standalone: true, template: `
    @if (label()) {
      <div class="header">
        <span class="label">{{ label() }}</span>
        @if (valueLabel()) {
          <span class="value-label">{{ valueLabel() }}</span>
        }
      </div>
    }
    <div class="segments">
      @for (seg of segmentArray(); track $index) {
        <div class="segment" [class.filled]="seg" [style.background]="seg ? color() : ''"></div>
      }
    </div>
  `, styles: [":host{display:block;font-family:var(--hud-font-mono)}.header{display:flex;justify-content:space-between;margin-bottom:4px}.label{font-size:10px;text-transform:uppercase;color:var(--hud-text-muted)}.value-label{font-size:10px;color:var(--hud-text);font-weight:600}.segments{display:flex;gap:2px}.segment{flex:1;height:6px;background:var(--hud-surface-high)}\n"] }]
        }], propDecorators: { filled: [{ type: i0.Input, args: [{ isSignal: true, alias: "filled", required: true }] }], total: [{ type: i0.Input, args: [{ isSignal: true, alias: "total", required: false }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], valueLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "valueLabel", required: false }] }], color: [{ type: i0.Input, args: [{ isSignal: true, alias: "color", required: false }] }] } });

class HudControlSurfaceRow {
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : []));
    level = input(...(ngDevMode ? [undefined, { debugName: "level" }] : []));
    warning = input(...(ngDevMode ? [undefined, { debugName: "warning" }] : []));
    segments = computed(() => {
        const l = this.level() ?? 0;
        return [l >= 1, l >= 2, l >= 3];
    }, ...(ngDevMode ? [{ debugName: "segments" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudControlSurfaceRow, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudControlSurfaceRow, isStandalone: true, selector: "hud-control-surface-row", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, level: { classPropertyName: "level", publicName: "level", isSignal: true, isRequired: false, transformFunction: null }, warning: { classPropertyName: "warning", publicName: "warning", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <span class="label">{{ label() }}</span>
    <div class="status">
      @if (warning()) {
        <span class="warning">{{ warning() }}</span>
      } @else {
        @for (seg of segments(); track $index) {
          <div class="indicator" [class.active]="seg"></div>
        }
      }
    </div>
  `, isInline: true, styles: [":host{display:flex;align-items:center;justify-content:space-between;padding:4px 8px;font-family:var(--hud-font-mono)}.label{font-size:11px;color:var(--hud-text);text-transform:uppercase}.status{display:flex;gap:3px;align-items:center}.indicator{width:12px;height:6px;background:var(--hud-surface-high)}.indicator.active{background:var(--hud-primary)}.warning{font-size:10px;color:var(--hud-danger);font-weight:600}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudControlSurfaceRow, decorators: [{
            type: Component,
            args: [{ selector: 'hud-control-surface-row', standalone: true, template: `
    <span class="label">{{ label() }}</span>
    <div class="status">
      @if (warning()) {
        <span class="warning">{{ warning() }}</span>
      } @else {
        @for (seg of segments(); track $index) {
          <div class="indicator" [class.active]="seg"></div>
        }
      }
    </div>
  `, styles: [":host{display:flex;align-items:center;justify-content:space-between;padding:4px 8px;font-family:var(--hud-font-mono)}.label{font-size:11px;color:var(--hud-text);text-transform:uppercase}.status{display:flex;gap:3px;align-items:center}.indicator{width:12px;height:6px;background:var(--hud-surface-high)}.indicator.active{background:var(--hud-primary)}.warning{font-size:10px;color:var(--hud-danger);font-weight:600}\n"] }]
        }], propDecorators: { label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], level: [{ type: i0.Input, args: [{ isSignal: true, alias: "level", required: false }] }], warning: [{ type: i0.Input, args: [{ isSignal: true, alias: "warning", required: false }] }] } });

class HudCombatRating {
    segments = input.required(...(ngDevMode ? [{ debugName: "segments" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudCombatRating, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudCombatRating, isStandalone: true, selector: "hud-combat-rating", inputs: { segments: { classPropertyName: "segments", publicName: "segments", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="segments">
      @for (seg of segments(); track $index) {
        <div class="segment" [style.background]="seg.color"></div>
      }
    </div>
  `, isInline: true, styles: [":host{display:inline-block;font-family:var(--hud-font-mono)}.segments{display:flex;gap:2px}.segment{width:16px;height:8px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudCombatRating, decorators: [{
            type: Component,
            args: [{ selector: 'hud-combat-rating', standalone: true, template: `
    <div class="segments">
      @for (seg of segments(); track $index) {
        <div class="segment" [style.background]="seg.color"></div>
      }
    </div>
  `, styles: [":host{display:inline-block;font-family:var(--hud-font-mono)}.segments{display:flex;gap:2px}.segment{width:16px;height:8px}\n"] }]
        }], propDecorators: { segments: [{ type: i0.Input, args: [{ isSignal: true, alias: "segments", required: true }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { HudCombatRating, HudCompactStat, HudControlSurfaceRow, HudDelta, HudDigitalReadout, HudKpiCard, HudOverlayReadout, HudRingGauge, HudSegmentedBar, HudStatUnderbar };
//# sourceMappingURL=scfools-hud-kit-stats.mjs.map
