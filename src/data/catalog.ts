// Full phone catalog for Spec Ledger.
//
// The 76 rows in SUPPLIED_ROWS were supplied by amienigma on 1 Jan 2027 and
// are transcribed exactly as given. They have NOT been independently
// verified against manufacturer documentation the way the four deep-dive
// records in phones.ts have, so the UI labels them as a supplied dataset.
// Values containing "~", battery ranges, and 2026 (unreleased/rumored at
// supply time) models are additionally flagged approximate/unverified.
//
// Two existing deep-dive phones were not in the supplied table and are kept
// in KEPT_ROWS, summarized from their sourced records in phones.ts:
// Nothing Phone (3) and Huawei Pura 80 Pro.

export interface CatalogPhone {
  id: string;
  brand: string;
  model: string;
  year: string;
  soc: string;
  display: string;
  memory: string;
  rearCameras: string;
  frontCamera: string;
  battery: string;
  os: string;
  ip: string;
  /** "supplied" = amienigma's 1 Jan 2027 table; "existing" = kept deep-dive record. */
  origin: "supplied" | "existing";
  /** True when a value is approximate (~, range) or the model is a 2026/unreleased entry. */
  approximate: boolean;
}

const SUPPLIED_ROWS = `Xiaomi|Xiaomi 14|2024|Snapdragon 8 Gen 3|6.36" LTPO OLED 120Hz (1200x2670)|8/12/16GB / 256GB-1TB|50MP Main + 50MP 3.2x Tele + 50MP UW|32MP|4610mAh (90W Wired / 50W Wireless)|Android 14 (HyperOS)|IP68
Xiaomi|Xiaomi 14 Ultra|2024|Snapdragon 8 Gen 3|6.73" LTPO AMOLED 120Hz (1440x3200)|12/16GB / 256GB-1TB|50MP 1" Main + 50MP 3.2x + 50MP 5x + 50MP UW|32MP|5000mAh (90W Wired / 80W Wireless)|Android 14 (HyperOS)|IP68
Xiaomi|Xiaomi 14T Pro|2024|Dimensity 9300+|6.67" AMOLED 144Hz (1220x2712)|12/16GB / 256GB-1TB|50MP Main + 50MP 2.6x Tele + 12MP UW|32MP|5000mAh (120W Wired / 50W Wireless)|Android 14 (HyperOS)|IP68
Xiaomi|Redmi Note 13 Pro+ 5G|2024|Dimensity 7200 Ultra|6.67" AMOLED 120Hz (1220x2712)|8/12/16GB / 256-512GB|200MP Main + 8MP UW + 2MP Macro|16MP|5000mAh (120W Wired)|Android 13 (MIUI 14)|IP68
Xiaomi|Xiaomi 15|2024/2025|Snapdragon 8 Elite|6.36" LTPO OLED 120Hz (1200x2670)|12/16GB / 256GB-1TB|50MP Main + 50MP 2.6x Tele + 50MP UW|32MP|5400mAh (90W Wired / 50W Wireless)|Android 15 (HyperOS 2)|IP68
Xiaomi|Xiaomi 15 Ultra|2025|Snapdragon 8 Elite|6.73" LTPO AMOLED 120Hz (1440x3200)|12/16GB / 256GB-1TB|50MP 1" Main + 50MP 3x + 200MP 4.3x + 50MP UW|32MP|5410mAh (90W Wired / 80W Wireless)|Android 15 (HyperOS 2)|IP68
Xiaomi|Redmi Note 14 Pro+ 5G|2024/2025|Snapdragon 7s Gen 3|6.67" AMOLED 120Hz (1220x2712)|8/12/16GB / 128-512GB|200MP Main + 8MP UW + 2MP Macro|20MP|5110mAh (120W Wired)|Android 14 (HyperOS)|IP68
Xiaomi|Xiaomi 17 Pro|2025/2026|Snapdragon 8 Elite Gen 5|6.3" LTPO AMOLED 120Hz (1440x3200)|12/16GB / 256GB-1TB|50MP Main + 50MP Periscope + 50MP UW|50MP|6300mAh Si/C (100W Wired / 50W Wireless)|Android 16 (HyperOS 3)|IP68
Xiaomi|Xiaomi 17 Pro Max|2025/2026|Snapdragon 8 Elite Gen 5|6.9" LTPO AMOLED 120Hz (1200x2608)|12/16GB / 256GB-1TB|50MP Main + 50MP Periscope + 50MP UW|50MP|7500mAh Si/C (100W Wired / 50W Wireless)|Android 16 (HyperOS 3)|IP68
Xiaomi|Redmi Note 15 5G|2026|Snapdragon 6 Gen 3|6.77" AMOLED 120Hz (1080x2392)|6/8/12GB / 128-512GB|108MP Main + 8MP UW|20MP|5520mAh Si/C (45W Wired)|Android 15 (HyperOS 2)|IP66
Samsung|Galaxy S24|2024|Snapdragon 8 Gen 3 / Exynos 2400|6.2" Dynamic LTPO AMOLED 2X 120Hz|8/12GB / 128-512GB|50MP Main + 10MP 3x Tele + 12MP UW|12MP|4000mAh (25W Wired / 15W Wireless)|Android 14 (One UI 6.1)|IP68
Samsung|Galaxy S24+|2024|Snapdragon 8 Gen 3 / Exynos 2400|6.7" Dynamic LTPO AMOLED 2X 120Hz (QHD+)|12GB / 256-512GB|50MP Main + 10MP 3x Tele + 12MP UW|12MP|4900mAh (45W Wired / 15W Wireless)|Android 14 (One UI 6.1)|IP68
Samsung|Galaxy S24 Ultra|2024|Snapdragon 8 Gen 3|6.8" Dynamic LTPO AMOLED 2X 120Hz (QHD+)|12GB / 256GB-1TB|200MP Main + 50MP 5x + 10MP 3x + 12MP UW|12MP|5000mAh (45W Wired / 15W Wireless)|Android 14 (One UI 6.1)|IP68
Samsung|Galaxy Z Fold6|2024|Snapdragon 8 Gen 3|7.6" Inner + 6.3" Cover LTPO AMOLED 120Hz|12GB / 256GB-1TB|50MP Main + 10MP 3x Tele + 12MP UW|10MP Cover / 4MP UDC|4400mAh (25W Wired / 15W Wireless)|Android 14 (One UI 6.1.1)|IP48
Samsung|Galaxy Z Flip6|2024|Snapdragon 8 Gen 3|6.7" Inner LTPO 120Hz + 3.4" Cover AMOLED|12GB / 256-512GB|50MP Main + 12MP UW|10MP|4000mAh (25W Wired / 15W Wireless)|Android 14 (One UI 6.1.1)|IP48
Samsung|Galaxy A55 5G|2024|Exynos 1480|6.6" Super AMOLED 120Hz (1080x2340)|8/12GB / 128-256GB|50MP Main + 12MP UW + 5MP Macro|32MP|5000mAh (25W Wired)|Android 14 (One UI 6.1)|IP67
Samsung|Galaxy S25|2025|Snapdragon 8 Elite|6.2" Dynamic LTPO AMOLED 2X 120Hz|12GB / 128-512GB|50MP Main + 10MP 3x Tele + 12MP UW|12MP|4000mAh (25W Wired / 15W Wireless)|Android 15 (One UI 7)|IP68
Samsung|Galaxy S25+|2025|Snapdragon 8 Elite|6.7" Dynamic LTPO AMOLED 2X 120Hz (QHD+)|12GB / 256-512GB|50MP Main + 10MP 3x Tele + 12MP UW|12MP|4900mAh (45W Wired / 15W Wireless)|Android 15 (One UI 7)|IP68
Samsung|Galaxy S25 Ultra|2025|Snapdragon 8 Elite|6.9" Dynamic LTPO AMOLED 2X 120Hz (QHD+)|12/16GB / 256GB-1TB|200MP Main + 50MP 5x + 10MP 3x + 50MP UW|12MP|5000mAh (45W Wired / 15W Wireless)|Android 15 (One UI 7)|IP68
Samsung|Galaxy Z Fold7|2025|Snapdragon 8 Elite|8.0" Inner + 6.5" Cover LTPO AMOLED 120Hz|12/16GB / 256GB-1TB|200MP Main + 10MP 3x Tele + 12MP UW|10MP Cover / 4MP UDC|4400mAh (25W Wired / 15W Wireless)|Android 16 (One UI 8)|IP48
Samsung|Galaxy Z Flip7|2025|Exynos 2500 / Snapdragon 8 Elite|6.9" Inner LTPO 120Hz + 4.1" Cover AMOLED|12GB / 256-512GB|50MP Main + 12MP UW|10MP|4300mAh (25W Wired / 15W Wireless)|Android 16 (One UI 8)|IP48
Samsung|Galaxy A56 5G|2025|Exynos 1580|6.7" Super AMOLED 120Hz (1080x2340)|8/12GB / 128-256GB|50MP Main + 12MP UW + 5MP Macro|12MP|5000mAh (45W Wired)|Android 15 (One UI 7)|IP67
Samsung|Galaxy S26|2026|Snapdragon 8 Elite Gen 5 / Exynos 2600|6.3" Dynamic LTPO AMOLED 2X 120Hz|12GB / 256-512GB|50MP Main + 10MP 3x Tele + 12MP UW|12MP|4300mAh (25W Wired / 15W Wireless)|Android 16 (One UI 8.5)|IP68
Samsung|Galaxy S26+|2026|Snapdragon 8 Elite Gen 5 / Exynos 2600|6.7" Dynamic LTPO AMOLED 2X 120Hz (QHD+)|12GB / 256-512GB|50MP Main + 10MP 3x Tele + 12MP UW|12MP|4900mAh (45W Wired / 15W Wireless)|Android 16 (One UI 8.5)|IP68
Samsung|Galaxy S26 Ultra|2026|Snapdragon 8 Elite Gen 5|6.9" Dynamic LTPO AMOLED 2X 120Hz (QHD+)|12/16GB / 256GB-1TB|200MP Main + 50MP 5x + 10MP 3x + 50MP UW|12MP|5000mAh (60W Wired / 25W Wireless)|Android 16 (One UI 8.5)|IP68
Samsung|Galaxy Z Fold8|2026|Snapdragon 8 Elite Gen 5|7.6" Inner + 5.5" Cover LTPO AMOLED 120Hz|12/16GB / 256GB-1TB|50MP Main + 50MP UW + 10MP 3x Tele|10MP|4800mAh (45W Wired / 20W Wireless)|Android 17 (One UI 9)|IP48
Samsung|Galaxy Z Flip8|2026|Snapdragon 8 Elite Gen 5|6.9" Inner LTPO 120Hz + 4.1" Cover AMOLED|12GB / 256-512GB|50MP Main + 12MP UW|10MP|4300mAh (25W Wired / 15W Wireless)|Android 17 (One UI 9)|IP48
Huawei|Pura 70|2024|Kirin 9000S1 / 9010|6.6" LTPO OLED 120Hz (1256x2760)|12GB / 256GB-1TB|50MP Main + 12MP 5x Periscope + 13MP UW|13MP|4900mAh (66W Wired / 50W Wireless)|HarmonyOS 4.2 / EMUI 14.2|IP68
Huawei|Pura 70 Ultra|2024|Kirin 9010|6.8" LTPO OLED 120Hz (1260x2844)|16GB / 512GB-1TB|50MP 1" Retractable + 50MP 3.5x + 40MP UW|13MP|5200mAh (100W Wired / 80W Wireless)|HarmonyOS 4.2 / EMUI 14.2|IP68
Huawei|Mate 70 Pro|2024|Kirin 9020|6.9" LTPO OLED 120Hz (1316x2832)|12GB / 256GB-1TB|50MP Main + 48MP 4x Macro Tele + 40MP UW|13MP + 3D ToF|5500mAh (100W Wired / 80W Wireless)|HarmonyOS 4.3|IP68/IP69
Huawei|Mate X6|2024|Kirin 9020|7.93" Inner + 6.45" Cover LTPO OLED 120Hz|12/16GB / 256GB-1TB|50MP Main + 48MP 4x Tele + 40MP UW|8MP Inner / 8MP Cover|5110mAh (66W Wired / 50W Wireless)|HarmonyOS 4.3|IPX8
Huawei|Pura 80|2025|Kirin 9010 / 9020|6.6" LTPO OLED 120Hz (1256x2760)|12GB / 256-512GB|50MP Main + 12MP 5x Periscope + 13MP UW|13MP|5600mAh (66W Wired / 50W Wireless)|HarmonyOS 5.1|IP68/IP69
Huawei|Pura 80 Ultra|2025|Kirin 9020|6.8" LTPO OLED 120Hz (1276x2848)|16GB / 512GB-1TB|50MP 1" Main + 50MP 3.7x + 12.5MP 9.4x + 40MP UW|13MP|5170mAh (100W Wired / 80W Wireless)|HarmonyOS 5.1|IP68/IP69
Tecno|Camon 30 Premier 5G|2024|Dimensity 8200 Ultimate|6.77" LTPO AMOLED 120Hz (1264x2780)|12GB / 512GB|50MP Main + 50MP 3x Periscope + 50MP UW|50MP|5000mAh (70W Wired)|Android 14 (HiOS 14)|IP54
Tecno|Phantom V Fold2|2024|Dimensity 9000+|7.85" Inner + 6.42" Cover LTPO AMOLED 120Hz|12GB / 512GB|50MP Main + 50MP 2x Tele + 50MP UW|32MP Inner / 32MP Cover|5750mAh (70W Wired / 15W Wireless)|Android 14 (HiOS 14 Fold)|IP54
Tecno|Phantom V Flip2|2024|Dimensity 8020|6.9" Inner LTPO 120Hz + 3.64" Cover AMOLED|8GB / 256GB|50MP Main + 50MP UW|32MP|4720mAh (70W Wired)|Android 14 (HiOS 14)|Splash-resistant
Tecno|Camon 40 Pro 5G|2025|Dimensity 7300|6.78" AMOLED 144Hz (1080x2436)|8/12GB / 256GB|50MP Main + 8MP UW|50MP|5200mAh (45W Wired)|Android 15 (HiOS 15)|IP68/IP69
Tecno|Camon 50 Ultra|2026|Dimensity 7400|6.78" Curved AMOLED 144Hz|12GB / 256-512GB|50MP Main + 50MP 3x Tele + 8MP UW|50MP|5500mAh (45W Wired)|Android 16 (HiOS 16)|IP68/IP69
OPPO|Find X7 Ultra|2024|Snapdragon 8 Gen 3|6.82" LTPO AMOLED 120Hz (1440x3168)|12/16GB / 256-512GB|50MP 1" Main + 50MP 2.8x + 50MP 6x + 50MP UW|32MP|5000mAh (100W Wired / 50W Wireless)|Android 14 (ColorOS 14)|IP68
OPPO|Reno12 Pro 5G|2024|Dimensity 7300-Energy|6.7" AMOLED 120Hz (1080x2412)|12GB / 256-512GB|50MP Main + 50MP 2x Tele + 8MP UW|50MP|5000mAh (80W Wired)|Android 14 (ColorOS 14.1)|IP65
OPPO|Find X8|2024|Dimensity 9400|6.59" LTPO AMOLED 120Hz (1256x2760)|12/16GB / 256GB-1TB|50MP Main + 50MP 3x Periscope + 50MP UW|32MP|5630mAh Si/C (80W Wired / 50W Wireless)|Android 15 (ColorOS 15)|IP68/IP69
OPPO|Find X8 Pro|2024|Dimensity 9400|6.78" LTPO AMOLED 120Hz (1264x2780)|12/16GB / 256GB-1TB|50MP Main + 50MP 3x + 50MP 6x + 50MP UW|32MP|5910mAh Si/C (80W Wired / 50W Wireless)|Android 15 (ColorOS 15)|IP68/IP69
OPPO|Reno13 Pro 5G|2024/2025|Dimensity 8350|6.83" AMOLED 120Hz (1272x2800)|12/16GB / 256GB-1TB|50MP Main + 50MP 3.5x Tele + 8MP UW|50MP|5800mAh (80W Wired / 50W Wireless)|Android 15 (ColorOS 15)|IP68/IP69
OPPO|Find X9|2025/2026|Dimensity 9500|6.59" AMOLED 120Hz (1256x2760)|12/16GB / 256GB-1TB|50MP Main + 50MP Periscope + 50MP UW|32MP|7025mAh Si/C (80W Wired / 50W Wireless)|Android 16 (ColorOS 16)|IP68/IP69
Vivo|X100 Pro|2024|Dimensity 9300|6.78" LTPO AMOLED 120Hz (1260x2800)|12/16GB / 256GB-1TB|50MP 1" Main + 50MP 4.3x Periscope + 50MP UW|32MP|5400mAh (100W Wired / 50W Wireless)|Android 14 (Funtouch 14)|IP68
Vivo|V40 Pro|2024|Dimensity 9200+|6.78" AMOLED 120Hz (1260x2800)|8/12GB / 256-512GB|50MP Main + 50MP 2x Tele + 50MP UW|50MP|5500mAh (80W Wired)|Android 14 (Funtouch 14)|IP68/IP69
Vivo|X200|2024|Dimensity 9400|6.67" AMOLED 120Hz (1260x2800)|12/16GB / 256GB-1TB|50MP Main + 50MP 3x Periscope + 50MP UW|32MP|5800mAh Si/C (90W Wired)|Android 15 (Funtouch 15)|IP68/IP69
Vivo|X200 Pro|2024|Dimensity 9400|6.78" LTPO AMOLED 120Hz (1260x2800)|12/16GB / 256GB-1TB|50MP Main + 200MP 3.7x Periscope + 50MP UW|32MP|6000mAh Si/C (90W Wired / 30W Wireless)|Android 15 (Funtouch 15)|IP68/IP69
Vivo|V50|2025|Snapdragon 7 Gen 3|6.77" AMOLED 120Hz (1080x2392)|8/12GB / 128-512GB|50MP Main + 50MP UW|50MP|6000mAh Si/C (90W Wired)|Android 15 (Funtouch 15)|IP68/IP69
Vivo|X300|2025/2026|Dimensity 9500|6.31" AMOLED 120Hz (1216x2640)|12/16GB / 256-512GB|200MP Main + 50MP Periscope + 50MP UW|32MP|6040mAh Si/C (90W Wired)|Android 16 (OriginOS 6)|IP68/IP69
Vivo|X300 Pro|2025/2026|Dimensity 9500|6.78" LTPO AMOLED 120Hz (1260x2800)|12/16GB / 256GB-1TB|50MP Main + 200MP Periscope + 50MP UW|50MP|6500mAh Si/C (90W Wired / 40W Wireless)|Android 16 (OriginOS 6)|IP68/IP69
Nothing|Phone (2a)|2024|Dimensity 7200 Pro|6.7" AMOLED 120Hz (1084x2412)|8/12GB / 128-256GB|50MP Main + 50MP UW|32MP|5000mAh (45W Wired)|Android 14 (Nothing OS 2.5)|IP54
Nothing|Phone (2a) Plus|2024|Dimensity 7350 Pro|6.7" AMOLED 120Hz (1084x2412)|8/12GB / 256GB|50MP Main + 50MP UW|50MP|5000mAh (50W Wired)|Android 14 (Nothing OS 2.6)|IP54
Nothing|Phone (3a)|2025|Snapdragon 7s Gen 3|6.77" AMOLED 120Hz (1080x2392)|8/12GB / 128-256GB|50MP Main + 50MP 2x Tele + 8MP UW|32MP|5000mAh (50W Wired)|Android 15 (Nothing OS 3.1)|IP64
Nothing|Phone (3a) Pro|2025|Snapdragon 7s Gen 3|6.77" AMOLED 120Hz (1080x2392)|8/12GB / 128-256GB|50MP Main + 50MP 3x Periscope + 8MP UW|50MP|5000mAh (50W Wired)|Android 15 (Nothing OS 3.1)|IP64
Nothing|Phone (4a)|2026|Snapdragon 7s Gen 4|6.78" AMOLED 120Hz (1224x2720)|8/12GB / 128-256GB|50MP Main + 50MP 3.5x Periscope + 8MP UW|32MP|5080mAh (50W Wired)|Android 16 (Nothing OS 4)|IP64
HONOR|Magic6 Pro|2024|Snapdragon 8 Gen 3|6.8" LTPO OLED 120Hz (1280x2800)|12/16GB / 256GB-1TB|50MP Main + 180MP 2.5x Periscope + 50MP UW|50MP + 3D ToF|5600mAh Si/C (80W Wired / 66W Wireless)|Android 14 (MagicOS 8)|IP68
HONOR|HONOR 200 Pro|2024|Snapdragon 8s Gen 3|6.78" OLED 120Hz (1224x2700)|12/16GB / 256GB-1TB|50MP Main + 50MP 2.5x Tele + 12MP UW|50MP + 2MP|5200mAh Si/C (100W Wired / 66W Wireless)|Android 14 (MagicOS 8)|IP65
HONOR|Magic7 Pro|2024/2025|Snapdragon 8 Elite|6.8" LTPO OLED 120Hz (1280x2800)|12/16GB / 256GB-1TB|50MP Main + 200MP 3x Periscope + 50MP UW|50MP + 3D ToF|5850mAh Si/C (100W Wired / 80W Wireless)|Android 15 (MagicOS 9)|IP68/IP69
HONOR|HONOR 300 Pro|2024/2025|Snapdragon 8 Gen 3|6.78" AMOLED 120Hz (1224x2700)|12/16GB / 256-512GB|50MP Main + 50MP 3x Tele + 12MP UW|50MP + 2MP|5300mAh Si/C (100W Wired / 80W Wireless)|Android 15 (MagicOS 9)|IP65
HONOR|Magic8|2025/2026|Snapdragon 8 Elite Gen 5|6.58" LTPO OLED 120Hz (1256x2760)|12/16GB / 256GB-1TB|50MP Main + 50MP Periscope + 50MP UW|50MP|7000mAh Si/C (90W Wired / Wireless)|Android 16 (MagicOS 10)|IP68/IP69
Apple|iPhone 16|2024|Apple A18|6.1" Super Retina XDR OLED 60Hz (1179x2556)|8GB / 128-512GB|48MP Main + 12MP UW|12MP + SL 3D|3561mAh (25W MagSafe / USB-C PD)|iOS 18|IP68
Apple|iPhone 16 Plus|2024|Apple A18|6.7" Super Retina XDR OLED 60Hz (1290x2796)|8GB / 128-512GB|48MP Main + 12MP UW|12MP + SL 3D|4674mAh (25W MagSafe / USB-C PD)|iOS 18|IP68
Apple|iPhone 16 Pro|2024|Apple A18 Pro|6.3" LTPO Super Retina XDR OLED 120Hz (1206x2622)|8GB / 128GB-1TB|48MP Main + 12MP 5x Tetraprism + 48MP UW|12MP + SL 3D|3582mAh (25W MagSafe / USB-C PD)|iOS 18|IP68
Apple|iPhone 16 Pro Max|2024|Apple A18 Pro|6.9" LTPO Super Retina XDR OLED 120Hz (1320x2868)|8GB / 256GB-1TB|48MP Main + 12MP 5x Tetraprism + 48MP UW|12MP + SL 3D|4685mAh (25W MagSafe / USB-C PD)|iOS 18|IP68
Apple|iPhone 17|2025|Apple A19|6.3" LTPO Super Retina XDR OLED 120Hz|8GB / 128-512GB|48MP Main + 48MP UW|18MP + SL 3D|~3600mAh (25W MagSafe / USB-C PD)|iOS 26|IP68
Apple|iPhone 17 Pro|2025|Apple A19 Pro|6.3" LTPO Super Retina XDR OLED 120Hz (1206x2622)|12GB / 256GB-1TB|48MP Main + 48MP 4x Periscope + 48MP UW|18MP + SL 3D|~3900mAh (25W MagSafe / USB-C PD)|iOS 26|IP68
Apple|iPhone 17 Pro Max|2025|Apple A19 Pro|6.9" LTPO Super Retina XDR OLED 120Hz (1320x2868)|12GB / 256GB-2TB|48MP Main + 48MP 4x Periscope + 48MP UW|18MP + SL 3D|4823-5088mAh (25W MagSafe / USB-C PD)|iOS 26|IP68
Apple|iPhone 17e|2026|Apple A19|6.1" Super Retina XDR OLED 60Hz|8GB / 128-512GB|48MP Main|12MP + SL 3D|~4000mAh (MagSafe / USB-C PD)|iOS 26|IP68
Apple|iPhone 18 Pro|2026|Apple A20 Pro|6.3" LTPO Super Retina XDR OLED 120Hz|12GB / 256GB-1TB|48MP Variable-Aperture Main + 48MP Tele + 48MP UW|18MP + SL 3D|~4100mAh (MagSafe / USB-C PD)|iOS 27|IP68
Apple|iPhone 18 Pro Max|2026|Apple A20 Pro|6.9" LTPO Super Retina XDR OLED 120Hz|12GB / 256GB-2TB|48MP Variable-Aperture Main + 48MP Tele + 48MP UW|18MP + SL 3D|~5200mAh (MagSafe / USB-C PD)|iOS 27|IP68
Apple|iPhone Duo (Fold)|2026|Apple A20 Pro|7.6" Inner + 5.4" Cover Super Retina XDR 120Hz|12GB / 256GB-1TB|48MP Main + 48MP UW|12MP Cover / Under-Display|Dual-Cell (MagSafe / USB-C PD)|iOS 27|IPX8
Sony|Xperia 1 VI|2024|Snapdragon 8 Gen 3|6.5" LTPO OLED 120Hz (1080x2340)|12/16GB / 256-512GB|48MP Main + 12MP 3.5x-7.1x Tele + 12MP UW|12MP|5000mAh (30W Wired / 15W Wireless)|Android 14|IP65/IP68
Sony|Xperia 10 VI|2024|Snapdragon 6 Gen 1|6.1" OLED 60Hz (1080x2520)|8GB / 128GB|48MP Main + 8MP UW|8MP|5000mAh (30W Wired)|Android 14|IP65/IP68
Sony|Xperia 1 VII|2025|Snapdragon 8 Elite|6.5" LTPO OLED 120Hz (1080x2340)|12/16GB / 256-512GB|48MP Main + 12MP Continuous Tele + 12MP UW|12MP|5000mAh (30W Wired / 15W Wireless)|Android 15|IP65/IP68
Sony|Xperia 10 VII|2025|Snapdragon 6 Gen 3|6.1" OLED 120Hz (1080x2340)|8GB / 128GB|50MP Main + 13MP UW|8MP|5000mAh (30W Wired)|Android 15|IP68`;

