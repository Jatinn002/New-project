# Snake

Minimal classic Snake implemented as a dependency-free static app.

## Run

Open `index.html` directly in a browser.

If you prefer a local server, from this folder run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Controls

- Arrow keys or `W`, `A`, `S`, `D`
- On-screen controls on smaller screens
- `Restart` button after game over

## Manual Verification

- Start the game and confirm the snake begins moving on first directional input.
- Eat food and confirm the score increases and the snake grows by one segment.
- Run into a wall and confirm the game ends.
- Turn into the snake body and confirm the game ends.
- Press `Restart` and confirm the score, snake, and food reset.
