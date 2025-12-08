/****************************************************
 ALTALAND DEVELOPERS INC
 MATERIALS TRACKING AND MONITORING
 MAIN PRODUCTION FILE : code.gs
****************************************************/

const TARGET_SHEET_ID = '1fda101oAZqqOvpnYbnyjRPXiuoGG4madz5ce8QVvluk';
const ROLE_SHEET = 'Roles';
const GRANT_SHEET = 'GrantRequests';
const AUDIT_SHEET = 'AuditLogs';
const NOTIFY_SHEET = 'Notifications';
const PROTECTED_TABS = ['UPHSD LP','PHMC'];

/* ================================
 ✅ WEB APP
================================ */
function doGet(){ return HtmlService.createHtmlOutputFromFile('DashboardUI'); }
function doPost(e){ return doGet(); }

/* ================================
 ✅ CORE SHEETS
================================ */
function getSheet(name){
  const ss = SpreadsheetApp.openById(TARGET_SHEET_ID);
  let sh = ss.getSheetByName(name);
  if(!sh) sh = ss.insertSheet(name);
  return sh;
}

/* ================================
 ✅ REAL-TIME DATA
================================ */
function getSheetData(sheetName) {
  // For security, only allow reading from whitelisted tabs
  if (PROTECTED_TABS.indexOf(sheetName) === -1) {
    // throw new Error("Access to this sheet is not permitted.");
    return []; // or return an empty array silently
  }
  const sh = getSheet(sheetName);
  return sh.getDataRange().getValues();
}

/* ================================
 ✅ AUDIT LOGGING
================================ */
function logAudit(action, details){
  const sh = getSheet(AUDIT_SHEET);
  if(sh.getLastRow()===0) sh.appendRow(['Time','Action','Details','Actor']);
  sh.appendRow([new Date(), action, details, Session.getActiveUser().getEmail()]);
}

/* ================================
 ✅ DASHBOARD NOTIFICATIONS
================================ */
function getNotificationSheet(){
  return getSheet(NOTIFY_SHEET);
}

function pushNotification(type, msg, actor){
  const sh = getNotificationSheet();
  if(sh.getLastRow()===0) sh.appendRow(['Time','Type','Message','Actor']);
  sh.appendRow([new Date(), type, msg, actor || 'System']);
}

function getNotifications(){
  const sh = getNotificationSheet();
  const data = sh.getDataRange().getValues();
  data.shift();
  return data.reverse();
}

/* ================================
 ✅ ROLES CRUD
================================ */
function loadRoles(){
  const sh = getSheet(ROLE_SHEET);
  const data = sh.getDataRange().getValues();
  if(data.length === 0) return { records: [] };
  data.shift();
  return { records: data.map(r=>({email:r[0], role:r[1]})) };
}

function saveRoleEntry(email, role){
  const sh = getSheet(ROLE_SHEET);
  const data = sh.getDataRange().getValues();
  for(let i=1;i<data.length;i++){
    if(String(data[i][0]).toLowerCase()===String(email).toLowerCase()){
      sh.getRange(i+1,2).setValue(role);
      logAudit('ROLE UPDATE', email+' → '+role);
      pushNotification('ROLE UPDATE', email+' set as '+role, Session.getActiveUser().getEmail());
      applyProtections();
      return 'UPDATED';
    }
  }
  sh.appendRow([email, role]);
  logAudit('ROLE ADD', email+' → '+role);
  pushNotification('ROLE ADD', email+' added as '+role, Session.getActiveUser().getEmail());
  applyProtections();
  return 'ADDED';
}

function deleteRoleEntry(email){
  const sh = getSheet(ROLE_SHEET);
  const data = sh.getDataRange().getValues();
  for(let i=1;i<data.length;i++){
    if(String(data[i][0]).toLowerCase()===String(email).toLowerCase()){
      sh.deleteRow(i+1);
      logAudit('ROLE DELETE', email);
      pushNotification('ROLE DELETE', email+' removed', Session.getActiveUser().getEmail());
      applyProtections();
      return 'DELETED';
    }
  }
  return 'NOT FOUND';
}

/* ================================
 ✅ GRANT ACCESS WORKFLOW
================================ */
function submitGrantAccessRequest(email,target,reason){
  const sh = getSheet(GRANT_SHEET);
  if(sh.getLastRow()===0) sh.appendRow(['ID','Email','Target','Reason','Status','CreatedAt']);
  const id = 'REQ-'+Date.now();
  sh.appendRow([id,email,target,reason,'PENDING',new Date()]);
  logAudit('GRANT REQUEST', email+' → '+target);
  pushNotification('GRANT REQUEST', email+' → '+target, email);
  return id;
}

function getGrantRequests(){
  const sh = getSheet(GRANT_SHEET);
  const data = sh.getDataRange().getValues();
  if(data.length<=1) return [];
  data.shift();
  return data.map(r=>({id:r[0], email:r[1], target:r[2], reason:r[3], status:r[4], createdAt:r[5]}));
}

