const config = {
    language: {
        default: 'en',
        options: {
            en: 'English',
            bg: 'Български',
        },
    },
    gps: {
        accuracy: {
            default: 20,
        },
    },
    map: {
        zoom: {
            default: 16,
        },
    },
    weight: {
        tracker: {
            list: {
                size: 50,
            },
        },
    },
    database: {
        name: 'db.db',
    },
    units: {
        default: 'Metric',
        options: {
            metric: 'Metric',
            imperial: 'Imperial',
        },
        metric: {
            weight: 'Kilograms',
            shortWeight: 'kg',
            height: 'Centimeters',
            waist: 'Centimeters',
            wrist: 'Centimeters',
            hips: 'Centimeters',
            forearm: 'Centimeters',
            distance: 'Kilometers',
        },
        imperial: {
            weight: 'Pounds',
            shortWeight: 'lbs',
            height: 'Inches',
            waist: 'Inches',
            wrist: 'Inches',
            hips: 'Inches',
            forearm: 'Inches',
            distance: 'Miles',
        },
        convert: {
            toKilograms: 0.453592,
            toCentimeters: 2.5400013716,
            toInches: 0.393701,
            toPounds: 2.20462,
            toKilometers: 1.60934,
        },
    },
    surfaces: [{
        grade: -5,
        parameters: [0.0251, 0.2157, 0.7888, 1.2957],
    }, {
        grade: -4,
        parameters: [0.0244, 0.2079, 0.8053, 1.3281],
    }, {
        grade: -3,
        parameters: [0.0237, 0.2000, 0.8217, 1.3605],
    }, {
        grade: -2,
        parameters: [0.0230, 0.1922, 0.8382, 1.3929],
    }, {
        grade: -1,
        parameters: [0.0222, 0.1844, 0.8546, 1.4253],
    }, {
        grade: 0,
        parameters: [0.0215, 0.1765, 0.8710, 1.4577],
    }, {
        grade: 1,
        parameters: [0.0171, 0.1062, 0.6080, 1.8600],
    }, {
        grade: 2,
        parameters: [0.0184, 0.1134, 0.6566, 1.9200],
    }, {
        grade: 3,
        parameters: [0.0196, 0.1205, 0.7053, 1.9800],
    }, {
        grade: 4,
        parameters: [0.0208, 0.1277, 0.7539, 2.0400],
    }, {
        grade: 5,
        parameters: [0.0221, 0.1349, 0.8025, 2.1000],
    }],
};

module.exports = config;