'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { SEX, BMR_FORMULA, bmi, bmr, rmr, bodyFatYmca, isPlausibleBodyFat } = require('../app/shared/formulas');

const close = (actual, expected, digits = 2) =>
    assert.ok(Math.abs(actual - expected) <= 0.5 * 10 ** -digits, `${actual} != ${expected}`);

test('BMI = kg / m²', () => {
    close(bmi(70, 175), 22.857, 3);
    close(bmi(100, 200), 25);
});

test('BMR, Mifflin-St Jeor', () => {
    close(bmr(BMR_FORMULA.MIFFLIN_ST_JEOR, SEX.MALE, 70, 175, 30), 1648.75);
    close(bmr(BMR_FORMULA.MIFFLIN_ST_JEOR, SEX.FEMALE, 70, 175, 30), 1482.75);
});

test('BMR, revised Harris-Benedict', () => {
    close(bmr(BMR_FORMULA.HARRIS_BENEDICT, SEX.MALE, 70, 175, 30), 1700.7);
    close(bmr(BMR_FORMULA.HARRIS_BENEDICT, SEX.FEMALE, 70, 175, 30), 1507.55);
});

test('BMR rejects an unknown formula or sex', () => {
    assert.throws(() => bmr('katch-mcardle', SEX.MALE, 70, 175, 30));
    assert.throws(() => bmr(BMR_FORMULA.MIFFLIN_ST_JEOR, 'Male', 70, 175, 30));
});

test('RMR is the Mifflin-St Jeor equation', () => {
    close(rmr(SEX.MALE, 70, 175, 30), 1648.75);
    close(rmr(SEX.FEMALE, 70, 175, 30), 1482.75);
});

test('body fat, YMCA, men (weight and waist)', () => {
    close(bodyFatYmca(SEX.MALE, { weightLb: 180, waistIn: 34 }), 17.733, 3);
});

test('body fat, YMCA, women (weight, wrist, waist, hips, forearm)', () => {
    const result = bodyFatYmca(SEX.FEMALE, { weightLb: 140, wristIn: 6, waistIn: 28, hipsIn: 36, forearmIn: 9 });
    close(result, 25.769, 3);
});

test('implausible body fat values are flagged', () => {
    assert.equal(isPlausibleBodyFat(17.7), true);
    assert.equal(isPlausibleBodyFat(2), true);
    assert.equal(isPlausibleBodyFat(60), true);
    assert.equal(isPlausibleBodyFat(1.9), false);
    assert.equal(isPlausibleBodyFat(-12), false);
    assert.equal(isPlausibleBodyFat(75), false);
    assert.equal(isPlausibleBodyFat(NaN), false);
    assert.equal(isPlausibleBodyFat(Infinity), false);
});
