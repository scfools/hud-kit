import * as i0 from '@angular/core';
import { input, Component } from '@angular/core';

class HudAlertCard {
    title = input.required(...(ngDevMode ? [{ debugName: "title" }] : []));
    variant = input('warning', ...(ngDevMode ? [{ debugName: "variant" }] : []));
    icon = input(...(ngDevMode ? [undefined, { debugName: "icon" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudAlertCard, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudAlertCard, isStandalone: true, selector: "hud-alert-card", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: true, transformFunction: null }, variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, icon: { classPropertyName: "icon", publicName: "icon", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "variant()" } }, ngImport: i0, template: `
    <div class="header">
      @if (icon()) {
        <span class="material-icons icon">{{ icon() }}</span>
      }
      <span class="title">{{ title() }}</span>
    </div>
    <div class="body">
      <ng-content />
    </div>
  `, isInline: true, styles: [":host{display:block;font-family:var(--hud-font-mono);padding:12px 14px}:host(.warning){border-left:3px solid var(--hud-primary);background:#f3e6000a}:host(.warning) .icon,:host(.warning) .title{color:var(--hud-primary)}:host(.error){border-left:3px solid var(--hud-danger);background:#ff003c0a}:host(.error) .icon,:host(.error) .title{color:var(--hud-danger)}:host(.success){border-left:3px solid var(--hud-secondary);background:#00f0ff0a}:host(.success) .icon,:host(.success) .title{color:var(--hud-secondary)}.header{display:flex;align-items:center;gap:8px;margin-bottom:8px}.icon{font-size:18px}.title{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}.body{font-size:11px;color:var(--hud-text-muted);line-height:1.5}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudAlertCard, decorators: [{
            type: Component,
            args: [{ selector: 'hud-alert-card', standalone: true, template: `
    <div class="header">
      @if (icon()) {
        <span class="material-icons icon">{{ icon() }}</span>
      }
      <span class="title">{{ title() }}</span>
    </div>
    <div class="body">
      <ng-content />
    </div>
  `, host: {
                        '[class]': 'variant()',
                    }, styles: [":host{display:block;font-family:var(--hud-font-mono);padding:12px 14px}:host(.warning){border-left:3px solid var(--hud-primary);background:#f3e6000a}:host(.warning) .icon,:host(.warning) .title{color:var(--hud-primary)}:host(.error){border-left:3px solid var(--hud-danger);background:#ff003c0a}:host(.error) .icon,:host(.error) .title{color:var(--hud-danger)}:host(.success){border-left:3px solid var(--hud-secondary);background:#00f0ff0a}:host(.success) .icon,:host(.success) .title{color:var(--hud-secondary)}.header{display:flex;align-items:center;gap:8px;margin-bottom:8px}.icon{font-size:18px}.title{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}.body{font-size:11px;color:var(--hud-text-muted);line-height:1.5}\n"] }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: true }] }], variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: false }] }] } });

class HudDataTag {
    text = input.required(...(ngDevMode ? [{ debugName: "text" }] : []));
    variant = input('primary', ...(ngDevMode ? [{ debugName: "variant" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudDataTag, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: HudDataTag, isStandalone: true, selector: "hud-data-tag", inputs: { text: { classPropertyName: "text", publicName: "text", isSignal: true, isRequired: true, transformFunction: null }, variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "variant()" } }, ngImport: i0, template: `{{ text() }}`, isInline: true, styles: [":host{display:inline-block;font-family:var(--hud-font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.05em;padding:2px 8px}:host(.primary){background:var(--hud-primary);color:#000}:host(.secondary){background:transparent;border:1px solid var(--hud-secondary);color:var(--hud-secondary)}:host(.danger){background:transparent;border:1px solid var(--hud-danger);color:var(--hud-danger)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudDataTag, decorators: [{
            type: Component,
            args: [{ selector: 'hud-data-tag', standalone: true, template: `{{ text() }}`, host: {
                        '[class]': 'variant()',
                    }, styles: [":host{display:inline-block;font-family:var(--hud-font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.05em;padding:2px 8px}:host(.primary){background:var(--hud-primary);color:#000}:host(.secondary){background:transparent;border:1px solid var(--hud-secondary);color:var(--hud-secondary)}:host(.danger){background:transparent;border:1px solid var(--hud-danger);color:var(--hud-danger)}\n"] }]
        }], propDecorators: { text: [{ type: i0.Input, args: [{ isSignal: true, alias: "text", required: true }] }], variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }] } });

