# Environment Setup for Google Sheets Integration

## The Problem

You were seeing errors related to missing or invalid Google Service Account credentials.

## The Solution

The application now uses the `service-account.json` file directly, which simplifies the setup.

### Step 1: Ensure `service-account.json` Exists

Make sure you have a `service-account.json` file in the **root directory** of your project:
```
k:\Api-rent-phone\api-rent-phone\service-account.json
```

This file should contain your Google Service Account credentials (already set up ✅).

### Step 2: Get Your Google Sheet ID

Your Google Sheet URL looks like this:
```
https://docs.google.com/spreadsheets/d/1A2B3C4D5E6F7G8H9I0J/edit#gid=0
                                       ^^^^^^^^^^^^^^^^^^^^
                                       This is your SHEET_ID
```

Copy the long string between `/d/` and `/edit`.

### Step 3: Add GOOGLE_SHEET_ID to Your `.env` File

Open your `.env` file and add:
```env
GOOGLE_SHEET_ID=your_actual_spreadsheet_id_here
```

### Step 4: Share Your Google Sheet with the Service Account

1. Open your `service-account.json` file
2. Find the `client_email` field (it looks like: `something@project-id.iam.gserviceaccount.com`)
3. Go to your Google Sheet
4. Click "Share" button
5. Add the service account email with **Viewer** permissions

### Step 5: Restart Your Server

```bash
pnpm start
```

## Complete `.env` Template

Your `.env` file needs only:

```env
# Google Sheets Configuration
GOOGLE_SHEET_ID=1A2B3C4D5E6F7G8H9I0J
```

**Note:** The service account credentials are loaded directly from `service-account.json`, so you don't need to add them to `.env`.

## API Usage

Once set up correctly, you can call:
```
GET http://localhost:3000/lookup?phone=1234567890
```

The API will:
1. Search for the phone number in your Google Sheet
2. If found, call the external API listed in the `api` column
3. Return the combined results

## Troubleshooting

- **Error: "GOOGLE_SHEET_ID not found"** → Add `GOOGLE_SHEET_ID` to `.env`
- **Error: "Cannot find module 'service-account.json'"** → Ensure `service-account.json` is in the project root
- **Error: "Permission denied"** → Share the Google Sheet with the service account email
