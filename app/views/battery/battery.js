'use strict';

const { Application, Frame, fromObject } = require('@nativescript/core');

const battery = require('../../shared/battery');

let page;
let pageData;

function refreshStatus() {
    if (!pageData) {
        return;
    }

    const lang = battery.lang();
    const unrestricted = battery.isUnrestricted();

    pageData.set('isUnrestricted', unrestricted);
    pageData.set('status', unrestricted ? lang.statusOk : lang.statusRestricted);
}

function navigatedTo(args) {
    page = args.object;

    const lang = battery.lang();
    const vendorTip = lang.vendors[battery.vendor()] || '';

    pageData = fromObject({
        lang: lang,
        status: '',
        isUnrestricted: false,
        vendorTip: vendorTip,
        hasVendorTip: vendorTip.length > 0,
    });

    page.bindingContext = pageData;

    refreshStatus();

    Application.on(Application.resumeEvent, refreshStatus);
}

function navigatingFrom() {
    Application.off(Application.resumeEvent, refreshStatus);
}

function openSettings() {
    battery.openSettings();
}

function openGuide() {
    battery.openVendorGuide();
}

function back() {
    const frame = Frame.topmost();

    if (frame.canGoBack()) {
        frame.goBack();
    } else {
        frame.navigate({ moduleName: 'views/home/home', context: {} });
    }
}

exports.navigatedTo = navigatedTo;
exports.navigatingFrom = navigatingFrom;
exports.openSettings = openSettings;
exports.openGuide = openGuide;
exports.back = back;
