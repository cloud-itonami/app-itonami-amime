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
    isN1Compliant: {
      displayName: 'IsN1Compliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scenarioName: {
      displayName: 'ScenarioName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    simulationId: {
      displayName: 'SimulationId';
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
   * Execute a flow simulation across the mesh network, computing total flow, losses, curtailment, and N-1 compliance for the given scenario.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly curtailmentMw?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isN1Compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scenarioName: ActionParam.PrimitiveType<'string'>;

    readonly simulationId: ActionParam.PrimitiveType<'string'>;

    readonly totalFlowMw: ActionParam.PrimitiveType<'double'>;

    readonly totalLossMw: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a flow simulation across the mesh network, computing total flow, losses, curtailment, and N-1 compliance for the given scenario.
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
 * Execute a flow simulation across the mesh network, computing total flow, losses, curtailment, and N-1 compliance for the given scenario.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [curtailmentMw]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isN1Compliant]
 * @param {ActionParam.PrimitiveType<"string">} [reportId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [runTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} scenarioName
 * @param {ActionParam.PrimitiveType<"string">} simulationId
 * @param {ActionParam.PrimitiveType<"double">} totalFlowMw
 * @param {ActionParam.PrimitiveType<"double">} totalLossMw
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runMeshFlowSimulation extends ActionDefinition<runMeshFlowSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runMeshFlowSimulation';
    description: 'Execute a flow simulation across the mesh network, computing total flow, losses, curtailment, and N-1 compliance for the given scenario.';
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
