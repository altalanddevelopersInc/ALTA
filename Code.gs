/**
 * ALTALAND DEVELOPERS INC - Inventory Management System
 * Enhanced Code.gs with Projects Management & Admin Field Controls
 * Version 3.0 - Modern Maroon Design
 */

const CONFIG = {
  COMPANY_NAME: "ALTALAND DEVELOPERS INC",
  COMPANY_LOGO_URL: "https://i.imgur.com/8QqZQ8L.png",
  ADMIN_EMAIL: "efrencguintojr@gmail.com",
  DEFAULT_ADMIN_PASSWORD: "admin123",
  BACKUP_FOLDER_ID: "1Ds6HKjvAkvgK4mOMh4BNSUv0CcPhVmVJ",
  DEFAULT_CURRENCY: "₱",
  SHEETS: {
    USERS: "Users",
    ITEMS: "Items",
    WAREHOUSES: "Warehouses",
    CATEGORIES: "Categories",
    STOCK_MOVEMENTS: "StockMovements",
    ACTIVITY_LOGS: "ActivityLogs",
    SETTINGS: "Settings",
    TRANSFERS: "Transfers",
    ISSUANCES: "Issuances",
    PROJECTS: "Projects",
    FIELDS: "Fields"
  }
};

// --- CORE FUNCTIONS ---

function doGet(e) {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle(CONFIG.COMPANY_NAME + " - Inventory Management System")
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('IMS Admin')
    .addItem('Initial Setup', 'initialSetup')
    .addItem('Perform Backup', 'performDailyBackup')
    .addToUi();
}

// --- INITIAL SETUP ---

