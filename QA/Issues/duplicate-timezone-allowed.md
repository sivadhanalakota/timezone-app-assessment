# Adding same timezone twice removes the first one

## Description
When a user adds a timezone that already exists in the table with a different label, the application silently removes the first entry without any warning or confirmation. This happens transparently to the user.

## Steps to Reproduce
1. Click "Add timezone"
2. Label: "Office", Timezone: America/New_York, click Save
3. Verify "Office" appears in the table
4. Click "Add timezone" again
5. Label: "Home", Timezone: America/New_York, click Save
6. Observe the table

## Expected Behavior
The app should either:
- Prevent adding duplicate timezones with an error message
- Show a confirmation dialog asking if the user wants to replace the existing entry
- Allow multiple labels for the same timezone without replacing anything

## Actual Behavior
The "Office" row disappears from the table and is silently replaced by "Home". No warning, no confirmation dialog, no error message. The user's first entry is simply deleted.

## User Impact
Users will lose data without realizing it. If they've carefully set up a timezone with a specific label and then add the same timezone again for a different reason, they lose the first entry permanently. This is frustrating and creates data loss without any user agency or warning. Users might think the app is buggy or that their data got corrupted.
