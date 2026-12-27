'use strict';

const observableModule = require('@nativescript/core');
const observableArrayModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const Toast = require('../../shared/toast');
const moment = require('moment');

const config = require('../../shared/config');
const database = require('../../shared/db');
const strings = require('../../shared/language');

const CHART_COLORS = {
    light: { stroke: '#0F766E', label: '#64748B', line: '#CBD5E1' },
    dark: { stroke: '#2DD4BF', label: '#9CA3AF', line: '#4B5563' },
};

function chartColors() {
    return appSettings.getBoolean('darkTheme', false) ? CHART_COLORS.dark : CHART_COLORS.light;
}

function createHomeViewModel() {
    let orderByYear = 'desc';
    let orderByMonth = 'desc';
    let orderByWeek = 'desc';

    let units = appSettings.getString('units', config.units.default).toLowerCase();
    let language = appSettings.getString('language', config.language.default);

    let weightsPage = 0;
    let weights = new observableArrayModule.ObservableArray([]);

    let weightStats = new observableArrayModule.ObservableArray([]);
    let chartData = new observableArrayModule.ObservableArray([]);

    const viewModel = observableModule.fromObject({
        myWeightList: weights,
        weightStats: weightStats,
        chartData: chartData,
        chartColors: chartColors(),
        walkingWeight: null,
        walkingUnitsWeight: config.units[units].weight,
        walkingDistance: null,
        walkingUnitsDistance: config.units[units].distance,
        walkingMinutes: null,
        walkingSeconds: null,
        weightTrackerListSize: appSettings.getNumber('weightTrackerListSize', config.weight.tracker.list.size),
        sortByYear: strings[language]['home']['year'] + ' \uf063',
        sortByMonth: strings[language]['home']['month'] + ' \uf063',
        sortByWeek: strings[language]['home']['week'] + ' \uf063',
        lang: strings[language]['home'],
        currentPage: 1,
    });

    viewModel.reload = function () {
        units = appSettings.getString('units', config.units.default).toLowerCase();
        language = appSettings.getString('language', config.language.default);

        this.lang = strings[language]['home'];
        this.chartColors = chartColors();

        this.sortByYear = strings[language]['home']['year'] + ' \uf063';
        this.sortByMonth = strings[language]['home']['month'] + ' \uf063';
        this.sortByWeek = strings[language]['home']['week'] + ' \uf063';

        this.walkingUnitsWeight = strings[language]['units'][units]['weight'];
        this.walkingUnitsDistance = strings[language]['units'][units]['distance'];

        this.weightTrackerListSize = appSettings.getNumber('weightTrackerListSize', config.weight.tracker.list.size);
    }

    viewModel.goPreviousPage = function () {
        if (weightsPage > 0) {
            weightsPage--;

            this.currentPage = weightsPage + 1;
        }
    }

    viewModel.goNextPage = function () {
        weightsPage++;

        this.currentPage = weightsPage + 1;
    }

    viewModel.getWeightList = function () {
        const that = this;

        weights = new observableArrayModule.ObservableArray([]);
        this.myWeightList = weights;

        database.open().then(function (db) {
            return db.selectArray('select * from weight order by date desc limit ?,?', [weightsPage * that.weightTrackerListSize, that.weightTrackerListSize]);
        }).then(function (result) {
            for (let i = 0; i < result.length; i++) {
                let weightMeasurement = result[i][1];
                let weightProgress = i < result.length - 1 ? result[i][1] - result[i + 1][1] : 0;
                let date = moment(result[i][2]).format('DD MMM YYYY');
                let time = moment(result[i][2]).format('HH:mm');

                if (units === 'imperial') {
                    weightMeasurement *= config.units.convert.toPounds;
                    weightProgress *= config.units.convert.toPounds;
                    date = moment(result[i][2]).format('MMM DD, YYYY');
                    time = moment(result[i][2]).format('h:mm A');
                }

                weights.push({
                    id: result[i][0],
                    weight: weightMeasurement.toFixed(1),
                    unitsWeight: config.units[units].shortWeight,
                    date: date,
                    isoDate: result[i][2],
                    time: time,
                    progress: weightProgress.toFixed(1)
                });
            }
        }).catch(database.alertError);
    };

    viewModel.getWeightStats = function () {
        weightStats = new observableArrayModule.ObservableArray([]);
        this.weightStats = weightStats;

        const query = "select strftime('%Y', date) as year, strftime('%m', date) as month, strftime('%W', date) as week, avg(weight) as averageWeight from weight group by year, week order by year " + orderByYear + ', month ' + orderByMonth + ', week ' + orderByWeek;

        database.open().then(function (db) {
            return db.selectArray(query);
        }).then(function (result) {
            const monthNames = strings[language]['monthNames'];

            for (let i = 0; i < result.length; i++) {
                let weightMeasurement = result[i][3];

                const year = result[i][0];
                const month = monthNames[result[i][1]];
                const week = result[i][2];

                if (units === 'imperial') {
                    weightMeasurement *= config.units.convert.toPounds;
                }

                weightStats.push({
                    year: year,
                    month: month,
                    week: week,
                    weight: weightMeasurement.toFixed(1)
                });
            }
        }).catch(database.alertError);
    };

    viewModel.getWeightChart = function () {
        const that = this;

        const query = "select strftime('%Y', date) as year, strftime('%m', date) as month, strftime('%W', date) as week, avg(weight) as averageWeight from weight group by year, week order by year DESC, month DESC, week DESC LIMIT 12";

        database.open().then(function (db) {
            return db.selectArray(query);
        }).then(function (result) {
            const points = [];

            for (let i = 0; i < result.length; i++) {
                let weightMeasurement = result[i][3];
                const week = result[i][2];

                if (units === 'imperial') {
                    weightMeasurement *= config.units.convert.toPounds;
                }

                points.push({
                    week: week,
                    weight: weightMeasurement,
                });
            }

            points.reverse();

            chartData = new observableArrayModule.ObservableArray(points);
            that.chartData = chartData;
        }).catch(database.alertError);
    };

    viewModel.deleteWeight = function (id) {
        return database.open().then(function (db) {
            return db.execute('delete from weight where id = ?', [id]);
        }).then(function () {
            Toast.makeText(strings[language]['home']['messages']['entryDeleted'], 'long').show();
        }).catch(database.alertError);
    };

    let autoFilledWeight = null;

    viewModel.getLastRecorderWeight = function () {
        const that = this;

        database.open().then(function (db) {
            return db.getArray('select * from weight order by date desc limit 1');
        }).then(function (row) {
            if (!row) {
                return;
            }

            const current = that.walkingWeight == null ? '' : String(that.walkingWeight).trim();
            if (current !== '' && current !== autoFilledWeight) {
                return;
            }

            autoFilledWeight = (units === 'imperial') ? (row[1] * config.units.convert.toPounds).toFixed(1) : row[1].toFixed(1);
            that.walkingWeight = autoFilledWeight;
        }).catch(database.alertError);
    };

    viewModel.sortStatsByYear = function () {
        switch (orderByYear) {
            case 'desc':
                orderByYear = 'asc';

                this.sortByYear = strings[language]['home']['year'] + ' \uf062';

                break;
            case 'asc':
                orderByYear = 'desc';

                this.sortByYear = strings[language]['home']['year'] + ' \uf063';

                break;
        }

        this.getWeightStats();
    };

    viewModel.sortStatsByMonth = function () {
        switch (orderByMonth) {
            case 'desc':
                orderByMonth = 'asc';

                this.sortByMonth = strings[language]['home']['month'] + ' \uf062';

                break;
            case 'asc':
                orderByMonth = 'desc';

                this.sortByMonth = strings[language]['home']['month'] + ' \uf063';

                break;
        }

        this.getWeightStats();
    };

    viewModel.sortStatsByWeek = function () {
        switch (orderByWeek) {
            case 'desc':
                orderByWeek = 'asc';

                this.sortByWeek = strings[language]['home']['week'] + ' \uf062';

                break;
            case 'asc':
                orderByWeek = 'desc';

                this.sortByWeek = strings[language]['home']['week'] + ' \uf063';

                break;
        }

        this.getWeightStats();
    };

    return viewModel;
}

exports.createHomeViewModel = createHomeViewModel;