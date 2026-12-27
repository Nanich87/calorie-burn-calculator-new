'use strict';

const { Application, ApplicationSettings, Frame, isAndroid } = require('@nativescript/core');
const Theme = require('@nativescript/theme').default;

const TEXT_COLOR = { light: '#1F2933', dark: '#E5E7EB' };

function isDarkTheme() {
    return ApplicationSettings.getBoolean('darkTheme', false);
}

function setDarkTheme(isDark) {
    ApplicationSettings.setBoolean('darkTheme', isDark);

    Theme.setMode(isDark ? Theme.Dark : Theme.Light);

    const root = Application.getRootView();
    if (root) {
        root.cssClasses.delete(isDark ? Theme.Light : Theme.Dark);
        root.cssClasses.add(isDark ? Theme.Dark : Theme.Light);
        root._onCssStateChange();
    }

    const frame = Frame.topmost();
    if (!frame) {
        return;
    }

    for (const entry of frame.backStack) {
        if (entry.resolvedPage) {
            entry.resolvedPage._onCssStateChange();
        }
    }
}

function styleDatePicker(datePicker) {
    if (!isAndroid || !datePicker.nativeViewProtected) {
        return;
    }

    const color = android.graphics.Color.parseColor(isDarkTheme() ? TEXT_COLOR.dark : TEXT_COLOR.light);

    colorNumberPickers(datePicker.nativeViewProtected, color);
}

function colorNumberPickers(view, color) {
    if (view instanceof android.widget.NumberPicker) {
        colorNumberPicker(view, color);

        return;
    }

    if (view instanceof android.view.ViewGroup) {
        for (let i = 0; i < view.getChildCount(); i++) {
            colorNumberPickers(view.getChildAt(i), color);
        }
    }
}

function colorNumberPicker(picker, color) {
    if (android.os.Build.VERSION.SDK_INT >= 29) {
        picker.setTextColor(color);

        return;
    }

    for (let i = 0; i < picker.getChildCount(); i++) {
        const child = picker.getChildAt(i);
        if (child instanceof android.widget.EditText) {
            child.setTextColor(color);
        }
    }

    try {
        const field = picker.getClass().getDeclaredField('mSelectorWheelPaint');
        field.setAccessible(true);
        field.get(picker).setColor(color);
    } catch (e) {
    }

    picker.invalidate();
}

exports.isDarkTheme = isDarkTheme;
exports.setDarkTheme = setDarkTheme;
exports.styleDatePicker = styleDatePicker;
