# Cleaning Schedule

> This project centralizes multiple peoples' cleaning schedule <br/>
> [Live - Cleaning Schedule](https://cleaning-schedule.ryan-brock.com/)

![preview](/screenshots/main.png)

---

## Table of Contents

- [What's My Purpose?](#whats-my-purpose)
- [How to Use](#how-to-use)
- [Technologies](#technologies)
- [Getting Started (Local Setup)](#getting-started-local-setup)
  - [Run Locally](#run-locally)
  - [Test](#test)
  - [GitHub Actions](#github-actions)
  - [Build](#build)
  - [Deploy](#deploy)
- [How to Contribute](#how-to-contribute)

---

## What's My Purpose?

This is a prerendered single-page Angular frontend created to centralize several peoples' cleaning schedule for quick and easy access. It communicates with [Home Page Api](https://github.com/rbrock44/home-page-api) for cleaning schedule data

---

## How to Use

- `Add Meeting` - Select the `+` button, on the days header to add a meeting. The following fields are needed:
    - Date
    - Start time
    - End Time
    - Title
    - Person
- `Edit Meeting` - Selecting a meeting will open the edit meeting menu
    - `Delete` button permanently deletes the meeting

Screenshots:
![main mobile](/screenshots/main-mobile.png)
![add meeting](/screenshots/add-meeting.png)
![edit meeting](/screenshots/edit-meeting.png)

---

## Technologies

- Framework: `Angular 22`
- Language: `TypeScript 6`
- Testing: `Karma 6`
- Runtime: `Node 24`
- Deployment: `GitHub Pages`

---

## Getting Started (Local Setup)

- Install [Node](https://nodejs.org/en) 24 (pinned in `.nvmrc`)
- Clone the [repo](https://github.com/rbrock44/cleaning-schedule)

### Run Locally

```
npm install
npm start
```

Opens at `http://localhost:4200`.

### Test

```
npm test
```

Unit tests run with Karma.

### GitHub Actions

- `deploy.yml`
    - Trigger: push to `master`
    - Steps: installs dependencies, runs unit tests (`ng test --watch=false --browsers=ChromeHeadless`), builds with `npm run deploy`, writes `app-config.js` with the API key, adds the `CNAME`, publishes `dist/cleaning-schedule/browser` to GitHub Pages
    - Required secrets:
        - `CLEANING_SCHEDULE_API_KEY`: sent as the `X-API-Key` header to home-page-api; the build fails without it

### Build

```
npm run build
```

Output goes to `dist/cleaning-schedule/`.

### Deploy

Pushing to `master` deploys through GitHub Actions. `npm run prod` builds and publishes from your machine with `gh-pages`, but CI is the normal path.

---

## How to Contribute

Found a typo or a small, obvious fix? Open a PR directly.
Want to change behavior or add something bigger? Open an issue first so we can talk it through before you put in the work.
