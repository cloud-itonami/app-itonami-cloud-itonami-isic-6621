import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EvidenceRecord } from './EvidenceRecord.js';
import type { ValuationAssessment } from './ValuationAssessment.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LossAdjustmentMatter {
  export type PropertyKeys =
    | 'claimReference'
    | 'createdAt'
    | 'currencyCode'
    | 'egressPermitted'
    | 'estimatedLossAmount'
    | 'executionMode'
    | 'governanceStatus'
    | 'incidentDate'
    | 'matterId'
    | 'matterStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evidenceRecords: EvidenceRecord.ObjectSet;
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly valuationAssessments: ValuationAssessment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClaimReference'
     */
    readonly claimReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrencyCode'
     */
    readonly currencyCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedLossAmount'
     */
    readonly estimatedLossAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncidentDate'
     */
    readonly incidentDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatterId'
     */
    readonly matterId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MatterStatus'
     */
    readonly matterStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LossAdjustmentMatter, LossAdjustmentMatter.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LossAdjustmentMatter.Props = keyof LossAdjustmentMatter.Props,
  > = $Osdk.Instance<LossAdjustmentMatter, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LossAdjustmentMatter.Props = keyof LossAdjustmentMatter.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LossAdjustmentMatter extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LossAdjustmentMatter';
  primaryKeyApiName: 'matterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LossAdjustmentMatter.ObjectSet;
    props: LossAdjustmentMatter.Props;
    linksType: LossAdjustmentMatter.Links;
    strictProps: LossAdjustmentMatter.StrictProps;
    requiredProps: 'matterId';
    apiName: 'LossAdjustmentMatter';
    description: 'An individual insurance claim or loss event subject to evaluation under ISIC 6621.';
    displayName: 'Loss Adjustment Matter';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      evidenceRecords: $ObjectMetadata.Link<EvidenceRecord, true>;
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      valuationAssessments: $ObjectMetadata.Link<ValuationAssessment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'matterId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClaimReference'
       */
      claimReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrencyCode'
       */
      currencyCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedLossAmount'
       */
      estimatedLossAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncidentDate'
       */
      incidentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterId'
       */
      matterId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterStatus'
       */
      matterStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LossAdjustmentMatter';
    status: 'ACTIVE';
    titleProperty: 'matterId';
    type: 'object';
    visibility: undefined;
  };
}

export const LossAdjustmentMatter = {
  type: 'object',
  apiName: 'LossAdjustmentMatter',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'matterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LossAdjustmentMatter',
  },
} satisfies LossAdjustmentMatter & { internalDoNotUseMetadata: { rid: string } } as LossAdjustmentMatter;
