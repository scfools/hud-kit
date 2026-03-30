import * as i0 from '@angular/core';
import { input, output, Component } from '@angular/core';

class HudTopBar {
    systemName = input.required(...(ngDevMode ? [{ debugName: "systemName" }] : []));
    tabs = input([], ...(ngDevMode ? [{ debugName: "tabs" }] : []));
    activeTab = input(...(ngDevMode ? [undefined, { debugName: "activeTab" }] : []));
    tabChange = output();
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudTopBar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudTopBar, isStandalone: true, selector: "hud-top-bar", inputs: { systemName: { classPropertyName: "systemName", publicName: "systemName", isSignal: true, isRequired: true, transformFunction: null }, tabs: { classPropertyName: "tabs", publicName: "tabs", isSignal: true, isRequired: false, transformFunction: null }, activeTab: { classPropertyName: "activeTab", publicName: "activeTab", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { tabChange: "tabChange" }, ngImport: i0, template: `
    <div class="left">
      <span class="system-name">{{ systemName() }}</span>
      <nav class="tabs">
        @for (tab of tabs(); track tab.id) {
          <button
            class="tab"
            [class.active]="tab.id === activeTab()"
            (click)="tabChange.emit(tab.id)">
            {{ tab.label }}
          </button>
        }
      </nav>
    </div>
    <div class="actions">
      <ng-content select="[hudActions]" />
    </div>
  `, isInline: true, styles: [":host{display:flex;align-items:center;justify-content:space-between;background:#000000b3;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid rgba(243,230,0,.1);padding:0 16px;height:48px;font-family:var(--hud-font-mono)}.left{display:flex;align-items:center;gap:24px}.system-name{font-weight:700;font-size:14px;text-transform:uppercase;color:var(--hud-primary);letter-spacing:.08em}.tabs{display:flex;gap:4px}.tab{background:none;border:none;border-bottom:2px solid transparent;color:var(--hud-text-muted);font-family:var(--hud-font-mono);font-size:11px;text-transform:uppercase;letter-spacing:.05em;padding:14px 12px;cursor:pointer;transition:color .15s,border-color .15s}.tab:hover{color:var(--hud-text)}.tab.active{color:var(--hud-primary);border-bottom-color:var(--hud-primary)}.actions{display:flex;align-items:center;gap:8px}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudTopBar, decorators: [{
            type: Component,
            args: [{ selector: 'hud-top-bar', standalone: true, template: `
    <div class="left">
      <span class="system-name">{{ systemName() }}</span>
      <nav class="tabs">
        @for (tab of tabs(); track tab.id) {
          <button
            class="tab"
            [class.active]="tab.id === activeTab()"
            (click)="tabChange.emit(tab.id)">
            {{ tab.label }}
          </button>
        }
      </nav>
    </div>
    <div class="actions">
      <ng-content select="[hudActions]" />
    </div>
  `, styles: [":host{display:flex;align-items:center;justify-content:space-between;background:#000000b3;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid rgba(243,230,0,.1);padding:0 16px;height:48px;font-family:var(--hud-font-mono)}.left{display:flex;align-items:center;gap:24px}.system-name{font-weight:700;font-size:14px;text-transform:uppercase;color:var(--hud-primary);letter-spacing:.08em}.tabs{display:flex;gap:4px}.tab{background:none;border:none;border-bottom:2px solid transparent;color:var(--hud-text-muted);font-family:var(--hud-font-mono);font-size:11px;text-transform:uppercase;letter-spacing:.05em;padding:14px 12px;cursor:pointer;transition:color .15s,border-color .15s}.tab:hover{color:var(--hud-text)}.tab.active{color:var(--hud-primary);border-bottom-color:var(--hud-primary)}.actions{display:flex;align-items:center;gap:8px}\n"] }]
        }], propDecorators: { systemName: [{ type: i0.Input, args: [{ isSignal: true, alias: "systemName", required: true }] }], tabs: [{ type: i0.Input, args: [{ isSignal: true, alias: "tabs", required: false }] }], activeTab: [{ type: i0.Input, args: [{ isSignal: true, alias: "activeTab", required: false }] }], tabChange: [{ type: i0.Output, args: ["tabChange"] }] } });

