// jest-environment-jsdom ships an outdated jsdom; this runs Jest with the project's own version
const { default: BaseEnvironment } = require('@jest/environment-jsdom-abstract');
const jsdom = require('jsdom');

module.exports = class JSDOMEnvironment extends BaseEnvironment {
  constructor(config, context) {
    super(config, context, jsdom);
  }
};
