# Smart Egg Incubator — Engineering Journal

**Team No. 12** · **Sanjivani University** · **Academic Year 2026–2027**  
**Project Guide:** Dr. Kiran Wakchaure  
**Program:** Makerspace Engineering Project

---

## Project Overview

This repository hosts the static engineering documentation website for the **Smart Egg Incubator** prototype.

- **Controller:** Arduino Nano
- **Sensing:** DHT22 temperature and relative humidity sensor
- **Heating Control:** Relay module switching two 60 W bulbs (120 W total nominal heating load) based on programmed temperature thresholds (`<= 36.5 °C` ON, hysteresis hold between thresholds, `>= 37.5 °C` OFF)
- **Peripherals:** 16×2 I2C LCD display, circulation fan, and buzzer
- **Manual Operations:** Egg turning and humidity management (water tray) are currently performed manually
- **Capacity & Trial Scope:** 20-egg reported tray capacity; 6 eggs in reported trial; reported enclosure footprint ~45 × 45 cm (subject to confirmation)

---

## Folder Structure

```text
smart-egg-incubator/
├── index.html                        # Main single-page engineering journal (edit text & links here)
├── .nojekyll                          # Ensures GitHub Pages serves static files cleanly
├── README.md                         # Setup, editing, and GitHub Pages deployment guide
├── css/
│   └── styles.css                    # Responsive styling, navy/teal theme, tables & modals
├── js/
│   └── main.js                       # Navigation, interactive flowchart, filters, lightbox & code copy
├── images/                           # Replace .svg placeholders with your real .jpg / .png photos
│   ├── hero-prototype.svg
│   ├── journey-01-idea.svg ... journey-10-final.svg
│   ├── cad-*.svg, mech-*.svg
│   ├── electronics-wiring-diagram.svg, electronics-hardware-setup.svg
│   ├── gallery-*.svg
│   └── team-guide.svg, team-member-1.svg ... team-member-4.svg
├── code/
│   └── smart_egg_incubator_placeholder.ino   # Replace with your verified final Arduino Nano sketch
├── docs/                             # Place Project Report PDF and Project Poster PDF here
└── cad/                              # Place CAD files (.step, .stl, .dwg, .zip) here
```

---

## How to Run Locally

Because this site uses pure HTML, CSS, and JavaScript with no build step required, you can preview it immediately:

### Option 1: Open directly in a browser
1. Open the `smart-egg-incubator` folder.
2. Double-click `index.html` to open it in Chrome, Edge, or Firefox.

### Option 2: Run a local HTTP server (recommended)
If you have Python or VS Code installed:

