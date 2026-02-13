# ALTALAND DEVELOPERS INC - MATERIALS TRACKING AND MONITORING
Full enterprise package - Installation & usage guide

Sheet ID: 1fda101oAZqqOvpnYbnyjRPXiuoGG4madz5ce8QVvluk

Steps:
1. Open the target Google Sheet. Ensure tabs 'UPHSD LP' and 'PHMC' exist.
2. In the sheet: Extensions -> Apps Script. Create project.
3. Create a 'code.gs' file and paste the provided code.gs contents.
4. Add HTML files (DashboardUI, RoleAdminUi, grant_access, grant_approval) with provided HTML.
5. Save. Run function initAll() once to create necessary sheets and trigger.
6. Deploy -> New deployment -> Web app. Execute as: Me. Who has access: Anyone/Your domain.
7. Use Web App URL to manage roles and grants. Check AuditLogs and Notifications tabs for events.

Included files: code.gs, DashboardUI.html, RoleAdminUi.html, grant_access.html, grant_approval.html
