# ESPN Sports Scraper - Live Scores, Schedules, Odds and Stats

Extract live scores, schedules, box score summaries, betting odds, teams, and news from ESPN.com across NFL, NBA, MLB, NHL, soccer, and college sports. Fast JSON API ready for AI agents and MCP.

**[Run it on Apify Store](https://apify.com/kamerozkan/espn-sports-scraper)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/espn-sports-scraper); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/espn-sports-scraper).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/espn-sports-scraper) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "mode": "scoreboard",
  "leagues": [
    "nfl"
  ],
  "includeBoxscore": false,
  "maxItems": 10
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/espn-sports-scraper` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~espn-sports-scraper/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "recordType": "news",
    "league": "NFL",
    "sport": "football",
    "id": "45e91ddc7d90a",
    "name": "2026 NFL pass rush, run stop, blocking win rate rankings",
    "description": "Our win rate metrics stack the NFL's top teams and players in run blocking, run stopping, pass protection and pass rushing.",
    "date": "2026-12-08T17:11:44Z",
    "lastModified": "2026-12-08T17:11:44Z",
    "status": "Story",
    "categories": [
      "NFL",
      "news - analytics"
    ],
    "imageUrl": "https://a.espncdn.com/photo/2025/0820/r1534399_608x342_16-9.jpg",
    "homeTeam": "",
    "homeScore": "",
    "awayTeam": "",
    "awayScore": "",
    "oddsSummary": "",
    "venue": "",
    "url": "https://www.espn.com/nfl/story/_/id/49742016/2026-win-rates-team-player-rankings-pass-rush-run-stop-blocking",
    "scrapedAt": "2026-12-08T17:12:53.624828+00:00"
  }
]
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/espn-sports-scraper/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.