function initialSetup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. Users Sheet
  let usersSheet = ss.getSheetByName(CONFIG.SHEETS.USERS);
  if (!usersSheet) {
    usersSheet = ss.insertSheet(CONFIG.SHEETS.USERS);
    usersSheet.appendRow(["Email", "Password", "Name", "Role", "Phone", "CreatedAt", "Status"]);
    usersSheet.getRange(1, 1, 1, 7).setFontWeight("bold").setBackground("#800000").setFontColor("white");
    usersSheet.appendRow([CONFIG.ADMIN_EMAIL, CONFIG.DEFAULT_ADMIN_PASSWORD, "Admin User", "Admin", "", new Date(), "Active"]);
  }

  // 2. Items Sheet
  let itemsSheet = ss.getSheetByName(CONFIG.SHEETS.ITEMS);
  if (!itemsSheet) {
    itemsSheet = ss.insertSheet(CONFIG.SHEETS.ITEMS);
    itemsSheet.appendRow(["ItemID", "ItemName", "Category", "Warehouse", "Stock", "Unit", "ReorderLevel", "CostPrice", "Supplier", "LastUpdated", "CreatedBy", "ProjectID", "ProjectName", "PO_Number", "PO_Date"]);
    itemsSheet.getRange(1, 1, 1, 15).setFontWeight("bold").setBackground("#800000").setFontColor("white");
  }

  // 3. Warehouses Sheet
  let whSheet = ss.getSheetByName(CONFIG.SHEETS.WAREHOUSES);
  if (!whSheet) {
    whSheet = ss.insertSheet(CONFIG.SHEETS.WAREHOUSES);
    whSheet.appendRow(["WarehouseID", "WarehouseName", "Location", "Capacity", "Manager", "Status"]);
    whSheet.getRange(1, 1, 1, 6).setFontWeight("bold").setBackground("#800000").setFontColor("white");
    whSheet.appendRow(["WH001", "ALTALAND WAREHOUSE HO", "Head Office", 5000, CONFIG.ADMIN_EMAIL, "Active"]);
    whSheet.appendRow(["WH002", "ALTALAND WAREHOUSE ADT", "ADT", 3000, "", "Active"]);
    whSheet.appendRow(["WH003", "ALTALAND WAREHOUSE BINAN", "Binan", 4000, "", "Active"]);
  }

  // 4. Categories Sheet
  let catSheet = ss.getSheetByName(CONFIG.SHEETS.CATEGORIES);
  if (!catSheet) {
    catSheet = ss.insertSheet(CONFIG.SHEETS.CATEGORIES);
    catSheet.appendRow(["CategoryID", "CategoryName", "Description"]);
    catSheet.getRange(1, 1, 1, 3).setFontWeight("bold").setBackground("#800000").setFontColor("white");
  }

  // 5. Stock Movements Sheet
  let movementSheet = ss.getSheetByName(CONFIG.SHEETS.STOCK_MOVEMENTS);
  if (!movementSheet) {
    movementSheet = ss.insertSheet(CONFIG.SHEETS.STOCK_MOVEMENTS);
    movementSheet.appendRow(["MovementID", "Date", "Type", "ItemID", "ItemName", "Batch", "Quantity", "UnitCost", "TotalCost", "FromWarehouse", "ToWarehouse", "Details", "PerformedBy", "ReferenceNo", "ProjectID", "ProjectName", "PO_Number"]);
    movementSheet.getRange(1, 1, 1, 17).setFontWeight("bold").setBackground("#800000").setFontColor("white");
  }

  // 6. Transfers Sheet
  let transferSheet = ss.getSheetByName(CONFIG.SHEETS.TRANSFERS);
  if (!transferSheet) {
    transferSheet = ss.insertSheet(CONFIG.SHEETS.TRANSFERS);
    transferSheet.appendRow(["TransferID", "Date", "ItemID", "ItemName", "Quantity", "FromWarehouse", "ToWarehouse", "Status", "TransferredBy", "ApprovedBy", "Notes"]);
    transferSheet.getRange(1, 1, 1, 11).setFontWeight("bold").setBackground("#800000").setFontColor("white");
  }

  // 7. Issuances Sheet
  let issuanceSheet = ss.getSheetByName(CONFIG.SHEETS.ISSUANCES);
  if (!issuanceSheet) {
    issuanceSheet = ss.insertSheet(CONFIG.SHEETS.ISSUANCES);
    issuanceSheet.appendRow(["IssuanceID", "Date", "ItemID", "ItemName", "Quantity", "Warehouse", "IssuedTo", "Purpose", "IssuedBy", "Cost", "Total", "ProjectID", "ProjectName"]);
    issuanceSheet.getRange(1, 1, 1, 13).setFontWeight("bold").setBackground("#800000").setFontColor("white");
  }

  // 8. Activity Logs Sheet
  let logsSheet = ss.getSheetByName(CONFIG.SHEETS.ACTIVITY_LOGS);
  if (!logsSheet) {
    logsSheet = ss.insertSheet(CONFIG.SHEETS.ACTIVITY_LOGS);
    logsSheet.appendRow(["Timestamp", "UserEmail", "UserName", "Action", "EntityType", "EntityID", "Details"]);
    logsSheet.getRange(1, 1, 1, 7).setFontWeight("bold").setBackground("#800000").setFontColor("white");
  }

  // 9. Settings Sheet
  let settingsSheet = ss.getSheetByName(CONFIG.SHEETS.SETTINGS);
  if (!settingsSheet) {
    settingsSheet = ss.insertSheet(CONFIG.SHEETS.SETTINGS);
    settingsSheet.appendRow(["SettingKey", "SettingValue", "Description"]);
    settingsSheet.getRange(1, 1, 1, 3).setFontWeight("bold").setBackground("#800000").setFontColor("white");
    settingsSheet.appendRow(["NotificationEmail", CONFIG.ADMIN_EMAIL, "Default notification email"]);
    settingsSheet.appendRow(["LowStockThreshold", "10", "Alert threshold for low stock"]);
    settingsSheet.appendRow(["AutoBackup", "true", "Automatic daily backup enabled"]);
    settingsSheet.appendRow(["Currency", CONFIG.DEFAULT_CURRENCY, "System currency"]);
  }

  // 10. Projects Sheet
  let projectsSheet = ss.getSheetByName(CONFIG.SHEETS.PROJECTS);
  if (!projectsSheet) {
    projectsSheet = ss.insertSheet(CONFIG.SHEETS.PROJECTS);
    projectsSheet.appendRow(["ProjectID", "ProjectName", "Description", "Location", "StartDate", "EndDate", "Status", "Budget", "Manager", "CreatedBy", "CreatedAt"]);
    projectsSheet.getRange(1, 1, 1, 11).setFontWeight("bold").setBackground("#800000").setFontColor("white");
    projectsSheet.appendRow(["PRJ001", "Head Office Construction", "Main office building construction", "Makati", "2024-01-15", "2024-12-31", "Active", 5000000, CONFIG.ADMIN_EMAIL, CONFIG.ADMIN_EMAIL, new Date()]);
  }

  // 11. Fields Sheet
  let fieldsSheet = ss.getSheetByName(CONFIG.SHEETS.FIELDS);
  if (!fieldsSheet) {
    fieldsSheet = ss.insertSheet(CONFIG.SHEETS.FIELDS);
    fieldsSheet.appendRow(["FieldID", "TabName", "FieldName", "FieldType", "FieldLabel", "IsRequired", "IsVisible", "DefaultValue", "Options", "SortOrder"]);
    fieldsSheet.getRange(1, 1, 1, 10).setFontWeight("bold").setBackground("#800000").setFontColor("white");
    fieldsSheet.appendRow(["FLD001", "ItemReceive", "Project", "select", "Project", "false", "true", "", "", 1]);
    fieldsSheet.appendRow(["FLD002", "ItemReceive", "PO_Number", "text", "PO Number", "false", "true", "", "", 2]);
  }

  setupBackupTrigger();
  return "Enhanced setup completed successfully!";
}

