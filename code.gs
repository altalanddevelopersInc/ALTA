/****************************************************
 ALTALAND DEVELOPERS INC
 MATERIALS TRACKING AND MONITORING
 MAIN PRODUCTION FILE : code.gs
****************************************************/

const TARGET_SHEET_ID = '1fda101oAZqqOvpnYbnyjRPXiuoGG4madz5ce8QVvluk';

/* ================================
 ✅ WEB APP
================================ */
function doGet(){ return HtmlService.createHtmlOutputFromFile('DashboardUI'); }
function doPost(e){ return doGet(); }


/* ================================
 ✅ DASHBOARD DATA
================================ */
function getDashboardData(){
  const ss = SpreadsheetApp.openById(TARGET_SHEET_ID);
  const uphsdSheet = ss.getSheetByName('UPHSD LP');
  const phmcSheet = ss.getSheetByName('PHMC');

  if (!uphsdSheet || !phmcSheet) {
    return {
      uphsd: [['Error: "UPHSD LP" sheet not found.']],
      phmc: [['Error: "PHMC" sheet not found.']]
    };
  }

  const uphsdData = uphsdSheet.getDataRange().getValues();
  const phmcData = phmcSheet.getDataRange().getValues();

  return {
    uphsd: uphsdData,
    phmc: phmcData
  };
}
