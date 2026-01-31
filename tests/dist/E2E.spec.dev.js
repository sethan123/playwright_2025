"use strict";

var _require = require('@playwright/test'),
    test = _require.test,
    expect = _require.expect;

test('@Webst Client App login', function _callee(_ref) {
  var page, email, productName, products;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          page = _ref.page;
          //js file- Login js, DashboardPage
          email = "sethan15@hotmail.com";
          productName = 'ZARA COAT 3';
          products = page.locator(".card-body");
          _context.next = 6;
          return regeneratorRuntime.awrap(page["goto"]("https://rahulshettyacademy.com/client"));

        case 6:
          _context.next = 8;
          return regeneratorRuntime.awrap(page.getByPlaceholder("email@example.com").fill(email));

        case 8:
          _context.next = 10;
          return regeneratorRuntime.awrap(page.getByPlaceholder("enter your passsword").fill("Chennai@143"));

        case 10:
          _context.next = 12;
          return regeneratorRuntime.awrap(page.getByRole('button', {
            name: "Login"
          }).click());

        case 12:
          _context.next = 14;
          return regeneratorRuntime.awrap(page.waitForLoadState('networkidle'));

        case 14:
          _context.next = 16;
          return regeneratorRuntime.awrap(page.locator(".card-body b").first().waitFor());

        case 16:
          _context.next = 18;
          return regeneratorRuntime.awrap(page.locator(".card-body").filter({
            hasText: "ZARA COAT 3"
          }).getByRole("button", {
            name: "Add to Cart"
          }).click());

        case 18:
          _context.next = 20;
          return regeneratorRuntime.awrap(page.getByRole("listitem").getByRole('button', {
            name: "Cart"
          }).click());

        case 20:
          _context.next = 22;
          return regeneratorRuntime.awrap(page.locator("div li").first().waitFor());

        case 22:
          _context.next = 24;
          return regeneratorRuntime.awrap(expect(page.getByText("ZARA COAT 3")).toBeVisible());

        case 24:
          _context.next = 26;
          return regeneratorRuntime.awrap(page.getByRole("button", {
            name: "Checkout"
          }).click());

        case 26:
          _context.next = 28;
          return regeneratorRuntime.awrap(page.getByPlaceholder("Select Country").pressSequentially("ind"));

        case 28:
          _context.next = 30;
          return regeneratorRuntime.awrap(page.getByRole("button", {
            name: "India"
          }).nth(1).click());

        case 30:
          _context.next = 32;
          return regeneratorRuntime.awrap(page.getByText("PLACE ORDER").click());

        case 32:
          _context.next = 34;
          return regeneratorRuntime.awrap(expect(page.getByText("Thankyou for the order.")).toBeVisible());

        case 34:
        case "end":
          return _context.stop();
      }
    }
  });
});