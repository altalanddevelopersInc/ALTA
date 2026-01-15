// --- Setup ---
function initialSetup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheets = {
    [SHEET_ITEMS]: ['id', 'name', 'categoryId', 'unit', 'price'],
    [SHEET_CATEGORIES]: ['id', 'name'],
    [SHEET_WAREHOUSES]: ['id', 'name', 'location'],
    [SHEET_USERS]: ['id', 'email', 'role', 'notifications'],
    [SHEET_STOCK]: ['id', 'itemId', 'warehouseId', 'quantity', 'type', 'date', 'user'],
    [SHEET_FILES]: ['id', 'itemId', 'fileId', 'fileName', 'fileUrl'],
    [SHEET_SETTINGS]: ['key', 'value'],
    [SHEET_CURRENT_STOCK]: ['itemId', 'warehouseId', 'quantity']
  };

  for (const sheetName in sheets) {
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }
    const headers = sheets[sheetName];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }

  // Add default admin and default category
  const usersSheet = ss.getSheetByName(SHEET_USERS);
  if (usersSheet.getLastRow() < 2) {
    usersSheet.appendRow([1, 'efrencguintojr@gmail.com', 'Admin', true]);
  }

  const categoriesSheet = ss.getSheetByName(SHEET_CATEGORIES);
  if (categoriesSheet.getLastRow() < 2) {
    categoriesSheet.appendRow([1, 'Default']);
  }
}

function doGet(e) {
  return HtmlService.createTemplateFromFile('Index').evaluate()
      .setTitle('ALTALAND DEVELOPERS INC - MATERIALS TRACKING AND MONITORING')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// --- Google Sheet Configuration ---
// IMPORTANT: Replace this with your Google Sheet ID.
// You can get this from the URL of your Google Sheet.
// For example, in the URL https://docs.google.com/spreadsheets/d/12345abcdef/edit, the ID is "12345abcdef".
const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID";

if (SPREADSHEET_ID === "YOUR_SPREADSHEET_ID") {
  throw new Error("Please replace 'YOUR_SPREADSHEET_ID' in Code.gs with your actual Google Sheet ID.");
}

const SHEET_ITEMS = "Items";
const SHEET_CATEGORIES = "Categories";
const SHEET_WAREHOUSES = "Warehouses";
const SHEET_USERS = "Users";
const SHEET_STOCK = "Stock";
const SHEET_TRANSFERS = "Transfers";
const SHEET_FILES = "Files";
const SHEET_SETTINGS = "Settings";
const SHEET_CURRENT_STOCK = "Current Stock";

const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

// --- Helper Functions ---

/**
 * Gets all data from a specified sheet and returns it as an array of objects.
 * @param {string} sheetName The name of the sheet to get data from.
 * @returns {Array<Object>} An array of objects representing the sheet data.
 */
function getSheetData(sheetName) {
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    return [];
  }
  const data = sheet.getDataRange().getValues();
  const headers = data.shift();
  return data.map(row => {
    const obj = {};
    headers.forEach((header, i) => {
      obj[header] = row[i];
    });
    return obj;
  });
}

/**
 * Writes an array of objects to a specified sheet.
 * @param {string} sheetName The name of the sheet to write data to.
 * @param {Array<Object>} data The data to write to the sheet.
 */
function writeSheetData(sheetName, data) {
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    return;
  }
  if (data.length === 0) {
    sheet.clearContents();
    return;
  }
  const headers = Object.keys(data[0]);
  const values = [headers, ...data.map(obj => headers.map(header => obj[header]))];
  sheet.getDataRange().clearContents();
  sheet.getRange(1, 1, values.length, headers.length).setValues(values);
}

function appendToSheet(sheetName, row) {
  const sheet = ss.getSheetByName(sheetName);
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const values = headers.map(header => row[header] || '');
  sheet.appendRow(values);
}

function updateRowInSheet(sheetName, id, row) {
  const sheet = ss.getSheetByName(sheetName);
  const data = sheet.getDataRange().getValues();
  const headers = data.shift();
  const idIndex = headers.indexOf('id');
  const rowIndex = data.findIndex(rowData => rowData[idIndex] == id);

  if (rowIndex !== -1) {
    const values = headers.map(header => row[header] || '');
    sheet.getRange(rowIndex + 2, 1, 1, values.length).setValues([values]);
  }
}