class HudSideNav {
    header = input.required(...(ngDevMode ? [{ debugName: "header" }] : []));
    items = input.required(...(ngDevMode ? [{ debugName: "items" }] : []));
    activeId = input(...(ngDevMode ? [undefined, { debugName: "activeId" }] : []));
    ctaLabel = input(...(ngDevMode ? [undefined, { debugName: "ctaLabel" }] : []));
    footerItems = input([], ...(ngDevMode ? [{ debugName: "footerItems" }] : []));
    itemSelect = output();
    ctaClick = output();
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudSideNav, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudSideNav, isStandalone: true, selector: "hud-side-nav", inputs: { header: { classPropertyName: "header", publicName: "header", isSignal: true, isRequired: true, transformFunction: null }, items: { classPropertyName: "items", publicName: "items", isSignal: true, isRequired: true, transformFunction: null }, activeId: { classPropertyName: "activeId", publicName: "activeId", isSignal: true, isRequired: false, transformFunction: null }, ctaLabel: { classPropertyName: "ctaLabel", publicName: "ctaLabel", isSignal: true, isRequired: false, transformFunction: null }, footerItems: { classPropertyName: "footerItems", publicName: "footerItems", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { itemSelect: "itemSelect", ctaClick: "ctaClick" }, ngImport: i0, template: `
    <div class="header">
      <div class="title">{{ header().title }}</div>
      @if (header().subtitle) {
        <div class="subtitle">{{ header().subtitle }}</div>
      }
    </div>

    <nav class="nav-items">
      @for (item of items(); track item.id) {
        <button
          class="nav-item"
          [class.active]="item.id === activeId()"
          (click)="itemSelect.emit(item.id)">
          @if (item.icon) {
            <span class="material-icons icon">{{ item.icon }}</span>
          }
          <span class="nav-label">{{ item.label }}</span>
        </button>
      }
    </nav>

    @if (ctaLabel()) {
      <button class="cta" (click)="ctaClick.emit()">{{ ctaLabel() }}</button>
    }

    @if (footerItems().length) {
      <div class="footer">
        @for (fi of footerItems(); track fi.id) {
          <button
            class="footer-item"
            [class.danger]="fi.danger"
            (click)="itemSelect.emit(fi.id)">
            @if (fi.icon) {
              <span class="material-icons icon">{{ fi.icon }}</span>
            }
            {{ fi.label }}
          </button>
        }
      </div>
    }
  `, isInline: true, styles: [":host{display:flex;flex-direction:column;background:var(--hud-surface-low);border-right:1px solid var(--hud-border);padding:16px 0;font-family:var(--hud-font-mono);height:100%}.header{padding:0 16px 16px;border-bottom:1px solid var(--hud-border);margin-bottom:8px}.title{font-size:14px;font-weight:700;color:var(--hud-text);text-transform:uppercase;letter-spacing:.05em}.subtitle{font-size:10px;color:var(--hud-text-muted);margin-top:4px}.nav-items{flex:1;display:flex;flex-direction:column;gap:2px;padding:0 8px}.nav-item{display:flex;align-items:center;gap:8px;background:none;border:none;color:var(--hud-text-muted);font-family:var(--hud-font-mono);font-size:12px;padding:8px 12px;cursor:pointer;text-align:left;transition:color .15s,background .15s}.nav-item:hover{color:var(--hud-text);background:var(--hud-surface-mid)}.nav-item.active{color:var(--hud-primary);background:#f3e60014;clip-path:polygon(0 0,calc(100% - 6px) 0,100% 50%,calc(100% - 6px) 100%,0 100%)}.icon{font-size:18px}.cta{margin:8px 12px;background:var(--hud-primary);color:#000;border:none;font-family:var(--hud-font-mono);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:10px 16px;cursor:pointer;clip-path:polygon(0 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,0 100%);transition:opacity .15s}.cta:hover{opacity:.85}.footer{border-top:1px solid var(--hud-border);padding:8px;margin-top:8px}.footer-item{display:flex;align-items:center;gap:6px;background:none;border:none;color:var(--hud-text-muted);font-family:var(--hud-font-mono);font-size:10px;padding:6px 12px;cursor:pointer;width:100%;text-align:left}.footer-item:hover{color:var(--hud-text)}.footer-item.danger{color:var(--hud-danger)}.footer-item.danger:hover{color:var(--hud-danger);opacity:.8}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudSideNav, decorators: [{
            type: Component,
            args: [{ selector: 'hud-side-nav', standalone: true, template: `
    <div class="header">
      <div class="title">{{ header().title }}</div>
      @if (header().subtitle) {
        <div class="subtitle">{{ header().subtitle }}</div>
      }
    </div>

    <nav class="nav-items">
      @for (item of items(); track item.id) {
        <button
          class="nav-item"
          [class.active]="item.id === activeId()"
          (click)="itemSelect.emit(item.id)">
          @if (item.icon) {
            <span class="material-icons icon">{{ item.icon }}</span>
          }
          <span class="nav-label">{{ item.label }}</span>
        </button>
      }
    </nav>

    @if (ctaLabel()) {
      <button class="cta" (click)="ctaClick.emit()">{{ ctaLabel() }}</button>
    }

    @if (footerItems().length) {
      <div class="footer">
        @for (fi of footerItems(); track fi.id) {
          <button
            class="footer-item"
            [class.danger]="fi.danger"
            (click)="itemSelect.emit(fi.id)">
            @if (fi.icon) {
              <span class="material-icons icon">{{ fi.icon }}</span>
            }
            {{ fi.label }}
          </button>
        }
      </div>
    }
  `, styles: [":host{display:flex;flex-direction:column;background:var(--hud-surface-low);border-right:1px solid var(--hud-border);padding:16px 0;font-family:var(--hud-font-mono);height:100%}.header{padding:0 16px 16px;border-bottom:1px solid var(--hud-border);margin-bottom:8px}.title{font-size:14px;font-weight:700;color:var(--hud-text);text-transform:uppercase;letter-spacing:.05em}.subtitle{font-size:10px;color:var(--hud-text-muted);margin-top:4px}.nav-items{flex:1;display:flex;flex-direction:column;gap:2px;padding:0 8px}.nav-item{display:flex;align-items:center;gap:8px;background:none;border:none;color:var(--hud-text-muted);font-family:var(--hud-font-mono);font-size:12px;padding:8px 12px;cursor:pointer;text-align:left;transition:color .15s,background .15s}.nav-item:hover{color:var(--hud-text);background:var(--hud-surface-mid)}.nav-item.active{color:var(--hud-primary);background:#f3e60014;clip-path:polygon(0 0,calc(100% - 6px) 0,100% 50%,calc(100% - 6px) 100%,0 100%)}.icon{font-size:18px}.cta{margin:8px 12px;background:var(--hud-primary);color:#000;border:none;font-family:var(--hud-font-mono);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:10px 16px;cursor:pointer;clip-path:polygon(0 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,0 100%);transition:opacity .15s}.cta:hover{opacity:.85}.footer{border-top:1px solid var(--hud-border);padding:8px;margin-top:8px}.footer-item{display:flex;align-items:center;gap:6px;background:none;border:none;color:var(--hud-text-muted);font-family:var(--hud-font-mono);font-size:10px;padding:6px 12px;cursor:pointer;width:100%;text-align:left}.footer-item:hover{color:var(--hud-text)}.footer-item.danger{color:var(--hud-danger)}.footer-item.danger:hover{color:var(--hud-danger);opacity:.8}\n"] }]
        }], propDecorators: { header: [{ type: i0.Input, args: [{ isSignal: true, alias: "header", required: true }] }], items: [{ type: i0.Input, args: [{ isSignal: true, alias: "items", required: true }] }], activeId: [{ type: i0.Input, args: [{ isSignal: true, alias: "activeId", required: false }] }], ctaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "ctaLabel", required: false }] }], footerItems: [{ type: i0.Input, args: [{ isSignal: true, alias: "footerItems", required: false }] }], itemSelect: [{ type: i0.Output, args: ["itemSelect"] }], ctaClick: [{ type: i0.Output, args: ["ctaClick"] }] } });

