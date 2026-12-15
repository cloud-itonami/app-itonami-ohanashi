import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activatePhoneGatewayAdapter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adapterId: {
      displayName: 'AdapterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    connectContactFlowId: {
      displayName: 'ConnectContactFlowId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastHealthCheckAt: {
      displayName: 'LastHealthCheckAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    region: {
      displayName: 'Region';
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
   * Enables or re-enables a phone gateway adapter instance to begin routing calls.
   */
  export interface Params {
    readonly adapterId: ActionParam.PrimitiveType<'string'>;

    readonly connectContactFlowId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastHealthCheckAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly region: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables or re-enables a phone gateway adapter instance to begin routing calls.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activatePhoneGatewayAdapter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activatePhoneGatewayAdapter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables or re-enables a phone gateway adapter instance to begin routing calls.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adapterId
 * @param {ActionParam.PrimitiveType<"string">} connectContactFlowId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHealthCheckAt]
 * @param {ActionParam.PrimitiveType<"string">} region
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activatePhoneGatewayAdapter extends ActionDefinition<activatePhoneGatewayAdapter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activatePhoneGatewayAdapter';
    description: 'Enables or re-enables a phone gateway adapter instance to begin routing calls.';
    displayName: 'Activate Phone Gateway Adapter';
    modifiedEntities: {
      PhoneGatewayAdapter: {
        created: true;
        modified: false;
      };
    };
    parameters: activatePhoneGatewayAdapter.ParamsDefinition;
    rid: 'ri.action.activate-phone-gateway-adapter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-phone-gateway-adapter';

    signatures: activatePhoneGatewayAdapter.Signatures;
  };
  apiName: 'activatePhoneGatewayAdapter';
  type: 'action';
  unsanitizedApiName: 'activate-phone-gateway-adapter';
  osdkMetadata: typeof $osdkMetadata;
}

export const activatePhoneGatewayAdapter: activatePhoneGatewayAdapter = {
  apiName: 'activatePhoneGatewayAdapter',
  type: 'action',
  unsanitizedApiName: 'activate-phone-gateway-adapter',
  osdkMetadata: $osdkMetadata,
};
