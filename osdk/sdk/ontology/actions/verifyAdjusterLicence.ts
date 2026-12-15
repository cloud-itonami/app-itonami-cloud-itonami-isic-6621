import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAdjusterLicence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adjusterId: {
      displayName: 'AdjusterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentId: {
      displayName: 'AssessmentId';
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
    hasConflictOfInterest: {
      displayName: 'HasConflictOfInterest';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isAgent: {
      displayName: 'IsAgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenceExpiry: {
      displayName: 'LicenceExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    licenceNumber: {
      displayName: 'LicenceNumber';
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
   * Re-validate the licence status and conflict-of-interest declaration for an adjuster profile.
   */
  export interface Params {
    readonly adjusterId: ActionParam.PrimitiveType<'string'>;

    readonly assessmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasConflictOfInterest: ActionParam.PrimitiveType<'boolean'>;

    readonly isAgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenceExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly licenceNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-validate the licence status and conflict-of-interest declaration for an adjuster profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAdjusterLicence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAdjusterLicence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-validate the licence status and conflict-of-interest declaration for an adjuster profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adjusterId
 * @param {ActionParam.PrimitiveType<"string">} [assessmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasConflictOfInterest
 * @param {ActionParam.PrimitiveType<"boolean">} [isAgent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} licenceExpiry
 * @param {ActionParam.PrimitiveType<"string">} licenceNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAdjusterLicence extends ActionDefinition<verifyAdjusterLicence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAdjusterLicence';
    description: 'Re-validate the licence status and conflict-of-interest declaration for an adjuster profile.';
    displayName: 'Verify Adjuster Licence';
    modifiedEntities: {
      AdjusterProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAdjusterLicence.ParamsDefinition;
    rid: 'ri.action.verify-adjuster-licence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-adjuster-licence';

    signatures: verifyAdjusterLicence.Signatures;
  };
  apiName: 'verifyAdjusterLicence';
  type: 'action';
  unsanitizedApiName: 'verify-adjuster-licence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAdjusterLicence: verifyAdjusterLicence = {
  apiName: 'verifyAdjusterLicence',
  type: 'action',
  unsanitizedApiName: 'verify-adjuster-licence',
  osdkMetadata: $osdkMetadata,
};
