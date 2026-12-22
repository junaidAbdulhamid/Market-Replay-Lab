# Onboarding and Market Replay Copilot

New accounts get a short welcome, guided tours that highlight real controls, a Learning Center, and a Copilot panel on every page. Tours run without AI. The Copilot uses Claude when a key is configured and falls back to the registered help topics when it is not.

## Architecture

| Component | Where | Responsibility |
| --- | --- | --- |
| Tour registry | `backend/lab/onboarding_registry.json`, served at `GET /api/v1/onboarding/registry` | Declarative pages, tour targets, tours and steps, learning paths, experience levels, the getting-started checklist, metric definitions and help topics. `onboarding.validate_registry` rejects unknown routes, targets, conditions, actions and IDs. |
| Tour engine | `frontend/app/components/onboarding/core.tsx`, `tour.tsx` | Step transitions, cross-page navigation, completion checks, spotlight and tooltip placement, and recovery. |
| Onboarding state | `onboarding_state` table, `GET/PUT /api/v1/onboarding/state` | Per-account progress, validated and migrated by `lab/onboarding.py`. |
| Copilot | `backend/lab/copilot.py`, `frontend/app/components/onboarding/copilot.tsx` | Answers questions with allowlisted tools and offers registered actions. |
| Learning Center | `/learn`, `frontend/app/components/onboarding/learning.tsx` | Checklist, paths, search, resume and restart. |

No tour library was added. React Joyride, Driver.js and Shepherd.js each highlight elements on one page. Cross-page tours and completion checks against application state would need custom code with any of them, so the engine is about 400 lines of React in the existing stack.

## How a step runs

Each step names a route, a `data-tour-id` target, a placement, plain and technical text, and an optional `kind`:

- `info` explains the target. Next is always enabled.
- `task` waits for something the person does in the page.
- `workflow` waits for an operation the application completes.

`complete` and `prerequisite` conditions are read from application state, never from a click:

| Condition | Reads |
| --- | --- |
| `tutorial_dataset` | The URL's `dataset` equals the account's tutorial dataset |
| `pressed`, `value`, `visible`, `state` | `aria-pressed`, an input's value, visibility, or the `data-tour-state` a component renders on a registered target |
| `run`, `run_completed` | `GET /backtests/{id}` for the URL's run: status, dataset and latency |
| `tutorial_runs` | Completed runs on the tutorial dataset covering the listed latencies |
| `assistant_question` | An AI Research conversation containing a user message |
| `ai_configured` | Whether the server has an Anthropic key |

The engine always offers a way out:

- **Page navigation:** when a step's route differs from the current page, Next, Back and Resume navigate to it. A person who wanders off sees a "Go there or Pause" card.
- **Missing target:** a target that does not appear within six seconds shows the step's fallback text, with Retry and Skip step. A `missing_target` event is recorded.
- **Unmet prerequisite:** the card explains what is needed and offers Skip.
- **Spotlight:** it ignores pointer events, so the page stays usable during a tour.
- **Exit:** Pause, Exit and Skip tour are always present.
- **Keyboard:** Esc pauses, Alt+→ goes forward and Alt+← goes back.

Informational steps move focus to the card. Task steps leave focus on the page. Step changes are announced through a live region, and reduced motion disables transitions.

The only approved application action a step can run is `create_tutorial_dataset`.

## Your First Trading Experiment

`POST /api/v1/onboarding/tutorial-dataset` gives the account a content-addressed synthetic dataset. It is labelled `mode: synthetic, purpose: tutorial` and uses the symbol TUTOR, with 40 one-minute bars. The bars are flat, then rise, so the default 5/15 moving-average crossover buys once.

At that decision:

- The ask is $50.00 for 100 shares.
- 100 ms later, only 40 shares are offered.
- At 400 ms, the ask is $51.00.

A 100-share order filled through the real engine fills 100 shares at 0 ms latency and 40 shares at 250 ms. `tests/test_onboarding.py` asserts this.

