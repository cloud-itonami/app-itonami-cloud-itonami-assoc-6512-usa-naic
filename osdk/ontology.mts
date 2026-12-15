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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6512-usa-naic under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Regulatory Rule",
  pluralDisplayName: "Regulatory Rules",
  description: "A model-law or self-regulatory rule published by NAIC, covering non-life/general insurance (ISIC 6512).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    isicCode: str(),
    effectiveDate: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInsuranceBody = defineObject({
  apiName: "InsuranceBody",
  displayName: "Insurance Body",
  pluralDisplayName: "Insurance Bodys",
  description: "An industry self-regulatory organization or insurance association that publishes or enforces rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyName: str(),
    iso3166Code: str(),
    isicCode: str(),
    federationId: str(),
    establishedYear: int(),
    isPublicSector: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAdoption = defineObject({
  apiName: "JurisdictionAdoption",
  displayName: "Jurisdiction Adoption",
  pluralDisplayName: "Jurisdiction Adoptions",
  description: "A record of a specific jurisdiction adopting a regulatory rule published by an insurance body.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    adoptionDate: ts(),
    amendmentCount: int(),
    isMandatory: bool(),
    complianceDeadline: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record tracking changes to rules, adoptions, or governance events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrossCountryComparison = defineObject({
  apiName: "CrossCountryComparison",
  displayName: "Cross-Country Comparison",
  pluralDisplayName: "Cross-Country Comparisons",
  description: "A federation-level comparison record aligning rules across insurance bodies in different countries sharing the same ISIC code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    comparisonKey: str(),
    bodyCount: int(),
    alignmentScore: dbl(),
    lastComputedAt: ts(),
    isFederated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBodyPublishesRule = defineLink({
  apiName: "bodyPublishesRule",
  one: {
    object: objInsuranceBody,
    metadata: {
      apiName: "publishedRules",
      displayName: "publishedRules",
      pluralDisplayName: "publishedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "publishingBody",
      displayName: "publishingBody",
      pluralDisplayName: "publishingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionAdoptsRule = defineLink({
  apiName: "jurisdictionAdoptsRule",
  one: {
    object: objJurisdictionAdoption,
    metadata: {
      apiName: "adoptedRules",
      displayName: "adoptedRules",
      pluralDisplayName: "adoptedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "adoptionRecord",
      displayName: "adoptionRecord",
      pluralDisplayName: "adoptionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerTracksEntity = defineLink({
  apiName: "ledgerTracksEntity",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "trackedRules",
      displayName: "trackedRules",
      pluralDisplayName: "trackedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComparisonCoversBody = defineLink({
  apiName: "comparisonCoversBody",
  one: {
    object: objCrossCountryComparison,
    metadata: {
      apiName: "coveredBodies",
      displayName: "coveredBodies",
      pluralDisplayName: "coveredBodies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInsuranceBody,
    metadata: {
      apiName: "comparisonRecord",
      displayName: "comparisonRecord",
      pluralDisplayName: "comparisonRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBodyGovernsAdoption = defineLink({
  apiName: "bodyGovernsAdoption",
  one: {
    object: objInsuranceBody,
    metadata: {
      apiName: "governedAdoptions",
      displayName: "governedAdoptions",
      pluralDisplayName: "governedAdoptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAdoption,
    metadata: {
      apiName: "governingBody",
      displayName: "governingBody",
      pluralDisplayName: "governingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRegulatoryRule = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "register-regulatory-rule",
  displayName: "Register Regulatory Rule",
  description: "Create a new regulatory rule record in the NAIC model-law catalog with mandatory rule code, category, and effective date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordJurisdictionAdoption = defineCreateObjectAction({
  objectType: objJurisdictionAdoption,
  apiName: "record-jurisdiction-adoption",
  displayName: "Record Jurisdiction Adoption",
  description: "Log a jurisdiction's adoption of a specific regulatory rule, including adoption date and mandatory status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    adoptionDate: reqTs(),
    amendmentCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable, hash-verified audit entry to the ledger tracking changes to rules or adoptions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeCrossCountryAlignment = defineCreateObjectAction({
  objectType: objCrossCountryComparison,
  apiName: "compute-cross-country-alignment",
  displayName: "Compute Cross-Country Alignment",
  description: "Trigger a federation-level alignment computation comparing rule sets across insurance bodies sharing the same ISIC code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    comparisonKey: reqStr(),
    bodyCount: reqInt(),
    alignmentScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRuleStatus = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "update-rule-status",
  displayName: "Update Rule Status",
  description: "Transition a regulatory rule's status between active, superseded, withdrawn, or draft states.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
