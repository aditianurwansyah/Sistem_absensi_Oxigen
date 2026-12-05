# IoT-Based Smart Attendance System (ESP32 & Google Sheets)

Sistem absensi berbasis Internet of Things (IoT) menggunakan mikrokontroler ESP32 (Wemos D1 R32), modul RFID RC522, dan layar LCD I2C 16x2. Data kehadiran karyawan atau mahasiswa akan dicatat secara *real-time* ke Google Spreadsheet melalui integrasi Google Apps Script.

---

## Fitur Utama
* **Tap & Go:** Absensi cepat menggunakan kartu atau gantungan kunci RFID (MIFARE).
* **Indikator LCD Real-Time:** Menampilkan status pembacaan, nama, dan divisi pengguna langsung di layar LCD 16x2.
* **Database Cloud:** Terhubung langsung ke Google Sheets sebagai basis data backend tanpa memerlukan server fisik tambahan.
* **Timestamp Otomatis:** Mencatat waktu kehadiran secara presisi.

---

## Komponen Perangkat Keras (Hardware)
1. **Mikrokontroler:** ESP32 (Wemos D1 R32)
2. **RFID Reader:** Modul RC522 (13.56 MHz)
3. **Display:** LCD 16x2 dengan Modul I2C
4. **Konektor:** Kabel Jumper (Female-to-Male / Female-to-Female)
5. **Catu Daya:** Kabel USB / Adaptor 5V

---

## Skema Pengawatan (Wiring Diagram)

### 1. RFID RC522 ke Wemos D1 R32 (SPI)
| Pin RFID RC522 | Pin Wemos D1 R32 | Keterangan |
| :--- | :--- | :--- |
| **VCC** | `3.3V` | Wajib 3.3V |
| **GND** | `GND` | Ground |
| **RST** | `IO4` (D4) | Pin Reset |
| **SDA (SS)** | `IO5` (D5) | SPI Chip Select |
| **MOSI** | `IO23` | SPI MOSI |
| **MISO** | `IO19` | SPI MISO |
| **SCK** | `IO18` | SPI Clock |

### 2. LCD I2C ke Wemos D1 R32 (I2C)
| Pin Modul I2C | Pin Wemos D1 R32 | Keterangan |
| :--- | :--- | :--- |
| **VCC** | `5V` | Daya LCD |
| **GND** | `GND` | Ground |
| **SDA** | `SDA` | Jalur Data I2C |
| **SCL** | `SCL` | Jalur Clock I2C |

---

## Pustaka (Libraries) yang Dibutuhkan
Pastikan library berikut sudah terinstal di **Arduino IDE** Anda:
* `SPI` (Bawaan ESP32)
* `MFRC522` (oleh GithubCommunity / mfrc522)
* `WiFi` & `HTTPClient` (Bawaan ESP32)
* `Wire` (Bawaan ESP32)
* `LiquidCrystal_I2C` (oleh Frank de Brabander)

---

## Cara Penggunaan & Instalasi
1. **Clone repositori ini** atau unduh file kodenya.
2. Buka file `.ino` menggunakan **Arduino IDE**.
3. Masukkan konfigurasi **SSID dan Password WiFi** Anda pada kode program.
4. Salin URL **Google Apps Script Web App** Anda ke dalam variabel `scriptURL`.
5. Pilih board **ESP32 Dev Module** di Arduino IDE, lalu *upload* program ke board Wemos D1 R32.
6. Dekatkan kartu RFID ke modul RC522 dan pantau hasilnya di Serial Monitor serta Google Spreadsheet Anda!
