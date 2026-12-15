import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6621 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLossAdjustmentMatter = defineObject({
  apiName: "LossAdjustmentMatter",
  displayName: "Loss Adjustment Matter",
  pluralDisplayName: "Loss Adjustment Matters",
  description: "An individual insurance claim or loss event subject to evaluation under ISIC 6621.",
  primaryKeyPropertyApiName: "matterId",
  titlePropertyApiName: "matterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    matterId: str(),
    claimReference: str(),
    incidentDate: ts(),
    estimatedLossAmount: dbl(),
    currencyCode: str(),
    matterStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "A document, measurement, or testimony attached to a loss adjustment matter for valuation purposes.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    evidenceType: str(),
    sourceUri: str(),
    capturedAt: ts(),
    isVerified: bool(),
    integrityHash: str(),
    matterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValuationAssessment = defineObject({
  apiName: "ValuationAssessment",
  displayName: "Valuation Assessment",
  pluralDisplayName: "Valuation Assessments",
  description: "A structured valuation of a loss adjustment matter produced by the Adjuster-LLM or human adjuster.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    methodologyCode: str(),
    assessedAmount: dbl(),
    confidenceScore: dbl(),
    producedAt: ts(),
    isApproved: bool(),
    matterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionStandard = defineObject({
  apiName: "JurisdictionStandard",
  displayName: "Jurisdiction Standard",
  pluralDisplayName: "Jurisdiction Standards",
  description: "A regulatory or industry valuation standard applicable to a specific jurisdiction.",
  primaryKeyPropertyApiName: "standardId",
  titlePropertyApiName: "standardId",
  implementsInterfaces: interfaceMapping,
  properties: {
    standardId: str(),
    jurisdictionCode: str(),
    standardVersion: str(),
    effectiveFrom: ts(),
    isOfficial: bool(),
    regulatoryBody: str(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdjusterProfile = defineObject({
  apiName: "AdjusterProfile",
  displayName: "Adjuster Profile",
  pluralDisplayName: "Adjuster Profiles",
  description: "Profile of a licensed loss adjuster or adjuster-LLM agent, including licence and conflict-of-interest status.",
  primaryKeyPropertyApiName: "adjusterId",
  titlePropertyApiName: "adjusterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    adjusterId: str(),
    licenceNumber: str(),
    licenceExpiry: ts(),
    hasConflictOfInterest: bool(),
    isAgent: bool(),
    lastReviewedAt: ts(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "An immutable audit-ledger entry recording a governor decision on a loss adjustment matter.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    governorVersion: str(),
    isEscalated: bool(),
    matterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMatterHasEvidence = defineLink({
  apiName: "matterHasEvidence",
  one: {
    object: objLossAdjustmentMatter,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matterId",
});

export const linkMatterHasAssessment = defineLink({
  apiName: "matterHasAssessment",
  one: {
    object: objLossAdjustmentMatter,
    metadata: {
      apiName: "valuationAssessments",
      displayName: "valuationAssessments",
      pluralDisplayName: "valuationAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValuationAssessment,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matterId",
});

export const linkAssessmentUsesStandard = defineLink({
  apiName: "assessmentUsesStandard",
  one: {
    object: objValuationAssessment,
    metadata: {
      apiName: "jurisdictionStandards",
      displayName: "jurisdictionStandards",
      pluralDisplayName: "jurisdictionStandards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionStandard,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkAssessmentProducedBy = defineLink({
  apiName: "assessmentProducedBy",
  one: {
    object: objValuationAssessment,
    metadata: {
      apiName: "adjusterProfiles",
      displayName: "adjusterProfiles",
      pluralDisplayName: "adjusterProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdjusterProfile,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkMatterGovernedBy = defineLink({
  apiName: "matterGovernedBy",
  one: {
    object: objLossAdjustmentMatter,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matterId",
});

export const actionRegisterLossMatter = defineCreateObjectAction({
  objectType: objLossAdjustmentMatter,
  apiName: "register-loss-matter",
  displayName: "Register Loss Matter",
  description: "Create a new loss adjustment matter record from an incoming claim intake.",
  status: "active",
  parameterConfiguration: {
    matterId: reqStr(),
    claimReference: reqStr(),
    incidentDate: reqTs(),
    estimatedLossAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttachEvidence = defineCreateObjectAction({
  objectType: objEvidenceRecord,
  apiName: "attach-evidence",
  displayName: "Attach Evidence",
  description: "Link a new evidence record to an existing loss adjustment matter.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    evidenceType: reqStr(),
    sourceUri: reqStr(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProduceValuation = defineCreateObjectAction({
  objectType: objValuationAssessment,
  apiName: "produce-valuation",
  displayName: "Produce Valuation",
  description: "Generate a valuation assessment for a loss adjustment matter using the Adjuster-LLM or human adjuster.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    methodologyCode: reqStr(),
    assessedAmount: reqDbl(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveAssessment = defineCreateObjectAction({
  objectType: objValuationAssessment,
  apiName: "approve-assessment",
  displayName: "Approve Assessment",
  description: "Mark a valuation assessment as approved by the Loss Adjustment Governor.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    methodologyCode: reqStr(),
    assessedAmount: reqDbl(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Append an immutable audit-ledger entry recording a governor decision on a matter.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAdjusterLicence = defineCreateObjectAction({
  objectType: objAdjusterProfile,
  apiName: "verify-adjuster-licence",
  displayName: "Verify Adjuster Licence",
  description: "Re-validate the licence status and conflict-of-interest declaration for an adjuster profile.",
  status: "active",
  parameterConfiguration: {
    adjusterId: reqStr(),
    licenceNumber: reqStr(),
    licenceExpiry: reqTs(),
    hasConflictOfInterest: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