// --- API Functions ---
function getNextId(sheetName) {
    const sheet = ss.getSheetByName(sheetName);
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) {
        return 1;
    }
    const lastId = sheet.getRange(lastRow, 1).getValue();
    return Number(lastId) + 1;
}

// --- Current Stock ---
function updateCurrentStock(itemId, warehouseId, quantityChange) {
  const currentStockSheet = ss.getSheetByName(SHEET_CURRENT_STOCK);
  const data = currentStockSheet.getDataRange().getValues();
  const headers = data.shift();
  const itemIdIndex = headers.indexOf('itemId');
  const warehouseIdIndex = headers.indexOf('warehouseId');
  const quantityIndex = headers.indexOf('quantity');

  const rowIndex = data.findIndex(r => r[itemIdIndex] == itemId && r[warehouseIdIndex] == warehouseId);

  if (rowIndex !== -1) {
    const currentQuantity = Number(data[rowIndex][quantityIndex]);
    const newQuantity = currentQuantity + Number(quantityChange);
    currentStockSheet.getRange(rowIndex + 2, quantityIndex + 1).setValue(newQuantity);
  } else {
    appendToSheet(SHEET_CURRENT_STOCK, {
      itemId: itemId,
      warehouseId: warehouseId,
      quantity: quantityChange
    });
  }
}

function getCurrentStockData() {
    return getSheetData(SHEET_CURRENT_STOCK);
}

// Categories
function getCategories() {
  return getSheetData(SHEET_CATEGORIES);
}

function addCategory(category) {
  if (hasFullAccess()) {
    category.id = getNextId(SHEET_CATEGORIES);
    appendToSheet(SHEET_CATEGORIES, category);
    return category;
  }
  return null;
}

function updateCategory(category) {
  if (hasFullAccess()) {
    updateRowInSheet(SHEET_CATEGORIES, category.id, category);
    return category;
  }
  return null;
}

function deleteCategory(categoryId) {
  if (hasFullAccess()) {
    let categories = getSheetData(SHEET_CATEGORIES);
    categories = categories.filter(c => c.id != categoryId);
    writeSheetData(SHEET_CATEGORIES, categories);
    return { success: true };
  }
  return { success: false };
}

// Warehouses
function getWarehouses() {
  return getSheetData(SHEET_WAREHOUSES);
}

function addWarehouse(warehouse) {
  if (hasFullAccess()) {
    warehouse.id = getNextId(SHEET_WAREHOUSES);
    appendToSheet(SHEET_WAREHOUSES, warehouse);
    return warehouse;
  }
  return null;
}

function updateWarehouse(warehouse) {
  if (hasFullAccess()) {
    updateRowInSheet(SHEET_WAREHOUSES, warehouse.id, warehouse);
    return warehouse;
  }
  return null;
}

function deleteWarehouse(warehouseId) {
  if (hasFullAccess()) {
    let warehouses = getSheetData(SHEET_WAREHOUSES);
    warehouses = warehouses.filter(w => w.id != warehouseId);
    writeSheetData(SHEET_WAREHOUSES, warehouses);
    return { success: true };
  }
  return { success: false };
}

// Items
function getItems() {
  return getSheetData(SHEET_ITEMS);
}

function addItem(item) {
  if (hasFullAccess()) {
    item.id = getNextId(SHEET_ITEMS);
    appendToSheet(SHEET_ITEMS, item);
    return item;
  }
  return null;
}

function updateItem(item) {
  if (hasFullAccess()) {
    updateRowInSheet(SHEET_ITEMS, item.id, item);
    return item;
  }
  return null;
}

function deleteItem(itemId) {
  if (hasFullAccess()) {
    let items = getSheetData(SHEET_ITEMS);
    items = items.filter(i => i.id != itemId);
    writeSheetData(SHEET_ITEMS, items);
    return { success: true };
  }
  return { success: false };
}

