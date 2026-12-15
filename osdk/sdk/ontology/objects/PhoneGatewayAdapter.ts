import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConsultationSession } from './ConsultationSession.js';
import type { VoiceOrchestrationTask } from './VoiceOrchestrationTask.js';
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

export namespace PhoneGatewayAdapter {
  export type PropertyKeys =
    | 'adapterId'
    | 'connectContactFlowId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastHealthCheckAt'
    | 'region'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly processedTasks: VoiceOrchestrationTask.ObjectSet;
    readonly routedSessions: ConsultationSession.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdapterId'
     */
    readonly adapterId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConnectContactFlowId'
     */
    readonly connectContactFlowId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHealthCheckAt'
     */
    readonly lastHealthCheckAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Region'
     */
    readonly region: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PhoneGatewayAdapter, PhoneGatewayAdapter.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhoneGatewayAdapter.Props = keyof PhoneGatewayAdapter.Props,
  > = $Osdk.Instance<PhoneGatewayAdapter, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhoneGatewayAdapter.Props = keyof PhoneGatewayAdapter.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PhoneGatewayAdapter extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PhoneGatewayAdapter';
  primaryKeyApiName: 'adapterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PhoneGatewayAdapter.ObjectSet;
    props: PhoneGatewayAdapter.Props;
    linksType: PhoneGatewayAdapter.Links;
    strictProps: PhoneGatewayAdapter.StrictProps;
    requiredProps: 'adapterId';
    apiName: 'PhoneGatewayAdapter';
    description: 'An adapter instance bridging Amazon Connect telephony with the internal voice-orchestrator pipeline.';
    displayName: 'Phone Gateway Adapter';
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
      processedTasks: $ObjectMetadata.Link<VoiceOrchestrationTask, true>;
      routedSessions: $ObjectMetadata.Link<ConsultationSession, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'adapterId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdapterId'
       */
      adapterId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConnectContactFlowId'
       */
      connectContactFlowId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHealthCheckAt'
       */
      lastHealthCheckAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Region'
       */
      region: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PhoneGatewayAdapter';
    status: 'ACTIVE';
    titleProperty: 'adapterId';
    type: 'object';
    visibility: undefined;
  };
}

export const PhoneGatewayAdapter = {
  type: 'object',
  apiName: 'PhoneGatewayAdapter',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'adapterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PhoneGatewayAdapter',
  },
} satisfies PhoneGatewayAdapter & { internalDoNotUseMetadata: { rid: string } } as PhoneGatewayAdapter;
