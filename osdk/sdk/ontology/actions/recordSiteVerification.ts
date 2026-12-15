import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSiteVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buriedUtilityStrikeRisk: {
      displayName: 'BuriedUtilityStrikeRisk';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    safetyChecklistCompleted: {
      displayName: 'SafetyChecklistCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    verifierName: {
      displayName: 'VerifierName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Log an on-site verification result including safety checklist and strike risk assessment.
   */
  export interface Params {
    readonly buriedUtilityStrikeRisk?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly safetyChecklistCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly verifierName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an on-site verification result including safety checklist and strike risk assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSiteVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSiteVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log an on-site verification result including safety checklist and strike risk assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [buriedUtilityStrikeRisk]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"boolean">} safetyChecklistCompleted
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationDate
 * @param {ActionParam.PrimitiveType<"string">} verifierName
 */
export interface recordSiteVerification extends ActionDefinition<recordSiteVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSiteVerification';
    description: 'Log an on-site verification result including safety checklist and strike risk assessment.';
    displayName: 'Record Site Verification';
    modifiedEntities: {
      SiteVerificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSiteVerification.ParamsDefinition;
    rid: 'ri.action.record-site-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-site-verification';

    signatures: recordSiteVerification.Signatures;
  };
  apiName: 'recordSiteVerification';
  type: 'action';
  unsanitizedApiName: 'record-site-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSiteVerification: recordSiteVerification = {
  apiName: 'recordSiteVerification',
  type: 'action',
  unsanitizedApiName: 'record-site-verification',
  osdkMetadata: $osdkMetadata,
};
