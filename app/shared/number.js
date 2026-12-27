'use strict';

const DECIMAL = /^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/;

function parseNumber(text) {
    if (text === null || text === undefined) {
        return NaN;
    }

    const value = String(text).trim();
    if (!DECIMAL.test(value)) {
        return NaN;
    }

    return Number(value.replace(',', '.'));
}

exports.parseNumber = parseNumber;
