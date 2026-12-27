'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const gpx = require('../app/shared/gpx');

test('a walk with times and altitudes becomes a GPX 1.1 track', () => {
    const xml = gpx.toGpx({
        startedAt: '2026-11-18T07:30:00.000Z',
        route: [
            { lat: 42.6977, lng: 23.3219, time: Date.UTC(2026, 10, 18, 7, 30, 0), ele: 550.26 },
            { lat: 42.69781, lng: 23.32205, time: Date.UTC(2026, 10, 18, 7, 30, 5), ele: 551 },
        ],
    }, 'Walk');

    assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<gpx version="1.1" creator="Calorie Burn Calculator" xmlns="http:\/\/www.topografix.com\/GPX\/1\/1"/);
    assert.match(xml, /<metadata>\n {4}<name>Walk<\/name>\n {4}<time>2026-11-18T07:30:00.000Z<\/time>\n {2}<\/metadata>/);
    assert.ok(xml.includes(
        '      <trkpt lat="42.697700" lon="23.321900">\n' +
        '        <ele>550.3</ele>\n' +
        '        <time>2026-11-18T07:30:00.000Z</time>\n' +
        '      </trkpt>\n' +
        '      <trkpt lat="42.697810" lon="23.322050">\n' +
        '        <ele>551.0</ele>\n' +
        '        <time>2026-11-18T07:30:05.000Z</time>\n' +
        '      </trkpt>'
    ));
    assert.ok(xml.endsWith('</trkseg>\n  </trk>\n</gpx>\n'));
});

test('walks recorded before GPX support have points without time and altitude', () => {
    const xml = gpx.toGpx({
        startedAt: '2025-05-01T10:00:00.000Z',
        route: [{ lat: 42.1, lng: 23.2 }],
    });

    assert.ok(xml.includes('      <trkpt lat="42.100000" lon="23.200000" />'));
    assert.ok(!xml.includes('<ele>'));
});

test('the track name is escaped', () => {
    const xml = gpx.toGpx({ startedAt: '2026-01-01T00:00:00Z', route: [] }, 'A & B <"x">');

    assert.ok(xml.includes('<name>A &amp; B &lt;&quot;x&quot;&gt;</name>'));
});

test('the file name uses the local start time', () => {
    const start = new Date(2026, 10, 18, 9, 5);

    assert.equal(gpx.fileName({ startedAt: start.toISOString() }), 'walk-2026-11-18-0905.gpx');
    assert.equal(gpx.fileName({ startedAt: 'not a date' }), 'walk.gpx');
});
