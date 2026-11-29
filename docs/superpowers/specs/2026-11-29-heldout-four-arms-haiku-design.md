# The four-arm study on a second model: Haiku 5.5

2026-11-29. Pre-registration, pushed before any run. User: "use claude haiku 5.5" for
the second-model replication of the four-arm study
([design](2026-11-26-heldout-four-arms-design.md),
[Sonnet result](../../../results/heldout/sweep-2026-11-26-four/README.md)).

## What is the same

Everything in the four-arm design: the 40 tasks, the four arms and their conditions,
the prompt with the unattended line, the tools with Skill, 3 replicates, 900 s cap,
closed book, sealed and never retried, the plugin qualification, the five primary
pairs with Holm, and the two follow-ups by their own designs (test transfer, mutation
score), run on this batch's records unchanged.

## What differs

Only the model: `claude-haiku-5-5` for every call, including the auxiliary calls Claude
Code would otherwise route elsewhere. `--effort medium` is passed as for Sonnet; a probe
turn through the launcher accepted it, but whether Haiku applies it is not observable
from the run, so it is stated as a condition, not a fact.

## Question

Does the ordering found on Sonnet 5.5 (instruction 0% VACUOUS, ElevenPowers 49%,
nothing 79%, superpowers 81%) hold on a smaller model? The Sonnet and Haiku results are
reported side by side and never pooled.

## Checks before sealing

The rehearsal of 2026-11-26 stands (40/40, no model involved since). The instruction
delivery probe and a four-slot check batch are rerun on Haiku and reported.

## Estimate

Haiku's probe turn cost $0.0009; at a few times Sonnet's tokens per run and a much lower
price, the 480 runs should cost under $15 and take 3-5 hours with two workers.
