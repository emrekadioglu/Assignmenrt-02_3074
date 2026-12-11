const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate, money } = require('../pay');

for (const [hours, rate, percent, pay, overtime, total, tax] of [
  ['0','0','0',0,0,0,0],
  ['35','20','20',700,0,700,140],
  ['40','20','20',800,0,800,160],
  ['45','20','20',800,150,950,160],
  ['40.5','22,50','12.5',900,16.875,916.875,112.5],
  ['.5','10','100',5,0,5,5],
]) test(hours + ' hours at ' + rate, () => {
  assert.deepEqual(calculate(hours, rate, percent).result, {pay, overtime, total, tax});
});
for (const bad of ['', ' ', 'abc', '-1', '1.2.3', 'Infinity', '1e3', '.']) {
  test('reject ' + JSON.stringify(bad) + ' in each field', () => {
    for (let i = 0; i < 3; i++) {
      const inputs = ['45','20','20'];
      inputs[i] = bad;
      const response = calculate(...inputs);
      assert.ok(response.errors[i]);
      assert.equal(response.result, undefined);
    }
  });
}
test('tax upper limit', () => assert.ok(calculate('1','1','100.01').errors[2]));
test('round for display', () => assert.equal(money(16.875), '$16.88'));
