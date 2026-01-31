"use strict";

var _require = require("@playwright/test"),
    test = _require.test,
    expect = _require.expect;

test("Calendar validations", function _callee(_ref) {
  var page, monthNumber, date, year, expectedList, inputs, i, value;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          page = _ref.page;
          monthNumber = "6";
          date = "15";
          year = "2027";
          expectedList = [monthNumber, date, year];
          _context.next = 7;
          return regeneratorRuntime.awrap(page["goto"]("https://rahulshettyacademy.com/seleniumPractise/#/offers"));

        case 7:
          _context.next = 9;
          return regeneratorRuntime.awrap(page.locator(".react-date-picker__inputGroup").click());

        case 9:
          _context.next = 11;
          return regeneratorRuntime.awrap(page.locator(".react-calendar__navigation__label").click());

        case 11:
          _context.next = 13;
          return regeneratorRuntime.awrap(page.locator(".react-calendar__navigation__label").click());

        case 13:
          _context.next = 15;
          return regeneratorRuntime.awrap(page.getByText(year).click());

        case 15:
          _context.next = 17;
          return regeneratorRuntime.awrap(page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber) - 1).click());

        case 17:
          _context.next = 19;
          return regeneratorRuntime.awrap(page.locator("//abbr[text()='" + date + "']").click());

        case 19:
          inputs = page.locator('.react-date-picker__inputGroup__input');
          i = 0;

        case 21:
          if (!(i < expectedList.length)) {
            _context.next = 29;
            break;
          }

          _context.next = 24;
          return regeneratorRuntime.awrap(inputs.nth(i).inputValue());

        case 24:
          value = _context.sent;
          expect(value).toEqual(expectedList[i]);

        case 26:
          i++;
          _context.next = 21;
          break;

        case 29:
        case "end":
          return _context.stop();
      }
    }
  });
});