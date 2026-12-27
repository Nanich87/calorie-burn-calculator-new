'use strict';

const SEX = Object.freeze({ MALE: 'male', FEMALE: 'female' });

const BMR_FORMULA = Object.freeze({
    HARRIS_BENEDICT: 'harris-benedict',
    MIFFLIN_ST_JEOR: 'mifflin-st-jeor',
});

const BMR_COEFFICIENTS = {
    [BMR_FORMULA.HARRIS_BENEDICT]: {
        [SEX.MALE]: [13.75, 5, -6.76, 66],
        [SEX.FEMALE]: [9.56, 1.85, -4.68, 655],
    },
    [BMR_FORMULA.MIFFLIN_ST_JEOR]: {
        [SEX.MALE]: [10, 6.25, -5, 5],
        [SEX.FEMALE]: [10, 6.25, -5, -161],
    },
};

function bmi(weightKg, heightCm) {
    const heightM = heightCm / 100;

    return weightKg / (heightM * heightM);
}

function bmr(formula, sex, weightKg, heightCm, age) {
    const byFormula = BMR_COEFFICIENTS[formula];
    if (!byFormula || !byFormula[sex]) {
        throw new Error('Unknown BMR formula or sex: ' + formula + ', ' + sex);
    }

    const [a, b, c, d] = byFormula[sex];

    return a * weightKg + b * heightCm + c * age + d;
}

function rmr(sex, weightKg, heightCm, age) {
    return bmr(BMR_FORMULA.MIFFLIN_ST_JEOR, sex, weightKg, heightCm, age);
}

function bodyFatYmca(sex, m) {
    let leanBodyMass;

    if (sex === SEX.FEMALE) {
        leanBodyMass = (m.weightLb * 0.732 + 8.987)
            + m.wristIn / 3.140
            - m.waistIn * 0.157
            - m.hipsIn * 0.249
            + m.forearmIn * 0.434;
    } else if (sex === SEX.MALE) {
        leanBodyMass = (m.weightLb * 1.082 + 94.42) - m.waistIn * 4.15;
    } else {
        throw new Error('Unknown sex: ' + sex);
    }

    return (m.weightLb - leanBodyMass) * 100 / m.weightLb;
}

const MIN_PLAUSIBLE_BODY_FAT = 2;
const MAX_PLAUSIBLE_BODY_FAT = 60;

function isPlausibleBodyFat(percentage) {
    return isFinite(percentage) &&
        percentage >= MIN_PLAUSIBLE_BODY_FAT &&
        percentage <= MAX_PLAUSIBLE_BODY_FAT;
}

exports.SEX = SEX;
exports.BMR_FORMULA = BMR_FORMULA;
exports.bmi = bmi;
exports.bmr = bmr;
exports.rmr = rmr;
exports.bodyFatYmca = bodyFatYmca;
exports.isPlausibleBodyFat = isPlausibleBodyFat;
