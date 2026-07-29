# Neuro_psych_tasks

Neuroscience and psychology tasks for online experiments, built with [jsPsych](https://www.jspsych.org/).

| Task | Folder |
|---|---|
| Change Detection Task | [`CDT/`](CDT/) |
| Go / No-Go | [`GONOGO/`](GONOGO/) |
| Trail Making Test (A and B) | [`TMT/`](TMT/) |
| Stop Signal Task | [fredvbrug/STOP-IT](https://github.com/fredvbrug/STOP-IT) (external, not ours) |

Each folder is self-contained: entry point at `index.html`, jsPsych 6.3.1 vendored in `lib/`, stimuli and images alongside.

## Running a task

```bash
cd CDT          # or GONOGO, or TMT
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Notes

- **CDT** switches stimulus sets by commenting `<script>` tags in `index.html`. Active by default: `CDT_stimuli_test_4_and_6_shuffled.js` and `CDT_stimuli_training_4_and_6.js`.
- **TMT** uses a custom plugin (`lib/plugins/jspsych-trail-making-test.js`) with node coordinates in `coordinates.js`, and `virtual-chinrest`, which requires participants to have a standard-size card at hand.

Vendored: jsPsych 6.3.1, jspsych-psychophysics 2.3.2 (GONOGO), svg.js (TMT). Licenses in each `lib/`. `jspsych_2.css` is ours, not part of jsPsych.
