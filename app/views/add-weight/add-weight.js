'use strict';

const observableModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const Toast = require('../../shared/toast');
const moment = require('moment');

const config = require('../../shared/config');
const database = require('../../shared/db');
const { readNumber } = require('../../shared/input');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');
const theme = require('../../shared/theme');

const viewName = 'addWeight';

let language;
let units;

let isEditing;
let entryID;

let datePicker;

let page;
let pageData;

function loaded(args) {
    page = args.object;

    language = appSettings.getString('language', config.language.default);
    units = appSettings.getString('units', config.units.default).toLowerCase();

    pageData = observableModule.fromObject({
        unitsWeight: strings[language]['units'][units]['weight'],
        language: strings[language][viewName]
    });

    page.bindingContext = pageData;

    datePicker = page.getViewById('datePicker');

    if (typeof page.navigationContext !== 'undefined' &&
        typeof page.navigationContext.entryID === 'number') {
        isEditing = true;
        entryID = page.navigationContext.entryID;

        const date = moment(page.navigationContext.entryDate);
        datePicker.year = date.year();
        datePicker.month = date.month() + 1;
        datePicker.day = date.date();

        pageData.set('weight', page.navigationContext.entryWeight);
    } else {
        isEditing = false;

        datePicker.year = moment().year();
        datePicker.month = moment().month() + 1;
        datePicker.day = moment().date();
    }
}

function save() {
    const inputWeight = page.getViewById('weight');
    inputWeight.dismissSoftInput();

    let weight = readNumber(inputWeight, strings[language][viewName]['messages'], 'Weight');
    if (weight === null) {
        return;
    }

    if (units === 'imperial') {
        weight *= config.units.convert.toKilograms;
    }

    const date = new Date(datePicker.year, datePicker.month - 1, datePicker.day, moment().get('hour'), moment().get('minute')).toISOString();

    database.open().then(function (db) {
        if (isEditing) {
            return db.execute('update weight set weight = ?, date = ? where id = ?', [weight, date, entryID]).then(function () {
                return 'entrySuccessfullyUpdated';
            });
        }

        return db.execute('insert into weight (weight, date) values (?, ?)', [weight, date]).then(function () {
            return 'entrySuccessfullyAdded';
        });
    }).then(function (message) {
        Toast.makeText(strings[language][viewName]['messages'][message], 'long').show();

        navigation.goBack();
    }).catch(database.alertError);
}

function back() {
    navigation.goBack();
}

function datePickerLoaded(args) {
    theme.styleDatePicker(args.object);
}

exports.datePickerLoaded = datePickerLoaded;
exports.loaded = loaded;

exports.back = back;

exports.save = save;
