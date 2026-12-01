# Scenario review / Prüfung der Szenarien

Current revision: **01.12.2026**. This document describes a controlled classroom simulation, not a validated real-world emergency plan.

## Source and scope

The current authority is the user's revised scenario text supplied on 30.11.2026, the subsequent annotated room drawing with the lift, and the explicit clarification that **both scenarios lead upstairs**. The simulated landslide comes from the lift. This supersedes the earlier right-turn route away from the stairs with later action revisions recorded below.

The original `human_centered_security_thingie.pdf` remains background research. Its draft alert messages are not certified Alertswiss messages. The supplied scenario context, sample alert event and five general recommendations remain in the source configuration for the study team. At the author's request, they are no longer displayed: the warning card contains only its illustration and title, with Back and Start controls below. Empty municipality and time placeholders are omitted rather than populated with invented values.

## Participant scripts

The German action wording and order follow the user's supplied text. English translations are provided for every action, explanation, alert and map label.

| Step | Erdrutsch | Hochwasser |
| --- | --- | --- |
| 1 | Nimm dein Handy, deinen Ausweis und deine Medikamente | Nimm dein Handy, deinen Ausweis und deine Medikamente |
| 2 | Zieh deine Schuhe und Jacke an | Zieh deine Schuhe und Jacke an |
| 3 | Verlasse das Haus | Vermeide den Keller. (Wasser und Strom sind gefährlich.) |
| 4 | Gehe die Treppe hoch zum Treffpunkt, with the classroom map | Verlasse das Haus |
| 5 | Bleibe am Treffpunkt. Gehe nicht ins Haus zurück bis alles sicher ist. | Gehe zu diesem Ort, with the classroom map |
| 6 | | Bleibe am Treffpunkt. Gehe nicht ins Haus zurück bis alles sicher ist. |

The author requested shoes and jacket as step two in both scenarios on 01.12.2026. Erdrutsch already included this action and remains at five steps. Hochwasser now has six steps, retaining the basement action after clothing.

There are no extra lateral-movement, upstairs-refuge, circuit-breaker or emergency-call screens. The final step's second sentence and flood step 3's parenthetical explanation appear beneath the primary instruction. At the author's request, Erdrutsch step 4 now uses “Gehe die Treppe hoch zum Treffpunkt” / “Go upstairs to the meeting point” as its title, with no explanation beneath it. Hochwasser retains “Gehe zu diesem Ort” and its upstairs explanation. The warning screens no longer display the “Vor dem Start / Before you start” box.

## Classroom map

- The marked compartment at the lower right of the classroom represents the house. Its exit opens into the hallway.
- Both routes follow the annotated plan along the hallway beside the stairs, turn onto the stairs at the lift-side landing, then go upstairs to the safe meeting point. They do not enter the lift.
- The simulated landslide comes from the lift, which is highlighted and labelled Erdrutsch / Landslide only in that scenario. The flood map shows the same lift as a neutral landmark.
- The arrow follows the drawing's floor-plan orientation. Its downward direction on the stair symbol represents going upstairs physically, as stated by Oben / Upstairs and the explicit step-four instruction.
- The destination marker is schematic, not a surveyed position or distance. The facilitator must physically mark and explain the matching upstairs location before the exercise.
- Each scenario has an equivalent German/English accessible route description in `src/content/studyMap.ts`. Neither map labels the stairs as the hill.

## Revised flood starting conditions

The river is rising quickly and is **about to flood the street**. The basement is already flooded. The earlier app's statement that the street was already flooded has been removed. This classroom sequence models leaving the marked house area by the prepared dry hallway route and going upstairs. It never instructs participants to enter water.

## Content issues retained for the study team

1. The supplied participant sequence says to leave the house. In this classroom setup, this means leaving the marked house area and then going upstairs, as explicitly confirmed by the author. The classroom briefing must establish the fixed scenario's dry, usable exit, stairs and destination. This is not an interchangeable real-world procedure.
2. The supplied landslide alert describes acute danger, while the participant sequence starts with belongings and clothing. That order is restored to match the author's research script. This app does not establish that delaying evacuation is safe in a real event.
3. The supplied alert's circuit-breaker recommendation is kept in the sample message only. It is not part of the participant actions and does not send anyone to an electrical installation.
4. The exercise setup must be accessible to the actual participants. This fixed script does not cover blocked exits, an unsafe building, a flooded hallway, a missing meeting-point marker or someone already trapped in water.
5. The study team remains responsible for translations, physical route inspection, participant briefing and stopping the exercise if the real room is unsafe. Professional emergency-content approval and participant validation have not been performed.

The source mentions a siren and rumbling as scenario context. The prototype still plays no sound, sends no real warnings, initiates no real calls, requests no GPS and records no automatic performance data. Completion means the simulated interaction ended; it is not a real emergency all-clear.
