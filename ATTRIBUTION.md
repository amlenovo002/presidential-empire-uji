# Atribusi data dan pustaka

| Komponen | Sumber | Lisensi | Penggunaan komersial |
| --- | --- | --- | --- |
| Batas negara (Admin 0, 1:50m, v5.2.0-pre) | Natural Earth — naturalearthdata.com | Domain publik | Diizinkan |
| MapLibre GL JS 6.21.0 | github.com/maplibre/maplibre-gl-js | BSD 3-Clause | Diizinkan, wajib menyertakan lisensi (`LICENSE-maplibre-gl.txt` di build) |
| Batas kabupaten/kota Indonesia (paket peta, Fase 2B) | geoBoundaries IDN ADM2 (gbOpen, commit 8ce2700); sumber BPS, WFP, OCHA ROAP; tahun batas 2020 menurut metadata | CC BY 3.0 IGO (https://creativecommons.org/licenses/by/3.0/igo/) | Diizinkan dengan atribusi dan URI lisensi; geometri disederhanakan dan provinsi dibentuk dari gabungan kab/kota (perubahan dinyatakan) |
| Kode dan nama wilayah (5 tingkat) | Kepmendagri No. 300.2.2-2430 Tahun 2025, kompilasi cahyadsn/wilayah (commit c2eff08) | Kompilasi MIT; isi dokumen resmi pemerintah | Diizinkan |
| Luas provinsi | Badan Informasi Geospasial, surat No. B-16.10/DIGD-BIG/IGD.04.04/12/2024, dikutip kompilasi yang sama | Fakta resmi yang dikutip | Diizinkan |
| pmtiles 4.5.0 (pembaca, dibundel) | github.com/protomaps/PMTiles | BSD 3-Clause | Diizinkan, lisensi di `LICENSE-pmtiles.txt` |
| fflate (dependensi pmtiles, dibundel) | github.com/101arrowz/fflate | MIT | Diizinkan, lisensi di `LICENSE-fflate.txt` |
| mapshaper, geojson-vt, vt-pbf, pmtiles (Python) | Alat build data, tidak ikut didistribusikan | MPL-2.0, ISC, MIT, BSD 3-Clause | Diizinkan |

Teks atribusi di dalam game: "Batas negara: Natural Earth (domain publik)". Setelah paket peta Indonesia terpasang, peta juga menampilkan atribusi geoBoundaries beserta tautan lisensi CC BY 3.0 IGO dan keterangan bahwa geometri disederhanakan, dan bagian "Wilayah Indonesia" menampilkan sumber kode, batas, dan luas.

Batas enam provinsi Papua (hasil pemekaran 2022) dibentuk dari gabungan batas kab/kota dan ditandai **indikatif** di peta. Kecamatan dan desa/kelurahan tidak punya poligon (ADR-0014 Opsi C).

Batas Natural Earth adalah batas de facto. Wilayah sengketa di peta tidak mencerminkan posisi resmi PRESIDENTIAL EMPIRE.

Tidak dipakai: GADM (lisensinya melarang penggunaan komersial dan redistribusi tanpa izin).
