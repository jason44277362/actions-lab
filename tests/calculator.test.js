import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide } from '../src/calculator.js';

test('adds positive numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('adds negative numbers', () => {
  assert.equal(add(-2, 1), -1);
  assert.equal(add(-2, -3), -5);
});

test('subtracts positive numbers', () => {
  assert.equal(subtract(10, 4), 6);
});

test('subtracts negative numbers', () => {
  assert.equal(subtract(-3, 5), -8);
  assert.equal(subtract(-3, -5), 2);
});

test('multiplies numbers', () => {
  assert.equal(multiply(3, 4), 12);
  assert.equal(multiply(-3, 4), -12);
});

test('divides numbers', () => {
  assert.equal(divide(10, 4), 2.5);
  assert.equal(divide(-10, 4), -2.5);
});

test('throws when dividing by zero', () => {
  assert.throws(() => divide(1, 0), /Cannot divide by zero/);
});
