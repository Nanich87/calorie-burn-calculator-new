'use strict';

const { ApplicationSettings, Dialogs, Frame, Utils, isAndroid } = require('@nativescript/core');

const config = require('./config');
const strings = require('./language');

const DONT_ASK_KEY = 'batteryDontAsk';

function lang() {
    return strings[ApplicationSettings.getString('language', config.language.default)]['battery'];
}

function isUnrestricted() {
    if (!isAndroid || android.os.Build.VERSION.SDK_INT < 23) {
        return true;
    }

    try {
        const context = Utils.android.getApplicationContext();
        const powerManager = context.getSystemService(android.content.Context.POWER_SERVICE);

        return powerManager.isIgnoringBatteryOptimizations(context.getPackageName());
    } catch (e) {
        console.error('Could not check battery optimization', e);

        return true;
    }
}

function vendor() {
    if (!isAndroid) {
        return '';
    }

    const manufacturer = String(android.os.Build.MANUFACTURER || '').toLowerCase();

    if (/xiaomi|redmi|poco/.test(manufacturer)) {
        return 'xiaomi';
    }
    if (/huawei|honor/.test(manufacturer)) {
        return 'huawei';
    }
    if (/samsung/.test(manufacturer)) {
        return 'samsung';
    }
    if (/oneplus|oppo|realme/.test(manufacturer)) {
        return 'oneplus';
    }
    if (/vivo/.test(manufacturer)) {
        return 'vivo';
    }

    return '';
}

function startSettingsActivity(action, withPackage) {
    const context = Utils.android.getApplicationContext();
    const intent = new android.content.Intent(action);

    if (withPackage) {
        intent.setData(android.net.Uri.fromParts('package', context.getPackageName(), null));
    }

    intent.addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK);
    context.startActivity(intent);
}

function openSettings() {
    if (!isAndroid) {
        return;
    }

    try {
        startSettingsActivity(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, true);
    } catch (e) {
        try {
            startSettingsActivity(android.provider.Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS, false);
        } catch (e2) {
            console.error('Could not open battery settings', e2);
        }
    }
}

function openVendorGuide() {
    const key = vendor();
    const pages = {
        xiaomi: 'xiaomi',
        huawei: 'huawei',
        samsung: 'samsung',
        oneplus: 'oneplus',
        vivo: 'vivo',
    };

    Utils.openUrl('https://dontkillmyapp.com/' + (pages[key] || ''));
}

function navigateToBatteryPage() {
    Frame.topmost().navigate({
        moduleName: 'views/battery/battery',
        context: {},
        animated: true,
    });
}

function confirmBeforeTracking() {
    if (isUnrestricted() || ApplicationSettings.getBoolean(DONT_ASK_KEY, false)) {
        return Promise.resolve(true);
    }

    const prompt = lang().prompt;

    return Dialogs.confirm({
        title: prompt.title,
        message: prompt.message,
        okButtonText: prompt.showMe,
        cancelButtonText: prompt.startAnyway,
        neutralButtonText: prompt.dontAsk,
        cancelable: false,
    }).then(function (result) {
        if (result === true) {
            navigateToBatteryPage();

            return false;
        }

        if (result === undefined) {
            ApplicationSettings.setBoolean(DONT_ASK_KEY, true);
        }

        return true;
    });
}

exports.lang = lang;
exports.isUnrestricted = isUnrestricted;
exports.vendor = vendor;
exports.openSettings = openSettings;
exports.openVendorGuide = openVendorGuide;
exports.navigateToBatteryPage = navigateToBatteryPage;
exports.confirmBeforeTracking = confirmBeforeTracking;
