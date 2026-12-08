# OpenTravel English

A small, free, open-source flashcard trainer for practical travel English.

## What it does
- Practice phrases for hotels, shops, and passport control.
- Reveal Russian translations after trying to recall them.
- Mark phrases as known or needing review.
- Filter by topic and review only difficult phrases.
- Save progress locally in the browser (`localStorage`).
- Works without an account, backend, or external services.

## Run locally
No build tools or dependencies are required. Open `index.html` in a browser.

For local development, you can also run:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Project status
This is an initial working prototype. It currently contains a small manually curated phrase set. Contributions are welcome: corrections, translations, accessibility improvements, additional languages, and new travel scenarios.

## Roadmap
- [ ] Add pronunciation audio recorded or licensed for reuse
- [ ] Add spaced-repetition scheduling
- [ ] Add editable phrase packs (JSON)
- [ ] Add tests for phrase data and review logic
- [ ] Add more languages and accessibility options

## Contributing
Please open an issue before making a large change. Small fixes and documentation improvements are welcome. Do not submit copyrighted learning materials without permission.

## License
MIT. See [LICENSE](LICENSE).
