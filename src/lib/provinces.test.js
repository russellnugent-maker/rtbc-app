import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatTimeInput, parseTime } from './provinces.js'

test('digits get colons from the right as the runner types', () => {
  const steps = ['1', '15', '152', '1520', '15207'].map(formatTimeInput)
  assert.deepEqual(steps, ['1', '15', '1:52', '15:20', '1:52:07'])
  assert.equal(formatTimeInput('103045'), '10:30:45')
  assert.equal(formatTimeInput('1:52:07'), '1:52:07')   // typed or pasted with colons
  assert.equal(formatTimeInput('1.52.07'), '1:52:07')
  assert.equal(formatTimeInput('015207'), '1:52:07')
  assert.equal(formatTimeInput('1234567'), '12:34:56') // capped at 6 digits
  assert.equal(formatTimeInput('1:5207'), '1:52:07')    // backspace/edit mid-way
})

test('parseTime', () => {
  assert.equal(parseTime('1:52:07'), 6727)
  assert.equal(parseTime('59:30'), 3570)
  assert.equal(parseTime('1:60:00'), null)
  assert.equal(parseTime('1:05'), 65)
  assert.equal(parseTime(''), null)
  assert.equal(parseTime('0:00:00'), null)
})
