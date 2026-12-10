# GGG Practice Lab

A QA practice project by Richard Courage. It is a small mock of a live auction and live shopping marketplace (modelled on the GGG idea: listings, bidding, wallet, checkout). It is **not** the real GGG product and contains no real code or data. Test money only.

The app is built with defects left in on purpose. Each week the lab goes through the full QA cycle on it: requirements, test cases, automated tests, bug reports, fixes and retests.

## Run it

```
npm start        # http://localhost:3000
npm test         # automated API tests (Node built-in runner, no install needed)
```

## Layout

| Folder | What is in it |
|---|---|
| `app/` | The mock auction API |
| `docs/requirements.md` | What the app should do (the expected behaviour) |
| `docs/test-cases/` | Manual test cases by module |
| `tests/` | Automated tests |
| `docs/bug-reports/` | Bug reports and retest results |
| `docs/weekly/` | Weekly QA summary |

## Weekly rhythm

- **Monday:** build or extend a module
- **Wednesday:** test it, write automation, log bugs
- **Friday:** fix, retest, record results
