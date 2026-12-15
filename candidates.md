# Candidate Formulas

Judge criteria: (1) reusable formula plus one filled example under 120 words, (2) every photographic decision locked as a slot, (3) reusable on a new product with one or two word swaps, (4) example is a shootable scene, (5) plain and compact enough to paste into an image tool today.

## Candidate A — Minimal-slot

> TEMPLATE: "Photo of [PRODUCT] on [BACKGROUND], good lighting, nice angle, professional lens, studio style."
> EXAMPLE: "A ceramic mug on a gray background, soft light, taken from the side with a good camera, professional product photo."

Verdict: Fails (2) and (4). "Good lighting" and "nice angle" leave the shooter guessing, and the example cannot be reproduced shot-for-shot. It is short and reusable, but reusable only because it decides almost nothing.

## Candidate B — Hyper-specific studio

> TEMPLATE: "Exact studio setup: [PRODUCT] with [SURFACE/FINISH] centered on seamless light-gray sweep, 120cm softbox camera-left at 45 degrees, white V-flat camera-right, three-quarter eye-level angle, 85mm f/8, ISO 100, tripod at 1.2m, soft contact shadow, sharp edge-to-edge, true color, no props."
> EXAMPLE: Same sentence resolved on a matte ceramic mug.

Verdict: Strong on (2) and (4), weak on (3) and (5). Locking distance, tripod height, and ISO makes the formula fit one studio and one product size; a sneaker or a watch would need rewriting, not a word swap. Too long to paste casually.

## Candidate C — Lifestyle-context

> TEMPLATE: "Photo of [PRODUCT] in [SETTING: sunlit kitchen counter] beside [PROPS], natural window light from the left, lifestyle angle, 50mm lens, warm candid style."
> EXAMPLE: Same sentence resolved on a ceramic mug at breakfast.

Verdict: Passes (4) as a scene and is pleasant to paste, but fails (2) for e-commerce: background, props, and light direction are scene-dependent, so results drift between runs. Studio-quality catalog consistency is not locked.

## Candidate D — White-background catalog

> TEMPLATE: "Product photo of [PRODUCT] on pure white background, even bright lighting, front view, sharp focus, centered, no shadows, catalog style."
> EXAMPLE: Same sentence resolved on a ceramic mug.

Verdict: Passes (5) and partly (3), fails (2) and (4) in part. "Even bright lighting" and "front view" are vague, no lens or angle is locked, and "no shadows" is hard to shoot. It reads like a tag list, not a formula.

## Chosen Direction — Parallel locked-slot studio formula

> TEMPLATE: "[PRODUCT] showing [KEY SURFACE/FINISH], centered on [BACKGROUND: seamless light-gray sweep], softbox camera-left at 45 degrees, white reflector camera-right, soft contact shadow, shot at [ANGLE: three-quarter eye-level], tight framing, full product visible, [LENS: 85mm f/8], sharp edge-to-edge, true color, clean catalog style, no props, hands, or text."
> EXAMPLE: "Matte ceramic mug showing speckled cream glaze, centered on a seamless light-gray sweep, softbox camera-left at 45 degrees, white reflector camera-right, soft contact shadow, shot at a three-quarter eye-level view, tight framing, full product visible, 85mm f/8, sharp edge-to-edge, true color, clean catalog style, no props, hands, or text."

Verdict: Passes all five. Lighting, background, angle, lens, framing, shadow, color, and style are each decided with a specific value; only [PRODUCT] and [KEY SURFACE/FINISH] must change for a new product. Template and example are slot-for-slot parallel, so reuse is visible at a glance. At 97 words and 718 characters it fits the gate with room to spare.

## Revision Notes (v1 to v2)

- v1 was Candidate A: vague adjectives ("good lighting", "nice angle") left every decision open.
- v2 replaced each vague phrase with a specific locked value: softbox at 45 degrees plus reflector, seamless light-gray sweep, three-quarter eye-level angle, 85mm f/8, tight framing with the full product visible, soft contact shadow, true color.
- v2 added the [KEY SURFACE/FINISH] slot so the product's defining material detail is always named, and made the example resolve slot-for-slot in the same word order.
- v2 dropped studio-bound details from Candidate B (tripod distance, ISO, softbox size) that would break reuse on a differently sized product.
- v2 kept the exclusions ("no props, hands, or text") from Candidate D but kept a real background and shadow, so the scene stays shootable.
- v2 added guards in code: assert 1-780 characters, not only whitespace, and at most 120 words.
