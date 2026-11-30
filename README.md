# CPSC-482-Final-Project--Data-Viz
# Focus Wrapped

Focus Wrapped is an interactive dashboard for our CPSC 482 Data Visualization project at the University of Calgary. It explores how our group’s self-reported focus and mood varied across listening sessions, activities, and music choices.

## Run locally

With Node.js installed, open the project folder in VS Code and run these commands in the PowerShell terminal:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL that Vite prints in the terminal, usually `http://localhost:5173/`. The dashboard opens on the home page. Press **Ctrl+C** to stop the server.

To check the production build:

```powershell
npm.cmd run build
```

## Explore the dashboard

Use the **Listener**, **Activity**, **Genre**, and **Lyrics** filters at the top. You can also click marks in the charts to add filters. Active selections appear as removable chips, and **Reset** clears all selections.

| Chart | What it shows | Click to filter by |
|---|---|---|
| **Focus by genre** · Ishika | Average reported focus by genre on a 1–5 scale | Genre |
| **Focus by energy match** · Sami | Average reported focus by the difference between perceived song energy and wanted energy, compared across low- and high-focus-demand tasks | Energy gap and focus demand |
| **Mood before and after** · Sneegha | The most common mood before listening and the most common mood after listening, with their shares of sessions that have both responses | Before or after mood |
| **Lyrics and focus** · Tausif | The share of sessions rated distracting, neutral, or helpful, with and without lyrics, at each level of focus required | Lyrics status and focus required |

Try selecting **Studying**, then click **Classical** in the genre chart. The other panels update for that selection, while the genre chart keeps the other genres visible so you can switch directly. Hover over marks for exact values and sample sizes.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Single-page dashboard layout and filter controls |
| `src/main.js` | Shared filter state, chart updates, and transitions |
| `src/charts/dashboardCharts.js` | Four chart renderers and clickable marks |
| `src/data/load.js` | Parses the tab-separated data and normalizes ratings and categories |
| `src/data/music.txt` | Listening-session records |
| `src/style.css` | Dashboard styling and responsive layout |

The dashboard uses **Vite**, **JavaScript**, **HTML**, **CSS**, and **SVG**. It parses the dataset with **d3-dsv**.

## Interpreting the results

The data comes from listening sessions logged by five group members. The ratings are self-reported, and some filter combinations contain only a few sessions. The charts show associations within those records. The two mood emojis summarize the before and after distributions independently.

## Team

Ishika Ghosh, Manavpreet, Sami, Sneegha, and Tausif.