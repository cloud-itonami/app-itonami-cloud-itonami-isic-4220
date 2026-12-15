import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sendMilestoneNotification {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    leadTimeMinutes: {
      displayName: 'LeadTimeMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    notificationType: {
      displayName: 'NotificationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientChannel: {
      displayName: 'RecipientChannel';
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
   * Dispatch a lead-time notification for a project milestone or permit expiry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leadTimeMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly notificationType: ActionParam.PrimitiveType<'string'>;

    readonly recipientChannel: ActionParam.PrimitiveType<'string'>;

    readonly sentAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch a lead-time notification for a project milestone or permit expiry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sendMilestoneNotification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sendMilestoneNotification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch a lead-time notification for a project milestone or permit expiry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"integer">} [leadTimeMinutes]
 * @param {ActionParam.PrimitiveType<"string">} notificationType
 * @param {ActionParam.PrimitiveType<"string">} recipientChannel
 * @param {ActionParam.PrimitiveType<"timestamp">} sentAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sendMilestoneNotification extends ActionDefinition<sendMilestoneNotification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sendMilestoneNotification';
    description: 'Dispatch a lead-time notification for a project milestone or permit expiry.';
    displayName: 'Send Milestone Notification';
    modifiedEntities: {
      NotificationLog: {
        created: true;
        modified: false;
      };
    };
    parameters: sendMilestoneNotification.ParamsDefinition;
    rid: 'ri.action.send-milestone-notification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'send-milestone-notification';

    signatures: sendMilestoneNotification.Signatures;
  };
  apiName: 'sendMilestoneNotification';
  type: 'action';
  unsanitizedApiName: 'send-milestone-notification';
  osdkMetadata: typeof $osdkMetadata;
}

export const sendMilestoneNotification: sendMilestoneNotification = {
  apiName: 'sendMilestoneNotification',
  type: 'action',
  unsanitizedApiName: 'send-milestone-notification',
  osdkMetadata: $osdkMetadata,
};
