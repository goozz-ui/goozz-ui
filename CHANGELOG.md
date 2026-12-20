# Goozz UI changelog

## 0.31.0 · unreleased

- Package declarations resolve without a repository alias. The 2D entry supports React 18.2 and 19. Spatial needs React 19, Fiber 9 and XR 6.
- Studio exports CSS, JSON, TypeScript and React examples. The default material controls typography and elevation until edited.
- DataTable adds optional fixed-height windowing for read-only pages. Existing tables keep pagination.
- Game Studio starters support local save slots. SpatialStage adds performance samples and a fallback during WebGL context loss.
- The mobile product menu returns focus on Escape in WebKit.
- The package includes the goozz CLI. The MCP resource index publishes version and compatibility information.

## Moving from 0.30

Keep the existing root stylesheet and use the spatial subpath only in React 19 applications. Remove aliases added solely to work around declaration imports. Keep application aliases used by copied registry source. For copied components, review local customizations before accepting registry changes. Test keyboard navigation and reduced motion after updating.

## Stable release policy

The 1.0 public surface will consist of documented package exports, component props and documented tokens. Treat unlisted helpers as internal. Until release, test experimental XR interactions on target hardware. Mark deprecations in declarations and migration notes with a replacement before removing a stable API in a major version.

## Maintainer checks

Build the package and run `node scripts/api-snapshot.mjs`. Inspect every changed declaration, include migration notes, then run with `--record` only for reviewed changes. A changed digest signals a review, including for documentation changes.

Validate a release candidate against the packed archive in fresh projects. Verify npm versions, deployed docs and MCP index independently. For rollback, restore the previous lockfile and known good docs build. Repoint affected npm distribution tags to the last verified versions and publish a patch for installed consumers. Never reuse a published version.
