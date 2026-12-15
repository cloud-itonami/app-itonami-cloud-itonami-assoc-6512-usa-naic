import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeCrossCountryAlignment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alignmentScore: {
      displayName: 'AlignmentScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bodyCount: {
      displayName: 'BodyCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    comparisonKey: {
      displayName: 'ComparisonKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFederated: {
      displayName: 'IsFederated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastComputedAt: {
      displayName: 'LastComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger a federation-level alignment computation comparing rule sets across insurance bodies sharing the same ISIC code.
   */
  export interface Params {
    readonly alignmentScore: ActionParam.PrimitiveType<'double'>;

    readonly bodyCount: ActionParam.PrimitiveType<'integer'>;

    readonly comparisonKey: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFederated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastComputedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a federation-level alignment computation comparing rule sets across insurance bodies sharing the same ISIC code.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeCrossCountryAlignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeCrossCountryAlignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a federation-level alignment computation comparing rule sets across insurance bodies sharing the same ISIC code.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} alignmentScore
 * @param {ActionParam.PrimitiveType<"integer">} bodyCount
 * @param {ActionParam.PrimitiveType<"string">} comparisonKey
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFederated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastComputedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeCrossCountryAlignment extends ActionDefinition<computeCrossCountryAlignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeCrossCountryAlignment';
    description: 'Trigger a federation-level alignment computation comparing rule sets across insurance bodies sharing the same ISIC code.';
    displayName: 'Compute Cross-Country Alignment';
    modifiedEntities: {
      CrossCountryComparison: {
        created: true;
        modified: false;
      };
    };
    parameters: computeCrossCountryAlignment.ParamsDefinition;
    rid: 'ri.action.compute-cross-country-alignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-cross-country-alignment';

    signatures: computeCrossCountryAlignment.Signatures;
  };
  apiName: 'computeCrossCountryAlignment';
  type: 'action';
  unsanitizedApiName: 'compute-cross-country-alignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeCrossCountryAlignment: computeCrossCountryAlignment = {
  apiName: 'computeCrossCountryAlignment',
  type: 'action',
  unsanitizedApiName: 'compute-cross-country-alignment',
  osdkMetadata: $osdkMetadata,
};