// --- PROJECTS MANAGEMENT ---

function getProjects() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.PROJECTS);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const projects = [];
  for (let i = 1; i < data.length; i++) {
    projects.push({
      id: data[i][0],
      name: data[i][1],
      description: data[i][2],
      location: data[i][3],
      startDate: data[i][4],
      endDate: data[i][5],
      status: data[i][6],
      budget: data[i][7],
      manager: data[i][8],
      createdBy: data[i][9]
    });
  }
  return projects;
}

function getProjectById(projectId) {
  const projects = getProjects();
  return projects.find(p => p.id === projectId) || null;
}

function addProject(projectData, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.PROJECTS);
  const id = "PRJ" + new Date().getTime();
  sheet.appendRow([
    id, projectData.name, projectData.description, projectData.location,
    projectData.startDate, projectData.endDate, projectData.status || "Active",
    projectData.budget || 0, projectData.manager, userEmail, new Date()
  ]);
  logActivity(userEmail, userName, "CREATE", "Project", id, `Created project: ${projectData.name}`);
  return { success: true, message: "Project created successfully", id: id };
}

function updateProject(projectId, projectData, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.PROJECTS);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === projectId) {
      sheet.getRange(i + 1, 2, 1, 8).setValues([[
        projectData.name, projectData.description, projectData.location,
        projectData.startDate, projectData.endDate, projectData.status,
        projectData.budget, projectData.manager
      ]]);
      logActivity(userEmail, userName, "UPDATE", "Project", projectId, "Project updated");
      return { success: true, message: "Project updated successfully" };
    }
  }
  return { success: false, message: "Project not found" };
}

function deleteProject(projectId, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.PROJECTS);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === projectId) {
      sheet.deleteRow(i + 1);
      logActivity(userEmail, userName, "DELETE", "Project", projectId, "Project deleted");
      return { success: true, message: "Project deleted successfully" };
    }
  }
  return { success: false, message: "Project not found" };
}

// --- FIELD MANAGEMENT ---

function getFields(tabName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.FIELDS);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const fields = [];
  for (let i = 1; i < data.length; i++) {
    if (!tabName || data[i][1] === tabName) {
      fields.push({
        id: data[i][0], tabName: data[i][1], fieldName: data[i][2],
        fieldType: data[i][3], fieldLabel: data[i][4],
        isRequired: data[i][5] === "true" || data[i][5] === true,
        isVisible: data[i][6] === "true" || data[i][6] === true,
        defaultValue: data[i][7],
        options: data[i][8] ? data[i][8].split(",") : [],
        sortOrder: data[i][9]
      });
    }
  }
  return fields.sort((a, b) => a.sortOrder - b.sortOrder);
}

