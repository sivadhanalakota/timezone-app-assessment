# Table sorts by label instead of time

## Description
The timezone table is sorting alphabetically by the label name instead of sorting by the current time in each timezone. According to the spec, the table should display timezones sorted by their current time with the earliest time first.

## Steps to Reproduce
1. Open the app
2. Click "Add timezone"
3. Add "West Coast" - America/Los_Angeles
4. Add "East Coast" - America/New_York
5. Add "Midwest" - America/Chicago
6. Observe the table order

## Expected Behavior
The rows should be sorted by their current time in chronological order (earliest to latest). So it should display: West Coast (latest time), Midwest (middle), East Coast (earliest time).

## Actual Behavior
The table displays them in alphabetical order by label: East Coast, Midwest, West Coast. The order never changes based on time differences between timezones.

## User Impact
Users cannot easily see the time progression across their selected timezones. When tracking friends' timezones, it's harder to understand who is currently in which part of the day. The app's main purpose of helping users track friend timezones is compromised.
