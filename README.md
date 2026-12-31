# Mechanical Unit Converter

A browser-based tool for converting length, force, pressure and temperature units.

## Run

Keep `index.html` and `converter.js` together. Double-click `index.html` to open it in a browser. Choose a measurement type, enter a value, select units and click Convert.

## Examples

- 1 m = 1000 mm
- 2 kN = 2000 N
- 32 °F = 0 °C

## Files

- `index.html` — page and input fields
- `converter.js` — conversion formulas and page behavior
- `test.js` — automated checks
- `README.md` — project instructions

## Tests

With Node.js installed, run `node test.js` in this folder.

## GitHub Pages

Upload the four files to the root of a GitHub repository named `unit-converter`. In Settings → Pages, select Deploy from a branch, then select main and /(root), and save. GitHub will display the website link when publishing finishes.

## Learning

The JavaScript uses conversion factors for length, force and pressure. Temperature conversions also account for offsets between Celsius, Fahrenheit and Kelvin.
