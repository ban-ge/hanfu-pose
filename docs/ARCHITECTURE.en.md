# Gallery architecture

[简体中文](ARCHITECTURE.md)

## Originals and indexes

`assets/` holds originals, thumbnails, and pose previews. Each angle uses a 90 × 160 thumbnail and a 360 × 640 preview. Zoom, downloads, and generation use the 900 × 1600 original. The React gallery reads `data/catalog.json` for names, styling notes, materials, sources, and image paths. Three public indexes serve external consumers. The garment index lists clothing and colorways. Hairstyles and headwear share the head index. The pose index lists camera angles and sample portraits. [Counts and index links](../README.en.md)

The stable `id` connects originals, role mappings, and records on the generation site. The searchable `display_code` has a separate sequence for each category and period. Read paths from the index because some directories have style suffixes. Role mappings reference stable IDs and need review when an asset changes period, merges, or retires.

## Interface and workbench

The interface uses React, TypeScript, HeroUI, and Tailwind CSS. Vite copies the image library into `dist/assets/` after building.

| File | Responsibility |
| --- | --- |
| `src/library.ts` and `src/App.tsx` | Load the catalog, sort by category, period, and number, and manage filters, favorites, and selections. |
| `src/components/ReferenceCard.tsx` and `ImagePreview.tsx` | Render cards, switch thumbnail previews, open full-size images, and pass the selected angle to the workbench. Clothing and poses use a 9:16 preview area. Head assets fit inside a 4:5 area at their original aspect ratio. |
| `src/components/Workbench.tsx` and `GenerateImage.tsx` | Manage the pose, garment, and optional hair or headwear slots, collect portrait uploads and custom text, and submit image edit requests. |
| `src/hanfu-prompt.ts` and `src/image-options.ts` | Assemble the prompt in reference order and supply styling presets, model options, and output sizes. |

Favorites and explicitly saved API settings use the browser’s storage for this site. Filters, selected references, and uploads last for the current page session. Generating an image sends the prompt and references directly from the browser to the configured service.

## Synchronization and checks

1. Save and index the individual originals in this repository, then import the corresponding records and derived images into the generation site. Garments and head assets each have one front image. Poses have five views and a sample portrait.
2. Once active IDs and views match, start the local generation site with its catalog available at `http://localhost:3100/api/hanfu`. From the gallery root, run `python3 tools/sync_library.py` to refresh names, display codes, and filter metadata in the public indexes and catalog. Reconcile imports and retirements if IDs differ or files are missing.
3. Run `pnpm verify:assets` for paths, dimensions, and orphaned files, and `pnpm verify:coverage` for dynasty and role references. Run `pnpm build` after interface or prompt changes. Garment construction, anatomy, and historical evidence require individual visual review. [Production guide](guides/dynasty-reference-workflow.en.md)
