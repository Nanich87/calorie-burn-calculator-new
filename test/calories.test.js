'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const calories = require('../app/shared/calories');

const close = (actual, expected, digits = 3) =>
    assert.ok(Math.abs(actual - expected) <= 0.5 * 10 ** -digits, `${actual} != ${expected}`);

test('rate per kg per hour at 5 km/h on flat ground', () => {
    close(calories.walkingRatePerKg(5, 0), 4.0877, 4);
});

test('total calories scale with weight and time', () => {
    close(calories.walkingCalories(5, 0, 70, 1), 286.139);
    close(calories.walkingCalories(5, 0, 70, 0.5), 143.0695, 4);
});

test('speeds above the walking limit are clamped (the cubic would explode)', () => {
    close(calories.walkingRatePerKg(7.5, 0), 7.1323875, 6);
    close(calories.walkingRatePerKg(30, 0), 7.1323875, 6);
});

test('an unknown grade falls back to flat ground', () => {
    close(calories.walkingRatePerKg(5, 7), calories.walkingRatePerKg(5, 0), 6);
});

test('walking speed range', () => {
    assert.equal(calories.isWalkingSpeed(5), true);
    assert.equal(calories.isWalkingSpeed(calories.MAX_WALKING_SPEED_KMH), true);
    assert.equal(calories.isWalkingSpeed(0.5), false);
    assert.equal(calories.isWalkingSpeed(12), false);
});
