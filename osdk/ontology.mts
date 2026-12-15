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
  description: "Common governed interface for cloud-itonami/app-itonami-ohanashi under ADR-2608130100 and ADR-0093.",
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

export const objConsultationSession = defineObject({
  apiName: "ConsultationSession",
  displayName: "Consultation Session",
  pluralDisplayName: "Consultation Sessions",
  description: "A single phone call session where an elderly person speaks with the AI consultation system via Amazon Connect.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    callerPhoneNumber: str(),
    startedAt: ts(),
    endedAt: ts(),
    callDurationSeconds: int(),
    isEscalatedToHuman: bool(),
    adapterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVoiceOrchestrationTask = defineObject({
  apiName: "VoiceOrchestrationTask",
  displayName: "Voice Orchestration Task",
  pluralDisplayName: "Voice Orchestration Tasks",
  description: "A unit of work dispatched by the voice-orchestrator component to process speech, intent, or response generation during a session.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskType: str(),
    status: str(),
    latencyMs: int(),
    retryCount: int(),
    sessionId: str(),
    adapterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFamilyNotification = defineObject({
  apiName: "FamilyNotification",
  displayName: "Family Notification",
  pluralDisplayName: "Family Notifications",
  description: "A notification record sent to a family member after a consultation session, summarizing the call outcome or flagging concerns.",
  primaryKeyPropertyApiName: "notificationId",
  titlePropertyApiName: "notificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    notificationId: str(),
    recipientPhoneNumber: str(),
    sentAt: ts(),
    isDelivered: bool(),
    urgencyLevel: str(),
    summaryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhoneGatewayAdapter = defineObject({
  apiName: "PhoneGatewayAdapter",
  displayName: "Phone Gateway Adapter",
  pluralDisplayName: "Phone Gateway Adapters",
  description: "An adapter instance bridging Amazon Connect telephony with the internal voice-orchestrator pipeline.",
  primaryKeyPropertyApiName: "adapterId",
  titlePropertyApiName: "adapterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    adapterId: str(),
    connectContactFlowId: str(),
    region: str(),
    isActive: bool(),
    lastHealthCheckAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSummaryRecord = defineObject({
  apiName: "SummaryRecord",
  displayName: "Summary Record",
  pluralDisplayName: "Summary Records",
  description: "An AI-generated summary of a consultation session produced by the summary-worker component.",
  primaryKeyPropertyApiName: "summaryId",
  titlePropertyApiName: "summaryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    summaryId: str(),
    generatedAt: ts(),
    summaryText: str(),
    detectedConcerns: str(),
    confidenceScore: dbl(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionHasOrchestrationTask = defineLink({
  apiName: "sessionHasOrchestrationTask",
  one: {
    object: objConsultationSession,
    metadata: {
      apiName: "orchestrationTasks",
      displayName: "orchestrationTasks",
      pluralDisplayName: "orchestrationTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceOrchestrationTask,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionProducesSummary = defineLink({
  apiName: "sessionProducesSummary",
  one: {
    object: objConsultationSession,
    metadata: {
      apiName: "summaries",
      displayName: "summaries",
      pluralDisplayName: "summaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSummaryRecord,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSummaryTriggersNotification = defineLink({
  apiName: "summaryTriggersNotification",
  one: {
    object: objSummaryRecord,
    metadata: {
      apiName: "notifications",
      displayName: "notifications",
      pluralDisplayName: "notifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFamilyNotification,
    metadata: {
      apiName: "summary",
      displayName: "summary",
      pluralDisplayName: "summary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "summaryId",
});

export const linkAdapterRoutesSession = defineLink({
  apiName: "adapterRoutesSession",
  one: {
    object: objPhoneGatewayAdapter,
    metadata: {
      apiName: "routedSessions",
      displayName: "routedSessions",
      pluralDisplayName: "routedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsultationSession,
    metadata: {
      apiName: "adapter",
      displayName: "adapter",
      pluralDisplayName: "adapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "adapterId",
});

export const linkAdapterProcessesTask = defineLink({
  apiName: "adapterProcessesTask",
  one: {
    object: objPhoneGatewayAdapter,
    metadata: {
      apiName: "processedTasks",
      displayName: "processedTasks",
      pluralDisplayName: "processedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceOrchestrationTask,
    metadata: {
      apiName: "adapter",
      displayName: "adapter",
      pluralDisplayName: "adapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "adapterId",
});

export const actionCreateConsultationSession = defineCreateObjectAction({
  objectType: objConsultationSession,
  apiName: "create-consultation-session",
  displayName: "Create Consultation Session",
  description: "Opens a new consultation session when an elderly caller dials the service number.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    callerPhoneNumber: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchOrchestrationTask = defineCreateObjectAction({
  objectType: objVoiceOrchestrationTask,
  apiName: "dispatch-orchestration-task",
  displayName: "Dispatch Orchestration Task",
  description: "Queues a voice processing task (speech-to-text, intent detection, or response generation) for execution.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    status: reqStr(),
    latencyMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateSessionSummary = defineCreateObjectAction({
  objectType: objSummaryRecord,
  apiName: "generate-session-summary",
  displayName: "Generate Session Summary",
  description: "Produces an AI-generated summary of a completed consultation session.",
  status: "active",
  parameterConfiguration: {
    summaryId: reqStr(),
    generatedAt: reqTs(),
    summaryText: reqStr(),
    detectedConcerns: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSendFamilyNotification = defineCreateObjectAction({
  objectType: objFamilyNotification,
  apiName: "send-family-notification",
  displayName: "Send Family Notification",
  description: "Dispatches a notification to a family member regarding a consultation outcome.",
  status: "active",
  parameterConfiguration: {
    notificationId: reqStr(),
    recipientPhoneNumber: reqStr(),
    sentAt: reqTs(),
    isDelivered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivatePhoneGatewayAdapter = defineCreateObjectAction({
  objectType: objPhoneGatewayAdapter,
  apiName: "activate-phone-gateway-adapter",
  displayName: "Activate Phone Gateway Adapter",
  description: "Enables or re-enables a phone gateway adapter instance to begin routing calls.",
  status: "active",
  parameterConfiguration: {
    adapterId: reqStr(),
    connectContactFlowId: reqStr(),
    region: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
