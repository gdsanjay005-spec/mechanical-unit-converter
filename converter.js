// Factors convert each unit to the category's base unit.
const units = {
  length: { m: 1, cm: 0.01, mm: 0.001, km: 1000, in: 0.0254, ft: 0.3048 },
  force: { N: 1, kN: 1000, lbf: 4.4482216152605 },
  pressure: { Pa: 1, kPa: 1000, MPa: 1000000, bar: 100000, psi: 6894.757293168 },
  temperature: { "°C": 1, "°F": 1, K: 1 }
};

function convert(value, category, from, to) {
  if (!Number.isFinite(value) || !Object.hasOwn(units, category) ||
      !Object.hasOwn(units[category], from) || !Object.hasOwn(units[category], to)) {
    throw new Error("Enter a valid number and select matching units.");
  }
  let result;
  if (category === "temperature") {
    const celsius = from === "°C" ? value :
      from === "°F" ? (value - 32) * 5 / 9 : value - 273.15;
    if (celsius < -273.15 - 1e-10) throw new Error("Temperature is below absolute zero.");
    result = to === "°C" ? celsius :
      to === "°F" ? celsius * 9 / 5 + 32 : celsius + 273.15;
  } else {
    result = value * units[category][from] / units[category][to];
  }
  if (!Number.isFinite(result)) throw new Error("Result is too large.");
  return result;
}

if (typeof module !== "undefined" && module.exports) module.exports = { convert, units };

if (typeof document !== "undefined") {
  const get = id => document.getElementById(id);
  function updateUnits() {
    const names = Object.keys(units[get("category").value]);
    for (const id of ["from", "to"]) {
      get(id).replaceChildren(...names.map(name => new Option(name, name)));
    }
    get("to").selectedIndex = Math.min(2, names.length - 1);
    calculate();
  }
  function calculate() {
    try {
      const to = get("to").value;
      const result = convert(get("value").valueAsNumber, get("category").value, get("from").value, to);
      get("answer").textContent = new Intl.NumberFormat("en", { maximumSignificantDigits: 10 }).format(result) + " " + to;
      get("error").hidden = true;
    } catch (error) {
      get("answer").textContent = "—";
      get("error").textContent = error.message;
      get("error").hidden = false;
    }
  }
  get("category").addEventListener("change", updateUnits);
  get("converter").addEventListener("submit", event => { event.preventDefault(); calculate(); });
  updateUnits();
}
