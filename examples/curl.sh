#!/usr/bin/env bash
# Run espn-sports-scraper synchronously and get the dataset items back. Needs APIFY_TOKEN.
curl -s -X POST "https://api.apify.com/v2/acts/kamerozkan~espn-sports-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"mode": "scoreboard", "leagues": ["nfl"], "includeBoxscore": false, "maxItems": 10}'