- **Using VS Code:** Install the *Live Server* extension, right-click `index.html`, and select **Open with Live Server**.
- **Using Python:**
  ```bash
  cd smart-egg-incubator
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.

---

## How to Replace Placeholders With Your Real Data

1. **Images (`images/`):**
   - Save your real `.jpg` or `.png` photos inside the `images/` folder (for example, `images/hero-prototype.jpg`).
   - Open `index.html`, search for the matching `.svg` filename (for example, `images/hero-prototype.svg`), and change it to `images/hero-prototype.jpg`.
   - Keep filenames lowercase without spaces (use hyphens like `gallery-wiring.jpg`) so links never break on GitHub Pages.

2. **Team Names, Dates & Test Logs (`index.html`):**
   - Search `index.html` for `TBD` or `[Placeholder` to fill in:
     - Team Member 1–4 names, roll numbers, and responsibilities (`#team`)
     - Project Journey dates and notes (`#project-journey`)
     - Verified enclosure dimensions and materials (`#mechanical-design`)
     - Component specifications in the Component Register (`#components`)
     - Experimental test readings in the Verification Test Log (`#testing-results`)

3. **Arduino Code (`index.html` & `code/`):**
   - Save your final verified `.ino` file inside `code/` (e.g., `code/smart_egg_incubator.ino`).
   - Update the download link in `#documentation-resources` inside `index.html`.
   - Paste the same verified code inside `<code id="arduinoCodeBlock">` in `index.html`, and fill in the four explanation cards (`Sensor Reading Logic`, `Relay Control Logic`, `LCD Display Logic`, `Buzzer Logic`) plus the `Buzzer` and `Invalid Sensor Reading` notes in `#electronics-control`.

4. **PDFs, CAD Files & Video (`docs/`, `cad/`, `index.html`):**
   - Copy your Project Report PDF and Poster into `docs/` and CAD archive into `cad/`.
   - In `#documentation-resources` inside `index.html`, update each `href="#..."` to point to the file path (for example `href="docs/Smart-Egg-Incubator-Report.pdf"`) or your video URL (`https://youtu.be/...`), and remove `data-placeholder-link`.

---

## How to Upload to GitHub & Enable GitHub Pages

1. **Create a GitHub Repository:**
   - Sign in to [GitHub](https://github.com) as **`saisinare0099-abs`** and click **New repository**.
   - Name it `smart-egg-incubator`, set it to **Public**, and click **Create repository**.

2. **Upload Project Files (Web Browser Method — Easiest for Beginners):**
   - On the new repository page, click **uploading an existing file**.
   - Drag and drop everything *inside* `smart-egg-incubator/` (`index.html`, `.nojekyll`, `README.md`, `css/`, `js/`, `images/`, `video/`, `code/`, `docs/`, `cad/`).
   - Add a commit message such as `Initial commit: Smart Egg Incubator engineering journal` and click **Commit changes**.

   *(Alternative Git CLI method:)*
   ```bash
   cd smart-egg-incubator
   git init
   git add .
   git commit -m "Initial commit: Smart Egg Incubator engineering journal"
   git branch -M main
   git remote add origin https://github.com/saisinare0099-abs/smart-egg-incubator.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Open your repository on GitHub and go to **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
   - Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
   - Wait 1–2 minutes and refresh the **Pages** settings screen. Your live site URL will appear at:
     `https://saisinare0099-abs.github.io/smart-egg-incubator/`
# 8. Economic Analysis, Market Research and Customer Benefits

## 8.1 Product Overview

The Smart Egg Incubator is a semi-automatic egg incubation system designed for small-scale poultry farmers.

The proposed product has the following specifications:

| Parameter | Specification |
|---|---|
| Egg Capacity | 20–30 Eggs |
| Temperature Control | Automatic |
| Humidity Control | Automatic |
| Egg Turning | Manual |
| Heating System | 12V, 100W PTC Heater |
| Air Circulation | 12V DC Fan |
| Controller | Arduino Nano |
| Sensor | DHT22 |
| Display | 16×2 I2C LCD |
| Project Status | Working Prototype |

The main objective is to provide an affordable and convenient egg incubation solution for small poultry businesses.

## 8.2 Market Research and Competitor Analysis

Before deciding the selling price, existing egg incubators available in the Indian market were studied.

A 24-egg incubator listed by NKSP Enterprises, Maharashtra, costs approximately ₹5,599. It includes digital temperature and humidity control and an automatic egg-turning mechanism.

Our product has a similar small-scale application, with automatic humidity control but manual egg turning.

Therefore, the selling price should be competitive with existing products.

**Proposed Selling Price: ₹4,999 per unit.**

This is a proposed introductory price, not a confirmed market transaction.

## 8.3 Estimated Manufacturing Cost

The manufacturing cost includes electronic components, the incubator body, assembly, testing and packaging.

| Sr. No. | Component | Estimated Cost |
|---|---|---:|
| 1 | Insulated Incubator Box | ₹550 |
| 2 | Egg Tray and Mesh | ₹150 |
| 3 | Arduino Nano | ₹189 |
| 4 | DHT22 Sensor | ₹129 |
| 5 | 16×2 I2C LCD | ₹223 |
| 6 | 12V 100W PTC Heater | ₹500 |
| 7 | 12V DC Fan | ₹200 |
| 8 | Automatic Humidity Control Hardware | ₹400 |
| 9 | 12V 15A Power Supply | ₹825 |
| 10 | Buck Converter | ₹80 |
| 11 | Relay, Fuse, Wiring and Switches | ₹300 |
| 12 | Assembly Labour | ₹250 |
| 13 | Testing and Calibration | ₹200 |
| 14 | Packaging | ₹120 |
| 15 | Warranty and Overhead Provision | ₹150 |
| | **Total Estimated Manufacturing Cost** | **₹4,266** |

Note: These are preliminary cost estimates. Selected electronic component prices are based on online supplier listings, while fabricated parts, assembly and other items require actual quotations.

## 8.4 Selling Price and Profit Analysis

The proposed selling price is ₹4,999.

| Particulars | Amount |
|---|---:|
| Selling Price | ₹4,999 |
| Estimated Manufacturing Cost | ₹4,266 |
| Gross Profit per Unit | ₹733 |
| Gross Profit Margin | 14.7% |

**Formula:**

Gross Profit = Selling Price − Manufacturing Cost

Gross Profit = ₹4,999 − ₹4,266

Gross Profit = ₹733

Gross Profit Margin = (Gross Profit / Selling Price) × 100

Gross Profit Margin = 14.7%

The calculation does not include additional distribution expenses, applicable taxes or dealer commissions.

## 8.5 Economic Benefits for Poultry Farmers

Before purchasing an incubator, a small poultry farmer may depend on external hatcheries or purchase ready-made day-old chicks.

After purchasing the Smart Egg Incubator, the farmer can hatch their own fertilized eggs and manage the incubation process locally.

The major benefits include:

1. Reduced dependency on external hatcheries.
2. Reduced transportation requirements for eggs.
3. Better monitoring of temperature and humidity.
4. Automatic humidity control.
5. Greater control over the egg-hatching schedule.
6. Potential reduction in the cost of purchasing ready-made chicks.
7. Convenient egg incubation at the farmer's own location.

These benefits depend on the farmer having access to suitable fertile eggs and maintaining proper incubation conditions.

## 8.6 Cost Analysis Before and After Purchasing the Product

### A. Before Purchasing the Incubator

A farmer who needs 20 day-old chicks may purchase them from an external poultry supplier.

For financial comparison, a chick price of ₹25 is used as a reference.

| Particulars | Amount |
|---|---:|
| Number of Chicks | 20 |
| Reference Price per Chick | ₹25 |
| Total Purchase Cost | ₹500 |

Local supplier listings in Chhatrapati Sambhajinagar show different chick prices, approximately ₹18–₹40 per chick depending on the breed and supplier.

Therefore, the actual purchase cost for 20 chicks may range from ₹360 to ₹800.

### B. After Purchasing the Incubator

Assume that the farmer uses 25 good-quality fertilized chicken eggs.

For this example, an 80% hatching rate is assumed.

Number of chicks = 25 × 80%

Number of chicks = 20.

The following operating-cost assumptions are used:

| Particulars | Amount |
|---|---:|
| 25 Fertilized Eggs (assumed ₹5 each) | ₹125 |
| Estimated Electricity Cost | ₹173 |
| Cleaning and Consumables | ₹30 |
| Total Operating Cost | ₹328 |

The assumed ₹5 per fertile egg and ₹30 for cleaning are illustrative values, not published market quotations.

### C. Potential Financial Saving

| Particulars | Amount |
|---|---:|
| Cost of Purchasing 20 Chicks | ₹500 |
| Cost of Hatching 20 Chicks | ₹328 |
| Potential Saving per Batch | ₹172 |

Potential Saving = ₹500 − ₹328

**Potential Saving = ₹172 per batch.**

This example assumes that the fertile eggs cost ₹5 each and excludes labour, equipment depreciation and losses caused by unsuccessful hatching.

If fertile eggs are more expensive or the hatch rate is lower, the financial advantage may reduce or disappear.

## 8.7 Electricity Consumption Analysis

The incubator uses a 12V, 100W PTC heater and a DC fan.

For an illustrative calculation, the following assumptions are considered:

- Incubation period: 21 days.
- Total operating time: 504 hours.
- Heater average operating time: 40% of the total period.
- Fan power: 5W, assumed to operate continuously.

Heater Energy Consumption:

0.1 kW × 504 hours × 40% = 20.16 kWh.

Fan Energy Consumption:

0.005 kW × 504 hours = 2.52 kWh.

Total Estimated Energy Consumption:

20.16 + 2.52 = 22.68 Units.

For this calculation, an electricity rate of ₹7.64 per unit is assumed, based on the Maharashtra LT-II non-residential 0–20 kW tariff's energy and wheeling charges for FY 2026–27.

Electricity Cost:

22.68 × ₹7.64 = approximately ₹173.

The electricity estimate excludes the separate energy consumption of the humidity-control device and must be verified through an energy meter. Actual consumption depends on temperature, insulation, ambient conditions and heater operating time.

## 8.8 Return on Investment (ROI)

The proposed selling price of the Smart Egg Incubator is ₹4,999.

In the illustrative example, the farmer saves ₹172 per batch.

Estimated Payback Period:

₹4,999 ÷ ₹172 = approximately 29.1 batches.

Therefore, the investment may be recovered after approximately 30 batches, provided that the assumed savings remain consistent.

The actual payback period will depend on egg costs, chick market prices, electricity consumption, hatching success and frequency of use.

## 8.9 Expenses That May Be Reduced

The Smart Egg Incubator can help reduce certain expenses associated with traditional chick procurement.

| Expense | Expected Effect |
|---|---|
| Purchasing Ready-Made Chicks | Can be reduced when own eggs are hatched |
| External Hatching Service Charges | Can be avoided for batches hatched in-house |
| Transportation of Eggs | Can be reduced |
| Dependency on External Hatcheries | Reduced |
| Repeated Manual Temperature Monitoring | Reduced through automatic control and digital display |

However, the following expenses will continue:

- Cost of producing or purchasing fertile eggs.
- Electricity consumption.
- Poultry feed.
- Vaccination and medicines.
- Chick brooding and maintenance.
- Manual egg-turning labour.
- Cleaning and maintenance of the incubator.

## 8.10 Business Model

The Smart Egg Incubator has the potential to support a small-scale manufacturing and sales business.

The proposed business model includes:

**1. Direct Product Sales**

Selling the incubator directly to small poultry farmers at a proposed price of ₹4,999.

**2. Maintenance and Technical Support**

Providing repair services, sensor replacement, heater replacement and technical guidance.

**3. Hatching Services**

Providing egg-hatching services to local farmers who bring their own fertilized eggs, subject to successful product testing and service-cost analysis.

**4. Future Product Development**

Introducing automatic egg turning, backup power, improved monitoring and enhanced safety features in future versions.

## 8.11 Target Customers

The main target customers include:

- Small-scale poultry farmers.
- Desi chicken farmers.
- Rural poultry entrepreneurs.
- Small poultry hatcheries.
- Backyard poultry owners.

The product is primarily intended for farmers who need a small-capacity incubation solution rather than a large commercial hatchery.

## 8.12 Limitations and Future Improvements

The current prototype requires manual egg turning. This means the farmer must continue turning eggs regularly during the incubation period.

Future improvements may include:

1. Automatic egg-turning mechanism.
2. Improved temperature and humidity monitoring.
3. Power failure alert system.
4. Battery backup.
5. Improved insulation and energy efficiency.
6. Continuous temperature and humidity data recording.

The prototype should undergo repeated full-cycle incubation tests before commercial production. Hatching performance must be measured rather than assumed.

## 8.13 Conclusion

The Smart Egg Incubator provides a practical solution for small-scale poultry farmers who want to manage egg incubation at their own farms.

The proposed selling price is ₹4,999, with an estimated manufacturing cost of ₹4,266 and a preliminary gross profit of ₹733 per unit.

The product can offer greater control over egg incubation, reduce dependency on external hatcheries and potentially reduce chick procurement costs when suitable fertile eggs are available at an economical price.

The project has potential for further development into an affordable commercial product for rural poultry businesses.

---

## References

1. NKSP Enterprises, 24 Eggs Incubator – Product Price and Specifications.  
   https://www.ndealincubator.com/egg-incubators.html

2. IndiaMART, Poultry Farm Chicks in Chhatrapati Sambhajinagar – Supplier Listings.  
   https://dir.indiamart.com/aurangabad/poultry-farm-chicks.html

3. NABARD, Maharashtra Regional Office, Unit Cost 2025–26 – Poultry Hatchery Parameters.  
   https://www.nabard.org/auth/writereaddata/tender/pub_2105250400341558.pdf

4. Tamil Nadu Agricultural University (TNAU), Poultry – Hatching of Eggs.  
   https://agritech.tnau.ac.in/animal_husbandry/ani_chik_laying.html

5. Maharashtra Electricity Regulatory Commission (MERC), MSEDCL Tariff Order – FY 2026–27.  
   https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_MSEDCL_Marathi.pdf

6. RoboticsDNA, 12V 100W PTC Ceramic Air Heater.  
   https://roboticsdna.in/product/12v-100w-conductive-type-automatic-thermostat-ptc-ceramic-air-heater-933125mm/

7. Robocraze, Arduino Nano R3 Compatible Board.  
   https://robocraze.com/products/nano-board-r3-compatible-with-arduino

8. AM Electronics, DHT22 Temperature and Humidity Sensor.  
   https://amelectronics.in/

9. Robocraze, 16×2 LCD with I2C Interface.  
   https://robocraze.com/products/16x2-green-lcd-with-soldered-i2c-iic-interface

10. FindMyChips, 12V 15A SMPS Price Comparison.  
    https://findmychips.com/c/motors-power/power-supplies-adapters/smps-enclosed-power-supplies/12v

**All market prices and component costs are indicative and should be verified through current supplier quotations before commercial production.**