function addField(fieldData, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.FIELDS);
  const id = "FLD" + new Date().getTime();
  sheet.appendRow([
    id, fieldData.tabName, fieldData.fieldName, fieldData.fieldType,
    fieldData.fieldLabel, fieldData.isRequired ? "true" : "false",
    fieldData.isVisible ? "true" : "false", fieldData.defaultValue || "",
    fieldData.options ? fieldData.options.join(",") : "", fieldData.sortOrder || 0
  ]);
  logActivity(userEmail, userName, "CREATE", "Field", id, `Created field: ${fieldData.fieldName} for ${fieldData.tabName}`);
  return { success: true, message: "Field created successfully", id: id };
}

// --- STOCK MOVEMENTS ---

function receiveItem(movementData, userEmail, userName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const itemsSheet = ss.getSheetByName(CONFIG.SHEETS.ITEMS);
  const movementSheet = ss.getSheetByName(CONFIG.SHEETS.STOCK_MOVEMENTS);

  const itemsData = itemsSheet.getDataRange().getValues();
  let itemId = null;
  let existingRow = -1;

  for (let i = 1; i < itemsData.length; i++) {
    if (itemsData[i][1] === movementData.itemName && itemsData[i][3] === movementData.warehouse) {
      existingRow = i;
      itemId = itemsData[i][0];
      break;
    }
  }

  if (existingRow > 0) {
    const currentStock = parseInt(itemsData[existingRow][4]) || 0;
    itemsSheet.getRange(existingRow + 1, 5).setValue(currentStock + parseInt(movementData.quantity));
    itemsSheet.getRange(existingRow + 1, 10).setValue(new Date());
    if (movementData.projectId) {
      itemsSheet.getRange(existingRow + 1, 12).setValue(movementData.projectId);
      itemsSheet.getRange(existingRow + 1, 13).setValue(movementData.projectName);
    }
    if (movementData.poNumber) {
      itemsSheet.getRange(existingRow + 1, 14).setValue(movementData.poNumber);
      itemsSheet.getRange(existingRow + 1, 15).setValue(movementData.poDate);
    }
  } else {
    itemId = "ITM" + new Date().getTime();
    itemsSheet.appendRow([
      itemId, movementData.itemName, movementData.category, movementData.warehouse,
      parseInt(movementData.quantity), movementData.unit, movementData.reorderLevel || 10,
      movementData.unitPrice || 0, movementData.supplier || "", new Date(), userEmail,
      movementData.projectId || "", movementData.projectName || "",
      movementData.poNumber || "", movementData.poDate || ""
    ]);
  }

  const movementId = "MOV" + new Date().getTime();
  const totalCost = parseInt(movementData.quantity) * parseFloat(movementData.unitPrice || 0);

  movementSheet.appendRow([
    movementId, new Date(), "IN", itemId, movementData.itemName, movementData.invoiceNumber || "",
    parseInt(movementData.quantity), parseFloat(movementData.unitPrice || 0), totalCost,
    "", movementData.warehouse, movementData.description || "Stock received", userEmail,
    movementData.invoiceNumber || "", movementData.projectId || "",
    movementData.projectName || "", movementData.poNumber || ""
  ]);

  logActivity(userEmail, userName, "STOCK_IN", "Movement", movementId,
    `Received ${movementData.quantity} ${movementData.unit} of ${movementData.itemName}` +
    (movementData.projectName ? ` for project ${movementData.projectName}` : "") +
    (movementData.poNumber ? ` (PO: ${movementData.poNumber})` : ""));

  return { success: true, message: "Item received successfully", itemId: itemId };
}

