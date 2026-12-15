import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerLossMatter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimReference: {
      displayName: 'ClaimReference';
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
    currencyCode: {
      displayName: 'CurrencyCode';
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
    estimatedLossAmount: {
      displayName: 'EstimatedLossAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    incidentDate: {
      displayName: 'IncidentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    matterId: {
      displayName: 'MatterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterStatus: {
      displayName: 'MatterStatus';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new loss adjustment matter record from an incoming claim intake.
   */
  export interface Params {
    readonly claimReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedLossAmount: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly matterId: ActionParam.PrimitiveType<'string'>;

    readonly matterStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new loss adjustment matter record from an incoming claim intake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerLossMatter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerLossMatter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new loss adjustment matter record from an incoming claim intake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currencyCode]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedLossAmount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incidentDate
 * @param {ActionParam.PrimitiveType<"string">} matterId
 * @param {ActionParam.PrimitiveType<"string">} [matterStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerLossMatter extends ActionDefinition<registerLossMatter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerLossMatter';
    description: 'Create a new loss adjustment matter record from an incoming claim intake.';
    displayName: 'Register Loss Matter';
    modifiedEntities: {
      LossAdjustmentMatter: {
        created: true;
        modified: false;
      };
    };
    parameters: registerLossMatter.ParamsDefinition;
    rid: 'ri.action.register-loss-matter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-loss-matter';

    signatures: registerLossMatter.Signatures;
  };
  apiName: 'registerLossMatter';
  type: 'action';
  unsanitizedApiName: 'register-loss-matter';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerLossMatter: registerLossMatter = {
  apiName: 'registerLossMatter',
  type: 'action',
  unsanitizedApiName: 'register-loss-matter',
  osdkMetadata: $osdkMetadata,
};
