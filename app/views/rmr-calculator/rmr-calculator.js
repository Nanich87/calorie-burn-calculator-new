'use strict';

const dialogs = require('@nativescript/core').Dialogs;
const observableModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const config = require('../../shared/config');
const formulas = require('../../shared/formulas');
const { readNumber, dismissKeyboard } = require('../../shared/input');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');

const { SEX } = formulas;

const viewName = 'rmr';

let language;
let units;

let sex = SEX.MALE;

let page;
let pageData;

function navigatedTo(args) {
    page = args.object;

    language = appSettings.getString('language', config.language.default);
    units = appSettings.getString('units', config.units.default).toLowerCase();

    pageData = observableModule.fromObject({
        rmrWeight: null,
        rmrUnitsWeight: strings[language]['units'][units]['weight'],
        rmrHeight: null,
        rmrUnitsHeight: strings[language]['units'][units]['height'],
        rmrAge: null,
        rmrGender: strings[language]['genders'][sex],
        language: strings[language][viewName]
    });

    page.bindingContext = pageData;
}

function back() {
    navigation.goBack();
}

function calculateRestingMetabolicRate() {
    dismissKeyboard(page, ['rmrWeight', 'rmrHeight', 'rmrAge']);

    const lang = strings[language][viewName];
    const messages = lang['messages'];

    let weight = readNumber(page.getViewById('rmrWeight'), messages, 'Weight');
    if (weight === null) {
        return;
    }

    let height = readNumber(page.getViewById('rmrHeight'), messages, 'Height');
    if (height === null) {
        return;
    }

    const age = readNumber(page.getViewById('rmrAge'), messages, 'Age', { min: 1, max: 120 });
    if (age === null) {
        return;
    }

    if (units === 'imperial') {
        weight *= config.units.convert.toKilograms;
        height *= config.units.convert.toCentimeters;
    }

    const rmr = formulas.rmr(sex, weight, height, age);

    dialogs.alert({
        title: lang['alerts']['title'],
        message: lang['alerts']['alertMessageStart'] + rmr.toFixed(0) + lang['alerts']['alertMessageEnd'],
        okButtonText: lang['alerts']['ok']
    });
}

function toggleGender() {
    sex = sex === SEX.MALE ? SEX.FEMALE : SEX.MALE;

    pageData.set('rmrGender', strings[language]['genders'][sex]);
}

exports.navigatedTo = navigatedTo;

exports.back = back;

exports.calculateRestingMetabolicRate = calculateRestingMetabolicRate;
exports.toggleGender = toggleGender;
