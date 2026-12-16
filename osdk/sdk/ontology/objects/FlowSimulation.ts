import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ContingencyReport } from './ContingencyReport.js';
import type { SocialPublication } from './SocialPublication.js';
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

export namespace FlowSimulation {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'curtailmentMw'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isN1Contingency'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'simulatedAt'
    | 'simulationId'
    | 'simulationName'
    | 'totalFlowMw'
    | 'totalLossMw'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly simulation: ContingencyReport.ObjectSet;
    readonly simulationViaSimulationInformsPublication: SocialPublication.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurtailmentMw'
     */
    readonly curtailmentMw: $PropType['double'] | undefined;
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
     *   display name: 'IsN1Contingency'
     */
    readonly isN1Contingency: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SimulatedAt'
     */
    readonly simulatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SimulationId'
     */
    readonly simulationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SimulationName'
     */
    readonly simulationName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalFlowMw'
     */
    readonly totalFlowMw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalLossMw'
     */
    readonly totalLossMw: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FlowSimulation, FlowSimulation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowSimulation.Props = keyof FlowSimulation.Props,
  > = $Osdk.Instance<FlowSimulation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowSimulation.Props = keyof FlowSimulation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlowSimulation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlowSimulation';
  primaryKeyApiName: 'simulationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlowSimulation.ObjectSet;
    props: FlowSimulation.Props;
    linksType: FlowSimulation.Links;
    strictProps: FlowSimulation.StrictProps;
    requiredProps: 'simulationId';
    apiName: 'FlowSimulation';
    description: 'A simulation run modelling aggregate energy flow across the mesh network under specified conditions.';
    displayName: 'Flow Simulation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      simulation: $ObjectMetadata.Link<ContingencyReport, true>;
      simulationViaSimulationInformsPublication: $ObjectMetadata.Link<SocialPublication, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'simulationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurtailmentMw'
       */
      curtailmentMw: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsN1Contingency'
       */
      isN1Contingency: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SimulatedAt'
       */
      simulatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SimulationId'
       */
      simulationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SimulationName'
       */
      simulationName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalFlowMw'
       */
      totalFlowMw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalLossMw'
       */
      totalLossMw: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.FlowSimulation';
    status: 'ACTIVE';
    titleProperty: 'simulationId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlowSimulation = {
  type: 'object',
  apiName: 'FlowSimulation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'simulationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlowSimulation',
  },
} satisfies FlowSimulation & { internalDoNotUseMetadata: { rid: string } } as FlowSimulation;
