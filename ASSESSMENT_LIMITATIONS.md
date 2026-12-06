# Assessment limitations and follow-up proposals

Baseline: improvement/task-wording at 2e2bd3c. This report reviews Python mission requirements and their current assessment mechanisms. It is not a proof of correctness and does not change student tasks.

## Classification

- Static: syntax can be detected, but its use in a relevant execution path is not guaranteed.
- Behavioral: a finite set of trials can detect specific errors, but cannot prove correctness for every input.
- Semantic: the checker needs additional execution or structural information.
- Manual: use teacher review when a reliable automatic rule is not available.

## Findings

| Task IDs | Requirement not fully verified | Current check | Proposed follow-up |
| --- | --- | --- | --- |
| All tasks with mustUse | Required construct contributes to the solution | Syntax names plus finite trials | Check reachable calls or execution traces when necessary; do not reject valid alternative algorithms without a stated restriction. |
| squares-list | List comprehension rather than ordinary for loop | Presence of for | Check the comprehension syntax node; test a correct comprehension and a normal loop. |
| distance | round() is used for rounding | math name and output trials | Add round to required constructs if the explicit requirement is retained; test valid hypot and sqrt variants. |
| areas, discount, level-points, best-score | Named functions, parameters, returned values, and calls; best is called twice | def and return names plus console output | Add function contract probes with varied parameters, and call-count trace for best-score if required. |
| forest | tree(x,y,a) draws according to its arguments and is called at least three times | def and polygon count on baseline; PR 28 checks final geometry | Invoke function on independent coordinates including odd widths; check generated items and calls. |
| cover | Canvas dimensions, relative positions and shapes | Shape/color counts on baseline | PR 28 adds geometry; consider occlusion and alternative roof placements separately. |
| game-board | Full lines at fixed coordinates on same Canvas | Line count on baseline | PR 28 adds coordinate checks; consider equivalent split line segments. |
| square, squares, pennants, tile-grid | Equivalent drawings with non-sequential strokes | Sequential segment geometry on baseline | PR 29 reconstructs closed contours; consider nonconsecutive collinear subdivisions and duplicate overdraw policy. |
| hexagon, star | Actual turn after each side and one turn direction | Final geometry plus for | If the teaching objective requires the motion sequence rather than the image, inspect recorded turns or use teacher review. |
| constellation, flag, sun | Visible result without hidden overlap or overpainting | Distinct centers, fill geometry, line checks | Define whether final rendered appearance or recorded shapes is the objective; add occlusion checks only with a clear contract. |
| double, sum, four, safe, letters | Results appear in the required output widget; all buttons and repeated interactions work | Shows can match Label or Entry; selected actions | Add widget-specific result checks and repeated interactions, including empty second field and invalid second operand where required. |
| pizza-size, toppings, delivery | Initial selection, shared variable, independence and toggling | Selected price trials | Test selection state, switching and deselection; check mushrooms alone and checkbox transitions. |
| chameleon | Any key triggers the requested message | One key trial and one tap trial | Test several different keys and check exact message if exact punctuation is required. |
| grow | Initial window state and all other keys preserve it | Enter and one non-Enter trial | Add initial-state trial and representative other keys. |
| keypad | Safe evaluation and grid behavior | Four button sequences plus grid name on baseline | PR 30 adds arithmetic and invalid-input trials; static bans are not a sandbox. Inspect actual widget layout and all buttons if required. |
| shift-report, rain-week, sensor | Computation uses the provided dictionary rather than memorized output | Fixed starter data and finite trials | Run with substituted dictionaries through an explicit fixture mechanism; test changed values and keys. |
| hottest-day, average-temp, frost-days, city-weather | Generalization to arbitrary API responses | Saved response fixtures | Expand fixtures for ties, zero, no results, changed list lengths and data ordering where required. Do not rely on live network in deterministic CI. |
| water, greeting | Learning process rather than only final output | Fixed expected output | Keep output-based grading when the task permits it. If calculation is a required learning objective, state it explicitly and use teacher review or a varied-input task. |

## General limitations

Finite tests cannot establish correctness for all possible inputs, genuine understanding, authorship, or whether a student used a particular algorithm merely because a keyword exists. Do not represent these properties as automatically verified. Prefer feedback that describes the tested behavior rather than guarantees.

## Suggested acceptance tests for later changes

For each proposed checker add a correct reference, a different correct solution, and an incorrect solution that previously passed. Use boundary values where relevant. Check UI state through the existing engine, not screenshot appearance alone. Keep mission IDs, story, design and progression unchanged.

## Scope and outstanding work

This is a targeted Python assessment audit of the nine mission sources and known checker behavior. It does not claim exhaustive verification of every possible program. The Code Land task-statement audit follows below. The three independent implementation PRs (28, 29, 30) are not merged into this baseline. Their remaining limitations are recorded above. No code or grading rules are changed by this report.

## Code Land (edu-blocks) assessment audit

