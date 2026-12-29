'use strict';

const rule = require('../../../lib/rules/asserts-limit');
const { RuleTester } = require('eslint');

const ruleTester = new RuleTester({ env: { es6: true } });

ruleTester.run('asserts-limit', rule, {
  valid: [
    {
      code: `it('1234', function () {
        Sinon.assert.calledOn(sp, {});
      })`,
    },
    {
      code: `it('1234', function () {
        Sinon['assert'].calledOn(sp, {});
      })`,
    },
  ],
  invalid: [
    {
      code: `it('1234', function () {
      })`,
      errors: [{ message: 'Test without assertions is not allowed.' }],
    },
  ],
});
