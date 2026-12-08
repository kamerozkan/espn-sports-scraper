// Run espn-sports-scraper on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "mode": "scoreboard",
  "leagues": [
    "nfl"
  ],
  "includeBoxscore": false,
  "maxItems": 10
};
const run = await client.actor('kamerozkan/espn-sports-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
