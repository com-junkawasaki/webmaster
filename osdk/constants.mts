export const REPO_FULL_NAME = "com-junkawasaki/webmaster" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-webmaster-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.webmasterastrosite" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiWebmaster" as const;
export const ONTOLOGY_DISPLAY_NAME = "Webmaster Site Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the junkawasaki.com multilingual Astro monorepo covering content posts, i18n locales, deployment pipelines, and research artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "webmasterAstroSiteToRepositoryAnchor",
    "fromObject": "ContentPost",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "webmasterAstroSiteToCanonicalParent",
    "fromObject": "ContentPost",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/webmaster-astro-site-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ContentPost": "entityId",
  "LocaleDefinition": "entityId",
  "DeploymentPipeline": "entityId",
  "ResearchArtifact": "entityId",
  "SiteComponent": "entityId",
  "MonorepoPackage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-post": {
    "objectType": "ContentPost",
    "primaryKey": "entityId"
  },
  "sync-locale-messages": {
    "objectType": "LocaleDefinition",
    "primaryKey": "entityId"
  },
  "trigger-deployment": {
    "objectType": "DeploymentPipeline",
    "primaryKey": "entityId"
  },
  "register-research-artifact": {
    "objectType": "ResearchArtifact",
    "primaryKey": "entityId"
  },
  "audit-component-localization": {
    "objectType": "SiteComponent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
