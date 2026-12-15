export const REPO_FULL_NAME = "cloud-itonami/app-itonami-amime" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-amime-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.amimemeshflownetwork" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAmime" as const;
export const ONTOLOGY_DISPLAY_NAME = "Amime Mesh Flow Network" as const;
export const ONTOLOGY_SUMMARY = "Multi-site energy-flow mesh ontology modelling capacity-bounded, lossy inter-site transmission links, N-1 contingency chokepoints, and per-site import-dependence for the Energy Order system-of-systems" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/amime-mesh-flow-network-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MeshSite": "siteId",
  "MeshLink": "linkId",
  "FlowSimulation": "simulationId",
  "ContingencyReport": "reportId",
  "EnergyEmission": "emissionId",
  "SocialPublication": "publicationId"
} as const;
export const ACTION_BINDINGS = {
  "run-mesh-flow-simulation": {
    "objectType": "FlowSimulation",
    "primaryKey": "simulationId"
  },
  "generate-contingency-report": {
    "objectType": "ContingencyReport",
    "primaryKey": "reportId"
  },
  "emit-energy-sos-mirror": {
    "objectType": "EnergyEmission",
    "primaryKey": "emissionId"
  },
  "publish-social-update": {
    "objectType": "SocialPublication",
    "primaryKey": "publicationId"
  },
  "update-site-flow": {
    "objectType": "MeshSite",
    "primaryKey": "siteId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
