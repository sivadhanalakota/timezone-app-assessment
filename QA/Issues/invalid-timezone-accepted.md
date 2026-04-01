# Invalid timezone values aren't validated

## Description
The form only provides a dropdown menu of valid timezones, which naturally restricts user input to valid IANA timezone values. However, there is no server-side or client-side validation. If a user manipulates the HTML or API calls directly, invalid timezone values will be accepted and added to the table.

## Steps to Reproduce
1. Open the app in a browser
2. Open Developer Tools (F12)
3. Right-click the timezone dropdown, select "Inspect Element"
4. Change the input from a select element to a text input or modify the form data
5. Type "Invalid/Zone" as the timezone value
6. Submit the form (or make an API request directly)
7. The invalid timezone gets added to the table

## Expected Behavior
Only valid IANA timezone strings should be accepted. Invalid timezone values should be rejected with an error message. The app should validate timezone values both on the client and on any backend.

## Actual Behavior
The app accepts and stores any timezone value that gets through the form. If the dropdown restriction is bypassed (through browser developer tools), invalid timezone values are accepted. The values are stored in localStorage and remain in the table.

## User Impact
While normal users won't encounter this issue (the dropdown prevents it), it represents a security/data quality concern. If the form ever changes to a text input, or if the app adds an API, the lack of validation could lead to corrupted data in the table. Invalid timezones could break the time display functionality and cause the app to behave unexpectedly.
