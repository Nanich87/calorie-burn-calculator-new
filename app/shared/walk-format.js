'use strict';

const { ApplicationSettings } = require('@nativescript/core');
const moment = require('moment');

const config = require('./config');
const strings = require('./language');

function getUnits() {
    return ApplicationSettings.getString('units', config.units.default).toLowerCase();
}

function getLanguage() {
    return ApplicationSettings.getString('language', config.language.default);
}

function isImperial() {
    return getUnits() === 'imperial';
}

function unit(name) {
    return strings[getLanguage()]['units'][getUnits()][name];
}

function shortDistanceUnit() {
    return unit('shortDistance');
}

function distance(distanceMeters) {
    let value = (distanceMeters || 0) / 1000;
    if (isImperial()) {
        value /= config.units.convert.toKilometers;
    }

    return value.toFixed(2) + ' ' + shortDistanceUnit();
}

function speed(kmh) {
    let value = kmh || 0;
    if (isImperial()) {
        value /= config.units.convert.toKilometers;
    }

    return value.toFixed(1) + ' ' + unit('shortSpeed');
}

function meters(value) {
    return (value || 0).toFixed(0) + ' ' + unit('shortMeters');
}

function duration(seconds) {
    const total = Math.max(0, Math.round(seconds || 0));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;

    return h + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
}

function calories(kcal) {
    return (kcal || 0).toFixed(0) + ' ' + unit('shortCalories');
}

function dateTime(isoDate) {
    const date = moment(isoDate);

    return isImperial() ? date.format('MMM DD, YYYY h:mm A') : date.format('DD MMM YYYY HH:mm');
}

exports.distance = distance;
exports.speed = speed;
exports.meters = meters;
exports.duration = duration;
exports.calories = calories;
exports.dateTime = dateTime;
exports.getLanguage = getLanguage;
