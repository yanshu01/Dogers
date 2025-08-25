# Google Sheets Integration Setup Guide

Follow these steps to connect your booking form to Google Sheets:

## Step 1: Create a Google Spreadsheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Dog Walking Bookings" or any name you prefer
4. Keep this tab open - you'll need it later

## Step 2: Set up Google Apps Script
1. Go to [Google Apps Script](https://script.google.com)
2. Click "New Project"
3. Delete the default code and copy the entire content from `google-apps-script-deployment/Code.gs`
4. Paste it into the Apps Script editor
5. Save the project (Ctrl+S) and name it "Dog Walking Form Handler"

## Step 3: Connect Script to Spreadsheet
1. In Apps Script, click the "Resources" menu
2. Select "Associated Google Cloud Platform project" or look for spreadsheet integration options
3. **Easier method**: In your spreadsheet, go to "Extensions" → "Apps Script"
4. This automatically creates a script bound to your spreadsheet
5. Replace the default code with the content from `Code.gs`

## Step 4: Deploy as Web App
1. In Apps Script, click "Deploy" → "New Deployment"
2. Click the gear icon next to "Select type" and choose "Web app"
3. Set the following:
   - **Execute as**: "Me (your email)"
   - **Who has access**: "Anyone"
4. Click "Deploy"
5. **Important**: Copy the Web App URL (looks like: `https://script.google.com/macros/s/AKfycbx.../exec`)

## Step 5: Update Your Website
1. Open `components/booking-form.tsx`
2. Find this line: `const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"`
3. Replace the entire URL with your Web App URL from Step 4

## Step 6: Test the Integration
1. Submit a test booking through your website
2. Check your Google Spreadsheet - you should see:
   - Formatted headers (green background)
   - Your test booking data in a new row
   - Automatic timestamp

## Optional: Pre-format Your Spreadsheet
1. In Google Apps Script, run the `setupSpreadsheet()` function once
2. This will create headers and format columns before any bookings come in

## Troubleshooting

### Common Issues:
- **No data appearing**: Check that you're using the Web App URL (not the script editor URL)
- **Permission errors**: Make sure the script is deployed with "Anyone" access
- **CORS errors**: The form uses `no-cors` mode, so it should work even with CORS restrictions

### Checking for Errors:
1. In Google Apps Script, go to "Executions" to see if the script is running
2. Check the logs for any error messages
3. Test the Web App URL directly in your browser - you should see "Dog Walking Booking System is running!"

### Security Notes:
- The Web App URL is public but only accepts the specific booking data format
- Your spreadsheet remains private and only accessible to you
- All booking data is automatically timestamped and formatted

## Data Format
Your spreadsheet will contain these columns:
- **Timestamp**: When the booking was submitted
- **Name**: Pet owner's full name
- **Phone**: Contact phone number
- **Dog Breed**: Selected breed from dropdown
- **Preferred Time**: Morning/Afternoon/Evening/Flexible
- **Location**: Address or neighborhood
