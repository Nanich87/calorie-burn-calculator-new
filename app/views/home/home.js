'use strict';

require('nativescript-ui-sidedrawer');
const dialogs = require('@nativescript/core').Dialogs;
const frame = require('@nativescript/core').Frame;

const appSettings = require('@nativescript/core').ApplicationSettings;

const Toast = require('../../shared/toast');

const config = require('../../shared/config');
const { readNumber, dismissKeyboard } = require('../../shared/input');
const { parseNumber } = require('../../shared/number');
const strings = require('../../shared/language');

const viewName = 'home';

const { createHomeViewModel } = require('./home-view-model');

let page;
let homeViewModel;
let drawer;

let language;

function loaded(args) {
    page = args.object;

    if (!page.bindingContext) {
        page.bindingContext = createHomeViewModel();
    }
    homeViewModel = page.bindingContext;

    homeViewModel.reload();
    homeViewModel.getWeightList();
    homeViewModel.getWeightStats();
    homeViewModel.getWeightChart();
    homeViewModel.getLastRecorderWeight();

    language = appSettings.getString('language', config.language.default);

    drawer = page.getViewById('drawer');
}

function onTabViewLoaded(args) {
    const tabView = args.object;

    if (tabView._originalBackground) {
        tabView._originalBackground = null;

        if (tabView.nativeViewProtected) {
            tabView.nativeViewProtected.setBackground(null);
        }
    }
}

function toggleDrawer() {
    drawer.toggleDrawerState();
}

function rmrCalculator() {
    const navigationEntry = {
        moduleName: 'views/rmr-calculator/rmr-calculator',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function bmrCalculator() {
    const navigationEntry = {
        moduleName: 'views/bmr-calculator/bmr-calculator',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function bmiCalculator() {
    const navigationEntry = {
        moduleName: 'views/bmi-calculator/bmi-calculator',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function bfCalculator() {
    const navigationEntry = {
        moduleName: 'views/bf-calculator/bf-calculator',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function about() {
    const navigationEntry = {
        moduleName: 'views/about/about',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function foodLibrary() {
    const navigationEntry = {
        moduleName: 'views/libraries/foods',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function walkHistory() {
    const navigationEntry = {
        moduleName: 'views/walks/walks',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function track() {
    const navigationEntry = {
        moduleName: 'views/track/track',
        context: {
            weight: homeViewModel.walkingWeight
        },
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function settings() {
    const navigationEntry = {
        moduleName: 'views/settings/settings',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function calculateWalkingCalorieBurn() {
    dismissKeyboard(page, ['walkingWeight', 'walkingDistance', 'walkingMinutes', 'walkingSeconds']);

    const messages = strings[language][viewName]['messages'];

    const weight = readNumber(page.getViewById('walkingWeight'), messages, 'Weight');
    if (weight === null) {
        return;
    }

    const distance = readNumber(page.getViewById('walkingDistance'), messages, 'Distance');
    if (distance === null) {
        return;
    }

    const minutes = readOptionalTime(page.getViewById('walkingMinutes'));
    const seconds = readOptionalTime(page.getViewById('walkingSeconds'));

    if (isNaN(minutes) || isNaN(seconds) || (minutes === 0 && seconds === 0)) {
        Toast.makeText(messages['negativeNumberWalkTimeError'], 'long').show();

        return;
    }

    const hours = minutes / 60 + seconds / 3600;
    const speed = distance / hours;

    const navigationEntry = {
        moduleName: 'views/calorie-burn/calorie-burn',
        context: {
            speed: speed,
            weight: weight,
            time: hours,
            distance: distance
        },
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function readOptionalTime(textField) {
    if (!textField.text || textField.text.trim().length === 0) {
        return 0;
    }

    const value = parseNumber(textField.text);

    return value >= 0 ? value : NaN;
}

function goPreviousPage() {
    homeViewModel.goPreviousPage();
    homeViewModel.getWeightList();
}

function addWeight() {
    const navigationEntry = {
        moduleName: 'views/add-weight/add-weight',
        context: {},
        animated: true
    };

    frame.topmost().navigate(navigationEntry);
}

function goNextPage() {
    homeViewModel.goNextPage();
    homeViewModel.getWeightList();
}

function weightEntryLongPress(args) {
    const entryID = args.view.dataID;
    const entryWeight = args.view.dataWeight;
    const entryDate = args.view.dataISODate;

    const actions = [strings[language][viewName]['alerts']['entry']['edit'], strings[language][viewName]['alerts']['entry']['delete']];

    dialogs.action({
        message: strings[language][viewName]['alerts']['entry']['message'],
        actions: actions,
        cancelButtonText: strings[language][viewName]['alerts']['entry']['cancel']
    }).then(function (result) {
        switch (result) {
            case strings[language][viewName]['alerts']['entry']['edit']:
                frame.topmost().navigate({
                    moduleName: 'views/add-weight/add-weight',
                    context: {
                        entryID: entryID,
                        entryWeight: entryWeight,
                        entryDate: entryDate
                    },
                    animated: true
                });

                break;
            case strings[language][viewName]['alerts']['entry']['delete']:
                homeViewModel.deleteWeight(entryID).then(function () {
                    homeViewModel.getWeightList();
                    homeViewModel.getWeightStats();
                    homeViewModel.getWeightChart();
                });

                break;
        }
    });
}

function sortStatsByYear() {
    homeViewModel.sortStatsByYear();
}

function sortStatsByMonth() {
    homeViewModel.sortStatsByMonth();
}

function sortStatsByWeek() {
    homeViewModel.sortStatsByWeek();
}

exports.loaded = loaded;
exports.onTabViewLoaded = onTabViewLoaded;

exports.track = track;
exports.settings = settings;

exports.toggleDrawer = toggleDrawer;
exports.rmrCalculator = rmrCalculator;
exports.bmrCalculator = bmrCalculator;
exports.bmiCalculator = bmiCalculator;
exports.bfCalculator = bfCalculator;
exports.about = about;

exports.foodLibrary = foodLibrary;
exports.walkHistory = walkHistory;

exports.calculateWalkingCalorieBurn = calculateWalkingCalorieBurn;

exports.goPreviousPage = goPreviousPage;
exports.addWeight = addWeight;
exports.goNextPage = goNextPage;

exports.weightEntryLongPress = weightEntryLongPress;
exports.sortStatsByYear = sortStatsByYear;
exports.sortStatsByMonth = sortStatsByMonth;
exports.sortStatsByWeek = sortStatsByWeek;