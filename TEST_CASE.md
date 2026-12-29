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
