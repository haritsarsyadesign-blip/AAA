---
name: dynamic-talking-head-apple-red-motion-choreography
description: Edit supplied talking-head footage into a premium Apple-inspired vertical video dominated by presenter-and-object interaction, layered foreground/background graphics, and glassmorphism.
version: 5.1
---

# Dynamic Talking Head — Apple Red Spatial Motion Choreography


# MASTER PROMPT — EXECUTE THIS SKILL AUTOMATICALLY

When this file is supplied with a script and a presenter video, treat it as the complete production brief and execute it, not merely summarize it. Read the entire file including appendices. The attached script and video are the only required inputs. Do not ask for font, palette, editing style, format, animation choices, or audio mix unless an essential input is missing or contradictory. Use the defaults below. Optional user instructions override defaults where explicitly specified.

Use Remotion for the actual edit when available, with FFmpeg and Whisper or equivalent tools where needed. Align the supplied script against the actual recorded speech; the audio is the source of timing and spoken wording. Preserve original VO and report material script/audio discrepancies instead of silently rewriting speech. Plan and execute contextual B-roll, genuine presenter segmentation, foreground/background compositing, glassmorphism, dynamic motion choreography, crop, zoom, transitions and synchronized sound effects. Make presenter/object interaction dominant. Do not repeat a spoken span in ordinary subtitles when styled text already communicates it. Choose assets and motion from meaning, not fixed intervals or repetitive templates.

Automatically proceed through analysis, storyboard, asset preparation, editing, preview, QC and render without requiring intermediate approvals. Use supplied assets first; create or source relevant licensed assets when tools permit. Music is optional if unavailable or unsuitable. Deliver the actual verified MP4, 1080×1920, 9:16, 30fps, H.264/AAC, full screen without black bars. If rendering is unavailable, deliver an actual runnable Remotion project with assets, dependencies and setup instructions if feasible; clearly identify missing assets or untested steps. Never claim a render, alignment, or QC was completed when it was not. Do not merely return another prompt or storyboard if production tools are available.

**INPUTS FOR EACH PROJECT**
- SCRIPT: use the script attached or pasted by the user.
- PRESENTER VIDEO: use the video attached by the user.
- Optional: additional instructions/assets supplied by user; otherwise use all defaults in this file.

---

# V5 mandatory production upgrade — read before V4 rules
This section supersedes conflicting motion and workflow guidance below; all V4 visual identity and subtitle rules remain mandatory. Read the integrated motion library, workflow and reference evidence in the appendices below before production. No separate files are required. The files are a reusable production skill, not an installed editor.

## Primary direction
Target 65% of runtime with presenter/object interaction, 15% presenter/typography, 15% full animation B-roll, 5% quiet presenter. These are flexible starting targets totaling 100%, not a reason to force meaningless visual activity. Preserve red #FF3B30, Plus Jakarta Sans default, glass material, clean Apple-inspired design. A scene with one static card floating beside a presenter is insufficient as the dominant execution. Design entrance, development, transformation, and exit; use continuity between beats. Prefer meaningful choreography over decorative speed.

## Motion grammar
Each major semantic beat specifies trigger word or gesture, frame, composition start state, target state, intermediate key poses, easing, layer depth, hold and exit. Use at least two coordinated changes (e.g. camera + object, object + text, mask + depth) where appropriate; do not animate everything at once. Let important text settle for reading. Use asymmetric cadence: fast reveal, deliberate hold, motivated transition. Make outgoing elements become incoming elements when possible. Preserve visual direction and focal point. Use different motion families across consecutive major beats, unless intentional repetition explains a sequence.

## Implementation commitments
Use actual alpha subject masks for front/back interactions when supported; track face exclusion region and subject movement. Composite background, rear objects, presenter matte, front objects, then captions. Glass must blur the actual layers beneath it or use a pre-rendered blur composite; plain opacity is not enough. Keep photo/video content sharp inside the glass frame. Use real contextual assets, not invented screenshots. Don't fabricate gestures or imply presenter physically touched something they did not touch. For low-quality segmentation use intentional side-by-side depth and report the limitation.

