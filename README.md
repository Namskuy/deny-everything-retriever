# Deny Everything: The Golden Retriever Sofa Cushion Contest

![make.fun](https://make.fun/badge/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f.svg)
![rank](https://make.fun/badge/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f/Namskuy/deny-everything-retriever/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f/Namskuy/deny-everything-retriever/reward.svg)

Entry for the make.fun bounty
[Deny Everything: The Golden Retriever Sofa Cushion Contest](https://make.fun/bounty/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f).

## The scene

The cushion has exploded. That much is clear: the seam gapes open, white
fluff drifts across the floor, the sofa, and the air itself. What is also
clear — to the golden retriever sitting proudly in the exact middle of
the wreckage — is that nothing happened. The fluff stuck to him has
arranged itself into a judge's wig and beard; a tuft still hangs from
the corner of his mouth. One paw is raised in a solemn oath, the other
rests proprietorially on the torn cushion, and his sideways smirk says
the court is adjourned. Behind the sofa, the cat — the only witness —
glares over the backrest, unconvinced.

## How it works

`main.ts` copies the committed artwork (`assets/entry.png`, 1024×1024,
under 1 MiB) byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png`, falling
back to `/output/entry.png`. Node standard library only: no network, no
dependencies, no randomness — the same bytes every run.

See `FUNNEL.md` for the concept funnel (12 → 6 → 3 → 1) behind the scene.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # Node 22+
# writes /tmp/out/entry.png (1024×1024)
```

MIT licensed; see `LICENSE`.
