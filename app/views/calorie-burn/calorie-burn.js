'use strict';

const observableModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const config = require('../../shared/config');
const navigation = require('../../shared/navigation');
const calories = require('../../shared/calories');
const strings = require('../../shared/language');

let language;
let units;

let page;
let pageData;

function loaded(args) {
    page = args.object;

    units = appSettings.getString('units', config.units.default).toLowerCase();
    language = appSettings.getString('language', config.language.default);

    pageData = observableModule.fromObject({
        language: strings[language]['calorieBurn'],
        distanceText: page.navigationContext.distance,
        unitsDistance: strings[language]['units'][units]['shortDistance'],
        surfaces: createSurfaceList(config.surfaces, page.navigationContext.weight, page.navigationContext.speed, page.navigationContext.time)
    });

    page.bindingContext = pageData;
}

function createSurfaceList(surfaces, weight, speed, time) {
    if (units === 'imperial') {
        weight *= config.units.convert.toKilograms;
        speed *= config.units.convert.toKilometers;
    }

    const list = [];

    if (!calories.isWalkingSpeed(speed)) {
        list.push({ grade: 'Invalid Speed', calories: 0 });

        return list;
    }

    surfaces.forEach(function (surface) {
        const grade = surface.grade;
        const kcal = calories.walkingCalories(speed, grade, weight, time);

        list.push({ grade: grade, calories: kcal.toFixed(0) });
    });

    return list;
}

function back() {
    navigation.goBack();
}

exports.loaded = loaded;

exports.back = back;