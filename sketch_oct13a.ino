#include <SPI.h>
#include <MFRC522.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

// Definisi pin RFID untuk ESP32 (Wemos D1 R32)
#define SS_PIN 5   // GPIO 5 (D5)
#define RST_PIN 4  // GPIO 4 (IO4 yang berada di area analog)

MFRC522 mfrc522(SS_PIN, RST_PIN);

// Inisialisasi LCD I2C (Alamat umum 0x27 atau 0x3F, ukuran 16 kolom x 2 baris)
LiquidCrystal_I2C lcd(0x27, 16, 2);

// Konfigurasi WiFi Anda
const char* ssid = "Nama_Wifi_Anda";
const char* password = "Password_Wifi_Anda";

// Masukkan URL Web App Google Apps Script Anda di sini
const char* scriptURL = "https://script.google.com/macros/s/AKfycbwWqmk9pw7yo3gyFC6RS8rOEPmnmskIR-Qy6Rwg0dBJMQNR1SWbrddue9_kZRvG_blBSw/exec";

void setup() {
  Serial.begin(115200);
  delay(1000);

  // Inisialisasi LCD I2C
  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("Menghubungkan");
  lcd.setCursor(0, 1);
  lcd.print("ke WiFi...");

  // Inisialisasi SPI dan RFID
  SPI.begin();
  mfrc522.PCD_Init();
  
  // Koneksi ke WiFi
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("\nWiFi Terhubung!");
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("WiFi Terhubung!");
  delay(1500);

  tampilanStandby();
}

void tampilanStandby() {
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Sistem Absensi");
  lcd.setCursor(0, 1);
  lcd.print("Silakan Tap...");
}

void loop() {
  // Cek apakah ada kartu baru yang mendekat
  if (!mfrc522.PICC_IsNewCardPresent()) {
    return;
  }

  // Baca serial kartu
  if (!mfrc522.PICC_ReadCardSerial()) {
    return;
  }

  // Ubah UID kartu menjadi format String Hexadecimal
  String uidString = "";
  for (byte i = 0; i < mfrc522.uid.size; i++) {
    uidString += String(mfrc522.uid.uidByte[i] < 0x10 ? "0" : "");
    uidString += String(mfrc522.uid.uidByte[i], HEX);
  }
  uidString.toUpperCase();
  
  Serial.println("\nUID Kartu Terdeteksi: " + uidString);

  // Tampilkan status memproses di LCD
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Membaca Kartu...");
  lcd.setCursor(0, 1);
  lcd.print("UID: " + uidString);

  // Kirim data ke Google Sheets via HTTP GET
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    String url = String(scriptURL) + "?uid=" + uidString;

    http.begin(url);
    http.setFollowRedirects(HTTPC_FORCE_FOLLOW_REDIRECTS); // Wajib untuk menangani redirect Google Apps Script
    
    int httpCode = http.GET();
    if (httpCode > 0) {
      String payload = http.getString();
      Serial.println("Respon Server: " + payload);

      // Pisahkan Nama dan Divisi berdasarkan tanda koma (,) dari balasan Apps Script
      int commaIndex = payload.indexOf(',');
      lcd.clear();
      if (commaIndex != -1) {
        String nama = payload.substring(0, commaIndex);
        String divisi = payload.substring(commaIndex + 1);
        
        lcd.setCursor(0, 0);
        lcd.print(nama.substring(0, 16));   // Batasi maksimal 16 karakter layar LCD
        lcd.setCursor(0, 1);
        lcd.print(divisi.substring(0, 16));
      } else {
        lcd.setCursor(0, 0);
        lcd.print("Berhasil Absen!");
        lcd.setCursor(0, 1);
        lcd.print(payload.substring(0, 16));
      }
    } else {
      Serial.printf("Gagal! Error: %s\n", http.errorToString(httpCode).c_str());
      lcd.clear();
      lcd.setCursor(0, 0);
      lcd.print("Gagal Kirim!");
      lcd.setCursor(0, 1);
      lcd.print("Cek Koneksi");
    }
    http.end();
  } else {
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print("WiFi Terputus!");
  }

  // Jeda sebelum siap membaca kartu berikutnya
  delay(2500);
  mfrc522.PICC_HaltA();
  mfrc522.PCD_StopCrypto1();
  
  // Kembalikan layar ke tampilan awal (standby)
  tampilanStandby();
}
