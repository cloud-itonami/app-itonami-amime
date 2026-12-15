import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitEnergySosMirror {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
      nullable: false;
      type: 'string';
    };
    emissionPath: {
      displayName: 'EmissionPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    emittedTimestamp: {
      displayName: 'EmittedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isCommitted: {
      displayName: 'IsCommitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkCount: {
      displayName: 'LinkCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    siteCount: {
      displayName: 'SiteCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Regenerate the committed kaname 要 energy domain mirror (out/energy-sos.kotoba.edn) from current mesh state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emissionId: ActionParam.PrimitiveType<'string'>;

    readonly emissionPath: ActionParam.PrimitiveType<'string'>;

    readonly emittedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCommitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkCount: ActionParam.PrimitiveType<'integer'>;

    readonly siteCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Regenerate the committed kaname 要 energy domain mirror (out/energy-sos.kotoba.edn) from current mesh state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitEnergySosMirror.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitEnergySosMirror.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Regenerate the committed kaname 要 energy domain mirror (out/energy-sos.kotoba.edn) from current mesh state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} emissionId
 * @param {ActionParam.PrimitiveType<"string">} emissionPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCommitted]
 * @param {ActionParam.PrimitiveType<"integer">} linkCount
 * @param {ActionParam.PrimitiveType<"integer">} siteCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitEnergySosMirror extends ActionDefinition<emitEnergySosMirror.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitEnergySosMirror';
    description: 'Regenerate the committed kaname 要 energy domain mirror (out/energy-sos.kotoba.edn) from current mesh state.';
    displayName: 'Emit Energy SOS Mirror';
    modifiedEntities: {
      EnergyEmission: {
        created: true;
        modified: false;
      };
    };
    parameters: emitEnergySosMirror.ParamsDefinition;
    rid: 'ri.action.emit-energy-sos-mirror';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-energy-sos-mirror';

    signatures: emitEnergySosMirror.Signatures;
  };
  apiName: 'emitEnergySosMirror';
  type: 'action';
  unsanitizedApiName: 'emit-energy-sos-mirror';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitEnergySosMirror: emitEnergySosMirror = {
  apiName: 'emitEnergySosMirror',
  type: 'action',
  unsanitizedApiName: 'emit-energy-sos-mirror',
  osdkMetadata: $osdkMetadata,
};
