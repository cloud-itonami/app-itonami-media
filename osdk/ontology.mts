import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-media under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMediaCorpus = defineObject({
  apiName: "MediaCorpus",
  displayName: "Media Corpus",
  pluralDisplayName: "Media Corpuses",
  description: "A named corpus of media entities (characters, items, stages, games) sourced from external knowledge bases such as PokeAPI or Wikidata.",
  primaryKeyPropertyApiName: "corpusId",
  titlePropertyApiName: "corpusId",
  implementsInterfaces: interfaceMapping,
  properties: {
    corpusId: str(),
    sourceUrl: str(),
    entityCount: int(),
    lastSyncedAt: ts(),
    isActive: bool(),
    deskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMediaEntity = defineObject({
  apiName: "MediaEntity",
  displayName: "Media Entity",
  pluralDisplayName: "Media Entitys",
  description: "A single media record (character, item, stage, or game) extracted from a corpus and represented as a Kotoba datom.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityType: str(),
    displayName: str(),
    scoreValue: dbl(),
    taxonomyPath: str(),
    isPublished: bool(),
    corpusId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatom = defineObject({
  apiName: "KotobaDatom",
  displayName: "Kotoba Datom",
  pluralDisplayName: "Kotoba Datoms",
  description: "A single datom (e, a, v, tx) emitted by the media service into the Kotoba S-form datomic surface for graph persistence.",
  primaryKeyPropertyApiName: "datomId",
  titlePropertyApiName: "datomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datomId: str(),
    entityRef: str(),
    attributeRef: str(),
    valueString: str(),
    txTimestamp: ts(),
    isRetracted: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMediaLink = defineObject({
  apiName: "MediaLink",
  displayName: "Media Link",
  pluralDisplayName: "Media Links",
  description: "A cross-reference link between two media entities, used to model relationships such as evolution stages or item associations.",
  primaryKeyPropertyApiName: "linkId",
  titlePropertyApiName: "linkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    linkId: str(),
    sourceEntityId: str(),
    targetEntityId: str(),
    linkType: str(),
    confidence: dbl(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMediaDesk = defineObject({
  apiName: "MediaDesk",
  displayName: "Media Desk",
  pluralDisplayName: "Media Desks",
  description: "A Kotoba operator desk that orchestrates collection, scoring, and publishing workflows for media corpora.",
  primaryKeyPropertyApiName: "deskId",
  titlePropertyApiName: "deskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deskId: str(),
    deskName: str(),
    actorDid: str(),
    runCount: int(),
    lastRunAt: ts(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMediaTaxonomy = defineObject({
  apiName: "MediaTaxonomy",
  displayName: "Media Taxonomy",
  pluralDisplayName: "Media Taxonomys",
  description: "A hierarchical taxonomy node used to classify media entities within the Itonami media domain.",
  primaryKeyPropertyApiName: "taxonomyId",
  titlePropertyApiName: "taxonomyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxonomyId: str(),
    parentNode: str(),
    label: str(),
    depth: int(),
    isActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkEntityHasDatom = defineLink({
  apiName: "entityHasDatom",
  one: {
    object: objMediaEntity,
    metadata: {
      apiName: "datoms",
      displayName: "datoms",
      pluralDisplayName: "datoms",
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

export const linkDeskProcessesCorpus = defineLink({
  apiName: "deskProcessesCorpus",
  one: {
    object: objMediaDesk,
    metadata: {
      apiName: "processedCorpora",
      displayName: "processedCorpora",
      pluralDisplayName: "processedCorpora",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaCorpus,
    metadata: {
      apiName: "processingDesk",
      displayName: "processingDesk",
      pluralDisplayName: "processingDesk",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deskId",
});

export const linkEntityClassifiedByTaxonomy = defineLink({
  apiName: "entityClassifiedByTaxonomy",
  one: {
    object: objMediaEntity,
    metadata: {
      apiName: "taxonomyNodes",
      displayName: "taxonomyNodes",
      pluralDisplayName: "taxonomyNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaTaxonomy,
    metadata: {
      apiName: "classifiedEntity",
      displayName: "classifiedEntity",
      pluralDisplayName: "classifiedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSyncMediaCorpus = defineCreateObjectAction({
  objectType: objMediaCorpus,
  apiName: "sync-media-corpus",
  displayName: "Sync Media Corpus",
  description: "Trigger a synchronisation of the corpus from its external source (PokeAPI, Wikidata, etc.) and update entity counts and lastSyncedAt.",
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

export const actionScoreMediaEntity = defineCreateObjectAction({
  objectType: objMediaEntity,
  apiName: "score-media-entity",
  displayName: "Score Media Entity",
  description: "Recompute the relevance score for a media entity using the score module and update scoreValue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityType: reqStr(),
    displayName: reqStr(),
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
  description: "Emit a datom to the Kotoba S-form datomic surface via the registered operator DID.",
  status: "active",
  parameterConfiguration: {
    datomId: reqStr(),
    entityRef: reqStr(),
    attributeRef: reqStr(),
    valueString: reqStr(),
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
  description: "Execute a desk run that orchestrates collection, scoring, and publishing for associated corpora.",
  status: "active",
  parameterConfiguration: {
    deskId: reqStr(),
    deskName: reqStr(),
    actorDid: reqStr(),
    runCount: reqInt(),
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
  description: "Assign or update the taxonomy classification for a media entity based on the taxonomy module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityType: reqStr(),
    displayName: reqStr(),
    scoreValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
