# Task & Goal Tracking App Implementation Plan

## Goal Description
Build a Progressive Web App (PWA) that allows the user to manage daily tasks and long-term goals. The app will feature recurrence for habits, deadline tracking, streak tracking, and a gamification system. It will include an educational section on productivity.

## User Review Required
IMPORTANT

PWA on iOS: To receive notifications on iOS, the app MUST be added to the Home Screen. I will implement the "Add to Home Screen" prompt mechanics. Persistence: Using localStorage for now.

## Proposed Changes

### Project Structure

- [NEW] 
- [NEW] 
package.json
Next.js latest
lucide-react for icons
date-fns for date manipulation
uuid for ID generation

- [NEW] 
manifest.json
Configuration for PWA (Icons, Name, Scope) to ensure it's installable on iPhone.

### Core Logic

- [NEW] 
useStore.js
Manage State: Tasks, Goals, Score.
Streak Management: Logic to calculate current streak based on consecutive completion days for goals.
Notifications: Request permission and schedule local notifications for reminders.

### UI Components

- [NEW] 
Dashboard
"Today's Focus" (Tasks) & "Long-term Pursuit" (Goals).
Streak Display: Visual fire/icon indicator next to goals showing active streaks.
- [NEW] 
ProductivityGuide
A dedicated screen/modal with tips on habit formation and goal achievement.

### Verification Plan

- Manual Verification
PWA: Verify "Add to Home Screen" works and App behaves like a native app (no browser bar).
Streaks: Manually manipulate data to simulate dates and verify streak counter increments/resets.
Notifications: Test "Request Permission" button triggers browser prompt.