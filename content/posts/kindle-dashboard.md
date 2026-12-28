---
title: Turning an old Kindle into a dashboard with Claude
slug: kindle-dashboard
date: 2026-12-27
category: Projects
thumbnail: assets/posts/kindle-dashboard-fridge.jpg
thumbnailAlt: A Kindle dashboard on the fridge among travel magnets
summary: My old Kindle now shows the time, weather, moon and Vietnamese lunar calendar. Here is how I made it with Claude, and how you can make your own.
---

I had an old Kindle, the basic 7th generation model, which had been collecting dust for ten years. It was too slow, and even my daughter refused to use it. I didn’t know what to do with it.

Here’s how I made better use of it: I turned it into a dashboard with the help of Claude. It’s now a perfect addition to the fridge.

![The Kindle on a fridge door among travel magnets, showing the time, weather, sunrise and sunset, the moon phase, a December calendar and a quote](../assets/posts/kindle-dashboard-fridge.jpg "The dashboard on the fridge.")

## What it shows

- The time in Canberra and in Vietnam.
- The current weather and a four-day forecast.
- Sunrise, sunset and the phase of the moon.
- A month calendar with Vietnamese lunar dates, and the zodiac animal of the lunar year.
- Today’s public holiday or festival or, on other days, something that happened on this date.
- A daily quote and the battery level.

![The dashboard page: Canberra and Vietnam time, the lunar date with a horse, an event from this day in 1831, the weather, sun and moon, a December calendar and a quote by Seneca](../assets/posts/kindle-dashboard-page.png "The page that the Kindle shows. The battery level here is an example.")

## How it works

The Kindle only displays pictures. A Python script gets the forecast from [Open-Meteo](https://open-meteo.com/), works out the rest and draws the page. It runs for free on GitHub, so no computer has to stay on at home.

The Kindle downloads the page over Wi-Fi, along with a small picture of the clock for each minute of the next twelve hours. The clock therefore keeps going if the connection drops for a while.

It runs without a cable, and I charge it only when it needs it. In a first six-hour check, with the clock changing every minute, the battery fell from 84% to 80%. At that rate, a full charge would last about six days.

## How to make your own with Claude

You need an old Kindle, a USB cable, a computer, a GitHub account and Claude. I used a project in the Claude app. Claude writes the code and the instructions. You make the choices and do the steps on the Kindle itself.

This one-minute video shows the main steps:

!video[Turning an old Kindle into a fridge dashboard with Claude](https://www.youtube.com/shorts/UtNvn_caOvM)

### 1. Check your Kindle

Turn on airplane mode so the Kindle doesn’t update itself. Then find the model and firmware version in the settings, under Device Info. They decide which jailbreak works and what size the page should be. Keep the full serial number to yourself.

### 2. Tell Claude what you want

Give it the model, the firmware, your city and a list of what to show. For example:

> I have a basic 7th generation Kindle on firmware 5.12.2.2. Turn it into a dashboard with the time, weather forecast, calendar, moon phase, sunrise and sunset for Canberra. Show me a preview image first.

Ask for changes until you like the preview. It’s much easier to do this before anything is on the Kindle.

![An early version of the dashboard with no battery level, zodiac animal or event of the day](../assets/posts/kindle-dashboard-first.png "An early version.")
![The dashboard with a battery level at the top right and a horse beside the lunar date](../assets/posts/kindle-dashboard-second.png "After I asked for the battery level and the zodiac animal.")

I then asked for a line about today, either a holiday or something that happened on this day. You can see it in the finished page above.

### 3. Jailbreak the Kindle

A Kindle needs a jailbreak before it can run your own scripts. Ask Claude to find the right method and guide you:

> Check which jailbreak supports my exact model and firmware, then guide me one step at a time.

Mine worked with [WinterBreak2](https://kindlemodding.org/jailbreaking/WinterBreak2/). You connect the Kindle to your computer with a USB cable, copy a folder to it, turn on Wi-Fi, open a page in the Kindle’s browser and tap a button. There is a small risk of breaking the Kindle, and the process runs code from a community website, so read the guide before you start.

![A library item titled JAILBROKEN on the Kindle screen](../assets/posts/kindle-dashboard-jailbroken.jpg "This appeared in my Kindle’s library when it worked.")

### 4. Put the drawing script on GitHub

Create a public repository and give Claude access to it. Then ask:

> Upload the dashboard code and set up a GitHub Actions job that redraws the page.

Anyone can see a public repository, so keep personal details such as appointments off the dashboard. Look at the Actions tab to check that the job runs, and start it by hand the first time.

The job also needs a timer. GitHub has its own, but it never started for me, so I use a free site called [cron-job.org](https://cron-job.org/). It starts the job every 30 minutes. It needs a GitHub key to do that, so ask Claude to guide you through making one that works only for this repository. Never paste the key into a chat or a file.

### 5. Copy the files to the Kindle

Connect the Kindle to your computer with the USB cable again. Ask Claude for the Kindle files and where each one goes. In my version, the `dashboard` folder goes at the top level of the Kindle, and two small launcher files go inside its `documents` folder.

Eject the Kindle, turn on Wi-Fi and open **Dashboard test** from the library. It draws the page once. If nothing appears, give Claude the `log.txt` file from the `dashboard` folder.

### 6. Start it and unplug

Open **Dashboard**. The clock should change every minute. To get the normal Kindle back, hold the power button until it restarts.

To run it without a cable, ask Claude to make the Kindle sleep between updates and show the battery level. Turning the clock off should make a charge last longer.

## Add a page for your work

You don’t have to stop at one page. You can ask Claude to add another that monitors data related to your work, and use the power button to move between the pages. Mine shows monthly prescription numbers from Australia’s Pharmaceutical Benefits Scheme (PBS), drawn from [public PBS statistics](https://www.pbs.gov.au/). A short press of the power button swaps it with the main dashboard. Tell Claude which numbers you follow and where they come from, and ask for a preview first. The page is drawn in a public repository, so use only data that you’re allowed to share.

![A Kindle page titled PBS scripts, October 2026, with four headline figures blurred, a column chart of the last 13 months and two line charts](../assets/posts/kindle-dashboard-pbs-blurred.png "My second page, with the numbers blurred. The battery level here is an example.")
