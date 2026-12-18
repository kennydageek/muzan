const test = require('node:test');
const assert = require('node:assert/strict');
const { defaults, labels } = require('../shortcuts');

test('all actions have distinct defaults using at most two keys', () => {
    const keys = Object.values(defaults);
    assert.equal(new Set(keys).size, keys.length);
    assert.deepEqual(Object.keys(defaults).sort(), Object.keys(labels).sort());
    for (const binding of Object.values(defaults)) assert.ok(binding.split('+').length <= 2);
    assert.equal(defaults.focusWindow, 'Alt+F');
});

test('movement avoids macOS Control+Arrow and preserves listening and scrolling', () => {
    assert.deepEqual([defaults.moveUp, defaults.moveLeft, defaults.moveRight, defaults.moveDown],
        ['Alt+Up', 'Alt+Left', 'Alt+Right', 'Alt+Down']);
    assert.equal(defaults.listen, 'Alt+L');
    assert.equal(defaults.scrollUp, 'Alt+K');
    assert.equal(defaults.scrollDown, 'Alt+J');
});
