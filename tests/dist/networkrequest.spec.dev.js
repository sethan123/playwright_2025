"use strict";

var _require = require('@playwright/test'),
    test = _require.test,
    expect = _require.expect,
    request = _require.request;

var _require2 = require('./APiUtils'),
    APiUtils = _require2.APiUtils;

var loginPayLoad = {
  userEmail: "sethan15@hotmail.com",
  userPassword: "Chennai@143"
};
var orderPayLoad = {
  orders: [{
    country: "Cuba",
    productOrderedId: "69738a8ac9416467ab2a83b"
  }]
};
var fakePayLoadOrders = {
  data: [],
  message: "No Orders"
};
var response;
test.beforeAll(function _callee() {
  var apiContext, apiUtils;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return regeneratorRuntime.awrap(request.newContext());

        case 2:
          apiContext = _context.sent;
          apiUtils = new APiUtils(apiContext, loginPayLoad);
          _context.next = 6;
          return regeneratorRuntime.awrap(apiUtils.createOrder(orderPayLoad));

        case 6:
          response = _context.sent;

        case 7:
        case "end":
          return _context.stop();
      }
    }
  });
}); //create order is success

test('@SP Place the order', function _callee3(_ref) {
  var page;
  return regeneratorRuntime.async(function _callee3$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          page = _ref.page;
          page.addInitScript(function (value) {
            window.localStorage.setItem('token', value);
          }, response.token);
          _context3.next = 4;
          return regeneratorRuntime.awrap(page["goto"]("https://rahulshettyacademy.com/client"));

        case 4:
          _context3.next = 6;
          return regeneratorRuntime.awrap(page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", function _callee2(route) {
            var response, body;
            return regeneratorRuntime.async(function _callee2$(_context2) {
              while (1) {
                switch (_context2.prev = _context2.next) {
                  case 0:
                    _context2.next = 2;
                    return regeneratorRuntime.awrap(page.request.fetch(route.request()));

                  case 2:
                    response = _context2.sent;
                    body = JSON.stringify(fakePayLoadOrders);
                    route.fulfill({
                      response: response,
                      body: body
                    }); //intercepting response -APi response-> { playwright fakeresponse}->browser->render data on front end

                  case 5:
                  case "end":
                    return _context2.stop();
                }
              }
            });
          }));

        case 6:
          _context3.next = 8;
          return regeneratorRuntime.awrap(page.locator("button[routerlink*='myorders']").click());

        case 8:
          _context3.next = 10;
          return regeneratorRuntime.awrap(page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"));

        case 10:
          _context3.t0 = console;
          _context3.next = 13;
          return regeneratorRuntime.awrap(page.locator(".mt-4").textContent());

        case 13:
          _context3.t1 = _context3.sent;

          _context3.t0.log.call(_context3.t0, _context3.t1);

        case 15:
        case "end":
          return _context3.stop();
      }
    }
  });
});