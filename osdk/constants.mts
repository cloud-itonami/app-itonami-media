export const REPO_FULL_NAME = "cloud-itonami/app-itonami-media" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-media-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimedialink" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMedia" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Media Link Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami media-link service that ingests, scores, and publishes game/character/item/stage corpora via Kotoba S-form datoms and ATProto XRPC surfaces." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-media-link-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MediaCorpus": "corpusId",
  "MediaEntity": "entityId",
  "KotobaDatom": "datomId",
  "MediaLink": "linkId",
  "MediaDesk": "deskId",
  "MediaTaxonomy": "taxonomyId"
} as const;
export const ACTION_BINDINGS = {
  "sync-media-corpus": {
    "objectType": "MediaCorpus",
    "primaryKey": "corpusId"
  },
  "score-media-entity": {
    "objectType": "MediaEntity",
    "primaryKey": "entityId"
  },
  "publish-kotoba-datom": {
    "objectType": "KotobaDatom",
    "primaryKey": "datomId"
  },
  "run-media-desk": {
    "objectType": "MediaDesk",
    "primaryKey": "deskId"
  },
  "classify-media-entity": {
    "objectType": "MediaEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