function slug(brand: string, model: string): string {
  return `${brand}-${model}`
    .toLowerCase()
    .replace(/\+/g, "-plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isApproximate(row: string, year: string): boolean {
  return (
    row.includes("~") ||
    /\d+-\d+mAh/.test(row) ||
    row.includes("Dual-Cell") ||
    year.includes("2026")
  );
}

const supplied: CatalogPhone[] = SUPPLIED_ROWS.trim()
  .split("\n")
  .map((line) => {
    const [brand, model, year, soc, display, memory, rearCameras, frontCamera, battery, os, ip] =
      line.split("|");
    return {
      id: slug(brand, model),
      brand,
      model,
      year,
      soc,
      display,
      memory,
      rearCameras,
      frontCamera,
      battery,
      os,
      ip,
      origin: "supplied" as const,
      approximate: isApproximate(line, year),
    };
  });

// Existing deep-dive phones not present in the supplied table, kept and
// summarized from their sourced records in phones.ts (see the deep-dive
// sections below the catalog for the full sourced facts).
const kept: CatalogPhone[] = [
  {
    id: "nothing-phone-3",
    brand: "Nothing",
    model: "Phone (3)",
    year: "2025",
    soc: "Snapdragon 8s Gen 4",
    display: '6.67" AMOLED 120Hz (1260x2800)',
    memory: "12/16GB / 256-512GB",
    rearCameras: "50MP Main + 50MP 3x Periscope + 50MP UW",
    frontCamera: "50MP",
    battery: "5150mAh intl. / 5500mAh India (65W Wired / 15W Wireless)",
    os: "Android 15 (Nothing OS 3.5)",
    ip: "IP68",
    origin: "existing",
    approximate: false,
  },
  {
    id: "huawei-pura-80-pro",
    brand: "Huawei",
    model: "Pura 80 Pro",
    year: "2025",
    soc: "Kirin 9020",
    display: '6.8" LTPO OLED 120Hz (1276x2848)',
    memory: "12GB / 256GB-1TB",
    rearCameras: '50MP 1" Main + 48MP 4x Macro Tele + 40MP UW',
    frontCamera: "13MP",
    battery: "5700mAh China / 5170mAh intl. (100W Wired / 80W Wireless)",
    os: "HarmonyOS 5.1 (China) / EMUI 15 (intl.)",
    ip: "IP68/IP69",
    origin: "existing",
    approximate: false,
  },
];

export const catalog: CatalogPhone[] = [...supplied, ...kept].sort(
  (a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model),
);

export const catalogBrands: string[] = Array.from(
  new Set(catalog.map((p) => p.brand)),
).sort();

export const SUPPLIED_COUNT = supplied.length;
export const CATALOG_COUNT = catalog.length;
