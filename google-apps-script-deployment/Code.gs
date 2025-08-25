/**
 * Google Apps Script code for handling dog walking booking form submissions
 * 
 * DEPLOYMENT INSTRUCTIONS:
 * 1. Go to https://script.google.com
 * 2. Create a new project
 * 3. Replace the default code with this file's content
 * 4. Deploy as a Web App with "Anyone" access
 * 5. Copy the Web App URL to your booking form component
 * 
 * Note: SpreadsheetApp and ContentService are Google Apps Script global APIs
 */

/**
 * Handles POST requests from the booking form
 * @param {GoogleAppsScript.Events.DoPost} e - The POST event object
 * @returns {GoogleAppsScript.Content.TextOutput} Response to the client
 */
function doPost(e) {
  try {
    // Get the active spreadsheet (make sure to create one first)
    const sheet = SpreadsheetApp.getActiveSheet()

    // Parse the incoming data
    const data = JSON.parse(e.postData.contents)

    // Check if headers exist, if not add them
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, 6).setValues([["Timestamp", "Name", "Phone", "Dog Breed", "Preferred Time", "Location"]])

      // Format header row
      const headerRange = sheet.getRange(1, 1, 1, 6)
      headerRange.setFontWeight("bold")
      headerRange.setBackground("#3BB273")
      headerRange.setFontColor("white")
    }

    // Add the new booking data
    const newRow = [new Date(data.timestamp), data.name, data.phone, data.breed, data.time, data.location]

    sheet.appendRow(newRow)

    // Auto-resize columns for better readability
    sheet.autoResizeColumns(1, 6)

    // Return success response
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "success",
        message: "Booking recorded successfully",
      }),
    ).setMimeType(ContentService.MimeType.JSON)
  } catch (error) {
    // Log error for debugging
    console.error("Error processing booking:", error)
    
    // Return error response
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "error",
        message: error.toString(),
      }),
    ).setMimeType(ContentService.MimeType.JSON)
  }
}

/**
 * Handles GET requests for testing
 * @returns {GoogleAppsScript.Content.TextOutput} Test response
 */
function doGet() {
  return ContentService.createTextOutput("Dog Walking Booking System is running!").setMimeType(
    ContentService.MimeType.TEXT,
  )
}

/**
 * Optional: Function to set up the spreadsheet with proper formatting
 * Run this once manually if you want to pre-format your spreadsheet
 */
function setupSpreadsheet() {
  const sheet = SpreadsheetApp.getActiveSheet()
  
  // Set up headers if they don't exist
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, 6).setValues([["Timestamp", "Name", "Phone", "Dog Breed", "Preferred Time", "Location"]])
    
    // Format header row
    const headerRange = sheet.getRange(1, 1, 1, 6)
    headerRange.setFontWeight("bold")
    headerRange.setBackground("#3BB273")
    headerRange.setFontColor("white")
    
    // Set column widths
    sheet.setColumnWidth(1, 150) // Timestamp
    sheet.setColumnWidth(2, 120) // Name
    sheet.setColumnWidth(3, 120) // Phone
    sheet.setColumnWidth(4, 120) // Dog Breed
    sheet.setColumnWidth(5, 150) // Preferred Time
    sheet.setColumnWidth(6, 200) // Location
  }
}
