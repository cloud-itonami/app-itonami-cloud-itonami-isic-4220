export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4220" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-422-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.utilityconstructionprojects" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4220" as const;
export const ONTOLOGY_DISPLAY_NAME = "Utility Construction Project Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4220 utility-line construction project operations coordination, covering excavation permits, utility locate requests, site verification, and governor-gated proposals." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/utility-construction-projects-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConstructionProject": "entityId",
  "ExcavationPermit": "entityId",
  "UtilityLocateRequest": "entityId",
  "SiteVerificationRecord": "entityId",
  "GovernorProposal": "entityId",
  "NotificationLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-excavation-permit": {
    "objectType": "ExcavationPermit",
    "primaryKey": "entityId"
  },
  "request-utility-locate": {
    "objectType": "UtilityLocateRequest",
    "primaryKey": "entityId"
  },
  "record-site-verification": {
    "objectType": "SiteVerificationRecord",
    "primaryKey": "entityId"
  },
  "submit-governor-proposal": {
    "objectType": "GovernorProposal",
    "primaryKey": "entityId"
  },
  "send-milestone-notification": {
    "objectType": "NotificationLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
