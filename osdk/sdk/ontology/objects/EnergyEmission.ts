import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MeshSite } from './MeshSite.js';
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

export namespace EnergyEmission {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'emissionId'
    | 'emissionPath'
    | 'emittedTimestamp'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCommitted'
    | 'linkCount'
    | 'siteCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly emission: MeshSite.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EmissionId'
     */
    readonly emissionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EmissionPath'
     */
    readonly emissionPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EmittedTimestamp'
     */
    readonly emittedTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsCommitted'
     */
    readonly isCommitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkCount'
     */
    readonly linkCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteCount'
     */
    readonly siteCount: $PropType['integer'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EnergyEmission, EnergyEmission.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnergyEmission.Props = keyof EnergyEmission.Props,
  > = $Osdk.Instance<EnergyEmission, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnergyEmission.Props = keyof EnergyEmission.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EnergyEmission extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EnergyEmission';
  primaryKeyApiName: 'emissionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EnergyEmission.ObjectSet;
    props: EnergyEmission.Props;
    linksType: EnergyEmission.Links;
    strictProps: EnergyEmission.StrictProps;
    requiredProps: 'emissionId';
    apiName: 'EnergyEmission';
    description: 'A committed emission record that exports mesh flow data to the kaname 要 energy domain mirror (out/energy-sos.kotoba.edn).';
    displayName: 'Energy Emission';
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
      emission: $ObjectMetadata.Link<MeshSite, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'emissionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmissionId'
       */
      emissionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmissionPath'
       */
      emissionPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmittedTimestamp'
       */
      emittedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsCommitted'
       */
      isCommitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkCount'
       */
      linkCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteCount'
       */
      siteCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    };
    rid: 'ri.EnergyEmission';
    status: 'ACTIVE';
    titleProperty: 'emissionId';
    type: 'object';
    visibility: undefined;
  };
}

export const EnergyEmission = {
  type: 'object',
  apiName: 'EnergyEmission',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'emissionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EnergyEmission',
  },
} satisfies EnergyEmission & { internalDoNotUseMetadata: { rid: string } } as EnergyEmission;
