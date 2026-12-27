'use strict';

const dialogs = require('@nativescript/core').Dialogs;
const observableModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const config = require('../../shared/config');
const formulas = require('../../shared/formulas');
const { readNumber, dismissKeyboard } = require('../../shared/input');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');

const viewName = 'bmi';

let units;
let language;

let page;
let pageData;

function loaded(args) {
    page = args.object;

    units = appSettings.getString('units', config.units.default).toLowerCase();
    language = appSettings.getString('language', config.language.default);

    pageData = observableModule.fromObject({
        bmiWeight: null,
        bmiUnitsWeight: strings[language]['units'][units]['weight'],
        bmiHeight: null,
        bmiUnitsHeight: strings[language]['units'][units]['height'],
        language: strings[language][viewName]
    });

    page.bindingContext = pageData;
}

function back() {
    navigation.goBack();
}

function calculateBodyMassIndex() {
    dismissKeyboard(page, ['bmiWeight', 'bmiHeight']);

    const lang = strings[language][viewName];
    const messages = lang['messages'];

    let weight = readNumber(page.getViewById('bmiWeight'), messages, 'Weight');
    if (weight === null) {
        return;
    }

    let height = readNumber(page.getViewById('bmiHeight'), messages, 'Height');
    if (height === null) {
        return;
    }

    if (units === 'imperial') {
        weight *= config.units.convert.toKilograms;
        height *= config.units.convert.toCentimeters;
    }

    const bmi = formulas.bmi(weight, height);

    dialogs.alert({
        title: lang['alerts']['title'],
        message: lang['alerts']['message'] + bmi.toFixed(1),
        okButtonText: lang['alerts']['ok']
    });
}

exports.loaded = loaded;

exports.back = back;

exports.calculateBodyMassIndex = calculateBodyMassIndex;
