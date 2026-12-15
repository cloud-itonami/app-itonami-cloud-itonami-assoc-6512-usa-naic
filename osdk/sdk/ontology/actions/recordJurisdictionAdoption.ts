import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordJurisdictionAdoption {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adoptionDate: {
      displayName: 'AdoptionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    amendmentCount: {
      displayName: 'AmendmentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    complianceDeadline: {
      displayName: 'ComplianceDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Log a jurisdiction's adoption of a specific regulatory rule, including adoption date and mandatory status.
   */
  export interface Params {
    readonly adoptionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly amendmentCount: ActionParam.PrimitiveType<'integer'>;

    readonly complianceDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a jurisdiction's adoption of a specific regulatory rule, including adoption date and mandatory status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordJurisdictionAdoption.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordJurisdictionAdoption.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a jurisdiction's adoption of a specific regulatory rule, including adoption date and mandatory status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} adoptionDate
 * @param {ActionParam.PrimitiveType<"integer">} amendmentCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [complianceDeadline]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordJurisdictionAdoption extends ActionDefinition<recordJurisdictionAdoption.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordJurisdictionAdoption';
    description: "Log a jurisdiction's adoption of a specific regulatory rule, including adoption date and mandatory status.";
    displayName: 'Record Jurisdiction Adoption';
    modifiedEntities: {
      JurisdictionAdoption: {
        created: true;
        modified: false;
      };
    };
    parameters: recordJurisdictionAdoption.ParamsDefinition;
    rid: 'ri.action.record-jurisdiction-adoption';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-jurisdiction-adoption';

    signatures: recordJurisdictionAdoption.Signatures;
  };
  apiName: 'recordJurisdictionAdoption';
  type: 'action';
  unsanitizedApiName: 'record-jurisdiction-adoption';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordJurisdictionAdoption: recordJurisdictionAdoption = {
  apiName: 'recordJurisdictionAdoption',
  type: 'action',
  unsanitizedApiName: 'record-jurisdiction-adoption',
  osdkMetadata: $osdkMetadata,
};
