import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objContentPost = defineObject({
  apiName: "ContentPost",
  displayName: "Content Post",
  pluralDisplayName: "Content Posts",
  description: "A localized MDX blog post within the Astro content collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slug: str(),
    title: str(),
    locale: str(),
    publishedAt: ts(),
    draft: bool(),
    wordCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocaleDefinition = defineObject({
  apiName: "LocaleDefinition",
  displayName: "Locale Definition",
  pluralDisplayName: "Locale Definitions",
  description: "A registered language locale with its MF2 message catalog and routing rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    localeCode: str(),
    displayName: str(),
    isDefault: bool(),
    messageCount: int(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentPipeline = defineObject({
  apiName: "DeploymentPipeline",
  displayName: "Deployment Pipeline",
  pluralDisplayName: "Deployment Pipelines",
  description: "A GitHub Actions workflow that builds and publishes static output to gh-pages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowName: str(),
    targetBranch: str(),
    lastRunAt: ts(),
    isHealthy: bool(),
    buildDurationSeconds: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchArtifact = defineObject({
  apiName: "ResearchArtifact",
  displayName: "Research Artifact",
  pluralDisplayName: "Research Artifacts",
  description: "A supplementary research asset (SVG diagram, TTL ontology, JSON manifest) attached to a content post.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    filePath: str(),
    fileSizeBytes: int(),
    isGenerated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteComponent = defineObject({
  apiName: "SiteComponent",
  displayName: "Site Component",
  pluralDisplayName: "Site Components",
  description: "An Astro or React component used to render parts of the site (layout, page, or reusable element).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    componentType: str(),
    sourceLanguage: str(),
    isLocalized: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMonorepoPackage = defineObject({
  apiName: "MonorepoPackage",
  displayName: "Monorepo Package",
  pluralDisplayName: "Monorepo Packages",
  description: "A pnpm workspace package within the monorepo (e.g. apps/astro).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageName: str(),
    packageVersion: str(),
    dependencyCount: int(),
    isWorkspaceRoot: bool(),
    lastVersionBumpAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPostHasResearchArtifact = defineLink({
  apiName: "postHasResearchArtifact",
  one: {
    object: objContentPost,
    metadata: {
      apiName: "researchArtifacts",
      displayName: "researchArtifacts",
      pluralDisplayName: "researchArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchArtifact,
    metadata: {
      apiName: "parentPost",
      displayName: "parentPost",
      pluralDisplayName: "parentPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPostBelongsToLocale = defineLink({
  apiName: "postBelongsToLocale",
  one: {
    object: objContentPost,
    metadata: {
      apiName: "localizedPosts",
      displayName: "localizedPosts",
      pluralDisplayName: "localizedPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocaleDefinition,
    metadata: {
      apiName: "locale",
      displayName: "locale",
      pluralDisplayName: "locale",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLocaleRendersComponent = defineLink({
  apiName: "localeRendersComponent",
  one: {
    object: objLocaleDefinition,
    metadata: {
      apiName: "renderedComponents",
      displayName: "renderedComponents",
      pluralDisplayName: "renderedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteComponent,
    metadata: {
      apiName: "locale",
      displayName: "locale",
      pluralDisplayName: "locale",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentBuildsPackage = defineLink({
  apiName: "deploymentBuildsPackage",
  one: {
    object: objDeploymentPipeline,
    metadata: {
      apiName: "builtPackages",
      displayName: "builtPackages",
      pluralDisplayName: "builtPackages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonorepoPackage,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPackageContainsComponent = defineLink({
  apiName: "packageContainsComponent",
  one: {
    object: objMonorepoPackage,
    metadata: {
      apiName: "containedComponents",
      displayName: "containedComponents",
      pluralDisplayName: "containedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteComponent,
    metadata: {
      apiName: "parentPackage",
      displayName: "parentPackage",
      pluralDisplayName: "parentPackage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "webmasterAstroSiteToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "webmasterAstroSiteGovernedRecords",
      displayName: "webmasterAstroSiteGovernedRecords",
      pluralDisplayName: "webmasterAstroSiteGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentPost,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "webmasterAstroSiteToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "webmasterAstroSiteDomainItems",
      displayName: "webmasterAstroSiteDomainItems",
      pluralDisplayName: "webmasterAstroSiteDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentPost,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishPost = defineCreateObjectAction({
  objectType: objContentPost,
  apiName: "publish-post",
  displayName: "Publish Post",
  description: "Marks a draft post as published and triggers locale validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    slug: reqStr(),
    title: reqStr(),
    locale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncLocaleMessages = defineCreateObjectAction({
  objectType: objLocaleDefinition,
  apiName: "sync-locale-messages",
  displayName: "Sync Locale Messages",
  description: "Re-syncs the MF2 message catalog for the given locale from source files.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    localeCode: reqStr(),
    displayName: reqStr(),
    isDefault: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerDeployment = defineCreateObjectAction({
  objectType: objDeploymentPipeline,
  apiName: "trigger-deployment",
  displayName: "Trigger Deployment",
  description: "Dispatches the GitHub Actions workflow to build and publish to gh-pages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowName: reqStr(),
    targetBranch: reqStr(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterResearchArtifact = defineCreateObjectAction({
  objectType: objResearchArtifact,
  apiName: "register-research-artifact",
  displayName: "Register Research Artifact",
  description: "Registers a new research asset and links it to the appropriate content post.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    filePath: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditComponentLocalization = defineCreateObjectAction({
  objectType: objSiteComponent,
  apiName: "audit-component-localization",
  displayName: "Audit Component Localization",
  description: "Checks whether a component has proper i18n coverage across all registered locales.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    componentType: reqStr(),
    sourceLanguage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
