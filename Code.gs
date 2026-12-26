/**
 * LifeLearn waitlist / form -> Google Sheets
 *
 * Setup:
 * 1. Open the Google Sheet you want to store responses in.
 * 2. Extensions > Apps Script. Paste this file as Code.gs and save.
 * 3. Deploy > New deployment > type: Web app
 *      Execute as: Me
 *      Who has access: Anyone
 * 4. Copy the Web app URL (ends in /exec). Use it as SCRIPT_URL in index.html.
 */

const SHEET_NAME = "Responses";
const HEADERS = ["Timestamp", "Name", "Email", "Phone"];

/**
 * Returns the "Responses" sheet, creating it with bold headers if missing.
 */
function getResponsesSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange.setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

/**
 * Pulls name/email/phone from query params (GET) or form/JSON body (POST).
 */
function extractFields(e) {
  const params = (e && e.parameter) || {};
  let body = {};

  if (e && e.postData && e.postData.contents) {
    try {
      body = JSON.parse(e.postData.contents);
    } catch (err) {
      body = {};
    }
  }

  const pick = (key) => {
    const value = params[key] !== undefined ? params[key] : body[key];
    return value === undefined || value === null ? "" : String(value).trim();
  };

  return {
    name: pick("name"),
    email: pick("email"),
    phone: pick("phone")
  };
}

/**
 * Appends one row and returns a JSON response.
 */
function saveResponse(e) {
  try {
    const fields = extractFields(e);

    if (!fields.name || !fields.email || !fields.phone) {
      return jsonOutput({ success: false, error: "Missing name, email or phone" });
    }

    const sheet = getResponsesSheet();
    sheet.appendRow([new Date(), fields.name, fields.email, fields.phone]);

    return jsonOutput({ success: true });
  } catch (err) {
    return jsonOutput({ success: false, error: String(err) });
  }
}

function doGet(e) {
  return saveResponse(e);
}

function doPost(e) {
  return saveResponse(e);
}

function jsonOutput(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