function issueStock(issueData, userEmail, userName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const itemsSheet = ss.getSheetByName(CONFIG.SHEETS.ITEMS);
  const issuanceSheet = ss.getSheetByName(CONFIG.SHEETS.ISSUANCES);
  const movementSheet = ss.getSheetByName(CONFIG.SHEETS.STOCK_MOVEMENTS);

  const itemsData = itemsSheet.getDataRange().getValues();
  let itemRow = -1;

  for (let i = 1; i < itemsData.length; i++) {
    if (itemsData[i][0] === issueData.itemId && itemsData[i][3] === issueData.warehouse) {
      itemRow = i;
      const currentStock = parseInt(itemsData[i][4]) || 0;
      if (currentStock < parseInt(issueData.quantity)) {
        return { success: false, message: "Insufficient stock" };
      }
      itemsSheet.getRange(i + 1, 5).setValue(currentStock - parseInt(issueData.quantity));
      itemsSheet.getRange(i + 1, 10).setValue(new Date());
      break;
    }
  }

  if (itemRow === -1) return { success: false, message: "Item not found in specified warehouse" };

  const issuanceId = "ISS" + new Date().getTime();
  const unitCost = parseFloat(itemsData[itemRow][7]) || 0;
  const totalCost = parseInt(issueData.quantity) * unitCost;

  issuanceSheet.appendRow([
    issuanceId, new Date(), issueData.itemId, issueData.itemName, parseInt(issueData.quantity),
    issueData.warehouse, issueData.issuedTo, issueData.purpose, userEmail, unitCost, totalCost,
    issueData.projectId || "", issueData.projectName || ""
  ]);

  const movementId = "MOV" + new Date().getTime();
  movementSheet.appendRow([
    movementId, new Date(), "OUT", issueData.itemId, issueData.itemName, issuanceId,
    parseInt(issueData.quantity), unitCost, totalCost, issueData.warehouse, "",
    `Issued to ${issueData.issuedTo} for ${issueData.purpose}`, userEmail, issuanceId,
    issueData.projectId || "", issueData.projectName || "", ""
  ]);

  logActivity(userEmail, userName, "ISSUE", "Stock", issuanceId,
    `Issued ${issueData.quantity} to ${issueData.issuedTo}` +
    (issueData.projectName ? ` for project ${issueData.projectName}` : ""));

  return { success: true, message: "Stock issued successfully", issuanceId: issuanceId };
}

function transferStock(transferData, userEmail, userName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const itemsSheet = ss.getSheetByName(CONFIG.SHEETS.ITEMS);
  const transferSheet = ss.getSheetByName(CONFIG.SHEETS.TRANSFERS);
  const movementSheet = ss.getSheetByName(CONFIG.SHEETS.STOCK_MOVEMENTS);

  const itemsData = itemsSheet.getDataRange().getValues();
  let sourceRow = -1;
  let itemInfo = null;

  for (let i = 1; i < itemsData.length; i++) {
    if (itemsData[i][0] === transferData.itemId && itemsData[i][3] === transferData.fromWarehouse) {
      sourceRow = i;
      itemInfo = itemsData[i];
      const currentStock = parseInt(itemsData[i][4]) || 0;
      if (currentStock < parseInt(transferData.quantity)) {
        return { success: false, message: "Insufficient stock in source warehouse" };
      }
      itemsSheet.getRange(i + 1, 5).setValue(currentStock - parseInt(transferData.quantity));
      break;
    }
  }

  if (sourceRow === -1) return { success: false, message: "Source item not found" };

  let destRow = -1;
  for (let i = 1; i < itemsData.length; i++) {
    if (itemsData[i][1] === transferData.itemName && itemsData[i][3] === transferData.toWarehouse) {
      destRow = i;
      const currentStock = parseInt(itemsData[i][4]) || 0;
      itemsSheet.getRange(i + 1, 5).setValue(currentStock + parseInt(transferData.quantity));
      itemsSheet.getRange(i + 1, 10).setValue(new Date());
      break;
    }
  }

  if (destRow === -1) {
    const newId = "ITM" + new Date().getTime();
    itemsSheet.appendRow([
      newId, transferData.itemName, itemInfo[2], transferData.toWarehouse,
      parseInt(transferData.quantity), itemInfo[5], itemInfo[6], itemInfo[7],
      itemInfo[8], new Date(), userEmail, "", "", "", ""
    ]);
  }

  const transferId = "TRF" + new Date().getTime();
  transferSheet.appendRow([
    transferId, new Date(), transferData.itemId, transferData.itemName,
    parseInt(transferData.quantity), transferData.fromWarehouse, transferData.toWarehouse,
    "Completed", userEmail, "", transferData.notes || ""
  ]);

  const movementId = "MOV" + new Date().getTime();
  movementSheet.appendRow([
    movementId, new Date(), "TRANSFER", transferData.itemId, transferData.itemName, transferId,
    parseInt(transferData.quantity), itemInfo[7], (parseInt(transferData.quantity) * parseFloat(itemInfo[7] || 0)),
    transferData.fromWarehouse, transferData.toWarehouse, `Transferred to ${transferData.toWarehouse}`,
    userEmail, transferId, "", "", ""
  ]);

  logActivity(userEmail, userName, "TRANSFER", "Stock", transferId,
    `Transferred ${transferData.quantity} ${itemInfo[5]} of ${transferData.itemName} from ${transferData.fromWarehouse} to ${transferData.toWarehouse}`);

  return { success: true, message: "Transfer completed successfully" };
}

