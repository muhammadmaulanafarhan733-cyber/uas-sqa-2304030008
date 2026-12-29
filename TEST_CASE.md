# Dokumentasi Pengujian

## Pengujian Versi 1.0.0

Tanggal pengujian: 29 Desember 2026
Metode: Black-Box Testing
Lingkungan: Windows, Microsoft Edge, Live Server

| ID    | Skenario           | Expected Result                      | Actual Result             | Status |
| ----- | ------------------ | ------------------------------------ | ------------------------- | ------ |
| TC-01 | 10 + 5             | 15                                   | 15                        | PASS   |
| TC-02 | 10 - 5             | 5                                    | 5                         | PASS   |
| TC-03 | 10 x 5             | 50                                   | 50                        | PASS   |
| TC-04 | 10 / 5             | 2                                    | 2                         | PASS   |
| TC-05 | 10 / 0             | Pesan kesalahan pembagian dengan nol | Infinity                  | FAIL   |
| TC-06 | Input angka kosong | Masukkan angka yang valid            | Masukkan angka yang valid | PASS   |

## Rekapitulasi

- Total pengujian: 6
- PASS: 5
- FAIL: 1
- Persentase keberhasilan: 83,33%
- Persentase kegagalan: 16,67%

## Temuan

Pembagian dengan nol menghasilkan Infinity karena belum
terdapat validasi khusus terhadap nilai pembagi nol.

Perbaikan direncanakan pada versi berikutnya.

## Pengujian Fitur Clear

Tanggal pengujian: 29 Desember 2026
Branch: feature/clear-button

| ID    | Skenario                                        | Expected Result                                                          | Actual Result                                                            | Status |
| ----- | ----------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------ |
| TC-07 | Menekan tombol Clear setelah perhitungan 10 x 5 | Kedua input kosong, operator kembali ke penjumlahan, dan hasil menjadi 0 | Kedua input kosong, operator kembali ke penjumlahan, dan hasil menjadi 0 | PASS   |

## Retesting dan Regression Testing

- Tanggal pengujian: 29 Desember 2026
- Waktu pengujian: 15.52 - 15.55 WIB
- Change Request: CR-80-01
- Branch: fix/division-by-zero

| ID       | Skenario                                 | Expected Result                             | Actual Result                               | Status |
| -------- | ---------------------------------------- | ------------------------------------------- | ------------------------------------------- | ------ |
| TC-05-R1 | 10 / 0                                   | Pesan kesalahan pembagian nol               | Pembagian dengan nol tidak diperbolehkan    | PASS   |
| TC-08    | 0 / 0                                    | Pesan kesalahan pembagian nol               | Pembagian dengan nol tidak diperbolehkan    | PASS   |
| TC-09    | 0 / 5                                    | 0                                           | 0                                           | PASS   |
| TC-01    | 10 + 5                                   | 15                                          | 15                                          | PASS   |
| TC-02    | 10 - 5                                   | 5                                           | 5                                           | PASS   |
| TC-03    | 10 x 5                                   | 50                                          | 50                                          | PASS   |
| TC-04    | 10 / 5                                   | 2                                           | 2                                           | PASS   |
| TC-06    | Angka pertama kosong, pembagian dengan 5 | Pesan validasi input                        | Masukkan angka yang valid                   | PASS   |
| TC-07    | Menekan tombol Clear                     | Input kosong, operator penjumlahan, hasil 0 | Input kosong, operator penjumlahan, hasil 0 | PASS   |

## Rekapitulasi Hasil Pengujian Ulang

- Total pengujian: 9
- PASS: 9
- FAIL: 0
- Persentase keberhasilan: 100%

Berdasarkan skenario yang diuji, bug pembagian dengan nol
berhasil diperbaiki dan fungsi lainnya tetap berjalan.
