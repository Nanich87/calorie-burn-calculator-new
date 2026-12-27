'use strict';

const CREATOR = 'Calorie Burn Calculator';

function escapeXml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function isoTime(value) {
    const date = new Date(value);

    return isNaN(date.getTime()) ? null : date.toISOString();
}

function trackPoint(point) {
    let xml = '      <trkpt lat="' + point.lat.toFixed(6) + '" lon="' + point.lng.toFixed(6) + '">';

    const children = [];
    if (typeof point.ele === 'number' && isFinite(point.ele)) {
        children.push('<ele>' + point.ele.toFixed(1) + '</ele>');
    }

    const time = point.time !== undefined && point.time !== null ? isoTime(point.time) : null;
    if (time) {
        children.push('<time>' + time + '</time>');
    }

    if (children.length === 0) {
        return xml.replace(/>$/, ' />');
    }

    xml += '\n' + children.map(function (child) {
        return '        ' + child;
    }).join('\n');

    return xml + '\n      </trkpt>';
}

function toGpx(walk, name) {
    const title = escapeXml(name || 'Walk');
    const startedAt = isoTime(walk.startedAt);

    const lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<gpx version="1.1" creator="' + CREATOR + '"' +
            ' xmlns="http://www.topografix.com/GPX/1/1"' +
            ' xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"' +
            ' xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">',
        '  <metadata>',
        '    <name>' + title + '</name>',
    ];

    if (startedAt) {
        lines.push('    <time>' + startedAt + '</time>');
    }

    lines.push(
        '  </metadata>',
        '  <trk>',
        '    <name>' + title + '</name>',
        '    <type>walking</type>',
        '    <trkseg>'
    );

    (walk.route || []).forEach(function (point) {
        lines.push(trackPoint(point));
    });

    lines.push(
        '    </trkseg>',
        '  </trk>',
        '</gpx>',
        ''
    );

    return lines.join('\n');
}

function pad(number) {
    return (number < 10 ? '0' : '') + number;
}

function fileName(walk) {
    const date = new Date(walk.startedAt);

    if (isNaN(date.getTime())) {
        return 'walk.gpx';
    }

    return 'walk-' + date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
        '-' + pad(date.getHours()) + pad(date.getMinutes()) + '.gpx';
}

exports.toGpx = toGpx;
exports.fileName = fileName;
