<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ohanashi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ohanashi-v1`
- **Display Name**: Ohanashi Voice Consultation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ohanashiVoiceConsultationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ohanashiVoiceConsultationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ConsultationSession` (PK: `entityId`) — A single voice consultation session initiated by an elderly person via phone, tracked from call inception through AI orchestration to resolution.
- `VoiceOrchestrationTask` (PK: `entityId`) — A dispatched orchestration task that routes a consultation session through the WASMcloud actor pipeline for AI-driven voice processing.
- `FamilyNotification` (PK: `entityId`) — A notification record dispatched to family members after a consultation session, informing them of outcomes or escalation events.
- `PhoneGatewayAdapter` (PK: `entityId`) — An adapter entity representing the Amazon Connect phone gateway integration point, including Lex AI Lambda handler configuration and Tokyo region deployment state.
- `SummaryRecord` (PK: `entityId`) — An AI-generated summary of a consultation session, produced by the generateSessionSummary action and used for family notifications and audit trails.
- `OrchestrationPipeline` (PK: `entityId`) — A WASMcloud-based orchestration pipeline definition that chains voice processing actors for a consultation session end-to-end.
