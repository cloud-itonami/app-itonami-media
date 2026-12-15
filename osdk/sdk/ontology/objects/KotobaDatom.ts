import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MediaEntity } from './MediaEntity.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace KotobaDatom {
  export type PropertyKeys =
    | 'attributeRef'
    | 'createdAt'
    | 'datomId'
    | 'egressPermitted'
    | 'entityId'
    | 'entityRef'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRetracted'
    | 'txTimestamp'
    | 'updatedAt'
    | 'validationDigest'
    | 'valueString';

  export interface Links {
    readonly sourceEntity: $SingleLinkAccessor<MediaEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttributeRef'
     */
    readonly attributeRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatomId'
     */
    readonly datomId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityRef'
     */
    readonly entityRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRetracted'
     */
    readonly isRetracted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TxTimestamp'
     */
    readonly txTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValueString'
     */
    readonly valueString: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KotobaDatom, KotobaDatom.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotobaDatom.Props = keyof KotobaDatom.Props,
  > = $Osdk.Instance<KotobaDatom, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotobaDatom.Props = keyof KotobaDatom.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KotobaDatom extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KotobaDatom';
  primaryKeyApiName: 'datomId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KotobaDatom.ObjectSet;
    props: KotobaDatom.Props;
    linksType: KotobaDatom.Links;
    strictProps: KotobaDatom.StrictProps;
    requiredProps: 'datomId';
    apiName: 'KotobaDatom';
    description: 'A single datom (e, a, v, tx) emitted by the media service into the Kotoba S-form datomic surface for graph persistence.';
    displayName: 'Kotoba Datom';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceEntity: $ObjectMetadata.Link<MediaEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'datomId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttributeRef'
       */
      attributeRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatomId'
       */
      datomId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityRef'
       */
      entityRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRetracted'
       */
      isRetracted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TxTimestamp'
       */
      txTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValueString'
       */
      valueString: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.KotobaDatom';
    status: 'ACTIVE';
    titleProperty: 'datomId';
    type: 'object';
    visibility: undefined;
  };
}

export const KotobaDatom = {
  type: 'object',
  apiName: 'KotobaDatom',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'datomId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KotobaDatom',
  },
} satisfies KotobaDatom & { internalDoNotUseMetadata: { rid: string } } as KotobaDatom;
