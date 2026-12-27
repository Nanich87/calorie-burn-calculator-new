'use strict';

const database = require('./db');

const COLUMNS = 'id, started_at, duration_seconds, distance_meters, average_speed_kmh, calories, weight_kg';

function toWalk(row) {
    return {
        id: row[0],
        startedAt: row[1],
        durationSeconds: row[2],
        distanceMeters: row[3],
        averageSpeedKmh: row[4],
        calories: row[5],
        weightKg: row[6],
    };
}

function toStoredPoint(p) {
    const stored = [Number(p.lat.toFixed(6)), Number(p.lng.toFixed(6))];

    if (typeof p.time === 'number') {
        stored.push(p.time, typeof p.ele === 'number' && isFinite(p.ele) ? Number(p.ele.toFixed(1)) : null);
    }

    return stored;
}

function fromStoredPoint(p) {
    const point = { lat: p[0], lng: p[1] };

    if (typeof p[2] === 'number') {
        point.time = p[2];
    }
    if (typeof p[3] === 'number') {
        point.ele = p[3];
    }

    return point;
}

function addWalk(walk) {
    return database.open().then(function (db) {
        return db.execute(
            'INSERT INTO walks (started_at, duration_seconds, distance_meters, average_speed_kmh, calories, weight_kg, route) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [
                walk.startedAt,
                walk.durationSeconds,
                walk.distanceMeters,
                walk.averageSpeedKmh,
                walk.calories,
                walk.weightKg,
                JSON.stringify((walk.route || []).map(toStoredPoint)),
            ]
        );
    }).then(function (result) {
        return result.lastInsertRowId;
    });
}

function listWalks() {
    return database.open().then(function (db) {
        return db.selectArray('SELECT ' + COLUMNS + ' FROM walks ORDER BY started_at DESC');
    }).then(function (rows) {
        return rows.map(toWalk);
    });
}

function getWalk(id) {
    return database.open().then(function (db) {
        return db.getArray('SELECT ' + COLUMNS + ', route FROM walks WHERE id = ?', [id]);
    }).then(function (row) {
        if (!row) {
            return null;
        }

        const walk = toWalk(row);

        let points;
        try {
            points = JSON.parse(row[7] || '[]');
        } catch (e) {
            points = [];
        }

        walk.route = points.map(fromStoredPoint);

        return walk;
    });
}

function deleteWalk(id) {
    return database.open().then(function (db) {
        return db.execute('DELETE FROM walks WHERE id = ?', [id]);
    });
}

exports.addWalk = addWalk;
exports.listWalks = listWalks;
exports.getWalk = getWalk;
exports.deleteWalk = deleteWalk;