// Stock
function getStock() {
  return getSheetData(SHEET_STOCK);
}

function addStock(stock) {
  stock.id = getNextId(SHEET_STOCK);
  stock.date = new Date();
  stock.user = Session.getActiveUser().getEmail();
  appendToSheet(SHEET_STOCK, stock);

  const quantityChange = stock.type === 'IN' ? stock.quantity : -stock.quantity;
  updateCurrentStock(stock.itemId, stock.warehouseId, quantityChange);

  checkStockLevelAndNotify(stock.itemId, stock.warehouseId);

  return stock;
}

function updateStock(stock) {
  const oldStock = getSheetData(SHEET_STOCK).find(s => s.id == stock.id);
  const oldQuantity = oldStock.type === 'IN' ? oldStock.quantity : -oldStock.quantity;

  updateRowInSheet(SHEET_STOCK, stock.id, stock);

  const newQuantity = stock.type === 'IN' ? stock.quantity : -stock.quantity;
  const quantityChange = newQuantity - oldQuantity;

  updateCurrentStock(stock.itemId, stock.warehouseId, quantityChange);

  return stock;
}

// --- User Management ---
function getCurrentUser() {
  const email = Session.getActiveUser().getEmail();
  const users = getSheetData(SHEET_USERS);
  const user = users.find(u => u.email === email);
  if (user) {
    return user;
  } else if (email === 'efrencguintojr@gmail.com') { // Default admin
    return {
      email: 'efrencguintojr@gmail.com',
      role: 'Admin'
    };
  }
  return null;
}

function hasFullAccess() {
  const currentUser = getCurrentUser();
  return currentUser && ['Admin', 'Manager'].includes(currentUser.role);
}

function getUsers() {
  if (hasFullAccess()) {
    return getSheetData(SHEET_USERS);
  }
  return [];
}

function addUser(user) {
  if (hasFullAccess()) {
    user.id = getNextId(SHEET_USERS);
    appendToSheet(SHEET_USERS, user);
    return user;
  }
  return null;
}

function updateUser(user) {
  if (hasFullAccess()) {
    updateRowInSheet(SHEET_USERS, user.id, user);
    return user;
  }
  return null;
}

function deleteUser(userId) {
  if (hasFullAccess()) {
    let users = getSheetData(SHEET_USERS);
    users = users.filter(u => u.id != userId);
    writeSheetData(SHEET_USERS, users);
    return { success: true };
  }
  return { success: false };
}

// --- Settings ---
function getSettings() {
  const settings = getSheetData(SHEET_SETTINGS);
  const settingsObj = {};
  settings.forEach(setting => {
    settingsObj[setting.key] = setting.value;
  });
  return settingsObj;
}

function updateSettings(settings) {
  if (hasFullAccess()) {
    const settingsData = Object.entries(settings).map(([key, value]) => ({ key, value }));
    writeSheetData(SHEET_SETTINGS, settingsData);
    return { success: true };
  }
  return { success: false };
}

// --- Dashboard ---
function getDashboardData() {
  const stockData = getSheetData(SHEET_STOCK);
  const items = getSheetData(SHEET_ITEMS);
  const warehouses = getSheetData(SHEET_WAREHOUSES);
  const currentStock = getCurrentStockData();

  // Calculate total stock value
  let totalValue = 0;
  currentStock.forEach(s => {
    const item = items.find(i => i.id == s.itemId);
    if (item && item.price) {
      totalValue += s.quantity * item.price;
    }
  });

  // Low stock items
  const lowStockThreshold = getSettings().lowStockThreshold || 10;
  const lowStockItems = currentStock.filter(s => s.quantity < lowStockThreshold)
    .map(s => {
      const item = items.find(i => i.id == s.itemId);
      return {
        name: item ? item.name : 'Unknown',
        quantity: s.quantity
      };
    });

  // Recent activity
  const recentActivity = stockData.slice(-5).reverse().map(s => {
    const item = items.find(i => i.id == s.itemId);
    return {
      type: s.type,
      quantity: s.quantity,
      itemName: item ? item.name : 'Unknown'
    };
  });

  // Stock distribution
  const stockDistribution = {};
  warehouses.forEach(w => stockDistribution[w.name] = 0);
  currentStock.forEach(s => {
    const warehouse = warehouses.find(w => w.id == s.warehouseId);
    if (warehouse) {
      stockDistribution[warehouse.name] += s.quantity;
    }
  });

  return {
    totalStockValue: totalValue,
    lowStockItems: lowStockItems,
    recentActivity: recentActivity,
    stockDistribution: stockDistribution
  };
}

