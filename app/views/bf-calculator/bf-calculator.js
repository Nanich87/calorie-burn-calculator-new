'use strict';

const dialogs = require('@nativescript/core').Dialogs;
const observableModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const Toast = require('../../shared/toast');

const config = require('../../shared/config');
const formulas = require('../../shared/formulas');
const { readNumber, dismissKeyboard } = require('../../shared/input');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');

const { SEX } = formulas;

const viewName = 'bf';

let sex = SEX.MALE;

let language;
let units;

let page;
let pageData;

function loaded(args) {
    page = args.object;

    units = appSettings.getString('units', config.units.default).toLowerCase();
    language = appSettings.getString('language', config.language.default);

    pageData = observableModule.fromObject({
        bfWeight: null,
        bfUnitsWeight: strings[language]['units'][units]['weight'],
        bfWaist: null,
        bfUnitsWaist: strings[language]['units'][units]['waist'],
        bfWrist: null,
        bfUnitsWrist: strings[language]['units'][units]['wrist'],
        bfHips: null,
        bfUnitsHips: strings[language]['units'][units]['hips'],
        bfForearm: null,
        bfUnitsForearm: strings[language]['units'][units]['forearm'],
        bfGender: strings[language]['genders'][sex],
        isFemale: sex === SEX.FEMALE,
        language: strings[language][viewName]
    });

    page.bindingContext = pageData;
}

function back() {
    navigation.goBack();
}

function showResult(bodyFatPercentage) {
    const lang = strings[language][viewName];

    if (!formulas.isPlausibleBodyFat(bodyFatPercentage)) {
        Toast.makeText(lang['messages']['implausibleResultError'], 'long').show();

        return;
    }

    dialogs.alert({
        title: lang['alerts']['title'],
        message: lang['alerts']['message'] + bodyFatPercentage.toFixed(0) + '%',
        okButtonText: lang['alerts']['ok']
    });
}

function toPounds(weight) {
    return units === 'metric' ? weight * config.units.convert.toPounds : weight;
}

function toInches(length) {
    return units === 'metric' ? length * config.units.convert.toInches : length;
}

function calculateBodyFatPercentage() {
    dismissKeyboard(page, ['bfWeight', 'bfWaist', 'bfWrist', 'bfHips', 'bfForearm']);

    const messages = strings[language][viewName]['messages'];

    const weight = readNumber(page.getViewById('bfWeight'), messages, 'Weight');
    if (weight === null) {
        return;
    }

    const waist = readNumber(page.getViewById('bfWaist'), messages, 'Waist');
    if (waist === null) {
        return;
    }

    const measurements = {
        weightLb: toPounds(weight),
        waistIn: toInches(waist),
    };

    if (sex === SEX.FEMALE) {
        const wrist = readNumber(page.getViewById('bfWrist'), messages, 'Wrist');
        if (wrist === null) {
            return;
        }

        const hips = readNumber(page.getViewById('bfHips'), messages, 'Hips');
        if (hips === null) {
            return;
        }

        const forearm = readNumber(page.getViewById('bfForearm'), messages, 'Forearm');
        if (forearm === null) {
            return;
        }

        measurements.wristIn = toInches(wrist);
        measurements.hipsIn = toInches(hips);
        measurements.forearmIn = toInches(forearm);
    }

    showResult(formulas.bodyFatYmca(sex, measurements));
}

function toggleGender() {
    sex = sex === SEX.MALE ? SEX.FEMALE : SEX.MALE;

    pageData.set('bfGender', strings[language]['genders'][sex]);
    pageData.set('isFemale', sex === SEX.FEMALE);
}

exports.loaded = loaded;

exports.back = back;

exports.calculateBodyFatPercentage = calculateBodyFatPercentage;
exports.toggleGender = toggleGender;
