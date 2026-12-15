import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sendFamilyNotification {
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    notificationId: {
      displayName: 'NotificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientPhoneNumber: {
      displayName: 'RecipientPhoneNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    summaryId: {
      displayName: 'SummaryId';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Dispatches a notification to a family member regarding a consultation outcome.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered: ActionParam.PrimitiveType<'boolean'>;

    readonly notificationId: ActionParam.PrimitiveType<'string'>;

    readonly recipientPhoneNumber: ActionParam.PrimitiveType<'string'>;

    readonly sentAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly summaryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches a notification to a family member regarding a consultation outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sendFamilyNotification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sendFamilyNotification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches a notification to a family member regarding a consultation outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDelivered
 * @param {ActionParam.PrimitiveType<"string">} notificationId
 * @param {ActionParam.PrimitiveType<"string">} recipientPhoneNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} sentAt
 * @param {ActionParam.PrimitiveType<"string">} [summaryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [urgencyLevel]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sendFamilyNotification extends ActionDefinition<sendFamilyNotification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sendFamilyNotification';
    description: 'Dispatches a notification to a family member regarding a consultation outcome.';
    displayName: 'Send Family Notification';
    modifiedEntities: {
      FamilyNotification: {
        created: true;
        modified: false;
      };
    };
    parameters: sendFamilyNotification.ParamsDefinition;
    rid: 'ri.action.send-family-notification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'send-family-notification';

    signatures: sendFamilyNotification.Signatures;
  };
  apiName: 'sendFamilyNotification';
  type: 'action';
  unsanitizedApiName: 'send-family-notification';
  osdkMetadata: typeof $osdkMetadata;
}

export const sendFamilyNotification: sendFamilyNotification = {
  apiName: 'sendFamilyNotification',
  type: 'action',
  unsanitizedApiName: 'send-family-notification',
  osdkMetadata: $osdkMetadata,
};
