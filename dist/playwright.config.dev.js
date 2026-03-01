"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _test = require("@playwright/test");

var _console = require("console");

// @ts-check
var config = {
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  reporter: [['html'], ['playwright-allure']],
  projects: [{
    use: {
      browserName: 'chromium',
      headless: false,
      screenshot: 'on',
      trace: 'on'
    }
  }]
};
var _default = config;
exports["default"] = _default;