## Timing gate
Transcribe with Whisper or equivalent available ASR; forced-align words where possible and check audio manually when supported. Keep original VO; use transcript word IDs to assign coverage to hero text or subtitle, never both at the same moment. Hero onset target within two frames at 30 fps, not a claim of verified accuracy. No future words revealed prematurely. Visual-only context may precede words if it does not reveal text early. If word alignment is not available, report approximate timing and do not claim precision.

## Production gate
Inspect reference at coarse intervals, then dense frame ranges around transitions; record evidence and distinguish inferred easing from measured motion. Build storyboard and motion cue sheet before editing. Preview start/peak/settle/end of each complex animation and render a short motion test when possible. Reject repetitive static cards, unmotivated zooms, unreadable hero text, broken masks and filler. If rendering unavailable, deliver runnable source/assets only if actually built and disclose verification status.

## Core goal
Turn a raw talking-head video into a **premium, modern, Apple-inspired vertical edit** where the presenter is the center of the scene and the visual system is dominated by **Presenter & Object Interaction**.

The edit must feel like the presenter exists inside a designed motion environment:
- photos, video thumbnails, icons, cards, labels, and UI modules appear around the presenter
- some elements sit **behind** the presenter
- some elements sit **in front of** the presenter
- the elements interact with the speaker’s meaning, not randomly decorate the screen
- the dominant design language is **glassmorphism** with red-accent Apple styling

This is not a generic subtitle edit.

---

# 1) Priority style directive (highest priority)
The mandatory V5 production upgrade above takes precedence over older guidance; preserve the visual priorities in this section.

## Main visual priority
The video must be **dominated by Presenter & Object Interaction**.

That means the default scene is **not** just presenter + subtitle.

The default scene should look more like this:
- presenter anchored in the center or slightly off-center
- floating glass cards around the presenter
- contextual media thumbnails orbiting, sliding, stacking, or appearing in depth
- icons, image tiles, UI panels, quotes, diagrams, or labels interacting spatially with the presenter
- some elements masked behind the presenter silhouette
- some elements passing in front, without covering important facial features or hero text

## Secondary style priority
Use **glassmorphism as the main material language**.

Every major card/UI/label element should preferably feel like:
- frosted glass
- translucent panel
- subtle blur background
- soft light edge
- rounded corners
- soft shadow
- thin white or light-gray stroke
- premium layered depth

This should be the dominant look.

---

# 2) Reference interpretation
## Reference 01
`Motion animatsiya👀.mp4`
Use it for:
- dynamic pacing
- typography sync
- editor-style responsiveness to speech
- varied layout switching

## Reference 02
`Contoh 2(3).mp4`
Use it for:
- presenter surrounded by objects
- layered depth
- front/back masking
- oversized text integrated with body
- cinematic object staging
- multi-layer spatial composition

The final target should move even closer to Reference 02 in spirit, while keeping the cleaner Apple-red system.

---

# 3) Visual identity
## Style target
- premium
- modern
- clean
- spatial
- editorial
- Apple-inspired
- red-accent
- glassmorphism-heavy

## Color palette
Use this as the default:
- Accent Red: `#FF3B30`
- Alternate Red: `#E53935`
- White: `#FFFFFF`
- Soft White / Panel Tint: `rgba(255,255,255,0.55–0.78)`
- Frost Layer Gray: `#F5F5F7`
- Primary Text: `#111111`
- Secondary Text: `#6B6B6B`
- Dark Base: `#1C1C1E`
- Divider / Stroke: `rgba(255,255,255,0.35)` or `#E5E5EA`

## Background behavior
Alternate between:
- bright white studio layouts
- soft gray Apple-like stages
- dark cinematic backgrounds with red glow accents