// --- REPORTING & DASHBOARD ---

function getDashboardStats() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const itemsData = ss.getSheetByName(CONFIG.SHEETS.ITEMS).getDataRange().getValues();
  const whData = ss.getSheetByName(CONFIG.SHEETS.WAREHOUSES).getDataRange().getValues();
  const movementData = ss.getSheetByName(CONFIG.SHEETS.STOCK_MOVEMENTS).getDataRange().getValues();
  const projectsData = ss.getSheetByName(CONFIG.SHEETS.PROJECTS).getDataRange().getValues();

  let totalItems = 0; let totalStock = 0; let totalValue = 0; let lowStockAlerts = 0;
  let warehouseStats = {}; let categoryStats = {}; let projectStats = {};
  let recentMovements = []; let monthlyIn = 0; let monthlyOut = 0;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  for (let i = 1; i < itemsData.length; i++) {
    totalItems++;
    const stock = parseInt(itemsData[i][4]) || 0;
    const cost = parseFloat(itemsData[i][7]) || 0;
    const value = stock * cost;
    const reorder = parseInt(itemsData[i][6]) || 0;
    const warehouse = itemsData[i][3];
    const category = itemsData[i][2];
    const projectName = itemsData[i][12] || "No Project";

    totalStock += stock;
    totalValue += value;
    if (stock <= reorder) lowStockAlerts++;

    if (!warehouseStats[warehouse]) warehouseStats[warehouse] = { items: 0, stock: 0, value: 0 };
    warehouseStats[warehouse].items++;
    warehouseStats[warehouse].stock += stock;
    warehouseStats[warehouse].value += value;

    categoryStats[category] = (categoryStats[category] || 0) + 1;

    if (!projectStats[projectName]) projectStats[projectName] = { items: 0, stock: 0, value: 0 };
    projectStats[projectName].items++;
    projectStats[projectName].stock += stock;
    projectStats[projectName].value += value;
  }

  for (let i = movementData.length - 1; i >= Math.max(1, movementData.length - 50); i--) {
    const moveDate = new Date(movementData[i][1]);
    if (moveDate.getMonth() === currentMonth && moveDate.getFullYear() === currentYear) {
      if (movementData[i][2] === 'IN') monthlyIn += parseInt(movementData[i][6]) || 0;
      if (movementData[i][2] === 'OUT') monthlyOut += parseInt(movementData[i][6]) || 0;
    }
    if (recentMovements.length < 10) {
      recentMovements.push({
        date: Utilities.formatDate(moveDate, Session.getScriptTimeZone(), "dd/MM/yyyy"),
        type: movementData[i][2], item: movementData[i][4], quantity: movementData[i][6],
        performedBy: movementData[i][12]
      });
    }
  }

  return {
    totalItems, totalStock, totalValue,
    warehouses: whData.length - 1,
    projects: projectsData.length - 1,
    lowStockAlerts, warehouseStats, categoryStats, projectStats,
    recentMovements, monthlyIn, monthlyOut, netMovement: monthlyIn - monthlyOut
  };
}

function getAppData() {
  return {
    company: getCompanyInfo(),
    warehouses: getWarehouses(),
    categories: getCategories(),
    projects: getProjects(),
    fields: getFields(),
    settings: getSettings()
  };
}

