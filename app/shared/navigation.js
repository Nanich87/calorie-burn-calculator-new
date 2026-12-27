'use strict';

const { Frame } = require('@nativescript/core');

function goBack(fallbackModule) {
    const frame = Frame.topmost();

    if (frame.canGoBack()) {
        frame.goBack();

        return;
    }

    frame.navigate({
        moduleName: fallbackModule || 'views/home/home',
        clearHistory: true,
        context: {},
    });
}

exports.goBack = goBack;
