# cmc-oracle-guard

Cross-platform terminal CLI that queries live CoinMarketCap Pro API feeds (`/v1/cryptocurrency/quotes/latest`) to verify binary prediction market target thresholds, percentage distance to resolution, and oracle freshnessdesigned for human traders and AI/MCP settlement agents.

## Features
- **Deterministic Binary Market Resolution Check:** Compares live CoinMarketCap USD spot quotes against prediction market strike targets (e.g., `SOL >= $300`).
- **Oracle Freshness & Telemetry:** Displays 24h momentum, percentage gap to target, and exact UTC `last_updated` timestamp.
- **Zero-Dependency & Agent-Ready:** Runs natively on Node.js across Windows (PowerShell) and Linux (Bash) with zero external npm dependencies.

## Quickstart
```powershell
\$env:CMC_API_KEY="your_cmc_pro_api_key"
node oracle-check.js SOL 300
```

## Author
Built by [`@Obi1Web3`](https://github.com) | [YouTube `@Obi1_Web3`](https://youtube.com)