Baseline: edu-blocks improvement/task-wording at b4d6a7f. Reviewed task statements for all 90 course levels: 59 common levels in src/levels/index.ts and 31 Python-only introductory levels in src/levels/python-start.ts, with chapter definitions, goal predicates, block and Python judges, and Python idea checks.

The existing checks enforce game goals, legal actions, limits, and all configured fields. Stars reward smaller programs but do not make a particular algorithm mandatory. Python idea checks inspect assigned/read names and named calls in the AST, including unreachable bodies; printed output checks require a matching line, not an exact complete transcript. The interpreter records unique call signatures, not call counts.

| Level IDs | Gap or review question | Proposed verification |
| --- | --- | --- |
| g3-gate, py-methods | Particular turn or individual movement commands rather than equivalent path | Decide whether sequence is mandatory; if so, inspect action and source trace. |
| g4-road, g4-repeat, g4-corner, g4-stairs, g4-sled | Required repeat loops not enforced by goal predicate | Test reference loop, alternative valid loop, and unrolled route; require executed loop only if the stated objective requires it. |
| g6-nested | Nested loops rather than flat loop or unrolled route | Inspect executed nested structure; test both loop orders and flat equivalent. |
| b-loop, b-branch, b-until, py-fix, py-types, py-box-case, py-sum-bug, py-to-text | Specific repair and preservation of intended starter structure | Test original broken code and minimal repair; use teacher review for whether debugging process was followed. |
| g4-if, g4-fence, g5-snake, g4-until, g5-bridge, g5-way-home, g6-spiral, g6-maze, l-mill, l-fish, l-drift | Explicit sensors, condition, loop and Boolean composition | Existing varied fields help; add trace of relevant predicate decisions only where mandatory, with positive equivalent conditions. |
| s-two-hands, s-trips, s-last-trip | Trip grouping and return rule in addition to all items stored | Compare carrying and store action traces; test one-item trips against intended rule, and odd final load. |
| w-careful, w-row | Never switch off an already enabled lever | Compare lever state before/after every pull; test temporary off/on against correct route. |
| w-yard, k-carrots, k-eggs, k-garden | Explicit sensing, not only final state | Goal already checks desired item kind; use varied fields and optional predicate tracing. |
| p-thin-ice | Lower-row route, not merely safe arrival | Check route only if lower row is mandatory; accept other safe routes otherwise. |
| p-stairs, p-river | Conditional trap avoidance | Test varied trap placement; distinguish correct result from required conditional algorithm. |
| g5-spirit, g5-guards, v-patrol | Attack/sensor ordering | Trace relevant actions and sensor evaluations, test an alternative correct strategy. |
| v-ambush | Stay at starting cell | Check every movement frame position; test move away and back. |
| v-unseen | Never enter guard line of sight | Use world visibility predicate at each turn; test a detected but surviving route. |
| c-apples, c-spiral, c-rocks | Counter increases by one at specified point and drives movement | Trace writes and reads at relevant actions; reject unused counter plus fixed route. |
| f-stairs, f-apples, c-stones, f-bushes, c-rocks | Own function used for intended repeated action, including specified body sizes where required | Use call and action traces, test inline equivalent and unused definition; decide whether exact command count is mandatory. |
| b-define | Main program unchanged while definition repaired | Compare normalized main AST or block graph to starter; allow renamed IDs and formatting; test valid repair and changed main. |
| py-print | Print before moving | Check relative order of output and movement, not only matching line. |
| py-box-first, py-box-twice, py-box-new, py-box-two, py-box-make, py-variable | Specific variable names, values, assignments and use in movement | Check variable-to-action data flow; test dummy variable read plus hardcoded route. |
| py-plus, py-double | Required arithmetic expression drives movement | Check operand data flow; test hardcoded distance with unused arithmetic. |
| py-total, py-count, py-text-box, py-text-number, py-float-box, py-bool | Correct named variable, type, update or calculation drives output | Check typed value and output data flow; test string True vs Boolean True, constant output and unused variable. |
| py-ask, py-ask-two, py-input, py-two-answers, py-float-input, py-change, py-market, py-stairs | Input values actually used, conversions and separate variables where required | Varied fields already help; add input/call trace and check int conversions explicitly for py-input, py-two-answers and py-stairs, whose uses lists omit int. |
| All levels with prints | Exact output line exists, not necessarily only output | Require exact transcript only where stated; otherwise keep flexible matching. |
| All 90 levels | Understanding, authorship, debugging process, generalization beyond configured fields | Teacher review or explanation; do not claim proof from finite tests. |

No additional algorithm restriction was identified from task statements alone for the ordinary route/result goals in g3-steps, g3-turn, g3-logs, g3-finish, g3-zigzag, s-woodshed, w-lever, p-field, p-cold, p-fires, p-fork, g5-glade, g6-bear, py-move-number and py-turns. Existing goal and safety checks remain useful. This is not a guarantee that every possible program is correctly graded.

These are static audit findings and proposed regression scenarios, not executed reproductions. Do not introduce stricter grading until the owner chooses which teaching constraints are mandatory and positive/negative tests confirm the intended behavior.