function getLowStockItems() {
  const items = getItems();
  return items.filter(item => item.stock <= item.reorderLevel);
}

// --- USER MANAGEMENT ---

function loginUser(email, password) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.USERS);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === email && data[i][1] === password && data[i][6] === "Active") {
      logActivity(email, data[i][2], "LOGIN", "System", "", "User logged in");
      return { success: true, user: { email: data[i][0], name: data[i][2], role: data[i][3] } };
    }
  }
  return { success: false, message: "Invalid credentials or inactive account" };
}

function getUsers() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.USERS);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const users = [];
  for (let i = 1; i < data.length; i++) {
    users.push({ email: data[i][0], name: data[i][2], role: data[i][3], status: data[i][6] });
  }
  return users;
}

function addUser(userData, adminEmail, adminName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.USERS);
  sheet.appendRow([userData.email, userData.password, userData.name, userData.role, "", new Date(), "Active"]);
  logActivity(adminEmail, adminName, "CREATE", "User", userData.email, `Created ${userData.role}`);
  return { success: true, message: "User added" };
}

function deleteUser(email, adminEmail, adminName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.USERS);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === email) {
      sheet.deleteRow(i + 1);
      logActivity(adminEmail, adminName, "DELETE", "User", email, "User deleted");
      return { success: true };
    }
  }
  return { success: false };
}

// --- WAREHOUSE & CATEGORY ---

function getWarehouses() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.WAREHOUSES);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const whs = [];
  for (let i = 1; i < data.length; i++) {
    whs.push({ id: data[i][0], name: data[i][1], location: data[i][2], status: data[i][5] });
  }
  return whs;
}

function addWarehouse(whData, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.WAREHOUSES);
  const id = "WH" + new Date().getTime();
  sheet.appendRow([id, whData.name, whData.location, 5000, "", "Active"]);
  logActivity(userEmail, userName, "CREATE", "Warehouse", id, `Created ${whData.name}`);
  return { success: true };
}

function getCategories() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.CATEGORIES);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const cats = [];
  for (let i = 1; i < data.length; i++) {
    cats.push({ id: data[i][0], name: data[i][1] });
  }
  return cats;
}

function addCategory(catData, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.CATEGORIES);
  const id = "CAT" + new Date().getTime();
  sheet.appendRow([id, catData.name, ""]);
  logActivity(userEmail, userName, "CREATE", "Category", id, `Created ${catData.name}`);
  return { success: true };
}

function deleteCategory(id, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.CATEGORIES);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      sheet.deleteRow(i + 1);
      logActivity(userEmail, userName, "DELETE", "Category", id, "Category deleted");
      return { success: true };
    }
  }
  return { success: false };
}

// --- ITEMS MANAGEMENT ---

function getItems(filters) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.ITEMS);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const items = [];
  for (let i = 1; i < data.length; i++) {
    let include = true;
    if (filters) {
      if (filters.warehouse && data[i][3] !== filters.warehouse) include = false;
      if (filters.category && data[i][2] !== filters.category) include = false;
    }
    if (include) {
      items.push({
        id: data[i][0], name: data[i][1], category: data[i][2], warehouse: data[i][3],
        stock: data[i][4], unit: data[i][5], reorderLevel: data[i][6], costPrice: data[i][7],
        projectId: data[i][11], projectName: data[i][12]
      });
    }
  }
  return items;
}

function addItem(itemData, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.ITEMS);
  const id = "ITM" + new Date().getTime();
  sheet.appendRow([
    id, itemData.name, itemData.category, itemData.warehouse, parseInt(itemData.quantity) || 0,
    itemData.unit, itemData.reorderLevel || 10, itemData.costPrice || 0, "", new Date(), userEmail,
    "", "", "", ""
  ]);
  logActivity(userEmail, userName, "CREATE", "Item", id, `Created ${itemData.name}`);
  return { success: true, message: "Item added" };
}

