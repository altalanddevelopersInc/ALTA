# ALTALAND DEVELOPERS INC - Inventory Management System

![Company Logo](https://i.ibb.co/tPGVcmD/ALTA-LAND-DEVELOPERS-INC-LOGO.png)

A complete, serverless Inventory Management System (IMS) built using Google Apps Script, Google Sheets, and Tailwind CSS.

## Features

*   **Web-Based Dashboard:** A user-friendly interface for managing all aspects of your inventory.
*   **Role-Based Access Control:** Pre-configured roles for `Admin`, `Manager`, and `Warehouse Custodian` with appropriate permissions.
*   **Full CRUD Operations:** Create, Read, Update, and Delete items, categories, warehouses, and users.
*   **Real-Time Stock Management:** Track stock IN/OUT movements and transfers between warehouses instantly.
*   **Optimized Performance:** Uses a `Current Stock` sheet to provide fast and efficient stock level calculations.
*   **Reporting:** Generate detailed inventory reports with filters for item, warehouse, and date range. Export reports to CSV.
*   **Email Notifications:** Automatic low-stock alerts and transfer confirmations powered by Resend.
*   **File Management:** Upload and attach files (e.g., invoices, images) to inventory items.
*   **Easy Setup:** A one-click `initialSetup` function to automatically configure the database (Google Sheet).

## Prerequisites

1.  **A Google Account:** To use Google Sheets and Google Apps Script.
2.  **A Resend Account (Optional):** If you want to use the email notification feature, you will need a free account from [resend.com](https://resend.com) to get an API key.
3.  **A Google Drive Folder:** To store uploaded files.

## Setup Instructions

Follow these steps carefully to deploy the Inventory Management System.

### Step 1: Create the Google Sheet & Google Drive Folder

1.  Go to [sheets.google.com](https://sheets.google.com) and create a new, blank spreadsheet.
2.  Go to [drive.google.com](https://drive.google.com) and create a new folder where you want to store files uploaded to the system.

### Step 2: Create the Google Apps Script Project

1.  Go to [script.google.com](https://script.google.com) and create a new project.
2.  You will be presented with a default `Code.gs` file and an `appsscript.json` manifest file.
3.  Copy the content from the `Code.gs` file in this project and paste it into your new Apps Script project's `Code.gs` file, completely replacing the default content.
4.  For each `.html` file in this project (`Index.html`, `Dashboard.html`, etc.), do the following:
    *   In your Apps Script editor, click the **+** icon and select **HTML**.
    *   Enter the filename exactly as it appears in this project (e.g., `Index`). **Do not include the `.html` extension in the filename you type.**
    *   Copy the content from the corresponding `.html` file in this project and paste it into the new HTML file in your editor.
5.  You should now have one `.gs` file and multiple `.html` files in your Apps Script project.

### Step 3: Configure the Script

In the `Code.gs` file, you must update the placeholder values for the following three constants:

1.  `SPREADSHEET_ID`:
    *   Open your Google Sheet from Step 1.
    *   The ID is in the URL. For example, if the URL is `https://docs.google.com/spreadsheets/d/1aBcDeFgHiJkLmNoPqRsTuVwXyZ/edit`, the ID is `1aBcDeFgHiJkLmNoPqRsTuVwXyZ`.
    *   Copy this ID and paste it as the value for the `SPREADSHEET_ID` constant.

2.  `GOOGLE_DRIVE_FOLDER_ID`:
    *   Open your Google Drive folder from Step 1.
    *   The ID is in the URL. For example, if the URL is `https://drive.google.com/drive/folders/1aBcDeFgHiJkLmNoPqRsTuVwXyZ`, the ID is `1aBcDeFgHiJkLmNoPqRsTuVwXyZ`.
    *   Copy this ID and paste it as the value for the `folderId` constant inside the `uploadFile` function.

3.  `RESEND_API_KEY`:
    *   Log in to your Resend account.
    *   Go to the "API Keys" section and create a new API key.
    *   Copy this key and paste it as the value for the `RESEND_API_KEY` constant.

### Step 4: Run the Initial Setup

1.  In the Apps Script editor, make sure you have saved all your changes.
2.  From the function dropdown menu at the top, select `initialSetup`.
3.  Click the **Run** button.
4.  **Authorization:** The first time you run this, Google will ask for permission to access your Google Sheets and Drive. You must grant these permissions for the script to work.
5.  After the script finishes, open your Google Sheet. You will see that all the necessary sheets (`Items`, `Categories`, `Current Stock`, etc.) have been created automatically.

### Step 5: Deploy the Web App

1.  In the Apps Script editor, click the **Deploy** button and select **New deployment**.
2.  Click the gear icon next to "Select type" and choose **Web app**.
3.  In the configuration settings:
    *   Give your deployment a **Description** (e.g., "Inventory Management System v1").
    *   Set **Execute as** to **Me**.
    *   Set **Who has access** to **Anyone with Google account**.
4.  Click **Deploy**.
5.  **Important:** Copy the **Web app URL**. This is the link to your live application.

Your Inventory Management System is now live! You can share the Web app URL with your users.

## How to Use

*   **Login:** Users will be automatically logged in with their Google account.
*   **Default Admin:** The default admin account is `efrencguintojr@gmail.com`. This user will have full access to all features.
*   **User Roles:**
    *   **Admin/Manager:** Have full access to create, edit, and delete all data, including managing users and settings.
    *   **Warehouse Custodian:** Can perform stock IN/OUT operations and transfers but cannot manage items, categories, or users.
