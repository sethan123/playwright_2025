"use strict";

var _require = require('@playwright/test'),
    test = _require.test,
    expect = _require.expect;

test('@QW Security test request intercept', function _callee(_ref) {
  var page;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          page = _ref.page;
          _context.next = 3;
          return regeneratorRuntime.awrap(page["goto"]("https://rahulshettyacademy.com/client"));

        case 3:
          _context.next = 5;
          return regeneratorRuntime.awrap(page.locator("#userEmail").fill("sethan15@hotmail.com"));

        case 5:
          _context.next = 7;
          return regeneratorRuntime.awrap(page.locator("#userPassword").fill("Chennai@143"));

        case 7:
          _context.next = 9;
          return regeneratorRuntime.awrap(page.locator("[value='Login']").click());

        case 9:
          _context.next = 11;
          return regeneratorRuntime.awrap(page.waitForLoadState('networkidle'));

        case 11:
          _context.next = 13;
          return regeneratorRuntime.awrap(page.locator(".card-body b").first().waitFor());

        case 13:
          _context.next = 15;
          return regeneratorRuntime.awrap(page.locator("button[routerlink*='myorders']").click());

        case 15:
          _context.next = 17;
          return regeneratorRuntime.awrap(page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", function (route) {
            return route["continue"]({
              url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6'
            });
          }));

        case 17:
          _context.next = 19;
          return regeneratorRuntime.awrap(page.locator("button:has-text('View')").first().click());

        case 19:
          _context.next = 21;
          return regeneratorRuntime.awrap(expect(page.locator("p").last()).toHaveText("You are not authorize to view this order"));

        case 21:
        case "end":
          return _context.stop();
      }
    }
  });
});