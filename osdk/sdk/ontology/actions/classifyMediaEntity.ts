import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyMediaEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    corpusId: {
      displayName: 'CorpusId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityType: {
      displayName: 'EntityType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scoreValue: {
      displayName: 'ScoreValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    taxonomyPath: {
      displayName: 'TaxonomyPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assign or update the taxonomy classification for a media entity based on the taxonomy module.
   */
  export interface Params {
    readonly corpusId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scoreValue: ActionParam.PrimitiveType<'double'>;

    readonly taxonomyPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign or update the taxonomy classification for a media entity based on the taxonomy module.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyMediaEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyMediaEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign or update the taxonomy classification for a media entity based on the taxonomy module.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [corpusId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entityType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"double">} scoreValue
 * @param {ActionParam.PrimitiveType<"string">} [taxonomyPath]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyMediaEntity extends ActionDefinition<classifyMediaEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyMediaEntity';
    description: 'Assign or update the taxonomy classification for a media entity based on the taxonomy module.';
    displayName: 'Classify Media Entity';
    modifiedEntities: {
      MediaEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyMediaEntity.ParamsDefinition;
    rid: 'ri.action.classify-media-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-media-entity';

    signatures: classifyMediaEntity.Signatures;
  };
  apiName: 'classifyMediaEntity';
  type: 'action';
  unsanitizedApiName: 'classify-media-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyMediaEntity: classifyMediaEntity = {
  apiName: 'classifyMediaEntity',
  type: 'action',
  unsanitizedApiName: 'classify-media-entity',
  osdkMetadata: $osdkMetadata,
};
