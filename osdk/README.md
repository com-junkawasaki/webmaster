<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/webmaster — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-webmaster-v1`
- **Display Name**: Webmaster Site Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `webmasterAstroSiteToRepositoryAnchor` -> `gov.RepositoryAnchor`, `webmasterAstroSiteToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ContentPost` (PK: `entityId`) — A localized MDX blog post within the Astro content collection.
- `LocaleDefinition` (PK: `entityId`) — A registered language locale with its MF2 message catalog and routing rules.
- `DeploymentPipeline` (PK: `entityId`) — A GitHub Actions workflow that builds and publishes static output to gh-pages.
- `ResearchArtifact` (PK: `entityId`) — A supplementary research asset (SVG diagram, TTL ontology, JSON manifest) attached to a content post.
- `SiteComponent` (PK: `entityId`) — An Astro or React component used to render parts of the site (layout, page, or reusable element).
- `MonorepoPackage` (PK: `entityId`) — A pnpm workspace package within the monorepo (e.g. apps/astro).