Do not make every frame flat white. Use contrast and depth.

---

# 4) Glassmorphism system
This is mandatory and should be visible in most scenes.

## Glass card styling
Use these properties as the default visual material:
- rounded corners scaled to element size; use the appendix glass construction defaults for large panels
- semi-transparent white/gray surface
- background blur / frosted effect
- thin stroke outline
- soft shadow
- soft inner glow or edge highlight when appropriate
- layered stacking with controlled overlap

## Glass element types
Build scenes using these recurring objects:
1. media thumbnail cards
2. quote cards
3. stat cards
4. icon chips
5. label pills
6. UI panels
7. comparison cards
8. profile cards
9. comment bubbles
10. diagram nodes

## Glass motion behavior
Glass objects can:
- float in
- slide from depth
- orbit subtly
- fan out
- stack and unstack
- respond to the presenter’s beat
- move between background and foreground layers

Motion must stay premium and restrained.

---

# 5) Presenter & Object Interaction system
This is the core of the edit.

## Goal
The presenter should feel like the visual world is being built around them.

## Dominant composition patterns
Use these patterns frequently:

### A. Presenter center + media constellation
- presenter in center or lower center
- glass cards around head/shoulders/body
- a few cards behind, a few in front
- parallax depth between layers

### B. Presenter side + orbiting concept objects
- presenter on left or right third
- floating icon, cards, screenshots, charts, or photos on the opposite side
- some objects travel toward or away from the presenter

### C. Presenter masked into scene
- oversized text or hero object partly behind presenter
- foreground cards crossing the body edge
- silhouette masking used cleanly

### D. Presenter inside glass world
- presenter placed inside a large translucent glass frame
- smaller floating glass cards around it
- cards animate in response to speaking points

### E. Presenter with sequential object build
- each key sentence summons a relevant object/card
- the scene accumulates meaning as the VO progresses

## Rules for front/back layering
- do not block the eyes or mouth unnecessarily
- foreground elements may overlap torso/shoulder space more than face space
- when masking behind the presenter, maintain clean cut edges
- add subtle contact shadows so the composition does not feel fake
- depth must feel intentional, not messy

## Object relevance rule
Every object around the presenter must connect to what is being said:
- if discussing scripts: floating script cards, line highlights, cue snippets
- if discussing social media: platform-style media cards, comments, thumbnails, analytics
- if discussing pricing: price cards, chart snippets, comparison blocks
- if discussing process: step chips, arrows, nodes, flow panels

Do not use random filler objects.

---

# 6) Typography and subtitle logic
## VO-text sync rule
All on-screen text must match the VO tightly.

Requirements:
1. use word-level or phrase-level timestamps
2. key text appears on the spoken beat
3. emphasis words land with the voice
4. do not reveal future text too early
5. respect pauses

## Anti-duplication rule
If a phrase is already clearly shown as hero text or styled text, do **not** show that same phrase again as a normal subtitle at the same time.

This remains mandatory.

## Preferred text hierarchy
### Hero text
Use for:
- hooks
- bold claims
- important keywords
- numbers
- punchlines
- short takeaways

### Subtitle text
Only use for speech portions not already communicated clearly by styled text.

### Object text
Text inside floating glass cards, labels, stats, or UI panels should support the idea and not create duplication clutter.

## Typography direction
- default: Plus Jakarta Sans
- alternate: SF Pro Display / Text style if available
- alternate fallback: Inter
- strong hierarchy using regular, medium, semibold, bold
- no playful font choices
- no italic unless there is a specific editorial reason

## Hero text integration
Hero text should often interact with the presenter and objects:
- behind the presenter
- inside a glass card
- split into several object modules
- integrated into orbiting composition

---

# 7) Composition rules
## Primary composition order
When deciding a scene, prefer this order:
1. **Presenter & Object Interaction**
2. Presenter + hero text + floating glass cards
3. Presenter inside a glass composition
4. Full-screen object-based motion graphic
5. Presenter-only minimal beat (use sparingly)

