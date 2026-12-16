import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConsultationSession = defineObject({
  apiName: "ConsultationSession",
  displayName: "Consultation Session",
  pluralDisplayName: "Consultation Sessions",
  description: "A single voice consultation session initiated by an elderly person via phone, tracked from call inception through AI orchestration to resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    callerPhoneNumber: str(),
    sessionStatus: str(),
    startedAt: ts(),
    endedAt: ts(),
    lexIntentDetected: str(),
    lexConfidenceScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVoiceOrchestrationTask = defineObject({
  apiName: "VoiceOrchestrationTask",
  displayName: "Voice Orchestration Task",
  pluralDisplayName: "Voice Orchestration Tasks",
  description: "A dispatched orchestration task that routes a consultation session through the WASMcloud actor pipeline for AI-driven voice processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskType: str(),
    dispatchedAt: ts(),
    completedAt: ts(),
    actorNamespace: str(),
    retryCount: int(),
    isTerminal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFamilyNotification = defineObject({
  apiName: "FamilyNotification",
  displayName: "Family Notification",
  pluralDisplayName: "Family Notifications",
  description: "A notification record dispatched to family members after a consultation session, informing them of outcomes or escalation events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recipientPhoneNumber: str(),
    notificationChannel: str(),
    sentAt: ts(),
    deliveryConfirmed: bool(),
    notificationPriority: str(),
    summaryExcerpt: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhoneGatewayAdapter = defineObject({
  apiName: "PhoneGatewayAdapter",
  displayName: "Phone Gateway Adapter",
  pluralDisplayName: "Phone Gateway Adapters",
  description: "An adapter entity representing the Amazon Connect phone gateway integration point, including Lex AI Lambda handler configuration and Tokyo region deployment state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    connectInstanceId: str(),
    regionCode: str(),
    lambdaFunctionArn: str(),
    isActive: bool(),
    lastDeployedAt: ts(),
    lexBotId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSummaryRecord = defineObject({
  apiName: "SummaryRecord",
  displayName: "Session Summary Record",
  pluralDisplayName: "Session Summary Records",
  description: "An AI-generated summary of a consultation session, produced by the generateSessionSummary action and used for family notifications and audit trails.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    generatedAt: ts(),
    summaryText: str(),
    sentimentScore: dbl(),
    requiresFollowUp: bool(),
    followUpDeadline: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrchestrationPipeline = defineObject({
  apiName: "OrchestrationPipeline",
  displayName: "Orchestration Pipeline",
  pluralDisplayName: "Orchestration Pipelines",
  description: "A WASMcloud-based orchestration pipeline definition that chains voice processing actors for a consultation session end-to-end.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    actorChain: str(),
    isActive: bool(),
    maxConcurrentSessions: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
  manyForeignKeyProperty: "entityId",
});

export const linkSessionHasSummary = defineLink({
  apiName: "sessionHasSummary",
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
  manyForeignKeyProperty: "entityId",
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
      apiName: "sourceSummary",
      displayName: "sourceSummary",
      pluralDisplayName: "sourceSummary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGatewayHandlesSession = defineLink({
  apiName: "gatewayHandlesSession",
  one: {
    object: objPhoneGatewayAdapter,
    metadata: {
      apiName: "handledSessions",
      displayName: "handledSessions",
      pluralDisplayName: "handledSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsultationSession,
    metadata: {
      apiName: "gatewayAdapter",
      displayName: "gatewayAdapter",
      pluralDisplayName: "gatewayAdapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineContainsTask = defineLink({
  apiName: "pipelineContainsTask",
  one: {
    object: objOrchestrationPipeline,
    metadata: {
      apiName: "containedTasks",
      displayName: "containedTasks",
      pluralDisplayName: "containedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceOrchestrationTask,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ohanashiVoiceConsultationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ohanashiVoiceConsultationGovernedRecords",
      displayName: "ohanashiVoiceConsultationGovernedRecords",
      pluralDisplayName: "ohanashiVoiceConsultationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsultationSession,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ohanashiVoiceConsultationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ohanashiVoiceConsultationDomainItems",
      displayName: "ohanashiVoiceConsultationDomainItems",
      pluralDisplayName: "ohanashiVoiceConsultationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsultationSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateConsultationSession = defineCreateObjectAction({
  objectType: objConsultationSession,
  apiName: "create-consultation-session",
  displayName: "Create Consultation Session",
  description: "Creates a new consultation session record when an elderly person initiates a phone call through the Amazon Connect gateway.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    callerPhoneNumber: reqStr(),
    sessionStatus: reqStr(),
    startedAt: reqTs(),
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
  description: "Dispatches a voice orchestration task to the WASMcloud actor pipeline for AI-driven processing of a consultation session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    dispatchedAt: reqTs(),
    completedAt: reqTs(),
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
  description: "Generates an AI summary of a completed consultation session, including sentiment analysis and follow-up determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    generatedAt: reqTs(),
    summaryText: reqStr(),
    sentimentScore: reqDbl(),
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
  description: "Dispatches a notification to a family member regarding a consultation session outcome or escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recipientPhoneNumber: reqStr(),
    notificationChannel: reqStr(),
    sentAt: reqTs(),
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
  description: "Activates a phone gateway adapter for a specific Amazon Connect instance and region, verifying Lambda deployment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    connectInstanceId: reqStr(),
    regionCode: reqStr(),
    lambdaFunctionArn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOrchestrationPipeline = defineCreateObjectAction({
  objectType: objOrchestrationPipeline,
  apiName: "register-orchestration-pipeline",
  displayName: "Register Orchestration Pipeline",
  description: "Registers a new WASMcloud orchestration pipeline definition with actor chain configuration and concurrency limits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    actorChain: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
