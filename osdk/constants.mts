export const REPO_FULL_NAME = "cloud-itonami/app-itonami-amime" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-amime-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.amimemeshflownetwork" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAmime" as const;
export const ONTOLOGY_DISPLAY_NAME = "Amime Mesh Flow Network" as const;
export const ONTOLOGY_SUMMARY = "Multi-site energy MESH flow-network ontology modelling capacity-bounded, lossy inter-site energy transport, N-1 contingency resilience, and per-site import-dependence for the Energy Order suite." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "amimeMeshFlowNetworkToRepositoryAnchor",
    "fromObject": "MeshSite",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "amimeMeshFlowNetworkToCanonicalParent",
    "fromObject": "MeshSite",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "update-site-flow": {
    "objectType": "MeshSite",
    "primaryKey": "siteId"
  },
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
