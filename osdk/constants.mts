export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6621" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-662-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.lossadjustmentgovernor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6621" as const;
export const ONTOLOGY_DISPLAY_NAME = "Loss Adjustment Governor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6621 risk and damage evaluation, modelling the Adjuster-LLM and Loss Adjustment Governor actor layer with evidence, valuation, and jurisdiction governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/loss-adjustment-governor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LossAdjustmentMatter": "matterId",
  "EvidenceRecord": "evidenceId",
  "ValuationAssessment": "assessmentId",
  "JurisdictionStandard": "standardId",
  "AdjusterProfile": "adjusterId",
  "GovernanceDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "register-loss-matter": {
    "objectType": "LossAdjustmentMatter",
    "primaryKey": "matterId"
  },
  "attach-evidence": {
    "objectType": "EvidenceRecord",
    "primaryKey": "evidenceId"
  },
  "produce-valuation": {
    "objectType": "ValuationAssessment",
    "primaryKey": "assessmentId"
  },
  "approve-assessment": {
    "objectType": "ValuationAssessment",
    "primaryKey": "assessmentId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "verify-adjuster-licence": {
    "objectType": "AdjusterProfile",
    "primaryKey": "adjusterId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
