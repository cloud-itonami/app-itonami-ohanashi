import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createConsultationSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adapterId: {
      displayName: 'AdapterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    callDurationSeconds: {
      displayName: 'CallDurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    callerPhoneNumber: {
      displayName: 'CallerPhoneNumber';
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
    endedAt: {
      displayName: 'EndedAt';
      multiplicity: false;
      nullable: false;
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
    isEscalatedToHuman: {
      displayName: 'IsEscalatedToHuman';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Opens a new consultation session when an elderly caller dials the service number.
   */
  export interface Params {
    readonly adapterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly callDurationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly callerPhoneNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalatedToHuman?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new consultation session when an elderly caller dials the service number.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createConsultationSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createConsultationSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new consultation session when an elderly caller dials the service number.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adapterId]
 * @param {ActionParam.PrimitiveType<"integer">} [callDurationSeconds]
 * @param {ActionParam.PrimitiveType<"string">} callerPhoneNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endedAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalatedToHuman]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createConsultationSession extends ActionDefinition<createConsultationSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createConsultationSession';
    description: 'Opens a new consultation session when an elderly caller dials the service number.';
    displayName: 'Create Consultation Session';
    modifiedEntities: {
      ConsultationSession: {
        created: true;
        modified: false;
      };
    };
    parameters: createConsultationSession.ParamsDefinition;
    rid: 'ri.action.create-consultation-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-consultation-session';

    signatures: createConsultationSession.Signatures;
  };
  apiName: 'createConsultationSession';
  type: 'action';
  unsanitizedApiName: 'create-consultation-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const createConsultationSession: createConsultationSession = {
  apiName: 'createConsultationSession',
  type: 'action',
  unsanitizedApiName: 'create-consultation-session',
  osdkMetadata: $osdkMetadata,
};
