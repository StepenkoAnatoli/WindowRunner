# WindowRunner interface

The active conversation is the center of the Windows workspace. Keep the project list and inspector secondary. Use the existing system font, color-scheme and variables in packages/web/public/app.css. Blue identifies focus and pending decisions. Reserve red for destructive choices or deletion.

## Approval cards

Keep the file path, action and decision together. Allow paths to wrap at any character. Preserve source indentation and scroll long lines inside the diff. Keep literal plus and minus markers so color is optional. In high contrast, underline additions and strike deleted lines. Keep Accept and Reject visible by keyboard. Never imply a proposed edit is applied.

## Review before release

Check a very long filename and 300-column line in a narrow inspector, then a dark 200% zoom workspace. Tab through both actions without activating them. Check that pending, applied, failed and undone remain distinct in the transcript. Use the mock provider for interaction tests.
