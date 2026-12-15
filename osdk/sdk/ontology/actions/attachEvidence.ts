import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attachEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    evidenceId: {
      displayName: 'EvidenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceType: {
      displayName: 'EvidenceType';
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
    integrityHash: {
      displayName: 'IntegrityHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matterId: {
      displayName: 'MatterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceUri: {
      displayName: 'SourceUri';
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
   * Link a new evidence record to an existing loss adjustment matter.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integrityHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUri: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link a new evidence record to an existing loss adjustment matter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attachEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attachEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Link a new evidence record to an existing loss adjustment matter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceId
 * @param {ActionParam.PrimitiveType<"string">} evidenceType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [integrityHash]
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [matterId]
 * @param {ActionParam.PrimitiveType<"string">} sourceUri
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attachEvidence extends ActionDefinition<attachEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attachEvidence';
    description: 'Link a new evidence record to an existing loss adjustment matter.';
    displayName: 'Attach Evidence';
    modifiedEntities: {
      EvidenceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: attachEvidence.ParamsDefinition;
    rid: 'ri.action.attach-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attach-evidence';

    signatures: attachEvidence.Signatures;
  };
  apiName: 'attachEvidence';
  type: 'action';
  unsanitizedApiName: 'attach-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const attachEvidence: attachEvidence = {
  apiName: 'attachEvidence',
  type: 'action',
  unsanitizedApiName: 'attach-evidence',
  osdkMetadata: $osdkMetadata,
};
