'use strict';

const dialogs = require('@nativescript/core').Dialogs;
const observableModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const config = require('../../shared/config');
const formulas = require('../../shared/formulas');
const { readNumber, dismissKeyboard } = require('../../shared/input');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');

const { SEX, BMR_FORMULA } = formulas;

const FORMULA_NAMES = {
    [BMR_FORMULA.HARRIS_BENEDICT]: 'Harris-Benedict',
    [BMR_FORMULA.MIFFLIN_ST_JEOR]: 'Mifflin-St Jeor',
};

const viewName = 'bmr';

let sex = SEX.MALE;
let formula = BMR_FORMULA.MIFFLIN_ST_JEOR;

let language;
let units;

let page;
let pageData;

function loaded(args) {
    page = args.object;

    language = appSettings.getString('language', config.language.default);
    units = appSettings.getString('units', config.units.default).toLowerCase();

    pageData = observableModule.fromObject({
        bmrWeight: null,
        bmrUnitsWeight: strings[language]['units'][units]['weight'],
        bmrHeight: null,
        bmrUnitsHeight: strings[language]['units'][units]['height'],
        bmrAge: null,
        bmrGender: strings[language]['genders'][sex],
        bmrFormula: FORMULA_NAMES[formula],
        language: strings[language][viewName]
    });

    page.bindingContext = pageData;
}

function back() {
    navigation.goBack();
}

function calculateBasalMetabolicRate() {
    dismissKeyboard(page, ['bmrWeight', 'bmrHeight', 'bmrAge']);

    const lang = strings[language][viewName];
    const messages = lang['messages'];

    let weight = readNumber(page.getViewById('bmrWeight'), messages, 'Weight');
    if (weight === null) {
        return;
    }

    let height = readNumber(page.getViewById('bmrHeight'), messages, 'Height');
    if (height === null) {
        return;
    }

    const age = readNumber(page.getViewById('bmrAge'), messages, 'Age', { min: 1, max: 120 });
    if (age === null) {
        return;
    }

    if (units === 'imperial') {
        weight *= config.units.convert.toKilograms;
        height *= config.units.convert.toCentimeters;
    }

    const bmr = formulas.bmr(formula, sex, weight, height, age);

    dialogs.alert({
        title: lang['alerts']['title'],
        message: lang['alerts']['alertMessageStart'] + bmr.toFixed(0) + lang['alerts']['alertMessageEnd'],
        okButtonText: lang['alerts']['ok']
    });
}

function toggleGender() {
    sex = sex === SEX.MALE ? SEX.FEMALE : SEX.MALE;

    pageData.set('bmrGender', strings[language]['genders'][sex]);
}

function toggleFormula() {
    formula = formula === BMR_FORMULA.MIFFLIN_ST_JEOR ? BMR_FORMULA.HARRIS_BENEDICT : BMR_FORMULA.MIFFLIN_ST_JEOR;

    pageData.set('bmrFormula', FORMULA_NAMES[formula]);
}

exports.loaded = loaded;

exports.back = back;

exports.calculateBasalMetabolicRate = calculateBasalMetabolicRate;
exports.toggleGender = toggleGender;
exports.toggleFormula = toggleFormula;
