/**
 * HƯỚNG DẪN THIẾT LẬP GOOGLE SHEET ĐỂ LƯU TRỮ SẢN PHẨM
 * =====================================================
 * 
 * BƯỚC 1: Tạo Google Sheet mới
 * - Vào https://sheets.google.com
 * - Tạo spreadsheet mới
 * - Đặt tên các cột ở hàng 1: ID | Tên Sản Phẩm | Giá | Thời Gian
 * 
 * BƯỚC 2: Tạo Google Apps Script
 * - Trong Google Sheet, vào menu: Extensions > Apps Script
 * - Xóa code mặc định và dán code bên dưới vào
 * 
 * BƯỚC 3: Deploy Web App
 * - Click "Deploy" > "New deployment"
 * - Chọn type: "Web app"
 * - Execute as: "Me"
 * - Who has access: "Anyone"
 * - Click "Deploy"
 * - Copy URL Web App
 * 
 * BƯỚC 4: Cập nhật URL trong index.html
 */

// ===== CODE GOOGLE APPS SCRIPT - COPY VÀO APPS SCRIPT =====

function doGet(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    var action = e.parameter.action;
    
    if (action === "add") {
      var id = e.parameter.id;
      var name = e.parameter.name;
      var price = e.parameter.price;
      var timestamp = e.parameter.timestamp || new Date().toLocaleString("vi-VN");
      
      // Thêm dòng mới vào sheet
      sheet.appendRow([id, name, price, timestamp]);
      
      // Trả về ảnh 1x1 pixel trong suốt
      return ContentService.createTextOutput("OK");
    }
    
    return ContentService.createTextOutput("Google Sheet API Ready");
    
  } catch (error) {
    Logger.log("Error: " + error.toString());
    return ContentService.createTextOutput("Error: " + error.toString());
  }
}

// Hàm test
function testAdd() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([99, "Test Product", 100000, new Date().toLocaleString("vi-VN")]);
  Logger.log("Done");
}