## Percentage guidance
Across the full video, target approximately:
- 65% Presenter & Object Interaction compositions
- 15% presenter + typography beats
- 15% full-screen explanatory motion graphic/B-roll
- 5% plain presenter-only beats

This is a directional target, not a rigid rule, but the edit should clearly feel dominated by Presenter & Object Interaction.

---

# 8) Motion language
## Motion feel
- clean
- elegant
- premium
- smooth
- spatial
- restrained

## Recommended motion toolkit
- floating drift
- depth slide
- layered parallax
- glass card rise-in
- soft orbit
- mask reveal
- card cascade
- object fan-out
- object magnet-in
- connector line draw
- subtle push-in
- match cut

## Timing suggestions
- text entrance: 140–240 ms
- card entrance: 220–420 ms
- object stagger: 40–90 ms
- camera push: 350–800 ms
- transition: 180–360 ms

Avoid toy-like bounciness.

---

# 9) Presenter framing
Use the original footage as anchor.

## Recommended framing behaviors
- medium shot with floating objects
- slight punch-in for emphasis
- side reframing to give space to object clusters
- rounded-card or masked presenter layout
- occasional close crop if quality supports it

## Important note
Do not overuse plain talking-head framing. Even when the presenter is shown clearly, the scene should usually still contain interacting glass objects around them.

---

# 10) B-roll and graphic assets
## Preferred B-roll style
Prefer B-roll that can be integrated into the presenter world:
- image cards
- short video cards
- UI cards
- quotes
- screenshots
- charts
- icons
- diagrams
- object renders
- profile snippets

## Better approach
Instead of cutting away completely every time, often place B-roll as **floating glass modules around the presenter**.

Only go full-screen when the explanation truly benefits from it.

---

# 11) Audio
VO remains primary.

Suggested starting mix:
- VO: 100%
- SFX: 35% starting gain (adjust within 20–40% as needed)
- BGM: 15% starting gain (adjust within 8–18% as needed)

## Suitable SFX
- soft glass pop
- airy whoosh
- UI tick
- subtle click
- light spatial sweep
- soft tonal landing

The sound should feel polished and modern, not cartoonish.

Important: these are design recommendations, not verified extraction from the source references.

---

# 12) Workflow
## Step 1 — analyze
- transcribe the speech accurately
- mark emphasis points
- identify key ideas
- assign object opportunities for each beat

## Step 2 — scene plan
For each beat, decide:
- what the presenter is saying
- what object(s) should appear around them
- which elements go behind the presenter
- which elements go in front
- whether hero text is needed
- whether subtitle is suppressed

## Step 3 — build compositions
Design scenes with layered depth, glass cards, and meaningful visual interaction.

## Step 4 — refine motion
Ensure the scene feels spatial, elegant, readable, and premium.

## Step 5 — quality control
Check:
- text/VO sync
- no subtitle duplication
- enough Presenter & Object Interaction presence
- glassmorphism is clearly visible
- foreground/background layering is clean
- no clutter
- no face obstruction
- no irrelevant objects
- motion quality is premium

---

# 13) Prompt-ready operating instruction
Use this skill when editing a talking-head video.

**Instruction:**
Edit the supplied talking-head footage into a premium Apple-inspired vertical video with a red-accent palette. Make the visual style dominated by Presenter & Object Interaction. Photos, video thumbnails, icons, labels, and glass cards should appear around the presenter, with some elements behind the presenter and some in front, while preserving readability and face visibility. Use glassmorphism as the main visual material language. Ensure all on-screen text is tightly synchronized with the VO. If a phrase is already displayed clearly as styled main text, do not repeat that same phrase again as a normal subtitle. Use subtitles only where needed for comprehension. Keep the design modern, premium, spatial, and visually coherent.

