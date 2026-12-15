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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4220 under ADR-2608130100 and ADR-0093.",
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

export const objConstructionProject = defineObject({
  apiName: "ConstructionProject",
  displayName: "Construction Project",
  pluralDisplayName: "Construction Projects",
  description: "A utility-line construction project under ISIC 4220 coordination scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    utilityType: str(),
    status: str(),
    startDate: ts(),
    endDate: ts(),
    budgetEstimate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExcavationPermit = defineObject({
  apiName: "ExcavationPermit",
  displayName: "Excavation Permit",
  pluralDisplayName: "Excavation Permits",
  description: "A permit record authorizing excavation activities for a construction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    permitNumber: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    issuingAuthority: str(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUtilityLocateRequest = defineObject({
  apiName: "UtilityLocateRequest",
  displayName: "Utility Locate Request",
  pluralDisplayName: "Utility Locate Requests",
  description: "A request to locate buried utility lines before excavation begins.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestDate: ts(),
    responseDate: ts(),
    utilityTypesToLocate: str(),
    digSiteAddress: str(),
    isResponseReceived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteVerificationRecord = defineObject({
  apiName: "SiteVerificationRecord",
  displayName: "Site Verification Record",
  pluralDisplayName: "Site Verification Records",
  description: "A record documenting on-site verification of excavation readiness and safety compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationDate: ts(),
    verifierName: str(),
    safetyChecklistCompleted: bool(),
    buriedUtilityStrikeRisk: dbl(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorProposal = defineObject({
  apiName: "GovernorProposal",
  displayName: "Governor Proposal",
  pluralDisplayName: "Governor Proposals",
  description: "A proposal submitted to the Utility-Construction Governor for approval or hard-block.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    submittedBy: str(),
    submittedAt: ts(),
    governorDecision: str(),
    decisionReason: str(),
    isOverridable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNotificationLog = defineObject({
  apiName: "NotificationLog",
  displayName: "Notification Log",
  pluralDisplayName: "Notification Logs",
  description: "A log entry recording outbound notifications related to construction project milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    notificationType: str(),
    recipientChannel: str(),
    sentAt: ts(),
    leadTimeMinutes: int(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasPermit = defineLink({
  apiName: "projectHasPermit",
  one: {
    object: objConstructionProject,
    metadata: {
      apiName: "permits",
      displayName: "permits",
      pluralDisplayName: "permits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExcavationPermit,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasLocateRequest = defineLink({
  apiName: "projectHasLocateRequest",
  one: {
    object: objConstructionProject,
    metadata: {
      apiName: "locateRequests",
      displayName: "locateRequests",
      pluralDisplayName: "locateRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUtilityLocateRequest,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLocateRequestRequiresVerification = defineLink({
  apiName: "locateRequestRequiresVerification",
  one: {
    object: objUtilityLocateRequest,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteVerificationRecord,
    metadata: {
      apiName: "locateRequest",
      displayName: "locateRequest",
      pluralDisplayName: "locateRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasGovernorProposal = defineLink({
  apiName: "projectHasGovernorProposal",
  one: {
    object: objConstructionProject,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorProposal,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorProposalTriggersNotification = defineLink({
  apiName: "governorProposalTriggersNotification",
  one: {
    object: objGovernorProposal,
    metadata: {
      apiName: "notifications",
      displayName: "notifications",
      pluralDisplayName: "notifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNotificationLog,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitExcavationPermit = defineCreateObjectAction({
  objectType: objExcavationPermit,
  apiName: "submit-excavation-permit",
  displayName: "Submit Excavation Permit",
  description: "Submit a new excavation permit record for a construction project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    permitNumber: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestUtilityLocate = defineCreateObjectAction({
  objectType: objUtilityLocateRequest,
  apiName: "request-utility-locate",
  displayName: "Request Utility Locate",
  description: "Submit a utility locate request for buried infrastructure before excavation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestDate: reqTs(),
    responseDate: reqTs(),
    utilityTypesToLocate: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSiteVerification = defineCreateObjectAction({
  objectType: objSiteVerificationRecord,
  apiName: "record-site-verification",
  displayName: "Record Site Verification",
  description: "Log an on-site verification result including safety checklist and strike risk assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationDate: reqTs(),
    verifierName: reqStr(),
    safetyChecklistCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorProposal = defineCreateObjectAction({
  objectType: objGovernorProposal,
  apiName: "submit-governor-proposal",
  displayName: "Submit Governor Proposal",
  description: "Submit a proposal to the Utility-Construction Governor for approval or hard-block.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    submittedBy: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSendMilestoneNotification = defineCreateObjectAction({
  objectType: objNotificationLog,
  apiName: "send-milestone-notification",
  displayName: "Send Milestone Notification",
  description: "Dispatch a lead-time notification for a project milestone or permit expiry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    notificationType: reqStr(),
    recipientChannel: reqStr(),
    sentAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
