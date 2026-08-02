ObjC.import("Foundation");

const CORE_BRIGHTNESS_FRAMEWORK =
    "/System/Library/PrivateFrameworks/CoreBrightness.framework";
const ON_LEVEL = 0.9273171;

function run(input, parameters) {
    const framework = $.NSBundle.bundleWithPath(CORE_BRIGHTNESS_FRAMEWORK);
    if (!framework || !framework.load) {
        throw new Error("Could not load the keyboard brightness service.");
    }

    const KeyboardBrightnessClient = $.NSClassFromString(
        "KeyboardBrightnessClient"
    );
    if (!KeyboardBrightnessClient) {
        throw new Error("Keyboard brightness is unavailable on this Mac.");
    }

    const client = KeyboardBrightnessClient.alloc.init;
    const keyboardIDs = ObjC.deepUnwrap(client.copyKeyboardBacklightIDs);
    if (!keyboardIDs || keyboardIDs.length === 0) {
        throw new Error("No backlit keyboard was found.");
    }

    const midpoint = ON_LEVEL / 2;

    keyboardIDs.forEach(function (rawKeyboardID) {
        const keyboardID = Number(rawKeyboardID);
        const current = Number(client.brightnessForKeyboard(keyboardID));

        if (!Number.isFinite(current) || current < 0) {
            throw new Error("Could not read the keyboard brightness.");
        }

        const target = current >= midpoint ? 0.0 : ON_LEVEL;
        const changed = Boolean(
            client.setBrightnessForKeyboard(target, keyboardID)
        );

        if (!changed) {
            throw new Error("Could not change the keyboard brightness.");
        }
    });

    return input;
}
