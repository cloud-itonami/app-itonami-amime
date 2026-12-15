import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSiteFlow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityMw: {
      displayName: 'CapacityMw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentFlowMw: {
      displayName: 'CurrentFlowMw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emissionId: {
      displayName: 'EmissionId';
      multiplicity: false;
      nullable: true;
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
    importDependenceRatio: {
      displayName: 'ImportDependenceRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastFlowUpdate: {
      displayName: 'LastFlowUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    linkId: {
      displayName: 'LinkId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    simulationId: {
      displayName: 'SimulationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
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
   * Update the current energy flow measurement and import-dependence ratio for a mesh site.
   */
  export interface Params {
    readonly capacityMw: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentFlowMw: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emissionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly importDependenceRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastFlowUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly linkId?: ActionParam.PrimitiveType<'string'> | null;

    readonly simulationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteId: ActionParam.PrimitiveType<'string'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the current energy flow measurement and import-dependence ratio for a mesh site.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSiteFlow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSiteFlow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the current energy flow measurement and import-dependence ratio for a mesh site.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} capacityMw
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentFlowMw
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [emissionId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [importDependenceRatio]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastFlowUpdate]
 * @param {ActionParam.PrimitiveType<"string">} [linkId]
 * @param {ActionParam.PrimitiveType<"string">} [simulationId]
 * @param {ActionParam.PrimitiveType<"string">} siteId
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSiteFlow extends ActionDefinition<updateSiteFlow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSiteFlow';
    description: 'Update the current energy flow measurement and import-dependence ratio for a mesh site.';
    displayName: 'Update Site Flow';
    modifiedEntities: {
      MeshSite: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSiteFlow.ParamsDefinition;
    rid: 'ri.action.update-site-flow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-site-flow';

    signatures: updateSiteFlow.Signatures;
  };
  apiName: 'updateSiteFlow';
  type: 'action';
  unsanitizedApiName: 'update-site-flow';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSiteFlow: updateSiteFlow = {
  apiName: 'updateSiteFlow',
  type: 'action',
  unsanitizedApiName: 'update-site-flow',
  osdkMetadata: $osdkMetadata,
};