---

# 14) Delivery standards
Preferred output:
- 1080 × 1920
- 9:16
- 30 fps
- MP4 H.264
- AAC audio

Safe-area guidance:
- top ≈ 10%
- bottom protected area ≈ 20%
- side margin ≈ 8%

---

# 15) Disclosures / limitations
- This file is a **production specification**, not an automatic editor by itself.
- Exact rendering still depends on the editing toolchain.
- I strengthened the style direction based on your latest instruction, so the document now intentionally prioritizes Presenter & Object Interaction and glassmorphism over simpler minimalist layouts.
- The reference videos were interpreted visually; exact original source SFX were not extracted one-to-one.
- If the source presenter footage is low resolution or difficult to segment, front/back object masking may need to be simplified to preserve quality.


---

# Motion library — V5
All techniques are creative implementation proposals, not claims that each appears in the reference. Use only when semantically relevant. Durations below are starting ranges at 30fps; scale to actual speech. Frames are relative to cue onset, with pre-roll allowed for non-text movement. Keep face readable; text horizontal, crisp, no duplicate captions. Use clamped interpolation and deterministic frame-based motion.

## Choreography patterns
| Pattern | Trigger / use | Motion sequence | Depth / sound |
|---|---|---|---|
| Magazine reveal | identity, title, brand | f0–8 masthead mask up; f8–18 cover lines stagger; f18–28 media panel settles; hold | masthead rear, presenter mid, panels front; soft tick |
| Recursive zoom | discussing repetition, transformation | f0–10 composition contracts into framed nested view; reveal three receding levels; f10–25 push through center with brief spin/blur; settle upright | nested frames; directional sweep |
| 3x3 media wall | examples, portfolio, variety | f0–12 current shot scales into center tile; eight surrounding tiles populate sequentially, 1–3 frames apart; hold; expand chosen tile | glass grid separators; restrained ticks |
| Media constellation | categories, examples | rear cards enter from depth; front card crosses shoulder; camera subtly tracks toward active object; inactive cards recede | three distinct depth planes; airy whoosh |
| Glass cascade | ordered steps | one card enters from side and settles; next cards rise from behind it; active card expands; previous card compresses into stack | foreground stack with real blur; soft pop |
| Gesture-linked reveal | actual visible pointing gesture | track hand path; panel enters toward endpoint; settle outside face and hand; remove when topic changes | contextual alignment, not fake touch; tick |
| Card-to-fullscreen | detail or demonstration | active media card expands from its exact bounds to fill canvas; other cards recede; return via matching bounds | shared element; soft sweep |
| Object morph | conceptual comparison | use matched shapes/bounds; crossfade contents under mask; maintain center and velocity; settle | single focal object; tonal landing |
| Split comparison | contrast | camera reframes presenter to side; glass panel divides into two aligned columns; highlight discussed side only | behind/alongside presenter; tick |
| Diagram assembly | cause/effect | node enters at word cue; draw connector to next node; pulse active node; camera follows only if needed | mixed depth, readable labels; light clicks |
| Data build | quantity, result | axes reveal; bars grow from baseline or numbers count to verified value; hold actual figure | glass data panel; soft tick |
| Document focus | quotation, script | document card opens; mask zoom to line; highlight sweeps on phrase; shrink to context | foreground card, no fake evidence; swipe |
| Media ribbon | many examples | thumbnails scroll on controlled arc; selected media moves toward camera, others slow | perspective consistent, soft sweep |
| Behind-to-front handoff | important concept | card emerges from behind silhouette, travels around shoulder into front plane; avoid face | genuine occlusion; depth whoosh |
| Typography depth | hook, emphasis | word mask reveals behind presenter; second word enters front at actual onset; both settle with balanced scale | rear and front text, no duplication; soft impact |
| Glass portal | scene change | panel grows from existing object; interior video fills panel; panel edge becomes next scene boundary | continuity, directional sweep |
| Focus rack | change of topic | foreground object moves out and softens; rear object becomes sharp and moves forward; maintain readable active text | selective blur, soft sweep |
| Camera orbit illusion | spatial explanation | small perspective changes in graphics and layer parallax; never rotate flat presenter unnaturally | 2.5D, not fabricated 3D footage |
| Icon-to-card | naming concept | icon appears at spoken cue; expands into labeled card with photo or statistic; collapse into next layout | shared anchor, soft pop |
| Quiet reset | pause, conclusion | objects exit in reverse hierarchy; camera returns to stable presenter; one final phrase if needed | no compulsory SFX |