class HudStatusBadge {
    text = input.required(...(ngDevMode ? [{ debugName: "text" }] : []));
    variant = input('ok', ...(ngDevMode ? [{ debugName: "variant" }] : []));
    showDot = input(true, ...(ngDevMode ? [{ debugName: "showDot" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudStatusBadge, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudStatusBadge, isStandalone: true, selector: "hud-status-badge", inputs: { text: { classPropertyName: "text", publicName: "text", isSignal: true, isRequired: true, transformFunction: null }, variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, showDot: { classPropertyName: "showDot", publicName: "showDot", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "variant()" } }, ngImport: i0, template: `
    @if (showDot()) {
      <span class="dot"></span>
    }
    <span class="text">{{ text() }}</span>
  `, isInline: true, styles: [":host{display:inline-flex;align-items:center;gap:6px;font-family:var(--hud-font-mono);font-size:11px;padding:3px 10px;background:var(--hud-surface-high)}:host(.ok){color:var(--hud-secondary)}:host(.ok) .dot{background:var(--hud-secondary)}:host(.warn){color:var(--hud-primary)}:host(.warn) .dot{background:var(--hud-primary)}:host(.crit){color:var(--hud-danger)}:host(.crit) .dot{background:var(--hud-danger)}.dot{width:6px;height:6px;flex-shrink:0}.text{text-transform:uppercase;letter-spacing:.04em}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudStatusBadge, decorators: [{
            type: Component,
            args: [{ selector: 'hud-status-badge', standalone: true, template: `
    @if (showDot()) {
      <span class="dot"></span>
    }
    <span class="text">{{ text() }}</span>
  `, host: {
                        '[class]': 'variant()',
                    }, styles: [":host{display:inline-flex;align-items:center;gap:6px;font-family:var(--hud-font-mono);font-size:11px;padding:3px 10px;background:var(--hud-surface-high)}:host(.ok){color:var(--hud-secondary)}:host(.ok) .dot{background:var(--hud-secondary)}:host(.warn){color:var(--hud-primary)}:host(.warn) .dot{background:var(--hud-primary)}:host(.crit){color:var(--hud-danger)}:host(.crit) .dot{background:var(--hud-danger)}.dot{width:6px;height:6px;flex-shrink:0}.text{text-transform:uppercase;letter-spacing:.04em}\n"] }]
        }], propDecorators: { text: [{ type: i0.Input, args: [{ isSignal: true, alias: "text", required: true }] }], variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], showDot: [{ type: i0.Input, args: [{ isSignal: true, alias: "showDot", required: false }] }] } });

class HudBottomBar {
    segments = input.required(...(ngDevMode ? [{ debugName: "segments" }] : []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudBottomBar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "20.3.17", type: HudBottomBar, isStandalone: true, selector: "hud-bottom-bar", inputs: { segments: { classPropertyName: "segments", publicName: "segments", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `
    <div class="segments">
      @for (seg of segments(); track $index) {
        <span class="segment" [class.highlight]="seg.highlight">{{ seg.text }}</span>
        @if (!$last) {
          <span class="separator">|</span>
        }
      }
    </div>
  `, isInline: true, styles: [":host{display:block;background:var(--hud-surface-low);border-top:1px solid var(--hud-border);padding:6px 16px;font-family:var(--hud-font-mono);font-size:10px}.segments{display:flex;align-items:center;gap:8px}.segment{color:var(--hud-text-muted)}.segment.highlight{color:var(--hud-secondary)}.separator{color:var(--hud-border)}\n"] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.17", ngImport: i0, type: HudBottomBar, decorators: [{
            type: Component,
            args: [{ selector: 'hud-bottom-bar', standalone: true, template: `
    <div class="segments">
      @for (seg of segments(); track $index) {
        <span class="segment" [class.highlight]="seg.highlight">{{ seg.text }}</span>
        @if (!$last) {
          <span class="separator">|</span>
        }
      }
    </div>
  `, styles: [":host{display:block;background:var(--hud-surface-low);border-top:1px solid var(--hud-border);padding:6px 16px;font-family:var(--hud-font-mono);font-size:10px}.segments{display:flex;align-items:center;gap:8px}.segment{color:var(--hud-text-muted)}.segment.highlight{color:var(--hud-secondary)}.separator{color:var(--hud-border)}\n"] }]
        }], propDecorators: { segments: [{ type: i0.Input, args: [{ isSignal: true, alias: "segments", required: true }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { HudBottomBar, HudSideNav, HudStatusBadge, HudTopBar };
//# sourceMappingURL=scfools-hud-kit-chrome.mjs.map
