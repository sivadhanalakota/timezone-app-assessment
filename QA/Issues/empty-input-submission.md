# Form doesn't show errors when fields are empty

## Description
When a user tries to submit the timezone form with empty or incomplete fields, the form silently fails without providing any feedback. There is no error message, visual indication, or explanation of why the submission didn't work.

## Steps to Reproduce
1. Click "Add timezone" button
2. Leave the label field blank, select a timezone, click Save
3. Observe nothing happens
4. Try again: Fill label, leave timezone as "Select a timezone", click Save
5. Again, nothing happens

## Expected Behavior
The form should either:
- Show an error message like "Please fill in all fields"
- Display a visual error indicator on the empty fields
- Show an alert or toast notification explaining what went wrong
- Disable the Save button until all fields are filled

## Actual Behavior
The form silently does nothing. The form remains visible with no indication of why the submission failed. The user has no way to know what went wrong.

## User Impact
Users will be confused about whether they're using the app correctly. They may try clicking Save repeatedly, getting more frustrated each time. This creates a poor user experience and makes the app seem broken or unresponsive. Users cannot troubleshoot the issue themselves without detailed knowledge of form validation requirements.
