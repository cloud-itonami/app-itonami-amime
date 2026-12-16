import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runMeshFlowSimulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    curtailmentMw: {
      displayName: 'CurtailmentMw';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isN1Contingency: {
      displayName: 'IsN1Contingency';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    simulatedAt: {
      displayName: 'SimulatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    simulationId: {
      displayName: 'SimulationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    simulationName: {
      displayName: 'SimulationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalFlowMw: {
      displayName: 'TotalFlowMw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalLossMw: {
      displayName: 'TotalLossMw';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Initiates a new flow simulation across the mesh network, modelling aggregate energy transport under specified conditions.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly curtailmentMw?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isN1Contingency?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly simulatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly simulationId: ActionParam.PrimitiveType<'string'>;

    readonly simulationName: ActionParam.PrimitiveType<'string'>;

    readonly totalFlowMw: ActionParam.PrimitiveType<'double'>;

    readonly totalLossMw: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new flow simulation across the mesh network, modelling aggregate energy transport under specified conditions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runMeshFlowSimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runMeshFlowSimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new flow simulation across the mesh network, modelling aggregate energy transport under specified conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [curtailmentMw]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isN1Contingency]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [simulatedAt]
 * @param {ActionParam.PrimitiveType<"string">} simulationId
 * @param {ActionParam.PrimitiveType<"string">} simulationName
 * @param {ActionParam.PrimitiveType<"double">} totalFlowMw
 * @param {ActionParam.PrimitiveType<"double">} totalLossMw
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runMeshFlowSimulation extends ActionDefinition<runMeshFlowSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runMeshFlowSimulation';
    description: 'Initiates a new flow simulation across the mesh network, modelling aggregate energy transport under specified conditions.';
    displayName: 'Run Mesh Flow Simulation';
    modifiedEntities: {
      FlowSimulation: {
        created: true;
        modified: false;
      };
    };
    parameters: runMeshFlowSimulation.ParamsDefinition;
    rid: 'ri.action.run-mesh-flow-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-mesh-flow-simulation';

    signatures: runMeshFlowSimulation.Signatures;
  };
  apiName: 'runMeshFlowSimulation';
  type: 'action';
  unsanitizedApiName: 'run-mesh-flow-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runMeshFlowSimulation: runMeshFlowSimulation = {
  apiName: 'runMeshFlowSimulation',
  type: 'action',
  unsanitizedApiName: 'run-mesh-flow-simulation',
  osdkMetadata: $osdkMetadata,
};