function approveGrantRequest(id){
  const sh = getSheet(GRANT_SHEET);
  const data = sh.getDataRange().getValues();
  for(let i=1;i<data.length;i++){
    if(String(data[i][0])===String(id)){
      sh.getRange(i+1,5).setValue('APPROVED');
      // Optionally add to Roles sheet when approving
      const rolesSh = getSheet(ROLE_SHEET);
      rolesSh.appendRow([data[i][1], data[i][2], '']); // email, role/target, columns empty
      pushNotification('GRANT APPROVED', id, Session.getActiveUser().getEmail());
      logAudit('GRANT APPROVED', id+' for '+data[i][1]);
      applyProtections();
      return 'APPROVED';
    }
  }
  return 'NOT FOUND';
}

function denyGrantRequest(id){
  const sh = getSheet(GRANT_SHEET);
  const data = sh.getDataRange().getValues();
  for(let i=1;i<data.length;i++){
    if(String(data[i][0])===String(id)){
      sh.getRange(i+1,5).setValue('DENIED');
      pushNotification('GRANT DENIED', id, Session.getActiveUser().getEmail());
      logAudit('GRANT DENIED', id);
      return 'DENIED';
    }
  }
  return 'NOT FOUND';
}

function countGrantRequests(){
  const sh=getSheet(GRANT_SHEET);
  return Math.max(sh.getLastRow()-1,0);
}

/* ================================
 ✅ ROLE → COLUMN MAPPING
================================ */
function getAllowedColumns(role){
  const map={
    'Operations':'A:I',
    'Property':'J:N,T:X',
    'Purchasing':'O:S',
    'IT':'ALL',
    'Admin':'ALL'
  };
  return map[role]||'';
}

/* ================================
 ✅ APPLY PROTECTIONS
================================ */
function applyProtections(){
  const ss = SpreadsheetApp.openById(TARGET_SHEET_ID);
  const rolesData = getSheet(ROLE_SHEET).getDataRange().getValues();
  if(rolesData.length<=1) {
    // nothing to protect yet
  }
  const roles = rolesData.slice(1);

  PROTECTED_TABS.forEach(tab=>{
    const sh = ss.getSheetByName(tab);
    if(!sh) return;

    // Remove previous ALTALAND protections
    sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(p=>{
      try{ if(p.getDescription() && p.getDescription().indexOf('ALTALAND-')===0) p.remove(); }catch(e){}
    });

    // Build map of role -> emails
    const roleMap = {};
    roles.forEach(r=>{
      const email = String(r[0]||'').trim();
      const role = String(r[1]||'').trim();
      if(!email) return;
      roleMap[role] = roleMap[role] || [];
      roleMap[role].push(email);
    });

    const ownerEmail = Session.getEffectiveUser().getEmail();
    const adminEmails = roleMap['Admin'] || [];

    // Create protections per role ranges
    Object.keys({'Operations':1,'Property':1,'Purchasing':1,'IT':1,'Admin':1}).forEach(roleKey=>{
      const allowed = getAllowedColumns(roleKey);
      if(!allowed || allowed==='ALL') return;
      const ranges = allowed.split(',');
      ranges.forEach(rng=>{
        try{
          // Protect range by column letters across all rows
          const maxRow = sh.getMaxRows();
          const [startCol, endCol = startCol] = rng.split(':');
          const rangeA1 = `${startCol}1:${endCol}${maxRow}`;
          const rg = sh.getRange(rangeA1);
          const p = rg.protect().setDescription('ALTALAND-'+roleKey);
          const editors = Array.from(new Set([].concat(roleMap[roleKey] || [], adminEmails, ownerEmail).filter(Boolean)));
          try{ p.setEditors(editors); }catch(e){ /* may fail if emails invalid */ }
          p.setWarningOnly(false);
        }catch(e){
          // ignore single range failures
          console.warn('protect error', roleKey, rng, e);
        }
      });
    });
  });

  logAudit('PROTECTION SYNC','Protections applied');
}

/* ================================
 ✅ AUTO-HEAL TRIGGER & INSTALL
================================ */
function nightlyProtectionHeal(){
  applyProtections();
  pushNotification('AUTO-HEAL','Nightly protection applied','System');
  logAudit('AUTO-HEAL','Triggered');
}

function createNightlyTrigger(){
  ScriptApp.getProjectTriggers()
    .filter(t=>t.getHandlerFunction()==='nightlyProtectionHeal')
    .forEach(t=>ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('nightlyProtectionHeal').timeBased().everyDays(1).atHour(2).create();
  logAudit('TRIGGER INSTALLED','Nightly trigger at 02:00');
}

/* ================================
 ✅ INIT UTIL
================================ */
function initAll(){
  // ensure sheets exist
  getSheet(ROLE_SHEET);
  getSheet(GRANT_SHEET);
  getSheet(AUDIT_SHEET);
  getSheet(NOTIFY_SHEET);
  // ensure target tabs exist
  const ss = SpreadsheetApp.openById(TARGET_SHEET_ID);
  if(!ss.getSheetByName('UPHSD LP')) ss.insertSheet('UPHSD LP');
  if(!ss.getSheetByName('PHMC')) ss.insertSheet('PHMC');
  createNightlyTrigger();
  logAudit('INIT','System initialized');
}
