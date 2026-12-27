'use strict';

const frame = require('@nativescript/core').Frame;
const dialogs = require('@nativescript/core').Dialogs;

const appSettings = require('@nativescript/core').ApplicationSettings;

const config = require('../../shared/config');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');

const viewName = 'foods';

const foodsViewModel = require('./foods-view-model');

let language;
let page;

function loaded(args) {
    page = args.object;

    language = appSettings.getString('language', config.language.default);

    foodsViewModel.init();
    foodsViewModel.getFoodList();

    page.bindingContext = foodsViewModel;
}

function addFood() {
    const navigationEntry = {
        moduleName: 'views/libraries/add-food',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function foodEntryLongPress(args) {
    const entryID = args.view.dataID;
    const name = args.view.dataName;
    const quantity = args.view.dataQuantity;
    const calories = args.view.dataCalories;

    const actions = [strings[language][viewName]['alerts']['entry']['edit'], strings[language][viewName]['alerts']['entry']['delete']];

    dialogs.action({
        message: strings[language][viewName]['alerts']['entry']['message'],
        actions: actions,
        cancelButtonText: strings[language][viewName]['alerts']['entry']['cancel']
    }).then(function (result) {
        switch (result) {
            case strings[language][viewName]['alerts']['entry']['edit']:
                frame.topmost().navigate({
                    moduleName: 'views/libraries/add-food',
                    context: {
                        entryID: entryID,
                        name: name,
                        quantity: quantity,
                        calories: calories,
                    },
                    animated: true,
                });

                break;
            case strings[language][viewName]['alerts']['entry']['delete']:
                foodsViewModel.deleteFood(entryID).then(function () {
                    foodsViewModel.getFoodList();
                });

                break;
        }
    });
}

function back() {
    navigation.goBack();
}

exports.loaded = loaded;

exports.addFood = addFood;
exports.foodEntryLongPress = foodEntryLongPress;

exports.back = back;