function updateItem(id, itemData, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.ITEMS);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      sheet.getRange(i + 1, 2).setValue(itemData.name);
      sheet.getRange(i + 1, 3).setValue(itemData.category);
      sheet.getRange(i + 1, 4).setValue(itemData.warehouse);
      sheet.getRange(i + 1, 7).setValue(itemData.reorderLevel);
      sheet.getRange(i + 1, 8).setValue(itemData.costPrice);
      logActivity(userEmail, userName, "UPDATE", "Item", id, "Item updated");
      return { success: true };
    }
  }
  return { success: false };
}

function deleteItem(id, userEmail, userName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.ITEMS);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      sheet.deleteRow(i + 1);
      logActivity(userEmail, userName, "DELETE", "Item", id, "Item deleted");
      return { success: true };
    }
  }
  return { success: false };
}

// --- UTILS ---

function logActivity(userEmail, userName, action, entityType, entityId, details) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.ACTIVITY_LOGS);
  if (sheet) sheet.appendRow([new Date(), userEmail, userName, action, entityType, entityId, details]);
}

function getStockMovements() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.STOCK_MOVEMENTS);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const movs = [];
  for (let i = Math.max(1, data.length - 100); i < data.length; i++) {
    movs.push({
      date: Utilities.formatDate(data[i][1], Session.getScriptTimeZone(), "dd/MM HH:mm"),
      type: data[i][2], item: data[i][4], quantity: data[i][6],
      toWarehouse: data[i][10], fromWarehouse: data[i][9], batch: data[i][5], performedBy: data[i][12]
    });
  }
  return movs.reverse();
}

function getTransfers() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.TRANSFERS);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const trfs = [];
  for (let i = 1; i < data.length; i++) {
    trfs.push({
      date: Utilities.formatDate(data[i][1], Session.getScriptTimeZone(), "dd/MM"),
      itemName: data[i][3], quantity: data[i][4], fromWarehouse: data[i][5], toWarehouse: data[i][6],
      status: data[i][7], transferredBy: data[i][8]
    });
  }
  return trfs.reverse();
}

function getIssuances() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.ISSUANCES);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const iss = [];
  for (let i = 1; i < data.length; i++) {
    iss.push({
      date: Utilities.formatDate(data[i][1], Session.getScriptTimeZone(), "dd/MM"),
      itemName: data[i][3], quantity: data[i][4], warehouse: data[i][5], issuedTo: data[i][6],
      projectName: data[i][12], issuedBy: data[i][8]
    });
  }
  return iss.reverse();
}

function getSettings() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.SETTINGS);
  if (!sheet) return {};
  const data = sheet.getDataRange().getValues();
  const settings = {};
  for (let i = 1; i < data.length; i++) settings[data[i][0]] = data[i][1];
  return settings;
}

function updateSetting(key, value) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEETS.SETTINGS);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === key) {
      sheet.getRange(i + 1, 2).setValue(value);
      return { success: true };
    }
  }
  return { success: false };
}

function getCompanyInfo() {
  return { name: CONFIG.COMPANY_NAME, logo: CONFIG.COMPANY_LOGO_URL, currency: CONFIG.DEFAULT_CURRENCY };
}

function setupBackupTrigger() {
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(t => { if (t.getHandlerFunction() === 'performDailyBackup') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('performDailyBackup').timeBased().everyDays(1).atHour(1).create();
}

function performDailyBackup() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");
    const backupFileName = `ALTALAND_IMS_Backup_${timestamp}`;
    const backupFile = DriveApp.getFileById(ss.getId()).makeCopy(backupFileName);
    const backupFolder = DriveApp.getFolderById(CONFIG.BACKUP_FOLDER_ID);
    backupFile.moveTo(backupFolder);
    return { success: true, message: "Backup completed" };
  } catch (e) {
    return { success: false, message: e.toString() };
  }
}

function exportToCSV(data, filename) {
  if (!data || data.length === 0) return { success: false };
  const headers = Object.keys(data[0]);
  const rows = [headers.join(",")];
  data.forEach(row => rows.push(headers.map(h => `"${row[h]}"`).join(",")));
  const blob = Utilities.newBlob(rows.join("\n"), MimeType.CSV, filename + ".csv");
  const file = DriveApp.createFile(blob);
  return { success: true, url: file.getUrl() };
}
