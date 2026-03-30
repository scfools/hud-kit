import * as i0 from '@angular/core';
import { input, Component } from '@angular/core';

class HudPageTitle {
    title = input.required(...(ngDevMode ? [{ debugName: "title" }] : []));
    reference = input(...(ngDevMode ? [undefined, { debugName: "reference" }] : []));
    timestampLabel = input(...(ngDevMode ? [undefined, { debugName: "timestampLabel" }] : []));
    timestampValue = input(...(ngDevMode ? [undefined, { debugName: "timestampValue" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudPageTitle, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudPageTitle, isStandalone: true, selector: "hud-page-title", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: true, transformFunction: null }, reference: { classPropertyName: "reference", publicName: "reference", isSignal: true, isRequired: false, transformFunction: null }, timestampLabel: { classPropertyName: "timestampLabel", publicName: "timestampLabel", isSignal: true, isRequired: false, transformFunction: null }, timestampValue: { classPropertyName: "timestampValue", publicName: "timestampValue", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="left">
      <h1 class="title">{{ title() }}</h1>
      @if (reference()) {
        <span class="reference">{{ reference() }}</span>
      }
    </div>
    @if (timestampLabel() || timestampValue()) {
      <div class="timestamp">
        @if (timestampLabel()) {
          <span class="ts-label">{{ timestampLabel() }}</span>
        }
        @if (timestampValue()) {
          <span class="ts-value">{{ timestampValue() }}</span>
        }
      </div>
    }
  `, isInline: true, styles: [":host{display:flex;align-items:flex-start;justify-content:space-between;border-left:4px solid var(--hud-primary);padding:12px 16px}.left{display:flex;flex-direction:column;gap:4px}.title{font-family:var(--hud-font-display);font-size:2rem;font-weight:700;text-transform:uppercase;color:var(--hud-text);margin:0;line-height:1.1}.reference{font-family:var(--hud-font-mono);font-size:11px;color:var(--hud-secondary)}.timestamp{display:flex;flex-direction:column;align-items:flex-end;gap:2px;font-family:var(--hud-font-mono)}.ts-label{font-size:9px;text-transform:uppercase;color:var(--hud-text-muted);letter-spacing:.05em}.ts-value{font-size:12px;color:var(--hud-text)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudPageTitle, decorators: [{
            type: Component,
            args: [{ selector: 'hud-page-title', standalone: true, template: `
    <div class="left">
      <h1 class="title">{{ title() }}</h1>
      @if (reference()) {
        <span class="reference">{{ reference() }}</span>
      }
    </div>
    @if (timestampLabel() || timestampValue()) {
      <div class="timestamp">
        @if (timestampLabel()) {
          <span class="ts-label">{{ timestampLabel() }}</span>
        }
        @if (timestampValue()) {
          <span class="ts-value">{{ timestampValue() }}</span>
        }
      </div>
    }
  `, styles: [":host{display:flex;align-items:flex-start;justify-content:space-between;border-left:4px solid var(--hud-primary);padding:12px 16px}.left{display:flex;flex-direction:column;gap:4px}.title{font-family:var(--hud-font-display);font-size:2rem;font-weight:700;text-transform:uppercase;color:var(--hud-text);margin:0;line-height:1.1}.reference{font-family:var(--hud-font-mono);font-size:11px;color:var(--hud-secondary)}.timestamp{display:flex;flex-direction:column;align-items:flex-end;gap:2px;font-family:var(--hud-font-mono)}.ts-label{font-size:9px;text-transform:uppercase;color:var(--hud-text-muted);letter-spacing:.05em}.ts-value{font-size:12px;color:var(--hud-text)}\n"] }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: true }] }], reference: [{ type: i0.Input, args: [{ isSignal: true, alias: "reference", required: false }] }], timestampLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "timestampLabel", required: false }] }], timestampValue: [{ type: i0.Input, args: [{ isSignal: true, alias: "timestampValue", required: false }] }] } });

class HudSectionHeader {
    title = input.required(...(ngDevMode ? [{ debugName: "title" }] : []));
    description = input(...(ngDevMode ? [undefined, { debugName: "description" }] : []));
    variant = input('bracket', ...(ngDevMode ? [{ debugName: "variant" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudSectionHeader, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudSectionHeader, isStandalone: true, selector: "hud-section-header", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: true, transformFunction: null }, description: { classPropertyName: "description", publicName: "description", isSignal: true, isRequired: false, transformFunction: null }, variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    @switch (variant()) {
      @case ('bracket') {
        <div class="bracket">
          <span class="bracket-text">[ {{ title() }} ]</span>
        </div>
      }
      @case ('dot') {
        <div class="dot-header">
          <span class="dot-square"></span>
          <span class="dot-title">{{ title() }}</span>
        </div>
      }
      @case ('border-white') {
        <div class="border-white">
          <span class="bw-title">{{ title() }}</span>
        </div>
      }
      @case ('border-cyan') {
        <div class="border-cyan">
          <span class="bc-title">{{ title() }}</span>
        </div>
      }
    }
    @if (description()) {
      <p class="description">{{ description() }}</p>
    }
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono)}.bracket{background:#00f0ff0d;border-left:3px solid var(--hud-secondary);padding:8px 12px}.bracket-text{font-size:12px;font-weight:700;color:var(--hud-secondary);text-transform:uppercase;letter-spacing:.06em}.dot-header{display:flex;align-items:center;gap:8px}.dot-square{width:8px;height:8px;background:var(--hud-primary);flex-shrink:0}.dot-title{font-size:14px;font-weight:700;color:var(--hud-text);text-transform:uppercase}.border-white{border-left:4px solid rgba(255,255,255,.2);padding-left:12px}.bw-title{font-size:13px;font-weight:700;color:var(--hud-text);text-transform:uppercase}.border-cyan{border-left:4px solid var(--hud-secondary);padding-left:12px}.bc-title{font-size:13px;font-weight:700;color:var(--hud-secondary);text-transform:uppercase}.description{font-size:11px;color:var(--hud-text-muted);margin:6px 0 0;padding-left:15px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudSectionHeader, decorators: [{
            type: Component,
            args: [{ selector: 'hud-section-header', standalone: true, template: `
    @switch (variant()) {
      @case ('bracket') {
        <div class="bracket">
          <span class="bracket-text">[ {{ title() }} ]</span>
        </div>
      }
      @case ('dot') {
        <div class="dot-header">
          <span class="dot-square"></span>
          <span class="dot-title">{{ title() }}</span>
        </div>
      }
      @case ('border-white') {
        <div class="border-white">
          <span class="bw-title">{{ title() }}</span>
        </div>
      }
      @case ('border-cyan') {
        <div class="border-cyan">
          <span class="bc-title">{{ title() }}</span>
        </div>
      }
    }
    @if (description()) {
      <p class="description">{{ description() }}</p>
    }
  `, styles: [":host{display:block;font-family:var(--hud-font-mono)}.bracket{background:#00f0ff0d;border-left:3px solid var(--hud-secondary);padding:8px 12px}.bracket-text{font-size:12px;font-weight:700;color:var(--hud-secondary);text-transform:uppercase;letter-spacing:.06em}.dot-header{display:flex;align-items:center;gap:8px}.dot-square{width:8px;height:8px;background:var(--hud-primary);flex-shrink:0}.dot-title{font-size:14px;font-weight:700;color:var(--hud-text);text-transform:uppercase}.border-white{border-left:4px solid rgba(255,255,255,.2);padding-left:12px}.bw-title{font-size:13px;font-weight:700;color:var(--hud-text);text-transform:uppercase}.border-cyan{border-left:4px solid var(--hud-secondary);padding-left:12px}.bc-title{font-size:13px;font-weight:700;color:var(--hud-secondary);text-transform:uppercase}.description{font-size:11px;color:var(--hud-text-muted);margin:6px 0 0;padding-left:15px}\n"] }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: true }] }], description: [{ type: i0.Input, args: [{ isSignal: true, alias: "description", required: false }] }], variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { HudPageTitle, HudSectionHeader };
//# sourceMappingURL=scfools-hud-kit-headers.mjs.map
