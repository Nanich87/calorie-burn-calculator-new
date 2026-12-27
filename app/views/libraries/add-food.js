'use strict';

const observableModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const Toast = require('../../shared/toast');

const config = require('../../shared/config');
const database = require('../../shared/db');
const { dismissKeyboard } = require('../../shared/input');
const { parseNumber } = require('../../shared/number');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');

const viewName = 'addFood';

let language;

let isEditing;
let entryID;

let page;
let pageData;
let inputName;
let inputQuantity;
let inputCalories;

function loaded(args) {
    page = args.object;

    language = appSettings.getString('language', config.language.default);

    inputName = page.getViewById('name');
    inputQuantity = page.getViewById('quantity');
    inputCalories = page.getViewById('calories');

    pageData = observableModule.fromObject({
        language: strings[language][viewName],
    });

    page.bindingContext = pageData;

    if (typeof page.navigationContext !== 'undefined' &&
        typeof page.navigationContext.entryID === 'number' &&
        typeof page.navigationContext.name === 'string' &&
        typeof page.navigationContext.quantity === 'string' &&
        typeof page.navigationContext.calories === 'number') {
        isEditing = true;
        entryID = page.navigationContext.entryID;

        inputName.text = page.navigationContext.name;
        inputQuantity.text = page.navigationContext.quantity;
        inputCalories.text = page.navigationContext.calories;
    } else {
        isEditing = false;
    }
}

function isValidText(text) {
    const value = String(text || '').trim();

    return value.length > 0 && value.length <= 50;
}

function save() {
    dismissKeyboard(page, ['name', 'quantity', 'calories']);

    const messages = strings[language][viewName]['messages'];

    if (!isValidText(inputName.text)) {
        Toast.makeText(messages['invalidNameError'], 'long').show();

        return;
    }

    if (!isValidText(inputQuantity.text)) {
        Toast.makeText(messages['invalidQuantityError'], 'long').show();

        return;
    }

    const calories = Math.round(parseNumber(inputCalories.text));
    if (!(calories > 0)) {
        Toast.makeText(messages['invalidCaloriesError'], 'long').show();

        return;
    }

    database.open().then(function (db) {
        if (isEditing) {
            return db.execute('UPDATE foods SET name = ?, quantity = ?, calories = ? WHERE id = ?', [inputName.text.trim(), inputQuantity.text.trim(), calories, entryID]).then(function () {
                return 'entrySuccessfullyUpdated';
            });
        }

        return db.execute('INSERT INTO foods (name, quantity, calories, date) VALUES (?, ?, ?, ?)', [inputName.text.trim(), inputQuantity.text.trim(), calories, new Date().toISOString()]).then(function () {
            return 'entrySuccessfullyAdded';
        });
    }).then(function (message) {
        Toast.makeText(strings[language][viewName]['messages'][message], 'long').show();

        navigation.goBack('views/libraries/foods');
    }).catch(database.alertError);
}

function back() {
    navigation.goBack('views/libraries/foods');
}

exports.loaded = loaded;

exports.back = back;

exports.save = save;