class HudButton {
    variant = input('primary', ...(ngDevMode ? [{ debugName: "variant" }] : []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudButton, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: HudButton, isStandalone: true, selector: "hud-button", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "button" }, properties: { "class": "variant()", "class.disabled": "disabled()", "attr.tabindex": "disabled() ? -1 : 0" } }, ngImport: i0, template: `<ng-content />`, isInline: true, styles: [":host{display:inline-flex;align-items:center;justify-content:center;font-family:var(--hud-font-mono);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:8px 20px;cursor:pointer;border:none;transition:opacity .15s;-webkit-user-select:none;user-select:none}:host(:hover){opacity:.85}:host(.primary){background:var(--hud-primary);color:#000;clip-path:polygon(0 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,0 100%)}:host(.ghost){background:transparent;border:1px solid var(--hud-secondary);color:var(--hud-secondary)}:host(.danger){background:transparent;border:1px solid var(--hud-danger);color:var(--hud-danger)}:host(.disabled){opacity:.35;pointer-events:none;cursor:default}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudButton, decorators: [{
            type: Component,
            args: [{ selector: 'hud-button', standalone: true, template: `<ng-content />`, host: {
                        '[class]': 'variant()',
                        '[class.disabled]': 'disabled()',
                        'role': 'button',
                        '[attr.tabindex]': 'disabled() ? -1 : 0',
                    }, styles: [":host{display:inline-flex;align-items:center;justify-content:center;font-family:var(--hud-font-mono);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:8px 20px;cursor:pointer;border:none;transition:opacity .15s;-webkit-user-select:none;user-select:none}:host(:hover){opacity:.85}:host(.primary){background:var(--hud-primary);color:#000;clip-path:polygon(0 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,0 100%)}:host(.ghost){background:transparent;border:1px solid var(--hud-secondary);color:var(--hud-secondary)}:host(.danger){background:transparent;border:1px solid var(--hud-danger);color:var(--hud-danger)}:host(.disabled){opacity:.35;pointer-events:none;cursor:default}\n"] }]
        }], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }] } });

class HudFilterPanel {
    title = input('DATA FILTERING', ...(ngDevMode ? [{ debugName: "title" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudFilterPanel, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "20.3.17", type: HudFilterPanel, isStandalone: true, selector: "hud-filter-panel", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="panel-title">{{ title() }}</div>
    <div class="panel-body">
      <ng-content />
    </div>
  `, isInline: true, styles: [":host{display:block;background:var(--hud-surface-mid);padding:12px 14px}.panel-title{font-family:var(--hud-font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:var(--hud-text-muted);margin-bottom:10px}.panel-body{display:flex;flex-direction:column;gap:8px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudFilterPanel, decorators: [{
            type: Component,
            args: [{ selector: 'hud-filter-panel', standalone: true, template: `
    <div class="panel-title">{{ title() }}</div>
    <div class="panel-body">
      <ng-content />
    </div>
  `, styles: [":host{display:block;background:var(--hud-surface-mid);padding:12px 14px}.panel-title{font-family:var(--hud-font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:var(--hud-text-muted);margin-bottom:10px}.panel-body{display:flex;flex-direction:column;gap:8px}\n"] }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: false }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { HudAlertCard, HudButton, HudDataTag, HudFilterPanel };
//# sourceMappingURL=scfools-hud-kit-controls.mjs.map
