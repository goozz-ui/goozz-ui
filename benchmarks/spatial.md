# Spatial Quality Lab

Build the package and docs before running `node scripts/spatial-studio-check.mjs`. Use `SPATIAL_STRESS=1` for the full raised-button sweep. Results and previews go to `quality-output/spatial`.

## Choosing a control

Use SpatialButton for independent depth, motion, materials and sound. SpatialButtonBoard draws a flat grid of short labels with a single canvas texture. It preserves individual activation and keyboard targets. Use SpatialList for long scrolling collections.

| 500 actions on gumpbox-dev | Calls | Triangles | P50 | P95 | P99 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Individual raised controls, DPR 2 | 3,000 | 1,850,000 | 662.5 ms | 841.9 ms | 883.8 ms |
| Flat board, DPR 1 | 1 | 2 | 17.9 ms | 25.9 ms | 36 ms |

These are separate 60-frame Chromium SwiftShader samples on the development VM with automatic DPR. They measure different render paths at different resolutions. Do not infer a speedup ratio or headset frame rate. The first run used the previous 0.31.x Studio. The flat board uses 128 × 64 RGBA texels per cell, including unused slots in the final row. At 23 × 22 slots this is 15.81 MiB before browser and driver overhead. GPU residency is not measured.

## Budgets and verification

- For the flat board isolate one draw, two triangles, one geometry and at most two renderer textures, including the stage. Repeated size changes must stay within these limits.
- For 60 Hz desktop or mobile, aim for P95 below 16.67 ms. At 72 or 90 Hz the corresponding target is 13.89 or 11.11 ms. These are proposed frame budgets. The VM measurements above miss them.
- Mirror round trips include automation, React and rendering. Measure physical input latency with device instrumentation before making latency claims.
- In Spatial Studio compare the same device, viewport, fixed quality, palette and material. Record the browser, device, DPR, refresh rate, warm-up and scene. Compare memory before and after closing the studio.
- Run `XR_ONLY=spatial-world,spatial-floating-toolbar,spatial-dashboard,spatial-game-shell pnpm xr` for the focused emulator suite. Repeat with `XR_MATERIAL=glass` and `XR_MATERIAL=paper`.
- On a headset verify left and right wrist tracking, tracking loss, near touch, pinch, grab, far ray, haptics, snap turning, teleport, seated posture and recenter. Check legibility and frame pacing at the intended distance.
- On an AR device check hit placement, reposition, loss of tracking, session exit, lighting and real geometry passing in front of the panel. Deny optional permissions and check fallback behavior. Keep headset and AR device results separate from emulation.
