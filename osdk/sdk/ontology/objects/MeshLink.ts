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

export namespace MeshLink {
  export type PropertyKeys =
    | 'capacityMw'
    | 'createdAt'
    | 'currentFlowMw'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isChokepoint'
    | 'lastFlowUpdate'
    | 'linkId'
    | 'linkName'
    | 'lossRatePercent'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly connectedLinks: $SingleLinkAccessor<MeshSite>;
    readonly sourceSite: MeshSite.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapacityMw'
     */
    readonly capacityMw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentFlowMw'
     */
    readonly currentFlowMw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsChokepoint'
     */
    readonly isChokepoint: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastFlowUpdate'
     */
    readonly lastFlowUpdate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkId'
     */
    readonly linkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LinkName'
     */
    readonly linkName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LossRatePercent'
     */
    readonly lossRatePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MeshLink, MeshLink.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeshLink.Props = keyof MeshLink.Props,
  > = $Osdk.Instance<MeshLink, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeshLink.Props = keyof MeshLink.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MeshLink extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MeshLink';
  primaryKeyApiName: 'linkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MeshLink.ObjectSet;
    props: MeshLink.Props;
    linksType: MeshLink.Links;
    strictProps: MeshLink.StrictProps;
    requiredProps: 'linkId';
    apiName: 'MeshLink';
    description: 'A directed, capacity-bounded, lossy transmission link between two mesh sites. Links carry energy flow subject to physical transmission loss.';
    displayName: 'Mesh Link';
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
      connectedLinks: $ObjectMetadata.Link<MeshSite, false>;
      sourceSite: $ObjectMetadata.Link<MeshSite, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'linkId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapacityMw'
       */
      capacityMw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentFlowMw'
       */
      currentFlowMw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsChokepoint'
       */
      isChokepoint: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastFlowUpdate'
       */
      lastFlowUpdate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkId'
       */
      linkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkName'
       */
      linkName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LossRatePercent'
       */
      lossRatePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MeshLink';
    status: 'ACTIVE';
    titleProperty: 'linkId';
    type: 'object';
    visibility: undefined;
  };
}

export const MeshLink = {
  type: 'object',
  apiName: 'MeshLink',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'linkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MeshLink',
  },
} satisfies MeshLink & { internalDoNotUseMetadata: { rid: string } } as MeshLink;
