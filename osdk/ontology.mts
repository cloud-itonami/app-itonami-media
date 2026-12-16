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

export const objMediaCorpus = defineObject({
  apiName: "MediaCorpus",
  displayName: "Media Corpus",
  pluralDisplayName: "Media Corpuses",
  description: "A versioned collection of media entities sourced from external corpora (e.g. PokeAPI, Wikidata) and ingested via the kouryaku pipeline.",
  primaryKeyPropertyApiName: "corpusId",
  titlePropertyApiName: "corpusId",
  implementsInterfaces: interfaceMapping,
  properties: {
    corpusId: str(),
    sourceUrl: str(),
    entityCount: int(),
    lastSyncedAt: ts(),
    syncEnabled: bool(),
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

export const objMediaEntity = defineObject({
  apiName: "MediaEntity",
  displayName: "Media Entity",
  pluralDisplayName: "Media Entitys",
  description: "A single classified media record (character, item, stage, game) within a corpus, scored and linked via Kotoba datoms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    classification: str(),
    scoreValue: dbl(),
    isPublished: bool(),
    corpusId: str(),
    deskId: str(),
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

export const objMediaTaxonomy = defineObject({
  apiName: "MediaTaxonomy",
  displayName: "Media Taxonomy",
  pluralDisplayName: "Media Taxonomys",
  description: "A hierarchical classification scheme used to organize media entities by domain (e.g. game-type, rarity-tier).",
  primaryKeyPropertyApiName: "taxonomyId",
  titlePropertyApiName: "taxonomyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxonomyId: str(),
    taxonomyLabel: str(),
    depth: int(),
    isActive: bool(),
    entityId: str(),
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

export const objMediaDesk = defineObject({
  apiName: "MediaDesk",
  displayName: "Media Desk",
  pluralDisplayName: "Media Desks",
  description: "An orchestration unit (desk) that coordinates batch processing of media entities through the runMediaDesk action.",
  primaryKeyPropertyApiName: "deskId",
  titlePropertyApiName: "deskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deskId: str(),
    deskLabel: str(),
    batchSize: int(),
    lastRunAt: ts(),
    runCompleted: bool(),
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

export const objKotobaDatom = defineObject({
  apiName: "KotobaDatom",
  displayName: "Kotoba Datom",
  pluralDisplayName: "Kotoba Datoms",
  description: "A published Datomic-style fact (datom) in the Kotoba S-form, representing a governed assertion about a media entity.",
  primaryKeyPropertyApiName: "datomId",
  titlePropertyApiName: "datomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datomId: str(),
    attribute: str(),
    value: str(),
    txId: int(),
    publishedAt: ts(),
    entityId: str(),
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

export const objMediaLink = defineObject({
  apiName: "MediaLink",
  displayName: "Media Link",
  pluralDisplayName: "Media Links",
  description: "A cross-corpus or cross-entity link record produced by the media/link.cljk module, connecting related media entities.",
  primaryKeyPropertyApiName: "linkId",
  titlePropertyApiName: "linkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    linkId: str(),
    linkType: str(),
    confidence: dbl(),
    isVerified: bool(),
    entityId: str(),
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

export const linkCorpusContainsEntity = defineLink({
  apiName: "corpusContainsEntity",
  one: {
    object: objMediaCorpus,
    metadata: {
      apiName: "containedEntities",
      displayName: "containedEntities",
      pluralDisplayName: "containedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaEntity,
    metadata: {
      apiName: "containingCorpus",
      displayName: "containingCorpus",
      pluralDisplayName: "containingCorpus",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "corpusId",
});

export const linkEntityClassifiedByTaxonomy = defineLink({
  apiName: "entityClassifiedByTaxonomy",
  one: {
    object: objMediaEntity,
    metadata: {
      apiName: "classifiedEntities",
      displayName: "classifiedEntities",
      pluralDisplayName: "classifiedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaTaxonomy,
    metadata: {
      apiName: "classifyingTaxonomy",
      displayName: "classifyingTaxonomy",
      pluralDisplayName: "classifyingTaxonomy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityPublishedAsDatom = defineLink({
  apiName: "entityPublishedAsDatom",
  one: {
    object: objMediaEntity,
    metadata: {
      apiName: "publishedDatoms",
      displayName: "publishedDatoms",
      pluralDisplayName: "publishedDatoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatom,
    metadata: {
      apiName: "sourceEntity",
      displayName: "sourceEntity",
      pluralDisplayName: "sourceEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeskProcessesEntity = defineLink({
  apiName: "deskProcessesEntity",
  one: {
    object: objMediaDesk,
    metadata: {
      apiName: "processedEntities",
      displayName: "processedEntities",
      pluralDisplayName: "processedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaEntity,
    metadata: {
      apiName: "processingDesk",
      displayName: "processingDesk",
      pluralDisplayName: "processingDesk",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deskId",
});

export const linkEntityLinkedToEntity = defineLink({
  apiName: "entityLinkedToEntity",
  one: {
    object: objMediaEntity,
    metadata: {
      apiName: "outgoingLinks",
      displayName: "outgoingLinks",
      pluralDisplayName: "outgoingLinks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaLink,
    metadata: {
      apiName: "linkedEntity",
      displayName: "linkedEntity",
      pluralDisplayName: "linkedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiMediaToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMediaGovernedRecords",
      displayName: "itonamiMediaGovernedRecords",
      pluralDisplayName: "itonamiMediaGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaCorpus,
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
  apiName: "itonamiMediaToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMediaDomainItems",
      displayName: "itonamiMediaDomainItems",
      pluralDisplayName: "itonamiMediaDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaCorpus,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSyncMediaCorpus = defineCreateObjectAction({
  objectType: objMediaCorpus,
  apiName: "sync-media-corpus",
  displayName: "Sync Media Corpus",
  description: "Ingests or refreshes entities from an external corpus source (PokeAPI, Wikidata) into the ontology.",
  status: "active",
  parameterConfiguration: {
    corpusId: reqStr(),
    sourceUrl: reqStr(),
    entityCount: reqInt(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyMediaEntity = defineCreateObjectAction({
  objectType: objMediaEntity,
  apiName: "classify-media-entity",
  displayName: "Classify Media Entity",
  description: "Assigns a taxonomy classification to a media entity based on its attributes and corpus metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    classification: reqStr(),
    scoreValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScoreMediaEntity = defineCreateObjectAction({
  objectType: objMediaEntity,
  apiName: "score-media-entity",
  displayName: "Score Media Entity",
  description: "Computes a relevance score for a media entity using the media/score.cljk scoring function.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    classification: reqStr(),
    scoreValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishKotobaDatom = defineCreateObjectAction({
  objectType: objKotobaDatom,
  apiName: "publish-kotoba-datom",
  displayName: "Publish Kotoba Datom",
  description: "Publishes a governed assertion about a media entity as a Kotoba S-form datom to the Kotoba store.",
  status: "active",
  parameterConfiguration: {
    datomId: reqStr(),
    attribute: reqStr(),
    value: reqStr(),
    txId: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunMediaDesk = defineCreateObjectAction({
  objectType: objMediaDesk,
  apiName: "run-media-desk",
  displayName: "Run Media Desk",
  description: "Executes a batch processing run across all entities assigned to the desk.",
  status: "active",
  parameterConfiguration: {
    deskId: reqStr(),
    deskLabel: reqStr(),
    batchSize: reqInt(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
