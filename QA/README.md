# Timezone APP - QA + E2e tests

The app allows users to add timezones and view current time across regions. I focused on:
- Manual QA based on provided specs
- Writing a small set of meaningful e2e tests using PlayWright

## Issues Found (5)

1. **Table sorts by label, not time** - `Issues/table-not-sorted-by-time.md`
   - Table displays alphabetically instead of by current time
   - Violates spec requirement

2. **Delete button works on You row** - `Issues/cannot-delete-you-row.md`
   - Users can delete local timezone when they shouldn't be able to
   - Violates spec requirement

3. **No error feedback on empty form fields** - `Issues/empty-input-submission.md`
   - Form silently fails with no error message or user feedback
   - Poor user experience

4. **Duplicate timezone silently replaces first** - `Issues/duplicate-timezone-allowed.md`
   - Adding same timezone with different label deletes first entry
   - Silent data loss

5. **Invalid timezone values not validated** - `Issues/invalid-timezone-accepted.md`
   - Dropdown protects normal users but no server-side validation
   - Potential issue if form changes in future

---

## QA Approach
I tested the app against the requirements and tried a mix of:
- Normal user flows
- Edge cases (Invalid input, duplicates, empty fields)

## What's tested
- Adding timezones
- Deleting timezones
- Form validation
- Time display
- The bugs

## Test Files
- `e2e/example.spec.ts` - Tests for features
- `QA/Issues/*md` - Issue Descriptions