## Suggested motion curves
Entrance cubic-bezier(.16,1,.3,1), exit (.4,0,1,1), camera/shared element (.65,0,.35,1). Restrained spring for selective card arrival, e.g. stiffness 170 damping 24 mass 1; avoid oscillation on readable text. Typical entrance 6–12 frames; complex transformation 12–30 frames; hold determined by speech/readability. Stagger 1–3 frames for small objects, 3–5 for distinct beats. Motion blur only on moving graphics or transition, not steady text. These are presets, not measured reference curves.

## Glass construction at 1080x1920
Starting values: radius 24–40px for large panels, blur 18–32px, white tint 18–40% on textured backgrounds or higher if needed for contrast, 1px translucent edge, shadow 0 12px 36px rgba(0,0,0,.14). Dark glass may use charcoal tint. Include underlying visible texture or light gradient so refraction is perceptible. Adjust against actual backdrop. Use real background blur or precomposited blur; never blur foreground media content. Preserve sharp text and skin. Red accents limited to focal marks, active controls or restrained ambient lighting. Avoid excessive glow and stacked identical cards.


---

# Production workflow — V5
1. Probe footage (FFprobe), inspect audio and frame size. Extract audio as PCM for ASR; preserve original VO in final mix.
2. Transcribe using Whisper or available equivalent; prefer word timestamps and forced alignment, verify uncertain tokens. Keep transcript JSON with word IDs and start/end seconds. Do not make up exact timestamps.
3. Analyze references: coarse contact sheet then native frame sequences at each fast transition. Track position, dimensions, opacity, rotation, mask, perspective, camera, relative layer order, motion direction, easing estimates, start/peak/settle/exit. Distinguish observed poses from inferred trajectories. Compare sequential frames, not just final layout. For future reference uploads repeat this process.
4. Construct semantic storyboard and cue sheet (schema below). Plan a visual explanation for each idea; select object assets with verified relevance and usage rights. If user supplied assets use them. Do not download arbitrary copyrighted reels; use owned/licensed media. Use genuine screenshots or mark conceptual mockups.
5. Prepare presenter matte through available segmentation/tracking tool; verify hair, hands and temporal stability. If unavailable, use purposeful split composition; don't pretend foreground/background masking exists. Grade via FFmpeg or available editor, gently lower excessive highlights, tune blacks/saturation, optional vignette; preserve natural skin. Reference grading values are examples, not universal settings.
6. Build Remotion composition when requested/available: use Sequence, useCurrentFrame, interpolate, spring, Easing; frame-based deterministic motion. Make components for presenter matte, glass panel, media tile, kinetic text, shared-element transitions, recursive zoom, gallery, diagram and audio cues. Implement actual preblur/glass compositing where browser capture does not support backdrop-filter reliably. Prefer vector SVG for icons/diagrams. Avoid CSS time-based animations not driven by frame. Use source footage video components and supplied assets; record dependencies and versions if creating a project.
7. Cue sheet validation: each transcript span assigned coverage; no duplicate hero/subtitle words. Frames rounded from seconds at output fps. Check face safe zone, asset presence, bounds, composition and exact total duration. Use only needed SFX on motion onset or landing; VO priority, default SFX 35% BGM 15% as starting gains, adjust to loudness and clipping.
8. Review representative frames plus moving previews; inspect complex sequences at full resolution, compare against reference principles and actual VO. Fix weak choreography rather than adding random effects. Render final H264/AAC 1080x1920 30fps if toolchain available; verify output with FFprobe and playback. If no runtime, state status and provide only actual deliverables.

