'use strict';

const observableModule = require('@nativescript/core');
const dialogs = require('@nativescript/core').Dialogs;

const appSettings = require('@nativescript/core').ApplicationSettings;

const moment = require('moment');

const Toast = require('../../shared/toast');
const dbBackup = require('../../shared/db-backup');
const battery = require('../../shared/battery');

const config = require('../../shared/config');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');
const theme = require('../../shared/theme');

const viewName = 'settings';

let languageId = appSettings.getString('language', config.language.default);

let page;
let pageData;

function batteryStatusText() {
    return battery.isUnrestricted() ? battery.lang().statusOk : battery.lang().statusRestricted;
}

function navigatedTo(args) {
    page = args.object;

    if (args.isBackNavigation && pageData) {
        pageData.set('batteryStatus', batteryStatusText());

        return;
    }

    languageId = appSettings.getString('language', config.language.default);

    pageData = observableModule.fromObject({
        weightTrackerListSize: appSettings.getNumber('weightTrackerListSize', config.weight.tracker.list.size),
        gpsDesiredAccuracy: appSettings.getNumber('gpsDesiredAccuracy', config.gps.accuracy.default),
        mapZoomLevel: appSettings.getNumber('mapZoomLevel', config.map.zoom.default),
        units: appSettings.getString('units', config.units.default),
        language: config.language.options[languageId],
        strings: strings[languageId][viewName],
        batteryStatus: batteryStatusText(),
    });

    page.bindingContext = pageData;

    const themeSwitch = page.getViewById("theme-switch");
    themeSwitch.checked = appSettings.getBoolean('darkTheme', false);
    themeSwitch.on("checkedChange", (args) => {
        theme.setDarkTheme(args.object.checked);
    });
}

function back() {
    navigation.goBack();
}

function openBatteryPage() {
    battery.navigateToBatteryPage();
}

function toggleUnits() {
    const unitsString = pageData.get('units');

    switch (unitsString) {
        case config.units.options.metric:
            pageData.set('units', config.units.options.imperial);

            break;
        case config.units.options.imperial:
            pageData.set('units', config.units.options.metric);

            break;
    }
}

function toggleLanguage() {
    const languageString = pageData.get('language');

    switch (languageString) {
        case config.language.options.en:
            pageData.set('language', config.language.options.bg);
            languageId = 'bg';

            break;
        case config.language.options.bg:
            pageData.set('language', config.language.options.en);
            languageId = 'en';

            break;
    }
}

function save() {
    page.getViewById('weightTrackerListSize').dismissSoftInput();
    page.getViewById('gpsDesiredAccuracy').dismissSoftInput();
    page.getViewById('mapZoomLevel').dismissSoftInput();

    const progressListSize = pageData.get('weightTrackerListSize');
    const progressListSizePattern = new RegExp('^[1-9]\\d*$');
    if (!progressListSizePattern.test(progressListSize)) {
        Toast.makeText(strings[languageId][viewName]['messages']['error'], 'long').show();

        return;
    }

    appSettings.setNumber('weightTrackerListSize', parseInt(progressListSize));

    const gpsDesiredAccuracy = pageData.get('gpsDesiredAccuracy');
    const gpsDesiredAccuracyPattern = new RegExp('^[1-9]\\d*$');
    if (!gpsDesiredAccuracyPattern.test(gpsDesiredAccuracy)) {
        Toast.makeText(strings[languageId][viewName]['messages']['error'], 'long').show();

        return;
    }

    appSettings.setNumber('gpsDesiredAccuracy', parseInt(gpsDesiredAccuracy));

    const mapZoomLevel = pageData.get('mapZoomLevel');
    const mapZoomLevelPattern = new RegExp('^[1-9]\\d*$');
    if (!mapZoomLevelPattern.test(mapZoomLevel)) {
        Toast.makeText(strings[languageId][viewName]['messages']['error'], 'long').show();

        return;
    }

    appSettings.setNumber('mapZoomLevel', parseInt(mapZoomLevel));

    appSettings.setString('units', pageData.get('units'));

    appSettings.setString('language', languageId);

    Toast.makeText(strings[languageId][viewName]['messages']['success'], 'long').show();
}

function backupDatabase() {
    const fileName = 'calorie-burn-backup-' + moment().format('YYYY-MM-DD') + '.db';

    dbBackup.backup(config.database.name, fileName).then(function (done) {
        if (done) {
            Toast.makeText(strings[languageId][viewName]['db']['messages']['backup']['success'], 'long').show();
        }
    }).catch(function (e) {
        console.error('Database backup failed', e);

        Toast.makeText(strings[languageId][viewName]['db']['messages']['backup']['error'], 'long').show();
    });
}

function restoreDatabase() {
    const confirmStrings = strings[languageId][viewName]['db']['restoreConfirm'];

    dialogs.confirm({
        title: confirmStrings.title,
        message: confirmStrings.message,
        okButtonText: confirmStrings.ok,
        cancelButtonText: confirmStrings.cancel,
    }).then(function (confirmed) {
        if (!confirmed) {
            return false;
        }

        return dbBackup.restore(config.database.name);
    }).then(function (done) {
        if (done) {
            Toast.makeText(strings[languageId][viewName]['db']['messages']['restore']['success'], 'long').show();
        }
    }).catch(function (e) {
        console.error('Database restore failed', e);

        Toast.makeText(strings[languageId][viewName]['db']['messages']['restore']['error'], 'long').show();
    });
}

exports.navigatedTo = navigatedTo;
exports.back = back;

exports.toggleUnits = toggleUnits;
exports.openBatteryPage = openBatteryPage;
exports.toggleLanguage = toggleLanguage;

exports.backupDatabase = backupDatabase;
exports.restoreDatabase = restoreDatabase;

exports.save = save;
