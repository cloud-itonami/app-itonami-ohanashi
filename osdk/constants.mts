export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ohanashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ohanashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ohanashivoiceconsultation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOhanashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ohanashi Voice Consultation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for phone-only AI consultation services designed for elderly people, covering call sessions, voice orchestration, and family notification workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ohanashi-voice-consultation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConsultationSession": "sessionId",
  "VoiceOrchestrationTask": "taskId",
  "FamilyNotification": "notificationId",
  "PhoneGatewayAdapter": "adapterId",
  "SummaryRecord": "summaryId"
} as const;
export const ACTION_BINDINGS = {
  "create-consultation-session": {
    "objectType": "ConsultationSession",
    "primaryKey": "sessionId"
  },
  "dispatch-orchestration-task": {
    "objectType": "VoiceOrchestrationTask",
    "primaryKey": "taskId"
  },
  "generate-session-summary": {
    "objectType": "SummaryRecord",
    "primaryKey": "summaryId"
  },
  "send-family-notification": {
    "objectType": "FamilyNotification",
    "primaryKey": "notificationId"
  },
  "activate-phone-gateway-adapter": {
    "objectType": "PhoneGatewayAdapter",
    "primaryKey": "adapterId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
