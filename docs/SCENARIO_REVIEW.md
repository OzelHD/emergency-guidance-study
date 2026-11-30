# Scenario review / Prüfung der Szenarien

Current revision: **30.11.2026**. This document describes a controlled classroom simulation, not a validated real-world emergency plan.

## Source and scope

The current authority is the user's revised scenario text supplied on 30.11.2026 and the attached room drawing. The author explicitly confirmed that the meeting point is **to the right along the hallway, away from the stairs**. This supersedes the earlier prototype's shortened landslide sequence and upstairs flood route.

The original `human_centered_security_thingie.pdf` remains background research. Its draft alert messages are not certified Alertswiss messages. The app presents the supplied scenario context, sample alert event and five general recommendations in a collapsed section on the warning screen, separate from the five-action participant sequence. Empty municipality and time placeholders are omitted rather than populated with invented values.

## Five-action participant scripts

The German action wording and order follow the user's supplied text. English translations are provided for every action, explanation, alert and map label.

| Step | Erdrutsch | Hochwasser |
| --- | --- | --- |
| 1 | Nimm dein Handy, deinen Ausweis und deine Medikamente | Nimm dein Handy, deinen Ausweis und deine Medikamente |
| 2 | Zieh deine Schuhe und Jacke an | Vermeide den Keller. (Wasser und Strom sind gefährlich.) |
| 3 | Verlasse das Haus | Verlasse das Haus |
| 4 | Gehe zu diesem Ort, with the classroom map | Gehe zu diesem Ort, with the classroom map |
| 5 | Bleibe am Treffpunkt. Gehe nicht ins Haus zurück bis alles sicher ist. | Bleibe am Treffpunkt. Gehe nicht ins Haus zurück bis alles sicher ist. |

There are no extra lateral-movement, upstairs-refuge, circuit-breaker or emergency-call screens. Step 5's second sentence and flood step 2's parenthetical explanation appear beneath the primary instruction. Other steps have no invented explanatory text.

## Classroom map

- The room represents the house. The lower-right exit opens into the hallway.
- The stairs represent the hill in **both** scenarios; they are not an upstairs flood refuge.
- From the perspective of someone leaving the room, left leads toward the stairs and right leads away from them. The highlighted route exits the room and turns right along the hallway to the meeting point.
- In the drawing's floor-plan orientation, this right turn is drawn downward after exiting toward the right. A bent route arrow and the label Rechts / Right show the turn; the stairs and room remain on the sides indicated by the supplied drawing.
- The author confirmed the meeting point's side, not a surveyed position or distance. The destination marker is schematic. The facilitator must physically mark and explain the matching location before the exercise.
- The map has an equivalent German/English accessible description that names the exit, right turn, stairs and meeting point. It is stored with editable labels in `src/content/studyMap.ts`.

## Revised flood starting conditions

The river is rising quickly and is **about to flood the street**. The basement is already flooded. The earlier app's statement that the street was already flooded has been removed. This classroom sequence therefore models leaving by the prepared dry hallway route before the simulated street floods. It never instructs participants to enter water.

## Content issues retained for the study team

1. The supplied generic flood alert recommends moving upstairs, while the supplied participant sequence says to leave the house. Both are retained in their distinct places as requested. They must not be interpreted as interchangeable real-world procedures. The classroom briefing must establish the fixed scenario's dry, usable exit and route.
2. The supplied landslide alert describes acute danger, while the participant sequence starts with belongings and clothing. That order is restored to match the author's research script. This app does not establish that delaying evacuation is safe in a real event.
3. The supplied alert's circuit-breaker recommendation is kept in the sample message only. It is not part of the participant actions and does not send anyone to an electrical installation.
4. The exercise setup must be accessible to the actual participants. This fixed script does not cover blocked exits, an unsafe building, a flooded hallway, a missing meeting-point marker or someone already trapped in water.
5. The study team remains responsible for translations, physical route inspection, participant briefing and stopping the exercise if the real room is unsafe. Professional emergency-content approval and participant validation have not been performed.

The source mentions a siren and rumbling as scenario context. The prototype still plays no sound, sends no real warnings, initiates no real calls, requests no GPS and records no automatic performance data. Completion means the simulated interaction ended; it is not a real emergency all-clear.