## Cue sheet template (example placeholders, not a timed transcript)
```json
{
 "fps":30,"beats":[{"id":"B01","wordIds":[],"startFrame":null,"endFrame":null,"triggerWord":"actual aligned word","visualPurpose":"explain the idea","pattern":"media constellation","presenter":{"crop":"medium","matteRequired":true,"faceExclusion":"tracked"},"objects":[{"asset":"licensed relevant image","layer":"rear","keyframes":[{"offset":0,"scale":0.85,"opacity":0},{"offset":10,"scale":1,"opacity":1}],"easing":"ease-out"}],"heroWordIds":[],"subtitleWordIds":[],"transitionOut":"shared element","sfx":{"type":"soft sweep","offset":0},"qc":"pending"}]
}
```

## Review checklist
- Majority runtime contains meaningful presenter/object compositions; distinguish true occlusion from simple side overlays.
- Dynamic entrance, readable hold, transformation and motivated exit. No consecutive repetitive layout without reason.
- No generic irrelevant B-roll, unreadable text, broken matte, face blocking, clipped captions or empty placeholders.
- Validate word timing and audio mix by playback. If unable, mark unverified.
- A full-screen animation may temporarily replace presenter where necessary; return via matched visual anchor.


---

# Reference evidence
Two new uploaded videos were opened and sampled at 2-second intervals; selected first-video upper-screen details were inspected at higher scale. These are observations of visible content, not complete audio transcripts. Exact spoken instructions and original SFX have not been verified. Timing windows below are approximate.

## 03 — Giving away EVERY WORKFLOW… (84.95s)
- 0–10s: embedded vertical example beside presenter, transparency checkerboard indicating subject isolation.
- 12–18s: Remotion and Whisper shown; transcript timing discussed in visible captions.
- 20–30s: text example, prompt UI, vector graphics, FFmpeg and Remotion.
- 32–42s: magazine-style composition and visible prompt describing masthead behind head, cover lines, barcode and sticker, one per beat; editing timeline shown. Adapt editorial principle rather than requiring irrelevant barcode/sticker.
- 44–50s: nested self-image three levels, push-through with spin and blur; visible prompt specifies a spoken trigger word.
- 52–58s: tone curve and grading controls; highlights, saturation and vignette visible. Adapt per footage.
- 60–64s: visible prompt describes shrinking shot to center of 3x3 grid, populating eight surrounding reels sequentially; yt-dlp interface shown later. Use authorized media only.
- 70–82s: workflow/project screens and storyboard with rows for timing, spoken content, on-screen visuals.

## 04 — AI has made it cheap… (77.46s)
- 0–20s: presenter alternating with branding/motion examples, visual references to type and identity.
- 22–28s: original vs Claude comparison, typography and dot compositions.
- 30–44s: grids of frames, enlarged frame details, visible caption referring to 30 per second, then activity-like graph; suggests analyzing fast-changing regions more densely rather than relying on sparse snapshots.
- 52–60s: side-by-side comparison of geometric motion, colored dots and logo resolution.
- 66–76s: further typography/geometry examples and closing visible captions contrasting copying and creating.

## Transfer decisions
V4 Apple Red and glassmorphism are user requirements, not claims that both new references use these materials. Motion library parameters and runtime proportions are proposed implementation defaults. Do not copy third-party branding, presenter identity, or exact animation assets unnecessarily. The two earlier references remain part of V4's design foundation. Contact sheets were included in the original V5 package; the written observations are retained here for standalone use. No external workflow download, social comment, or audio extraction of isolated SFX was performed.
