'use strict';

const Toast = require('./toast');
const { parseNumber } = require('./number');

function readNumber(textField, messages, field, range) {
    const value = parseNumber(textField.text);

    if (isNaN(value)) {
        Toast.makeText(messages['notANumber' + field + 'Error'], 'long').show();

        return null;
    }

    const outOfRange = range
        ? value < range.min || value > range.max
        : value <= 0;

    if (outOfRange) {
        Toast.makeText(messages['negativeNumber' + field + 'Error'], 'long').show();

        return null;
    }

    return value;
}

function dismissKeyboard(page, ids) {
    ids.forEach(function (id) {
        const field = page.getViewById(id);
        if (field) {
            field.dismissSoftInput();
        }
    });
}

exports.readNumber = readNumber;
exports.dismissKeyboard = dismissKeyboard;
