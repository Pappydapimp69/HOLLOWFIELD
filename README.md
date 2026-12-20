# HOLLOWFIELD
A small browser survival puzzle. The field remembers which routes you rely on. Collect six lights and return to the center. Repeated routes become costly; your companion reveals alternatives. Keyboard, touch and gamepad supported. Open index.html locally.

## v0.2
Goal-aware weighted pathfinding, recoverable energy, keyboard/touch/gamepad input. Run `node test.js` for engine checks.

## v0.12
Mote deliveries generate 10 HEAT per light. Pulse costs 25 HEAT, has an eight-second cooldown, and suspends collection and emergency healing for 1.2 seconds. Run node heat.test.js for regression checks.
\n## v0.13\nRebuilt arena renderer: cached terrain, layered lighting, silhouette actors, depth sorting, telegraphs, emissive effects. Combat engine unchanged. Browser visual verification pending.