// --- Reports ---
function getReportData(filters) {
  const { selectedItemId, selectedWarehouseId, startDate, endDate } = filters;
  const stockData = getSheetData(SHEET_STOCK);
  const items = getSheetData(SHEET_ITEMS);
  const warehouses = getSheetData(SHEET_WAREHOUSES);

  const filteredStock = stockData.filter(s => {
    const stockDate = new Date(s.date);
    const itemMatch = !selectedItemId || s.itemId == selectedItemId;
    const warehouseMatch = !selectedWarehouseId || s.warehouseId == selectedWarehouseId;
    const dateMatch = (!startDate || stockDate >= new Date(startDate)) && (!endDate || stockDate <= new Date(endDate));
    return itemMatch && warehouseMatch && dateMatch;
  });

  const reportData = {};

  // Calculate opening stock
  stockData.forEach(s => {
    const stockDate = new Date(s.date);
    if (stockDate < new Date(startDate)) {
      const key = `${s.itemId}-${s.warehouseId}`;
      if (!reportData[key]) {
        reportData[key] = {
          item: items.find(i => i.id == s.itemId) || {},
          warehouse: warehouses.find(w => w.id == s.warehouseId) || {},
          opening: 0,
          in: 0,
          out: 0,
          closing: 0
        };
      }
      if (s.type === 'IN') {
        reportData[key].opening += s.quantity;
      } else {
        reportData[key].opening -= s.quantity;
      }
    }
  });

  // Group by item and warehouse for the selected period
  filteredStock.forEach(s => {
    const key = `${s.itemId}-${s.warehouseId}`;
    if (!reportData[key]) {
      reportData[key] = {
        item: items.find(i => i.id == s.itemId) || {},
        warehouse: warehouses.find(w => w.id == s.warehouseId) || {},
        opening: 0,
        in: 0,
        out: 0,
        closing: 0
      };
    }

    if (s.type === 'IN') {
      reportData[key].in += s.quantity;
    } else {
      reportData[key].out += s.quantity;
    }
  });

  Object.values(reportData).forEach(d => d.closing = d.opening + d.in - d.out);

  return Object.values(reportData);
}

// --- File Management ---
function uploadFile(file, itemId) {
  // IMPORTANT: Replace this with your Google Drive Folder ID.
  // You can get this from the URL of the folder in Google Drive.
  // For example, in the URL https://drive.google.com/drive/folders/12345abcdef, the ID is "12345abcdef".
  const folderId = "YOUR_GOOGLE_DRIVE_FOLDER_ID";

  if (folderId === "YOUR_GOOGLE_DRIVE_FOLDER_ID") {
    throw new Error("Please replace 'YOUR_GOOGLE_DRIVE_FOLDER_ID' in Code.gs with your actual Google Drive Folder ID.");
  }

  const folder = DriveApp.getFolderById(folderId);
  const newFile = folder.createFile(file);

  const fileData = {
    id: getNextId(SHEET_FILES),
    itemId: itemId,
    fileId: newFile.getId(),
    fileName: newFile.getName(),
    fileUrl: newFile.getUrl(),
  };
  appendToSheet(SHEET_FILES, fileData);

  return {
    fileId: newFile.getId(),
    fileName: newFile.getName(),
    fileUrl: newFile.getUrl(),
  };
}

function deleteFile(fileId) {
  let files = getSheetData(SHEET_FILES);
  const file = files.find(f => f.fileId == fileId);

  if (file) {
    DriveApp.getFileById(file.fileId).setTrashed(true);
    files = files.filter(f => f.fileId != fileId);
    writeSheetData(SHEET_FILES, files);
    return { success: true };
  }

  return { success: false };
}

