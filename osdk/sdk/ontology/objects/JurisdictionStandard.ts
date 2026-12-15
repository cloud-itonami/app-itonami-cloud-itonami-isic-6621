import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ValuationAssessment } from './ValuationAssessment.js';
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

export namespace JurisdictionStandard {
  export type PropertyKeys =
    | 'assessmentId'
    | 'createdAt'
    | 'effectiveFrom'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOfficial'
    | 'jurisdictionCode'
    | 'regulatoryBody'
    | 'standardId'
    | 'standardVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessment: $SingleLinkAccessor<ValuationAssessment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveFrom'
     */
    readonly effectiveFrom: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsOfficial'
     */
    readonly isOfficial: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulatoryBody'
     */
    readonly regulatoryBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandardId'
     */
    readonly standardId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StandardVersion'
     */
    readonly standardVersion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<JurisdictionStandard, JurisdictionStandard.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JurisdictionStandard.Props = keyof JurisdictionStandard.Props,
  > = $Osdk.Instance<JurisdictionStandard, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JurisdictionStandard.Props = keyof JurisdictionStandard.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JurisdictionStandard extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JurisdictionStandard';
  primaryKeyApiName: 'standardId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JurisdictionStandard.ObjectSet;
    props: JurisdictionStandard.Props;
    linksType: JurisdictionStandard.Links;
    strictProps: JurisdictionStandard.StrictProps;
    requiredProps: 'standardId';
    apiName: 'JurisdictionStandard';
    description: 'A regulatory or industry valuation standard applicable to a specific jurisdiction.';
    displayName: 'Jurisdiction Standard';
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
      assessment: $ObjectMetadata.Link<ValuationAssessment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'standardId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveFrom'
       */
      effectiveFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsOfficial'
       */
      isOfficial: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulatoryBody'
       */
      regulatoryBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandardId'
       */
      standardId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandardVersion'
       */
      standardVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.JurisdictionStandard';
    status: 'ACTIVE';
    titleProperty: 'standardId';
    type: 'object';
    visibility: undefined;
  };
}

export const JurisdictionStandard = {
  type: 'object',
  apiName: 'JurisdictionStandard',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'standardId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JurisdictionStandard',
  },
} satisfies JurisdictionStandard & { internalDoNotUseMetadata: { rid: string } } as JurisdictionStandard;
