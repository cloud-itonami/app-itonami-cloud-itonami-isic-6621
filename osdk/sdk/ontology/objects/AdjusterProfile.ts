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

export namespace AdjusterProfile {
  export type PropertyKeys =
    | 'adjusterId'
    | 'assessmentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasConflictOfInterest'
    | 'isAgent'
    | 'lastReviewedAt'
    | 'licenceExpiry'
    | 'licenceNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessment: $SingleLinkAccessor<ValuationAssessment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdjusterId'
     */
    readonly adjusterId: $PropType['string'];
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
     *   display name: 'HasConflictOfInterest'
     */
    readonly hasConflictOfInterest: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAgent'
     */
    readonly isAgent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReviewedAt'
     */
    readonly lastReviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenceExpiry'
     */
    readonly licenceExpiry: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenceNumber'
     */
    readonly licenceNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AdjusterProfile, AdjusterProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdjusterProfile.Props = keyof AdjusterProfile.Props,
  > = $Osdk.Instance<AdjusterProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdjusterProfile.Props = keyof AdjusterProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdjusterProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdjusterProfile';
  primaryKeyApiName: 'adjusterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdjusterProfile.ObjectSet;
    props: AdjusterProfile.Props;
    linksType: AdjusterProfile.Links;
    strictProps: AdjusterProfile.StrictProps;
    requiredProps: 'adjusterId';
    apiName: 'AdjusterProfile';
    description: 'Profile of a licensed loss adjuster or adjuster-LLM agent, including licence and conflict-of-interest status.';
    displayName: 'Adjuster Profile';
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
    primaryKeyApiName: 'adjusterId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdjusterId'
       */
      adjusterId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HasConflictOfInterest'
       */
      hasConflictOfInterest: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAgent'
       */
      isAgent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReviewedAt'
       */
      lastReviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenceExpiry'
       */
      licenceExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenceNumber'
       */
      licenceNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AdjusterProfile';
    status: 'ACTIVE';
    titleProperty: 'adjusterId';
    type: 'object';
    visibility: undefined;
  };
}

export const AdjusterProfile = {
  type: 'object',
  apiName: 'AdjusterProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'adjusterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AdjusterProfile',
  },
} satisfies AdjusterProfile & { internalDoNotUseMetadata: { rid: string } } as AdjusterProfile;
