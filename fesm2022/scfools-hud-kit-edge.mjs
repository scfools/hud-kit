import * as i0 from '@angular/core';
import { input, computed, Component } from '@angular/core';

class EdgeRadarChartComponent {
    axes = input.required(...(ngDevMode ? [{ debugName: "axes" }] : []));
    color = input('secondary', ...(ngDevMode ? [{ debugName: "color" }] : []));
    size = input(192, ...(ngDevMode ? [{ debugName: "size" }] : []));
    rings = input(3, ...(ngDevMode ? [{ debugName: "rings" }] : []));
    center = computed(() => this.size() / 2, ...(ngDevMode ? [{ debugName: "center" }] : []));
    maxRadius = computed(() => this.size() * 0.38, ...(ngDevMode ? [{ debugName: "maxRadius" }] : []));
    ringRadii = computed(() => {
        const radii = [];
        const max = this.maxRadius();
        const count = this.rings();
        for (let i = 1; i <= count; i++) {
            radii.push((max / count) * i);
        }
        return radii;
    }, ...(ngDevMode ? [{ debugName: "ringRadii" }] : []));
    axisAngle(index) {
        return (2 * Math.PI * index) / this.axes().length - Math.PI / 2;
    }
    polygonPoints = computed(() => {
        const c = this.center();
        const mr = this.maxRadius();
        return this.axes().map((axis, i) => {
            const angle = this.axisAngle(i);
            const r = mr * (Math.max(0, Math.min(100, axis.value)) / 100);
            const x = c + r * Math.cos(angle);
            const y = c + r * Math.sin(angle);
            return `${x},${y}`;
        }).join(' ');
    }, ...(ngDevMode ? [{ debugName: "polygonPoints" }] : []));
    labelPos(index) {
        const angle = this.axisAngle(index);
        const r = this.maxRadius() + 24;
        return {
            x: this.center() + r * Math.cos(angle),
            y: this.center() + r * Math.sin(angle),
        };
    }
    labelTransform(index) {
        return 'translate(-50%, -50%)';
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeRadarChartComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: EdgeRadarChartComponent, isStandalone: true, selector: "hud-edge-radar-chart, edge-radar-chart", inputs: { axes: { classPropertyName: "axes", publicName: "axes", isSignal: true, isRequired: true, transformFunction: null }, color: { classPropertyName: "color", publicName: "color", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, rings: { classPropertyName: "rings", publicName: "rings", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="container" [style.width.px]="size()" [style.height.px]="size()">
      <svg class="chart" [attr.viewBox]="'0 0 ' + size() + ' ' + size()">
        <!-- Concentric ring grid -->
        @for (r of ringRadii(); track r) {
          <circle
            [attr.cx]="center()" [attr.cy]="center()" [attr.r]="r"
            class="grid-ring"
          />
        }
        <!-- Data polygon -->
        <polygon
          [attr.points]="polygonPoints()"
          class="data-shape"
          [attr.data-color]="color()"
        />
      </svg>
      <!-- Axis labels positioned outside the chart -->
      @for (axis of axes(); track axis.label; let i = $index) {
        <div
          class="axis-label"
          [style.left.px]="labelPos(i).x"
          [style.top.px]="labelPos(i).y"
          [style.transform]="labelTransform(i)"
        >
          <span class="axis-name">{{ axis.label }}</span>
          @if (axis.display) {
            <span class="axis-value">{{ axis.display }}</span>
          }
        </div>
      }
    </div>
  `, isInline: true, styles: [":host{display:inline-block}.container{position:relative}.chart{width:100%;height:100%}.grid-ring{fill:transparent;stroke:var(--hud-border, rgba(70,72,77,.3));stroke-width:1}.data-shape{stroke-width:1.5}.data-shape[data-color=primary]{fill:color-mix(in srgb,var(--hud-primary) 20%,transparent);stroke:var(--hud-primary)}.data-shape[data-color=secondary]{fill:color-mix(in srgb,var(--hud-secondary, var(--hud-primary)) 20%,transparent);stroke:var(--hud-secondary, var(--hud-primary))}.data-shape[data-color=tertiary]{fill:color-mix(in srgb,var(--hud-danger, var(--hud-danger)) 20%,transparent);stroke:var(--hud-danger)}.axis-label{position:absolute;display:flex;flex-direction:column;align-items:center;white-space:nowrap}.axis-name{font-family:var(--hud-font-display);font-size:.55rem;font-weight:500;color:var(--hud-text-muted);text-transform:uppercase;letter-spacing:.1em}.axis-value{font-family:var(--hud-font-display);font-size:.7rem;font-weight:700;color:var(--hud-text);line-height:1.2}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeRadarChartComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-edge-radar-chart, edge-radar-chart', standalone: true, template: `
    <div class="container" [style.width.px]="size()" [style.height.px]="size()">
      <svg class="chart" [attr.viewBox]="'0 0 ' + size() + ' ' + size()">
        <!-- Concentric ring grid -->
        @for (r of ringRadii(); track r) {
          <circle
            [attr.cx]="center()" [attr.cy]="center()" [attr.r]="r"
            class="grid-ring"
          />
        }
        <!-- Data polygon -->
        <polygon
          [attr.points]="polygonPoints()"
          class="data-shape"
          [attr.data-color]="color()"
        />
      </svg>
      <!-- Axis labels positioned outside the chart -->
      @for (axis of axes(); track axis.label; let i = $index) {
        <div
          class="axis-label"
          [style.left.px]="labelPos(i).x"
          [style.top.px]="labelPos(i).y"
          [style.transform]="labelTransform(i)"
        >
          <span class="axis-name">{{ axis.label }}</span>
          @if (axis.display) {
            <span class="axis-value">{{ axis.display }}</span>
          }
        </div>
      }
    </div>
  `, styles: [":host{display:inline-block}.container{position:relative}.chart{width:100%;height:100%}.grid-ring{fill:transparent;stroke:var(--hud-border, rgba(70,72,77,.3));stroke-width:1}.data-shape{stroke-width:1.5}.data-shape[data-color=primary]{fill:color-mix(in srgb,var(--hud-primary) 20%,transparent);stroke:var(--hud-primary)}.data-shape[data-color=secondary]{fill:color-mix(in srgb,var(--hud-secondary, var(--hud-primary)) 20%,transparent);stroke:var(--hud-secondary, var(--hud-primary))}.data-shape[data-color=tertiary]{fill:color-mix(in srgb,var(--hud-danger, var(--hud-danger)) 20%,transparent);stroke:var(--hud-danger)}.axis-label{position:absolute;display:flex;flex-direction:column;align-items:center;white-space:nowrap}.axis-name{font-family:var(--hud-font-display);font-size:.55rem;font-weight:500;color:var(--hud-text-muted);text-transform:uppercase;letter-spacing:.1em}.axis-value{font-family:var(--hud-font-display);font-size:.7rem;font-weight:700;color:var(--hud-text);line-height:1.2}\n"] }]
        }], propDecorators: { axes: [{ type: i0.Input, args: [{ isSignal: true, alias: "axes", required: true }] }], color: [{ type: i0.Input, args: [{ isSignal: true, alias: "color", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], rings: [{ type: i0.Input, args: [{ isSignal: true, alias: "rings", required: false }] }] } });

class EdgeCircleGraphComponent {
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : []));
    sublabel = input(...(ngDevMode ? [undefined, { debugName: "sublabel" }] : []));
    color = input('primary', ...(ngDevMode ? [{ debugName: "color" }] : []));
    size = input(160, ...(ngDevMode ? [{ debugName: "size" }] : []));
    strokeWidth = input(8, ...(ngDevMode ? [{ debugName: "strokeWidth" }] : []));
    viewBox = 100;
    center = 50;
    radius = 45;
    circumference = 2 * Math.PI * this.radius;
    clampedValue = computed(() => Math.max(0, Math.min(100, this.value())), ...(ngDevMode ? [{ debugName: "clampedValue" }] : []));
    dashOffset = computed(() => this.circumference * (1 - this.clampedValue() / 100), ...(ngDevMode ? [{ debugName: "dashOffset" }] : []));
    displayValue = computed(() => Math.round(this.clampedValue()) + '%', ...(ngDevMode ? [{ debugName: "displayValue" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeCircleGraphComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: EdgeCircleGraphComponent, isStandalone: true, selector: "hud-edge-circle-graph, edge-circle-graph", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, sublabel: { classPropertyName: "sublabel", publicName: "sublabel", isSignal: true, isRequired: false, transformFunction: null }, color: { classPropertyName: "color", publicName: "color", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, strokeWidth: { classPropertyName: "strokeWidth", publicName: "strokeWidth", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="container" [style.width.px]="size()" [style.height.px]="size()">
      <svg class="ring" [attr.viewBox]="'0 0 ' + viewBox + ' ' + viewBox">
        <circle
          class="track"
          [attr.cx]="center" [attr.cy]="center" [attr.r]="radius"
          [attr.stroke-width]="strokeWidth()"
        />
        <circle
          class="fill"
          [attr.data-color]="color()"
          [attr.cx]="center" [attr.cy]="center" [attr.r]="radius"
          [attr.stroke-width]="strokeWidth()"
          [attr.stroke-dasharray]="circumference"
          [attr.stroke-dashoffset]="dashOffset()"
          stroke-linecap="butt"
        />
      </svg>
      <div class="center-label">
        @if (sublabel()) {
          <span class="sublabel">{{ sublabel() }}</span>
        }
        <span class="value">{{ displayValue() }}</span>
      </div>
    </div>
  `, isInline: true, styles: [":host{display:inline-block}.container{position:relative}.ring{width:100%;height:100%;transform:rotate(-90deg)}.track{fill:transparent;stroke:var(--hud-surface-high, #23262c)}.fill{fill:transparent;transition:stroke-dashoffset .4s ease}.fill[data-color=primary]{stroke:var(--hud-primary)}.fill[data-color=secondary]{stroke:var(--hud-secondary, var(--hud-primary))}.fill[data-color=tertiary]{stroke:var(--hud-danger)}.center-label{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.sublabel{font-family:var(--hud-font-display);font-size:.6rem;font-weight:500;color:var(--hud-text-muted);text-transform:uppercase;letter-spacing:.1em}.value{font-family:var(--hud-font-display);font-size:1.5rem;font-weight:700;color:var(--hud-text);line-height:1}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeCircleGraphComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-edge-circle-graph, edge-circle-graph', standalone: true, template: `
    <div class="container" [style.width.px]="size()" [style.height.px]="size()">
      <svg class="ring" [attr.viewBox]="'0 0 ' + viewBox + ' ' + viewBox">
        <circle
          class="track"
          [attr.cx]="center" [attr.cy]="center" [attr.r]="radius"
          [attr.stroke-width]="strokeWidth()"
        />
        <circle
          class="fill"
          [attr.data-color]="color()"
          [attr.cx]="center" [attr.cy]="center" [attr.r]="radius"
          [attr.stroke-width]="strokeWidth()"
          [attr.stroke-dasharray]="circumference"
          [attr.stroke-dashoffset]="dashOffset()"
          stroke-linecap="butt"
        />
      </svg>
      <div class="center-label">
        @if (sublabel()) {
          <span class="sublabel">{{ sublabel() }}</span>
        }
        <span class="value">{{ displayValue() }}</span>
      </div>
    </div>
  `, styles: [":host{display:inline-block}.container{position:relative}.ring{width:100%;height:100%;transform:rotate(-90deg)}.track{fill:transparent;stroke:var(--hud-surface-high, #23262c)}.fill{fill:transparent;transition:stroke-dashoffset .4s ease}.fill[data-color=primary]{stroke:var(--hud-primary)}.fill[data-color=secondary]{stroke:var(--hud-secondary, var(--hud-primary))}.fill[data-color=tertiary]{stroke:var(--hud-danger)}.center-label{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.sublabel{font-family:var(--hud-font-display);font-size:.6rem;font-weight:500;color:var(--hud-text-muted);text-transform:uppercase;letter-spacing:.1em}.value{font-family:var(--hud-font-display);font-size:1.5rem;font-weight:700;color:var(--hud-text);line-height:1}\n"] }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], sublabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "sublabel", required: false }] }], color: [{ type: i0.Input, args: [{ isSignal: true, alias: "color", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], strokeWidth: [{ type: i0.Input, args: [{ isSignal: true, alias: "strokeWidth", required: false }] }] } });

class EdgeProgressBarComponent {
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : []));
    label = input(...(ngDevMode ? [undefined, { debugName: "label" }] : []));
    color = input('primary', ...(ngDevMode ? [{ debugName: "color" }] : []));
    clampedValue = computed(() => Math.max(0, Math.min(100, this.value())), ...(ngDevMode ? [{ debugName: "clampedValue" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeProgressBarComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: EdgeProgressBarComponent, isStandalone: true, selector: "hud-edge-progress-bar, edge-progress-bar", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, color: { classPropertyName: "color", publicName: "color", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    @if (label()) {
      <div class="label">{{ label() }}</div>
    }
    <div class="track">
      <div class="fill" [style.width.%]="clampedValue()" [attr.data-color]="color()"></div>
    </div>
  `, isInline: true, styles: [":host{display:block}.label{font-family:var(--hud-font-display);font-size:.65rem;font-weight:500;color:var(--hud-text-muted);text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}.track{width:100%;height:4px;background:var(--hud-surface-high);border-radius:0;overflow:hidden}.fill{height:100%;border-radius:0;transition:width .3s ease}.fill[data-color=primary]{background:var(--hud-primary)}.fill[data-color=secondary]{background:var(--hud-secondary, var(--hud-primary))}.fill[data-color=tertiary]{background:var(--hud-danger)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeProgressBarComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-edge-progress-bar, edge-progress-bar', standalone: true, template: `
    @if (label()) {
      <div class="label">{{ label() }}</div>
    }
    <div class="track">
      <div class="fill" [style.width.%]="clampedValue()" [attr.data-color]="color()"></div>
    </div>
  `, styles: [":host{display:block}.label{font-family:var(--hud-font-display);font-size:.65rem;font-weight:500;color:var(--hud-text-muted);text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}.track{width:100%;height:4px;background:var(--hud-surface-high);border-radius:0;overflow:hidden}.fill{height:100%;border-radius:0;transition:width .3s ease}.fill[data-color=primary]{background:var(--hud-primary)}.fill[data-color=secondary]{background:var(--hud-secondary, var(--hud-primary))}.fill[data-color=tertiary]{background:var(--hud-danger)}\n"] }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], color: [{ type: i0.Input, args: [{ isSignal: true, alias: "color", required: false }] }] } });

class EdgeBadgeComponent {
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : []));
    variant = input('size', ...(ngDevMode ? [{ debugName: "variant" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeBadgeComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: EdgeBadgeComponent, isStandalone: true, selector: "hud-edge-badge, edge-badge", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `<span class="badge" [attr.data-variant]="variant()">{{ label() }}</span>`, isInline: true, styles: [".badge{display:inline-flex;align-items:center;padding:2px 8px;font-family:var(--hud-font-display);font-size:.65rem;font-weight:500;letter-spacing:.05em;text-transform:uppercase;border-radius:0;white-space:nowrap;line-height:1.4}.badge[data-variant=size]{background:var(--hud-surface-high);color:var(--hud-text-muted)}.badge[data-variant=grade]{background:#f3e6004d;color:var(--hud-primary)}.badge[data-variant=status]{background:#f3e6004d;color:var(--hud-secondary)}.badge[data-variant=critical]{background:#ff71681f;color:var(--hud-danger-soft)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeBadgeComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-edge-badge, edge-badge', standalone: true, template: `<span class="badge" [attr.data-variant]="variant()">{{ label() }}</span>`, styles: [".badge{display:inline-flex;align-items:center;padding:2px 8px;font-family:var(--hud-font-display);font-size:.65rem;font-weight:500;letter-spacing:.05em;text-transform:uppercase;border-radius:0;white-space:nowrap;line-height:1.4}.badge[data-variant=size]{background:var(--hud-surface-high);color:var(--hud-text-muted)}.badge[data-variant=grade]{background:#f3e6004d;color:var(--hud-primary)}.badge[data-variant=status]{background:#f3e6004d;color:var(--hud-secondary)}.badge[data-variant=critical]{background:#ff71681f;color:var(--hud-danger-soft)}\n"] }]
        }], propDecorators: { label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }] } });

class EdgeStatCardComponent {
    icon = input.required(...(ngDevMode ? [{ debugName: "icon" }] : []));
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : []));
    value = input.required(...(ngDevMode ? [{ debugName: "value" }] : []));
    unit = input(...(ngDevMode ? [undefined, { debugName: "unit" }] : []));
    trend = input(...(ngDevMode ? [undefined, { debugName: "trend" }] : []));
    barValue = input(...(ngDevMode ? [undefined, { debugName: "barValue" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeStatCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: EdgeStatCardComponent, isStandalone: true, selector: "hud-edge-stat-card, edge-stat-card", inputs: { icon: { classPropertyName: "icon", publicName: "icon", isSignal: true, isRequired: true, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: true, transformFunction: null }, unit: { classPropertyName: "unit", publicName: "unit", isSignal: true, isRequired: false, transformFunction: null }, trend: { classPropertyName: "trend", publicName: "trend", isSignal: true, isRequired: false, transformFunction: null }, barValue: { classPropertyName: "barValue", publicName: "barValue", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="stat-card">
      <div class="header">
        <span class="icon material-symbols-outlined">{{ icon() }}</span>
        <span class="label">{{ label() }}</span>
      </div>
      <div class="value-row">
        <span class="value">{{ value() }}</span>
        @if (unit()) {
          <span class="unit">{{ unit() }}</span>
        }
        @if (trend()) {
          <span class="trend" [attr.data-dir]="trend()! > 0 ? 'up' : 'down'">
            {{ trend()! > 0 ? '+' : '' }}{{ trend() }}%
          </span>
        }
      </div>
      @if (barValue() !== undefined) {
        <edge-progress-bar [value]="barValue()!" />
      }
    </div>
  `, isInline: true, styles: [".stat-card{background:var(--hud-surface-mid);padding:12px 14px;border-radius:0;display:flex;flex-direction:column;gap:6px}.header{display:flex;align-items:center;gap:6px}.icon{font-size:16px;color:var(--hud-primary)}.label{font-family:var(--hud-font-display);font-size:.65rem;font-weight:500;text-transform:uppercase;letter-spacing:.04em;color:var(--hud-text-muted)}.value-row{display:flex;align-items:baseline;gap:4px}.value{font-family:var(--hud-font-display);font-size:1.25rem;font-weight:700;color:var(--hud-text);line-height:1}.unit{font-size:.7rem;color:var(--hud-text-muted)}.trend{font-size:.65rem;font-weight:500;margin-left:auto}.trend[data-dir=up]{color:var(--hud-secondary)}.trend[data-dir=down]{color:var(--hud-danger-soft)}\n"], dependencies: [{ kind: "component", type: EdgeProgressBarComponent, selector: "hud-edge-progress-bar, edge-progress-bar", inputs: ["value", "label", "color"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeStatCardComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-edge-stat-card, edge-stat-card', standalone: true, imports: [EdgeProgressBarComponent], template: `
    <div class="stat-card">
      <div class="header">
        <span class="icon material-symbols-outlined">{{ icon() }}</span>
        <span class="label">{{ label() }}</span>
      </div>
      <div class="value-row">
        <span class="value">{{ value() }}</span>
        @if (unit()) {
          <span class="unit">{{ unit() }}</span>
        }
        @if (trend()) {
          <span class="trend" [attr.data-dir]="trend()! > 0 ? 'up' : 'down'">
            {{ trend()! > 0 ? '+' : '' }}{{ trend() }}%
          </span>
        }
      </div>
      @if (barValue() !== undefined) {
        <edge-progress-bar [value]="barValue()!" />
      }
    </div>
  `, styles: [".stat-card{background:var(--hud-surface-mid);padding:12px 14px;border-radius:0;display:flex;flex-direction:column;gap:6px}.header{display:flex;align-items:center;gap:6px}.icon{font-size:16px;color:var(--hud-primary)}.label{font-family:var(--hud-font-display);font-size:.65rem;font-weight:500;text-transform:uppercase;letter-spacing:.04em;color:var(--hud-text-muted)}.value-row{display:flex;align-items:baseline;gap:4px}.value{font-family:var(--hud-font-display);font-size:1.25rem;font-weight:700;color:var(--hud-text);line-height:1}.unit{font-size:.7rem;color:var(--hud-text-muted)}.trend{font-size:.65rem;font-weight:500;margin-left:auto}.trend[data-dir=up]{color:var(--hud-secondary)}.trend[data-dir=down]{color:var(--hud-danger-soft)}\n"] }]
        }], propDecorators: { icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: true }] }], unit: [{ type: i0.Input, args: [{ isSignal: true, alias: "unit", required: false }] }], trend: [{ type: i0.Input, args: [{ isSignal: true, alias: "trend", required: false }] }], barValue: [{ type: i0.Input, args: [{ isSignal: true, alias: "barValue", required: false }] }] } });

class EdgeBentoCardComponent {
    title = input.required(...(ngDevMode ? [{ debugName: "title" }] : []));
    icon = input(...(ngDevMode ? [undefined, { debugName: "icon" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeBentoCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: EdgeBentoCardComponent, isStandalone: true, selector: "hud-edge-bento-card, edge-bento-card", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: true, transformFunction: null }, icon: { classPropertyName: "icon", publicName: "icon", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <section class="bento">
      <header class="bento-header">
        @if (icon()) {
          <span class="icon material-symbols-outlined">{{ icon() }}</span>
        }
        <h3 class="title">{{ title() }}</h3>
      </header>
      <div class="bento-body">
        <ng-content />
      </div>
    </section>
  `, isInline: true, styles: [".bento{background:var(--hud-surface-mid);border-radius:0;overflow:hidden}.bento-header{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--hud-surface-high)}.icon{font-size:16px;color:var(--hud-primary)}.title{font-family:var(--hud-font-display);font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--hud-text);margin:0}.bento-body{padding:12px 14px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeBentoCardComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-edge-bento-card, edge-bento-card', standalone: true, template: `
    <section class="bento">
      <header class="bento-header">
        @if (icon()) {
          <span class="icon material-symbols-outlined">{{ icon() }}</span>
        }
        <h3 class="title">{{ title() }}</h3>
      </header>
      <div class="bento-body">
        <ng-content />
      </div>
    </section>
  `, styles: [".bento{background:var(--hud-surface-mid);border-radius:0;overflow:hidden}.bento-header{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--hud-surface-high)}.icon{font-size:16px;color:var(--hud-primary)}.title{font-family:var(--hud-font-display);font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--hud-text);margin:0}.bento-body{padding:12px 14px}\n"] }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: true }] }], icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: false }] }] } });

class EdgeGlassPanelComponent {
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeGlassPanelComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "20.3.17", type: EdgeGlassPanelComponent, isStandalone: true, selector: "hud-edge-glass-panel, edge-glass-panel", ngImport: i0, template: `<div class="glass"><ng-content /></div>`, isInline: true, styles: [".glass{background:#171a1fb3;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-radius:0;border:1px solid rgba(70,72,77,.15);padding:14px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeGlassPanelComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-edge-glass-panel, edge-glass-panel', standalone: true, template: `<div class="glass"><ng-content /></div>`, styles: [".glass{background:#171a1fb3;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-radius:0;border:1px solid rgba(70,72,77,.15);padding:14px}\n"] }]
        }] });

class EdgeInlineAlertComponent {
    message = input.required(...(ngDevMode ? [{ debugName: "message" }] : []));
    severity = input('info', ...(ngDevMode ? [{ debugName: "severity" }] : []));
    severityIcon = computed(() => {
        switch (this.severity()) {
            case 'warning': return 'warning';
            case 'error': return 'error';
            default: return 'info';
        }
    }, ...(ngDevMode ? [{ debugName: "severityIcon" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeInlineAlertComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: EdgeInlineAlertComponent, isStandalone: true, selector: "hud-edge-inline-alert, edge-inline-alert", inputs: { message: { classPropertyName: "message", publicName: "message", isSignal: true, isRequired: true, transformFunction: null }, severity: { classPropertyName: "severity", publicName: "severity", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="alert" [attr.data-severity]="severity()">
      <span class="icon material-symbols-outlined">{{ severityIcon() }}</span>
      <span class="message">{{ message() }}</span>
    </div>
  `, isInline: true, styles: [".alert{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:0;border-left:3px solid;font-size:.75rem}.alert[data-severity=info]{border-color:var(--hud-primary);background:#f3e6004d;color:var(--hud-primary)}.alert[data-severity=warning]{border-color:var(--hud-secondary);background:#feb70014;color:var(--hud-secondary)}.alert[data-severity=error]{border-color:var(--hud-danger-soft);background:#ff716814;color:var(--hud-danger-soft)}.icon{font-size:16px;flex-shrink:0}.message{font-family:var(--hud-font-display);font-weight:500}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: EdgeInlineAlertComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hud-edge-inline-alert, edge-inline-alert', standalone: true, template: `
    <div class="alert" [attr.data-severity]="severity()">
      <span class="icon material-symbols-outlined">{{ severityIcon() }}</span>
      <span class="message">{{ message() }}</span>
    </div>
  `, styles: [".alert{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:0;border-left:3px solid;font-size:.75rem}.alert[data-severity=info]{border-color:var(--hud-primary);background:#f3e6004d;color:var(--hud-primary)}.alert[data-severity=warning]{border-color:var(--hud-secondary);background:#feb70014;color:var(--hud-secondary)}.alert[data-severity=error]{border-color:var(--hud-danger-soft);background:#ff716814;color:var(--hud-danger-soft)}.icon{font-size:16px;flex-shrink:0}.message{font-family:var(--hud-font-display);font-weight:500}\n"] }]
        }], propDecorators: { message: [{ type: i0.Input, args: [{ isSignal: true, alias: "message", required: true }] }], severity: [{ type: i0.Input, args: [{ isSignal: true, alias: "severity", required: false }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { EdgeBadgeComponent, EdgeBentoCardComponent, EdgeCircleGraphComponent, EdgeGlassPanelComponent, EdgeInlineAlertComponent, EdgeProgressBarComponent, EdgeRadarChartComponent, EdgeStatCardComponent };
//# sourceMappingURL=scfools-hud-kit-edge.mjs.map
