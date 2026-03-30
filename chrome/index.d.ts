import * as _angular_core from '@angular/core';

interface HudTab {
    id: string;
    label: string;
}
interface HudNavItem {
    id: string;
    label: string;
    icon?: string;
}
interface HudNavFooterItem {
    id: string;
    label: string;
    icon?: string;
    danger?: boolean;
}
interface HudBottomBarSegment {
    text: string;
    highlight?: boolean;
}

declare class HudTopBar {
    readonly systemName: _angular_core.InputSignal<string>;
    readonly tabs: _angular_core.InputSignal<HudTab[]>;
    readonly activeTab: _angular_core.InputSignal<string | undefined>;
    readonly tabChange: _angular_core.OutputEmitterRef<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudTopBar, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudTopBar, "hud-top-bar", never, { "systemName": { "alias": "systemName"; "required": true; "isSignal": true; }; "tabs": { "alias": "tabs"; "required": false; "isSignal": true; }; "activeTab": { "alias": "activeTab"; "required": false; "isSignal": true; }; }, { "tabChange": "tabChange"; }, never, ["[hudActions]"], true, never>;
}

declare class HudSideNav {
    readonly header: _angular_core.InputSignal<{
        title: string;
        subtitle?: string;
    }>;
    readonly items: _angular_core.InputSignal<HudNavItem[]>;
    readonly activeId: _angular_core.InputSignal<string | undefined>;
    readonly ctaLabel: _angular_core.InputSignal<string | undefined>;
    readonly footerItems: _angular_core.InputSignal<HudNavFooterItem[]>;
    readonly itemSelect: _angular_core.OutputEmitterRef<string>;
    readonly ctaClick: _angular_core.OutputEmitterRef<void>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudSideNav, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudSideNav, "hud-side-nav", never, { "header": { "alias": "header"; "required": true; "isSignal": true; }; "items": { "alias": "items"; "required": true; "isSignal": true; }; "activeId": { "alias": "activeId"; "required": false; "isSignal": true; }; "ctaLabel": { "alias": "ctaLabel"; "required": false; "isSignal": true; }; "footerItems": { "alias": "footerItems"; "required": false; "isSignal": true; }; }, { "itemSelect": "itemSelect"; "ctaClick": "ctaClick"; }, never, never, true, never>;
}

declare class HudStatusBadge {
    readonly text: _angular_core.InputSignal<string>;
    readonly variant: _angular_core.InputSignal<"ok" | "warn" | "crit">;
    readonly showDot: _angular_core.InputSignal<boolean>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudStatusBadge, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudStatusBadge, "hud-status-badge", never, { "text": { "alias": "text"; "required": true; "isSignal": true; }; "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "showDot": { "alias": "showDot"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudBottomBar {
    readonly segments: _angular_core.InputSignal<HudBottomBarSegment[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudBottomBar, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudBottomBar, "hud-bottom-bar", never, { "segments": { "alias": "segments"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}

export { HudBottomBar, HudSideNav, HudStatusBadge, HudTopBar };
export type { HudBottomBarSegment, HudNavFooterItem, HudNavItem, HudTab };