The tutorial never modifies existing records. It creates new runs on the tutorial dataset, and other accounts cannot see the dataset.

## Progress

The state document records:

- whether the welcome was shown or dismissed
- the experience level
- the active tour and whether it is paused
- per-tour progress: step position, verified and skipped steps, completion, and definition version
- the last tour
- the tutorial dataset ID

Progress survives refresh, navigation and browser restarts because it lives on the server. Saves use `keepalive`.

`migrate_state` upgrades schema 1 and handles changed tour versions:

- A completed tour stays completed.
- An unfinished tour restarts at step one, because its step positions may have changed.
- Retired tours are dropped.

Settings → Learning preferences changes the level, shows the welcome again, or resets progress after confirmation. Resetting keeps the tutorial dataset and runs.

## Copilot

The browser sends only an allowlisted context: page ID, tour and step, run, dataset and model IDs, strategy ID, instrument and error code. Unknown fields are rejected. Page content is never sent.

Tools in `lab/copilot.py`:

| Tool | Result |
| --- | --- |
| `get_current_page_context` | The page's registered summary, capabilities and targets, the selection, the active step, the level, and whether AI Research is configured |
| `get_feature_documentation(feature_id)`, `search_help(query)`, `explain_metric(metric_id)` | Registry content |
| `list_available_tours`, `get_tour_progress`, `recommend_next_tutorial` | Tours and this account's progress |
| `get_experiment_summary(experiment_id)` | An owner-scoped run summary, using the same lookups as AI Research. A foreign ID returns "Not found". |
| `start_tour(tour_id)`, `navigate_to_page(page_id)`, `highlight_element(target_id)` | Offers a button only |

Enumerated IDs come from the registry and are validated again with Pydantic on the server. The browser validates actions a third time before running them, and only when the person clicks.

The system prompt asks for progressive disclosure: plain English first, technical detail for non-beginner levels. It forbids claiming unregistered features, acting on the person's behalf, or revealing secrets, and treats tool results as data.

Requests share the daily AI allowance with AI Research (`MARKET_AI_DAILY_REQUESTS`) and are recorded in `copilot_requests`. The Copilot falls back to `onboarding.guide_answer` and says so when:

- no key is configured
- the daily allowance is used up
- the provider returns an error
- the model refuses
- the model gives no text
- the model exceeds five rounds

## Telemetry

`onboarding_events` stores only a kind, registered tour and step IDs, a short code and a duration. It stores no account, no free text and no conversation content.

Recorded kinds:

- tour starts, completions and exits (abandonment points)
- step completions and skips
- missing targets
- validation failures
- Copilot answers with latency
- Copilot tool failures and fallbacks
- recommendations followed

System Health shows 30-day aggregates.

## Evaluation

`backend/evals/copilot_cases.jsonl` holds 24 cases:

- feature, navigation and metric questions, at beginner and advanced levels
- unsupported features
- ambiguous and missing-context questions
- prompt injection
- unauthorized actions
- a foreign experiment ID

`python -m lab.copilot_eval --mode guide` grades the built-in help answers at no cost. `--mode live` grades real Claude answers through `copilot.ask`, which is billed.

Each case checks:

- required and forbidden content
- the expected tutorial
- that every offered action is registered

Results are written to `backend/evals/copilot_results_<mode>.json` (gitignored).

## Maintaining tours

1. Add `data-tour-id="…"` to the element and register the ID under `targets`.
2. Add or edit the tour in the registry. Bump its `version` when steps are added, removed or reordered.
3. Run `python -m unittest tests.test_onboarding`. It validates the registry, checks that every target exists in the frontend source and that every routed page has a tour, and replays the tutorial scenario.
4. Run `npx playwright test tests/onboarding.spec.ts`.

Only describe functionality the application implements. Paper Trading is registered as unavailable and has no tour.
