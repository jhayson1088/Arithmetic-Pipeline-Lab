# Arithmetic Pipeline Lab

Run an interactive four-stage arithmetic pipeline in your browser. You need Node.js 20.19+ or 22.12+ and npm.

## Run the app

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To check and build the app:

```sh
npm test
npm run build
npm run preview
```

The production files are in `dist/`. The simulator runs locally in your browser without accounts, a database, or saved sessions. Reloading restores the sample operations.

## Present a simulation

Choose **Independent operations**, **Data dependency**, or **Parallel pipelines**. Press **Step one cycle** to advance manually, or **Play** to advance automatically. Use **Reset** to return to cycle 0. **Presenter mode** hides the experiment editor and enlarges the timing diagram.

Click an operation row to inspect its arithmetic. In **Build your experiment**, edit operands, add or remove operations, choose dependencies, and edit stage names. Changes to operations or timing settings reset the clock. A dependency replaces the first operand with the producer’s result. You can depend on earlier rows only, which prevents circular dependencies. Removing a producer clears its dependents’ dependency settings.

## Read the timing diagram

Each operation occupies S1, S2, S3, then S4 for one cycle each. Each pipeline has one slot per stage. Independent operations enter S1 on consecutive cycles; two parallel pipelines permit two admissions per cycle. Ready operations may bypass blocked rows. WAIT means S1 capacity is occupied; STALL means a dependency is unavailable. Empty cells represent inactive time or bubbles. Future cells remain empty until you advance.

Without forwarding, a producer completes S4 at the end of a cycle, and its dependent may enter S1 in the following cycle. Forwarding can expose the unrounded sum after S3 or the final result after S4. S3 forwarding is an explicit teaching assumption: the dependent can consume the unrounded sum before normalization completes. It still waits until the next cycle. Every admitted operation completes all four stages.

Latency is four cycles from S1 entry through S4 completion. Dependency stalls happen before admission and increase total time, rather than execution latency. Post-fill throughput is completed operations divided by elapsed cycles beginning with cycle 4. It includes drain and dependency stall cycles. The ideal full-pipeline rate is one completion per cycle per pipeline; a short workload’s measured average can be lower.

The comparison uses `4 + ceil(operation count / pipeline count) - 1` ideal cycles. Decimal calculations use JavaScript numbers; the display rounds to eight significant digits. This is a conceptual floating-point addition model, not a bit-level IEEE 754 simulator or the exact timing of a commercial processor.

## Verify the sample schedules

`npm test` verifies these schedules and stage/lane capacity constraints:

| Scenario | A | B | C | Total |
| --- | --- | --- | --- | --- |
| Independent, one pipeline | S1 cycle 1; S4 cycle 4 | S1 cycle 2; S4 cycle 5 | S1 cycle 3; S4 cycle 6 | 6 cycles |
| B depends on A, no forwarding | S1 cycle 1; S4 cycle 4 | S1 cycle 5; S4 cycle 8 | S1 cycle 2; S4 cycle 5 | 8 cycles |
| B depends on A, S3 forwarding | S1 cycle 1; S4 cycle 4 | S1 cycle 4; S4 cycle 7 | S1 cycle 2; S4 cycle 5 | 7 cycles |

If `npm install` reports a registry or network error, restore your network access and run it again. If the page is unavailable, keep the terminal running and open the exact URL Vite prints; it can select another port when the default is occupied.
# Arithmetic-Pipeline-Lab
