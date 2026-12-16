<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-media — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-media-v1`
- **Display Name**: Itonami Media Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiMediaToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiMediaToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MediaCorpus` (PK: `corpusId`) — A versioned collection of media entities sourced from external corpora (e.g. PokeAPI, Wikidata) and ingested via the kouryaku pipeline.
- `MediaEntity` (PK: `entityId`) — A single classified media record (character, item, stage, game) within a corpus, scored and linked via Kotoba datoms.
- `MediaTaxonomy` (PK: `taxonomyId`) — A hierarchical classification scheme used to organize media entities by domain (e.g. game-type, rarity-tier).
- `MediaDesk` (PK: `deskId`) — An orchestration unit (desk) that coordinates batch processing of media entities through the runMediaDesk action.
- `KotobaDatom` (PK: `datomId`) — A published Datomic-style fact (datom) in the Kotoba S-form, representing a governed assertion about a media entity.
- `MediaLink` (PK: `linkId`) — A cross-corpus or cross-entity link record produced by the media/link.cljk module, connecting related media entities.
