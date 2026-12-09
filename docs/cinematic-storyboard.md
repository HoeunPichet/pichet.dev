# Cinematic storyboard

One persistent WebGL scene — the **engineering core**, ~150–420 instanced modules — re-forms for every act. Its state is a pure function of the scroll position `p` (chapter index + progress), so scrolling up plays every move backwards.

Each chapter **holds** its formation for the first 45% and transforms over the rest (`transitionWeight`). The camera glides from the act's `in` key to its `out` key, then bridges to the next act's `in` key over the last 28% (`sampleCamera`). Modules leave with a staggered delay and lift off their path mid-transition, which gives the cuts depth.

| Act                | Formation                                       | Camera                                                | DOM motion                                                                                           | Transition out                 |
| ------------------ | ----------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------ |
| 00 Opening         | modules scattered → assemble                    | —                                                     | CSS title sequence: light, monogram draws, wordmark (≈2.2 s, once per session, skippable, fail-open) | overlay lifts away             |
| 01 Identity        | Fibonacci shell around a lattice, glowing heart | frontal, then **dolly-in** through the core           | masked line reveal; on scroll the two name lines **separate** and exit                               | camera passes through the core |
| 02 Behind the code | shell splits into **depth layers**              | drifting through layers                               | pinned editorial paragraph lights word by word; values list in parallax                              | layers line up                 |
| 03 Journey         | stepping-stone **path** into the distance       | low camera **travels forward** along the path         | SVG path draws; stages unmask; numerals parallax                                                     | path opens into clusters       |
| 04 Ecosystem       | six **clusters** on a ring                      | **orbit**; selecting a domain **aims** at its cluster | masked heading; tabs stagger in                                                                      | clusters flatten               |
| 05 Work            | four large **display surfaces**                 | **truck** sideways across them                        | desktop: pinned **horizontal track**; posters counter-parallax. Mobile: vertical                     | surfaces stack into tiers      |
| 06 Experience      | five stacked **tiers** (illustrative)           | 3/4 view, swinging across                             | diagram layers rise, links draw                                                                      | tiers collapse                 |
| 07 Mindset         | a single **horizon line**                       | stillness                                             | each principle wipes in from alternating sides                                                       | line breaks into nodes         |
| 08 Human + AI      | seven **nodes** with a lit connection curve     | pan left → right                                      | flow line draws; stages light in order; human checkpoints filled                                     | nodes spiral                   |
| 09 In the open     | slow **double helix**                           | rising                                                | giant drifting type; rows slide from alternating sides                                               | helix unrolls                  |
| 10 Next            | floor to a **horizon**, structures rising       | push toward the horizon; light ahead warms            | career steps approach in perspective                                                                 | lights fade                    |
| 11 Contact         | everything gathers into **one point of light**  | stillness, darkness                                   | masked headline; closing wordmark tracks in                                                          | —                              |

## Lighting

Key directional light changes position, colour and intensity per act (cool for systems, warm for journey/horizon). An accent rim light follows the camera. Toon shading with ink outlines; no bloom or post-processing.

## Responsive configurations

- **≥1024 px:** pinned About, horizontal Work track, full choreography.
- **<1024 px:** natural vertical scrolling, lighter reveals, no horizontal hijack; camera pulls back on portrait screens.
- **Low tier:** fewer modules, lower DPR, WebGL loads on first interaction.
- **Reduced motion:** no Lenis, no scroll-linked motion, canvas holds the opening composition in the hero only; all content visible.
- **No WebGL / context lost:** static SVG composition of the core.
