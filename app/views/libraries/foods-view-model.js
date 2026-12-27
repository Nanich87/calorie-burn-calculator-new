'use strict';

const observableModule = require('@nativescript/core');
const observableArrayModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const Toast = require('../../shared/toast');

const config = require('../../shared/config');
const database = require('../../shared/db');
const strings = require('../../shared/language');

function FoodsViewModel() {
    let language = appSettings.getString('language', config.language.default);
    let foods = new observableArrayModule.ObservableArray([]);

    const viewModel = observableModule.fromObject({
        foods: foods,
        lang: strings[language]['foods'],
    });

    viewModel.init = function () {
        language = appSettings.getString('language', config.language.default);

        this.lang = strings[language]['foods'];
    }

    viewModel.getFoodList = function () {
        foods = new observableArrayModule.ObservableArray([]);
        this.foods = foods;

        database.open().then(function (db) {
            return db.selectArray('SELECT * FROM foods ORDER BY id DESC');
        }).then(function (result) {
            for (let i = 0; i < result.length; i++) {
                foods.push({
                    id: result[i][0],
                    name: result[i][1],
                    quantity: result[i][2],
                    calories: result[i][3],
                });
            }
        }).catch(database.alertError);
    };

    viewModel.deleteFood = function (id) {
        return database.open().then(function (db) {
            return db.execute('DELETE FROM foods WHERE id = ?', [id]);
        }).then(function () {
            Toast.makeText(strings[language]['home']['messages']['entryDeleted'], 'long').show();
        }).catch(database.alertError);
    };

    return viewModel;
}

module.exports = new FoodsViewModel();
