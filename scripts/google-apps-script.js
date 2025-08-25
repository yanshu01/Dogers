// Google Apps Script code for handling form submissions
// Deploy this as a Web App in Google Apps Script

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
    // Return error response
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "error",
        message: error.toString(),
      }),
    ).setMimeType(ContentService.MimeType.JSON)
  }
}

// Optional: Handle GET requests for testing
function doGet() {
  return ContentService.createTextOutput("Dog Walking Booking System is running!").setMimeType(
    ContentService.MimeType.TEXT,
  )
}
