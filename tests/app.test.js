
const assert = require('node:assert');
const test = require('node:test');
const addNumbers = require('../app');

test('adds two numbers correctly', () => {
    assert.strictEqual(addNumbers(2, 3), 5);
});

test('adds negative numbers correctly', () => {
    assert.strictEqual(addNumbers(-2, -3), -5);
});
