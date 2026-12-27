'use strict';

const config = require('./config');

const MIN_WALKING_SPEED_KMH = 1;
const MAX_WALKING_SPEED_KMH = 7.5;

function surfaceParameters(grade) {
    const surface = config.surfaces.find(function (s) {
        return s.grade === grade;
    });

    return (surface || config.surfaces.find(function (s) {
        return s.grade === 0;
    })).parameters;
}

function walkingRatePerKg(speedKmh, grade) {
    const p = surfaceParameters(grade || 0);
    const v = Math.min(Math.max(speedKmh || 0, 0), MAX_WALKING_SPEED_KMH);

    return p[0] * v * v * v - p[1] * v * v + p[2] * v + p[3];
}

function walkingCalories(speedKmh, grade, weightKg, hours) {
    return walkingRatePerKg(speedKmh, grade) * weightKg * hours;
}

function isWalkingSpeed(speedKmh) {
    return speedKmh >= MIN_WALKING_SPEED_KMH && speedKmh <= MAX_WALKING_SPEED_KMH;
}

exports.MIN_WALKING_SPEED_KMH = MIN_WALKING_SPEED_KMH;
exports.MAX_WALKING_SPEED_KMH = MAX_WALKING_SPEED_KMH;
exports.walkingRatePerKg = walkingRatePerKg;
exports.walkingCalories = walkingCalories;
exports.isWalkingSpeed = isWalkingSpeed;
