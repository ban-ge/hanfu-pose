# Producing and syncing Hanfu assets

[简体中文](SKILL.md)

## Where originals belong

`hanfu-pose` is the public GitHub source library. The website, `cgi-image-hanfu`, consumes its exports. The library follows Shisei’s approach of separate files for each angle, machine-readable indexes, and distinct sizes for originals and derivatives. Save the full-size image in the source library under its ID and angle, update the index, then export from that file. Look up clothing in `data/garment-images.json` and descriptive records in `data/catalog.json`.

Before migrating existing assets, compare IDs, designs, angles, and versions in both repositories. If the latest approved image exists only in the website repository, copy it back first. Replace the previous original, preview, thumbnail, and generation-page reference for that angle. When changing delivered angles, update the source indexes, website files, and gallery records together. Verify favorites, drafts, and generation history. When renumbering, match the actual assets before and after migration and verify references before removing old aliases.

Collect visually distinct styles per dynasty without a fixed quota. Look up references by character, role and scene, and record the source for each design. Compare hair silhouette, hat construction, ornament placement and pendants side by side. Merge variants that differ only in color or character name.

## Garment palettes by role

Choose the wearer and occasion first, then assign colors to visible garment pieces. Aim for the lively appearance of freshly dyed cloth in natural light. Outings, dance and weddings can use contrasting layers, related hues or sheer overlays. Preserve documented rank and ceremonial colors, bringing out collars, cuffs, sashes and woven motifs where appropriate. Everyday clothes and inner layers may use clear dyes or natural cloth according to use. The design determines the number and intensity of colors.

An upper garment can combine multiple color families across its collar, overlapping panels, cuffs and lining. Use woven bands, placed motifs or a small fastening ornament to echo the lower garment. Compare the tops at thumbnail size.

Specify the area of the dominant fabric, the visible placement of supporting hues and any repeated accent. A pink skirt showing through a sky-blue overlay uses a different approach from a coral jacket over a jade-green bodice with long green ties. Choose each palette for the role, period, cut and fabric. Follow the named source for reproductions; label palette decisions in original photography designs as creative choices. Inspect the full image and card-sized preview for readable layers, material, clean color boundaries, backdrop and rank markers. Retain suitable designs. For revisions, update the original, prompt and website derivatives under the same ID.

## Selecting same-cut garment variants

Choose the cut, joins, padding, edge finishes and accessories for the period, wearer, occasion and season. Ground conspicuous construction details in contemporary garments or depictions. Use modern textiles as visual references for hand and drape. For formal dress, show fine silk reflections, smooth linings and fluid folds while supporting structured ceremonial parts. For everyday clothes, show soft matte weaves, relaxed elbows and comfortable edges. Show winter warmth with lining and rounded folds. Check compression under the sash and the fall of the hem. Avoid unsupported machine-spaced quilting, puffed diamond grids, elastic cuffs and plastic gloss.

Follow the website outfit list order. Compare the current front image, existing variants and adjacent garments for the same role. Choose a representative default. Allow at most two solid-color looks per model, including the default. Near-identical base-color swaps count toward this limit. Keep one when a prompt can reproduce the other. All remaining looks combine multiple color families across visible panels with a role-appropriate accessory. Specify where it attaches and which trim, lining or motif it echoes. Additional references must convey a distinct, hard-to-specify design such as placement across folds, hidden pleat colors, overlapping sheer fabrics, coordinated woven borders or an accessory attachment.

Normally keep just one reference for monastic robes, Daoist dress, military uniforms, armor and similar occupational clothing. Include a second only for a visible, appropriate difference within the same role and cut. Preserve prescribed colors, insignia and components of official and ceremonial wear. Keep variants under one ID. Verify the default, thumbnails, zoom images and the actual selected generation reference.

For dance skirts, layered everyday ensembles and court dresses suited to textile variations, prepare six designs including the default. Finish importing and checking preview and selection for one garment before starting the next.

Generate each colorway in its own call as one full-length portrait. Derive its thumbnail from that original. Check the garment silhouette against all four margins and match scale and center to an approved variant. If shoes are visible in it, match the hem height, exposed upper and sole position with period- and role-appropriate footwear. Switch through the entire group at card size to check alignment and the visibility of color and accessory details.

