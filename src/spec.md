# Specification

## Summary
**Goal:** Add a simple username/password login gate so users must authenticate before accessing any Student Portal content.

**Planned changes:**
- Add a login screen (username + password + submit) shown on app load when the user is not authenticated, blocking access to all existing portal tabs/panels.
- Define a single default valid username/password pair in one centralized frontend location so it’s easy to change.
- Implement invalid-credential handling with a clear English error message and no portal unlock.
- Persist authenticated state in the browser so login survives page refreshes, and add a Logout control that clears auth state and returns to the login screen.

**User-visible outcome:** Users see a login form first; entering the correct username/password unlocks the existing Student Portal UI, stays logged in after refresh, and can log out to re-lock the portal.
