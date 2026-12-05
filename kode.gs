function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Sheet1"); // Pastikan nama sheet sesuai
  
  var uid = e.parameter.uid;
  var timestamp = new Date();
  var timeString = Utilities.formatDate(timestamp, Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");
  
  if (!uid) {
    return ContentService.createTextOutput("Error: No UID provided").setMimeType(ContentService.MimeType.TEXT);
  }
  
  // ==========================================
  // DATABASE KARTU (Tambah data 'angkatan' di sini)
  // ==========================================
  var database = {
    "AE6E7965": { nama: "Aditia Nurwansyah", divisi: "Ketua Divisi Hardware", angkatan: "2023" },
    "E5F6G7H8": { nama: "Andrian Maulana D", divisi: "Ketua Divisi Software", angkatan: "2024" },
    "9A8B7C6D": { nama: "Aldi", divisi: "Ketua Divisi Game", angkatan: "2024" },
    // Tambahkan data kartu lainnya sesuai kebutuhan
    "346DF906": { nama: "Yuto", divisi: "Divisi Software", angkatan: "2024" },
    "7ECF1066": { nama: "Hafizh ALMA'ARIFKARIM AMRULLAH", divisi: "Staff Humaniora External", angkatan: "2024"},
    "": {nama: "Sulastian Setiadi", divisi: "Ketua Umum", angkatan:"2023"}, 
    "": {nama: "Gita Aulia Hafid", divisi: "Wakil Ketua Umum", angkatan:"2023"},
    "": {nama: "Anisa Ansuya Henna", divisi: "Sekertaris Umum 1", angkatan:"2024"},
    "": {nama: "Alinda Aulia Arniati", divisi: "Sekertaris Umum 2", angkatan:"2024"},
    "": {nama: "Romlah Hanafiah Solehah", divisi: "Bendahara Umum 1", angkatan:"2024"},
    "": {nama: "Nunuy Hasanah", divisi: "Bendahara Umum 2", angkatan:"2024"},
    "": {nama: "M Farhad Ajila", divisi: "Ketua Divisi Kominfo", angkatan:"2023"},
    "": {nama: "Mochammad Raffi F", divisi: "Staff Divisi Kominfo", angkatan:"2023"},
    "": {nama: "Mohammad Rifaldy", divisi: "Staff Divisi Kominfo", angkatan:"2024"},
    "": {nama: "Fahridzal Nur Sidiq", divisi: "Staff Divisi Kominfo", angkatan:"2024"},
    "4E89AC65": {nama: "Alvin Nurfaiz", divisi: "Staff Divisi Hardware", angkatan:"2023"}, 
    "": {nama: "Muhammad Faqih G", divisi: "Ketua Divisi Kewirausahaan", angkatan:"2024"},
    "": {nama: "Ahmad Kurnia", divisi: "Staff Divisi Kewirausahaan", angkatan:"2024"},
    "": {nama: "Ria'yatul Fiqhiah", divisi: "Staff Divisi Kewirausahaan", angkatan:"2024"},
    "": {nama: "Tubagus Budi S", divisi: "Ketua Divisi Humaniora Internal", angkatan:"2023"},
    "": {nama: "Ibnu Rasyid Assidiq", divisi: "Staff Divisi Humaniora Internal", angkatan:"2023"},
    "": {nama: "Winata Hadi Pratama", divisi: "Staff Divisi Game", angkatan:"2024"},
    "": {nama: "Naufal Avrizal I", divisi: "Staff Divisi Game", angkatan:"2024"},
    "": {nama: "Ahmad Agung M", divisi: "Staff Divisi Game", angkatan:"2024"},
    "": {nama: "Firman Satrio Aji", divisi: "Staff Divisi Game", angkatan:"2024"},
    "": {nama: "Salahudin Yusuf", divisi: "Staff Divisi Game", angkatan:"2024"},
    "": {nama: "Yan Hadits", divisi: "Staff Divisi Hardware", angkatan:"2024"},
    "": {nama: "Salsa Nur Maulani", divisi: "Staff Divisi Hardware", angkatan:"2024"},
    "": {nama: "Muhammad Ghani", divisi: "Staff Divisi Software", angkatan:"2024"}
  };
  
  // Cek apakah UID terdaftar di database
  var karyawan = database[uid];
  var nama = karyawan ? karyawan.nama : "Tidak Dikenal";
  var divisi = karyawan ? karyawan.divisi : "-";
  var angkatan = karyawan ? karyawan.angkatan : "-";
  
  // Simpan ke Google Sheets: [Timestamp, UID, Nama, Divisi, Angkatan]
  sheet.appendRow([timeString, uid, nama, divisi, angkatan]);
  
  // Kirim balasan kembali ke ESP8266 (bisa dilihat di Serial Monitor)
  var responseMessage = "Absensi Berhasil: " + nama + " (" + divisi + " - Angkatan " + angkatan + ")";
  return ContentService.createTextOutput(responseMessage).setMimeType(ContentService.MimeType.TEXT);
}
