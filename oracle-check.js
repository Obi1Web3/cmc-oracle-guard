const https = require("https");

const API_KEY = process.env.CMC_API_KEY;
const symbol = (process.argv[2] || "SOL").toUpperCase();
const target = parseFloat(process.argv[3] || "300");

if (!API_KEY) {
  console.error("ERROR: Set CMC_API_KEY in your environment first ($env:CMC_API_KEY='your_key').");
  process.exit(1);
}

const options = {
  hostname: "pro-api.coinmarketcap.com",
  path: "/v1/cryptocurrency/quotes/latest?symbol=" + symbol + "&convert=USD",
  method: "GET",
  headers: { "X-CMC_PRO_API_KEY": API_KEY, Accept: "application/json" }
};

https.get(options, (res) => {
  let body = "";
  res.on("data", (chunk) => (body += chunk));
  res.on("end", () => {
    const data = JSON.parse(body);
    const asset = data && data.data && data.data[symbol];
    if (!asset) {
      console.error("API Error:", (data && data.status && data.status.error_message) || "Symbol not found");
      process.exit(1);
    }
    const price = asset.quote.USD.price;
    const change24h = asset.quote.USD.percent_change_24h;
    const distancePct = (((target - price) / price) * 100).toFixed(2);
    const resolved = price >= target ? "YES (Threshold Met)" : "NO (Below Target)";

    console.log("\n=== CMC Oracle & Prediction Market Settlement Check ===");
    console.log("Asset:          " + asset.name + " (" + symbol + ")");
    console.log("Live CMC Price: $" + price.toFixed(4) + " USD (24h: " + change24h.toFixed(2) + "%)");
    console.log("Market Target:  $" + target.toFixed(2) + " USD");
    console.log("Gap to Target:  " + distancePct + "%");
    console.log("Settlement:     " + resolved);
    console.log("Last Updated:   " + asset.quote.USD.last_updated + "\n");
  });
}).on("error", (err) => console.error("Network Error:", err.message));