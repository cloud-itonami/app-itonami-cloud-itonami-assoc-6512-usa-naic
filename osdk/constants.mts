export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6512-usa-naic" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-65-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.naicselfregulatoryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6512UsaNa" as const;
export const ONTOLOGY_DISPLAY_NAME = "NAIC Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for modeling the National Association of Insurance Commissioners' model-law and self-regulatory rule catalog, enabling cross-country insurance-body comparison via the compliance-fact federati" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/naic-self-regulatory-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "entityId",
  "InsuranceBody": "entityId",
  "JurisdictionAdoption": "entityId",
  "AuditLedgerEntry": "entityId",
  "CrossCountryComparison": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "record-jurisdiction-adoption": {
    "objectType": "JurisdictionAdoption",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "compute-cross-country-alignment": {
    "objectType": "CrossCountryComparison",
    "primaryKey": "entityId"
  },
  "update-rule-status": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
