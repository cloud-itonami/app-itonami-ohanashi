export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ohanashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ohanashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ohanashivoiceconsultation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOhanashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ohanashi Voice Consultation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for phone-only AI consultation services for elderly people, covering consultation sessions, voice orchestration, family notifications, phone gateway adapters, and session summaries within the" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ohanashiVoiceConsultationToRepositoryAnchor",
    "fromObject": "ConsultationSession",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ohanashiVoiceConsultationToCanonicalParent",
    "fromObject": "ConsultationSession",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/ohanashi-voice-consultation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConsultationSession": "entityId",
  "VoiceOrchestrationTask": "entityId",
  "FamilyNotification": "entityId",
  "PhoneGatewayAdapter": "entityId",
  "SummaryRecord": "entityId",
  "OrchestrationPipeline": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-consultation-session": {
    "objectType": "ConsultationSession",
    "primaryKey": "entityId"
  },
  "dispatch-orchestration-task": {
    "objectType": "VoiceOrchestrationTask",
    "primaryKey": "entityId"
  },
  "generate-session-summary": {
    "objectType": "SummaryRecord",
    "primaryKey": "entityId"
  },
  "send-family-notification": {
    "objectType": "FamilyNotification",
    "primaryKey": "entityId"
  },
  "activate-phone-gateway-adapter": {
    "objectType": "PhoneGatewayAdapter",
    "primaryKey": "entityId"
  },
  "register-orchestration-pipeline": {
    "objectType": "OrchestrationPipeline",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
