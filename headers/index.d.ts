import * as _angular_core from '@angular/core';

declare class HudPageTitle {
    readonly title: _angular_core.InputSignal<string>;
    readonly reference: _angular_core.InputSignal<string | undefined>;
    readonly timestampLabel: _angular_core.InputSignal<string | undefined>;
    readonly timestampValue: _angular_core.InputSignal<string | undefined>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudPageTitle, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudPageTitle, "hud-page-title", never, { "title": { "alias": "title"; "required": true; "isSignal": true; }; "reference": { "alias": "reference"; "required": false; "isSignal": true; }; "timestampLabel": { "alias": "timestampLabel"; "required": false; "isSignal": true; }; "timestampValue": { "alias": "timestampValue"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HudSectionHeader {
    readonly title: _angular_core.InputSignal<string>;
    readonly description: _angular_core.InputSignal<string | undefined>;
    readonly variant: _angular_core.InputSignal<"bracket" | "dot" | "border-white" | "border-cyan">;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HudSectionHeader, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HudSectionHeader, "hud-section-header", never, { "title": { "alias": "title"; "required": true; "isSignal": true; }; "description": { "alias": "description"; "required": false; "isSignal": true; }; "variant": { "alias": "variant"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

export { HudPageTitle, HudSectionHeader };
