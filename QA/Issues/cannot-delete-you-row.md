# Delete button works on "You" row but shouldn't

## Description
The "You" row represents the user's local timezone. According to the spec, users can delete any rows except the "You" row. However, the delete button is currently enabled and functional for this row.

## Steps to Reproduce
1. Open the app - the local timezone shows with "(You)" marker
2. Locate the "You" row in the table
3. Click the Delete button on the "You" row
4. Refresh the page

## Expected Behavior
The delete button should be disabled (grayed out) for the "You" row, or the button should not be present at all. Users should not be able to delete their local timezone record.

## Actual Behavior
The delete button is fully functional on the "You" row. Clicking it removes the local timezone from the table. After refreshing the page, the "You" row reappears (since it's auto-created on load), but this is confusing behavior.

## User Impact
Users can accidentally delete their local timezone reference, which breaks the app workflow. The spec requires the "You" row to always be deletable-proof. This creates a bad user experience where users might think they've permanently lost their local timezone, only to have it reappear on refresh.