function getItemFiles(itemId) {
  const files = getSheetData(SHEET_FILES);
  return files.filter(f => f.itemId == itemId);
}

function addItemAndFile(item, fileData) {
  const newItem = addItem(item);
  const blob = Utilities.newBlob(Utilities.base64Decode(fileData.content), fileData.mimeType, fileData.fileName);
  uploadFile(blob, newItem.id);
  return newItem;
}

function updateItemAndFile(item, fileData) {
  const updatedItem = updateItem(item);
  const blob = Utilities.newBlob(Utilities.base64Decode(fileData.content), fileData.mimeType, fileData.fileName);
  uploadFile(blob, updatedItem.id);
  return updatedItem;
}

// --- Transfers ---
function getTransfers() {
  return getSheetData(SHEET_TRANSFERS);
}

function addTransfer(transfer) {
  transfer.id = getNextId(SHEET_TRANSFERS);
  transfer.date = new Date();
  transfer.user = Session.getActiveUser().getEmail();
  appendToSheet(SHEET_TRANSFERS, transfer);

  // Add stock out for fromWarehouse
  addStock({
    itemId: transfer.itemId,
    warehouseId: transfer.fromWarehouseId,
    quantity: transfer.quantity,
    type: 'OUT',
  });

  // Add stock in for toWarehouse
  addStock({
    itemId: transfer.itemId,
    warehouseId: transfer.toWarehouseId,
    quantity: transfer.quantity,
    type: 'IN',
  });

  // Send notification
  const items = getSheetData(SHEET_ITEMS);
  const item = items.find(i => i.id == transfer.itemId);
  const warehouses = getSheetData(SHEET_WAREHOUSES);
  const fromWarehouse = warehouses.find(w => w.id == transfer.fromWarehouseId);
  const toWarehouse = warehouses.find(w => w.id == transfer.toWarehouseId);

  const usersToNotify = getSheetData(SHEET_USERS).filter(u => u.notifications === true);
  usersToNotify.forEach(user => {
    const subject = `Stock Transfer Confirmation: ${item.name}`;
    const body = `This is a confirmation that ${transfer.quantity} unit(s) of "${item.name}" have been transferred from "${fromWarehouse.name}" to "${toWarehouse.name}".`;
    sendEmail(user.email, subject, body);
  });

  return transfer;
}

// --- Email Notifications ---
function sendEmail(to, subject, htmlBody) {
  // IMPORTANT: Replace this with your Resend API key.
  // You can get a free API key from https://resend.com.
  const RESEND_API_KEY = "YOUR_RESEND_API_KEY";

  if (RESEND_API_KEY === "YOUR_RESEND_API_KEY") {
    Logger.log("Email notifications are disabled. Please add your Resend API key to Code.gs.");
    return;
  }

  const settings = getSettings();
  const fromEmail = settings.fromEmail || 'onboarding@resend.dev';

  const url = "https://api.resend.com/emails";

  const options = {
    method: "post",
    headers: {
      "Authorization": "Bearer " + RESEND_API_KEY,
      "Content-Type": "application/json",
    },
    payload: JSON.stringify({
      from: fromEmail,
      to: to,
      subject: subject,
      html: htmlBody,
    }),
  };

  UrlFetchApp.fetch(url, options);
}

function checkStockLevelAndNotify(itemId, warehouseId) {
  const currentStockData = getCurrentStockData();
  const itemStock = currentStockData.find(s => s.itemId == itemId && s.warehouseId == warehouseId);

  if (itemStock) {
    const items = getSheetData(SHEET_ITEMS);
    const item = items.find(i => i.id == itemId);
    const settings = getSettings();
    const lowStockThreshold = settings.lowStockThreshold || 10;

    if (item && itemStock.quantity < lowStockThreshold) {
      const usersToNotify = getSheetData(SHEET_USERS).filter(u => u.notifications === true);
      usersToNotify.forEach(user => {
        const subject = `Low Stock Alert: ${item.name}`;
        const body = `The stock for item "${item.name}" is low (${itemStock.quantity}). Please restock soon.`;
        sendEmail(user.email, subject, body);
      });
    }
  }
}