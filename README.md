# Toggle Keyboard Lights

A one-tap macOS Shortcut that toggles every detected keyboard backlight between off and 93% brightness.

**[Get the Shortcut from iCloud](https://www.icloud.com/shortcuts/ac88ff0a5ec240d0a3b44cc8dbca3ec2)**

## What it does

The Shortcut uses JavaScript for Automation (JXA) to talk directly to macOS's keyboard-brightness service. On each run, it:

1. loads the system CoreBrightness framework;
2. discovers connected keyboard backlights;
3. reads each keyboard's current brightness; and
4. turns that keyboard off or restores it to 93%.

It returns the Shortcut's input unchanged, so it can also sit inside a larger automation.

## Install

1. Open the [iCloud share link](https://www.icloud.com/shortcuts/ac88ff0a5ec240d0a3b44cc8dbca3ec2) on a Mac.
2. Select **Get Shortcut**.
3. Review the JavaScript action, then add the Shortcut.
4. Run **Toggle Keyboard Lights** from Shortcuts, Spotlight, Siri, or a keyboard shortcut.

You can also download the [signed `.shortcut` file](shortcut/Toggle%20Keyboard%20Lights.shortcut) from this repository.

## Source and privacy

The complete, readable implementation is in [`src/toggle-keyboard-lights.js`](src/toggle-keyboard-lights.js). The workflow contains one action and makes no network requests, runs no shell commands, and collects no data.

## Requirements

- macOS with the Shortcuts app
- a backlit keyboard recognized by macOS's CoreBrightness service

## Compatibility note

This project uses Apple's private `CoreBrightness.framework` to provide a single-action toggle. Private frameworks can change without notice, so a future macOS update may require an adjustment.

If no compatible keyboard is detected—or macOS refuses a brightness read or write—the Shortcut stops with a specific error instead of silently failing.

## Repository layout

```text
.
├── .gitattributes
├── LICENSE
├── README.md
├── shortcut/
│   └── Toggle Keyboard Lights.shortcut
└── src/
    └── toggle-keyboard-lights.js
```

The `.shortcut` file is the Apple-signed installable artifact. The JavaScript file is the same implementation in a reviewable, version-control-friendly form.

## Customize the on level

Change `ON_LEVEL` in the source to a number from `0.0` to `1.0`, then paste the updated script into the Shortcut's **Run JavaScript for Mac Automation** action and create a new iCloud share link.

## Verification

The repository artifact was downloaded from the public iCloud share and inspected without running it. Its SHA-256 checksum is:

```text
c64aa301710dcd58b87193f6394adb5a66208bbab1e365b1471ecc4a637d584e
```

## License

[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE) © 2026 Zach Schwendiman
