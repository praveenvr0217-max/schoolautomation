const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

function getTestData(filePath, sheetName) {
  if (!filePath) {
    throw new Error('getTestData requires a file path: getTestData(filePath, sheetName)');
  }

  const tried = [];
  const resolvedInput = path.resolve(filePath);
  let resolved = resolvedInput;

  // if file doesn't exist, try common Excel extensions (.xlsx, .xls)
  if (!fs.existsSync(resolved)) {
    const p = path.parse(resolvedInput);
    const attempts = [];

    if (p.ext) {
      // swap extension
      const altExt = p.ext.toLowerCase() === '.xlsx' ? '.xls' : '.xlsx';
      attempts.push(resolvedInput, path.format({ ...p, base: undefined, ext: altExt }));
    } else {
      // try both when no ext provided
      attempts.push(resolvedInput + '.xlsx', resolvedInput + '.xls');
    }

    // resolve to absolute and pick the first that exists
    let found = null;
    for (const a of attempts) {
      const r = path.resolve(a);
      tried.push(r);
      if (fs.existsSync(r)) { found = r; break; }
    }
    if (!found) {
      // include the original resolved path in tried list for clearer error
      tried.unshift(resolvedInput);
      throw new Error(`Excel file not found. Tried: ${tried.join(', ')}`);
    }
    resolved = found;
  }

  try {
    const workbook = XLSX.readFile(resolved);
    const targetSheet = sheetName || workbook.SheetNames[0];
    if (!targetSheet) return [];
    const sheet = workbook.Sheets[targetSheet];
    if (!sheet) return [];
    return XLSX.utils.sheet_to_json(sheet);
  } catch (err) {
    throw new Error(`Failed to read Excel file "${resolved}": ${err.message}`);
  }
}

module.exports = { getTestData };