import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConsultationSession } from './ConsultationSession.js';
import type { FamilyNotification } from './FamilyNotification.js';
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

export namespace SummaryRecord {
  export type PropertyKeys =
    | 'confidenceScore'
    | 'createdAt'
    | 'detectedConcerns'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'sessionId'
    | 'summaryId'
    | 'summaryText'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly notifications: FamilyNotification.ObjectSet;
    readonly session: $SingleLinkAccessor<ConsultationSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedConcerns'
     */
    readonly detectedConcerns: $PropType['string'] | undefined;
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
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SummaryId'
     */
    readonly summaryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SummaryText'
     */
    readonly summaryText: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SummaryRecord, SummaryRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SummaryRecord.Props = keyof SummaryRecord.Props,
  > = $Osdk.Instance<SummaryRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SummaryRecord.Props = keyof SummaryRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SummaryRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SummaryRecord';
  primaryKeyApiName: 'summaryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SummaryRecord.ObjectSet;
    props: SummaryRecord.Props;
    linksType: SummaryRecord.Links;
    strictProps: SummaryRecord.StrictProps;
    requiredProps: 'summaryId';
    apiName: 'SummaryRecord';
    description: 'An AI-generated summary of a consultation session produced by the summary-worker component.';
    displayName: 'Summary Record';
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
      notifications: $ObjectMetadata.Link<FamilyNotification, true>;
      session: $ObjectMetadata.Link<ConsultationSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'summaryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedConcerns'
       */
      detectedConcerns: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SummaryId'
       */
      summaryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SummaryText'
       */
      summaryText: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SummaryRecord';
    status: 'ACTIVE';
    titleProperty: 'summaryId';
    type: 'object';
    visibility: undefined;
  };
}

export const SummaryRecord = {
  type: 'object',
  apiName: 'SummaryRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'summaryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SummaryRecord',
  },
} satisfies SummaryRecord & { internalDoNotUseMetadata: { rid: string } } as SummaryRecord;
