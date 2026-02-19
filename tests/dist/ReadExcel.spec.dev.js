"use strict";

var ExcelJs = require('exceljs');

var _require = require('@playwright/test'),
    test = _require.test,
    expect = _require.expect;

var fs = require('fs');

var path = require('path'); // Helper to wait for file to exist and be readable


function waitForFile(filePath) {
  var timeout,
      startTime,
      _args = arguments;
  return regeneratorRuntime.async(function waitForFile$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          timeout = _args.length > 1 && _args[1] !== undefined ? _args[1] : 10000;
          startTime = Date.now();

        case 2:
          if (!(Date.now() - startTime < timeout)) {
            _context.next = 11;
            break;
          }

          if (!fs.existsSync(filePath)) {
            _context.next = 7;
            break;
          }

          _context.next = 6;
          return regeneratorRuntime.awrap(new Promise(function (resolve) {
            return setTimeout(resolve, 500);
          }));

        case 6:
          return _context.abrupt("return", true);

        case 7:
          _context.next = 9;
          return regeneratorRuntime.awrap(new Promise(function (resolve) {
            return setTimeout(resolve, 100);
          }));

        case 9:
          _context.next = 2;
          break;

        case 11:
          throw new Error("File not found after ".concat(timeout, "ms: ").concat(filePath));

        case 12:
        case "end":
          return _context.stop();
      }
    }
  });
}

function writeExcelTest(searchText, replaceText, change, filePath) {
  var workbook, worksheet, output, cell;
  return regeneratorRuntime.async(function writeExcelTest$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.next = 2;
          return regeneratorRuntime.awrap(waitForFile(filePath));

        case 2:
          workbook = new ExcelJs.Workbook();
          _context2.next = 5;
          return regeneratorRuntime.awrap(workbook.xlsx.readFile(filePath));

        case 5:
          worksheet = workbook.getWorksheet('Sheet1');
          output = readExcel(worksheet, searchText); // not async

          cell = worksheet.getCell(output.row, output.column + change.colChange);
          cell.value = replaceText;
          _context2.next = 11;
          return regeneratorRuntime.awrap(workbook.xlsx.writeFile(filePath));

        case 11:
        case "end":
          return _context2.stop();
      }
    }
  });
} // This does no async work, so don't mark it async.


function readExcel(worksheet, searchText) {
  var output = {
    row: -1,
    column: -1
  };
  worksheet.eachRow(function (row, rowNumber) {
    row.eachCell(function (cell, colNumber) {
      if (cell.value === searchText) {
        output = {
          row: rowNumber,
          column: colNumber
        };
      }
    });
  });
  return output;
} //update Mango Price to 350. 
//writeExcelTest("Mango",350,{rowChange:0,colChange:2},"/Users/rahulshetty/downloads/excelTest.xlsx");


test('Upload download excel validation', function _callee(_ref) {
  var page, textSearch, updateValue, download, dl, filePath, desiredRow;
  return regeneratorRuntime.async(function _callee$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          page = _ref.page;
          textSearch = 'Mango';
          updateValue = '350';
          _context3.next = 5;
          return regeneratorRuntime.awrap(page["goto"]('https://rahulshettyacademy.com/upload-download-test/index.html'));

        case 5:
          download = page.waitForEvent('download');
          _context3.next = 8;
          return regeneratorRuntime.awrap(page.getByRole('button', {
            name: 'Download'
          }).click());

        case 8:
          _context3.next = 10;
          return regeneratorRuntime.awrap(download);

        case 10:
          dl = _context3.sent;
          _context3.next = 13;
          return regeneratorRuntime.awrap(dl.path());

        case 13:
          filePath = _context3.sent;
          _context3.next = 16;
          return regeneratorRuntime.awrap(writeExcelTest(textSearch, updateValue, {
            rowChange: 0,
            colChange: 2
          }, filePath));

        case 16:
          _context3.next = 18;
          return regeneratorRuntime.awrap(page.locator('#fileinput').setInputFiles(filePath));

        case 18:
          _context3.next = 20;
          return regeneratorRuntime.awrap(page.getByRole('row').filter({
            has: page.getByText(textSearch)
          }));

        case 20:
          desiredRow = _context3.sent;
          _context3.next = 23;
          return regeneratorRuntime.awrap(expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue));

        case 23:
        case "end":
          return _context3.stop();
      }
    }
  });
});