import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestUtilityLocate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    digSiteAddress: {
      displayName: 'DigSiteAddress';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isResponseReceived: {
      displayName: 'IsResponseReceived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requestDate: {
      displayName: 'RequestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    responseDate: {
      displayName: 'ResponseDate';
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
    utilityTypesToLocate: {
      displayName: 'UtilityTypesToLocate';
      multiplicity: false;
      nullable: false;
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
   * Submit a utility locate request for buried infrastructure before excavation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly digSiteAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResponseReceived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly responseDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly utilityTypesToLocate: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a utility locate request for buried infrastructure before excavation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestUtilityLocate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestUtilityLocate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a utility locate request for buried infrastructure before excavation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [digSiteAddress]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResponseReceived]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestDate
 * @param {ActionParam.PrimitiveType<"timestamp">} responseDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} utilityTypesToLocate
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestUtilityLocate extends ActionDefinition<requestUtilityLocate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestUtilityLocate';
    description: 'Submit a utility locate request for buried infrastructure before excavation.';
    displayName: 'Request Utility Locate';
    modifiedEntities: {
      UtilityLocateRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: requestUtilityLocate.ParamsDefinition;
    rid: 'ri.action.request-utility-locate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-utility-locate';

    signatures: requestUtilityLocate.Signatures;
  };
  apiName: 'requestUtilityLocate';
  type: 'action';
  unsanitizedApiName: 'request-utility-locate';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestUtilityLocate: requestUtilityLocate = {
  apiName: 'requestUtilityLocate',
  type: 'action',
  unsanitizedApiName: 'request-utility-locate',
  osdkMetadata: $osdkMetadata,
};