## Generation and delivery

- Generate each angle separately as a 9:16 portrait. Scale proportionally to deliver a 900 × 1600 px original. Center the entire subject, allowing room for wide sleeves and headpieces. Frame from the original image and check all four edges for padding seams. Wide poses must retain the person and props. Derive previews and thumbnails from individual originals. A cropped panel from a contact sheet cannot serve as a newly generated angle.
- Generate and deliver one front view (`front`) for garments, hairstyles, and headwear. Keep that single view in both repositories and use it on cards, in zoom previews, and as the generation reference. Show the complete garment on pure white without a person. Add period- and status-appropriate shoes when needed. Show hair with the worn ornaments or headwear, and remove the face, neck, and stand.
- Poses use `front`, `diag`, `side`, `high`, and `low`. Keep the white mannequin, background, movement, anatomical left and right, balance, props, and contact points consistent. Save a separate sample photograph of the same pose with the subject and key props in frame. Work within the authorized batch and resume deferred categories when requested.
- Website zoom previews and generation references use 900 × 1600 px files. Use `{id}-front-preview.webp` and `front.jpg` for the front preview and generation reference. These single-view cards need no new angle thumbnails. Poses use a JPG per angle, `example-full.jpg` for the full portrait, and `example.jpg` for its 360 × 640 px thumbnail. Space the available pose views evenly on the card.
- Follow the [dynasty production guide](../../../docs/guides/dynasty-reference-workflow.en.md) for garment identity, screen references, palettes, seasonal differences, and merging duplicates. Count reframed existing images separately from newly generated views.

## Import checks

Inspect every new or regenerated original against its design and intended camera angle. For garments and headwear, check construction, attachments, intersections, missing parts and cropping.

### Mandatory per-image checks for people

Review the sample photograph and each of the five mannequin views individually. Open the actual original after generation and check both anatomical sides. Zoom in on wrists, cuffs, knees, ankles and soles as needed. An image must pass before it can serve as a reference. The entire set must pass before export, import or completion.

- **Pose.** Verify that a sitter can naturally assume and sustain the pose in the clothing shown. Check weight distribution, support surfaces, shoulder, neck and hip rotation, and contact with the chair, table or ground.
- **Foot placement.** Trace each hip through the knee and ankle to the toes. Identify the supporting and moving foot. Check stride, stagger, knee and toe alignment, sole contact, and balance when a foot is raised. Where a long skirt conceals the legs, compare the silhouette and shoe positions across views. Mark feet outside a half-length frame as out of frame and judge only visible supports.
- **Hand placement.** Trace each shoulder through the elbow, wrist, cuff and fingers. Check anatomical sides, wrist bends, visible digit count, grip direction and contact with the face, fabric or props. A concealed hand must have a plausible forearm and sleeve contour. Resolve ambiguous contact using another angle or regenerate the view.

Record all three findings by asset ID and view, including out-of-frame parts. Identify each defect and record the recheck. Hold any image with missing checks or unresolved doubts. Dimensions, hashes and contact sheets supplement individual visual review.

Choose poses for the portrait they produce. Review the framing, face angle, shoulder and neck line, weight distribution, and hand placement in the sample photograph. The photographer should be able to guide the sitter with one or two simple cues and explain the visible result. Relaxed standing, sitting, and looking at the camera are valid choices. Use props or an activity when they serve the image. Compare portraits side by side and select the strongest when small limb changes produce the same picture. Choose a suitable support surface for seated, kneeling, and reclining poses.

Review the actual sample portrait for balance, weight-bearing contact, joint and finger positions, gaze, and interaction with props. Check that the pose works in long sleeves or a long skirt. Compare all five mannequin views for distinct camera angles and consistent anatomical sides, support points, and prop placement. Regenerate an isolated faulty view using an accepted reference. If the pose itself looks forced, revise the portrait first, then regenerate the affected views. Inspect the revised images before importing them.

Check the front view against the original design for silhouette, ornaments, footwear, color, and dimensions. Check pose angles for consistency. Read pixel dimensions directly. Check source files, website previews, thumbnails, and the paths the generation page actually uses. Compare export and import checksums and verify the active local catalog or database records. Count each approved set once its import succeeds. External publication requires separate authorization.
