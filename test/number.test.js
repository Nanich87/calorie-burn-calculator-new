'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { parseNumber } = require('../app/shared/number');

test('parses decimal numbers with a dot or a comma', () => {
    assert.equal(parseNumber('70'), 70);
    assert.equal(parseNumber('70.5'), 70.5);
    assert.equal(parseNumber('70,5'), 70.5);
    assert.equal(parseNumber('.5'), 0.5);
    assert.equal(parseNumber(',5'), 0.5);
    assert.equal(parseNumber('70.'), 70);
    assert.equal(parseNumber('-3'), -3);
});

test('ignores surrounding spaces', () => {
    assert.equal(parseNumber('  70 '), 70);
});

test('accepts numbers that are already numbers', () => {
    assert.equal(parseNumber(130), 130);
});

test('rejects blank and missing input', () => {
    for (const text of ['', ' ', '   ', null, undefined]) {
        assert.ok(Number.isNaN(parseNumber(text)), JSON.stringify(text));
    }
});

test('rejects text that isNaN()/parseFloat() used to let through', () => {
    for (const text of ['Infinity', '-Infinity', '1e2', '0x1A', '70kg', '1.2.3', '7 0', '70,5,1', '.', ',']) {
        assert.ok(Number.isNaN(parseNumber(text)), JSON.stringify(text));
    }
});
