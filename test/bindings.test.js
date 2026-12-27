'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const VIEWS = path.join(__dirname, '..', 'app', 'views');

function xmlFiles(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            return xmlFiles(full);
        }

        return entry.name.endsWith('.xml') ? [full] : [];
    });
}

function collisions(xml) {
    const pageXml = xml.replace(/<(\w+)\.itemTemplate>[\s\S]*?<\/\1\.itemTemplate>/g, '');

    const topLevel = new Set();
    const pathParts = new Set();

    for (const match of pageXml.matchAll(/\{\{([^}]*)\}\}/g)) {
        const expression = match[1].replace(/'[^']*'|"[^"]*"/g, '');

        for (const name of expression.matchAll(/[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g)) {
            const [first, ...rest] = name[0].split('.');

            topLevel.add(first);
            rest.forEach((part) => pathParts.add(part));
        }
    }

    return [...topLevel].filter((name) => pathParts.has(name));
}

test('no binding property shares its name with a part of a path binding', () => {
    const files = xmlFiles(VIEWS);
    assert.ok(files.length > 0);

    for (const file of files) {
        const found = collisions(fs.readFileSync(file, 'utf8'));

        assert.deepEqual(found, [], path.relative(VIEWS, file) + ' binds ' + found.join(', ') + ' both as a property and as part of a path');
    }
});

test('the check finds the pattern that froze the Track screen', () => {
    assert.deepEqual(collisions('<Label text="{{ lang.totalTime }}" /><Label text="{{ totalTime }}" />'), ['totalTime']);
    assert.deepEqual(collisions('<Label text="{{ lang.totalTime }}" /><Label text="{{ timeText }}" />'), []);
    assert.deepEqual(collisions("<Label visibility=\"{{ x ? 'lang.x' : 'collapse' }}\" />"), []);
});
