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

This is a targeted Python assessment audit of the nine mission sources and known checker behavior. It does not claim exhaustive verification of every requirement or of edu-blocks levels. The three independent implementation PRs (28, 29, 30) are not merged into this baseline. Their remaining limitations are recorded above. No code or grading rules are changed by this report.
