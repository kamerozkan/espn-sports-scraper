"""Run espn-sports-scraper on Apify and print the results. pip install apify-client"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = {'mode': 'scoreboard', 'leagues': ['nfl'], 'includeBoxscore': False, 'maxItems': 10}
run = client.actor("kamerozkan/espn-sports-scraper").call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
