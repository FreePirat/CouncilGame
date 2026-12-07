# Council Jeopardy

A local, browser-based Jeopardy-style trivia game for four contestants. You host the game and decide who answered correctly.

## Features

- Five categories with 25 clues
- Four editable contestant names and scores
- Host controls to award or deduct clue value
- Missed contestants may not guess again on the same clue
- Contestants appear in a bottom panel with uploadable character avatars
- Board values use Dimbo with red, yellow, purple, blue, and green cost colors
- Optional question and answer images/videos can replace or accompany text
- Optional lettered hints can be added per clue
- Responsive board for desktop and mobile
- Reset and new-round controls

## Run locally

Open `index.html` directly in a browser, or serve the folder with:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.
