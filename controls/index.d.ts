import * as _angular_core from '@angular/core';

declare class HudAlertCard {
    readonly title: _angular_core.InputSignal<string>;
    readonly variant: _angular_core.InputSignal<"warning" | "error" | "success">;
    readonly icon: _angular_core.InputSignal<string | undefined>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudAlertCard, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudAlertCard, "hud-alert-card", never, { "title": { "alias": "title"; "required": true; "isSignal": true; }; "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "icon": { "alias": "icon"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

declare class HudDataTag {
    readonly text: _angular_core.InputSignal<string>;
    readonly variant: _angular_core.InputSignal<"primary" | "secondary" | "danger">;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudDataTag, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudDataTag, "hud-data-tag", never, { "text": { "alias": "text"; "required": true; "isSignal": true; }; "variant": { "alias": "variant"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudButton {
    readonly variant: _angular_core.InputSignal<"primary" | "danger" | "ghost">;
    readonly disabled: _angular_core.InputSignal<boolean>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudButton, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudButton, "hud-button", never, { "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

declare class HudFilterPanel {
    readonly title: _angular_core.InputSignal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudFilterPanel, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudFilterPanel, "hud-filter-panel", never, { "title": { "alias": "title"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

export { HudAlertCard, HudButton, HudDataTag, HudFilterPanel };
