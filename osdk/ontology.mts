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
  description: "Common governed interface for cloud-itonami/app-itonami-amime under ADR-2608130100 and ADR-0093.",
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

export const objMeshSite = defineObject({
  apiName: "MeshSite",
  displayName: "Mesh Site",
  pluralDisplayName: "Mesh Sites",
  description: "A physical energy generation or consumption site connected to the amime mesh network. Sites are capacity-bounded nodes that import or export energy over mesh links.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    capacityMw: dbl(),
    currentFlowMw: dbl(),
    importDependenceRatio: dbl(),
    isActive: bool(),
    lastFlowUpdate: ts(),
    linkId: str(),
    simulationId: str(),
    emissionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshLink = defineObject({
  apiName: "MeshLink",
  displayName: "Mesh Link",
  pluralDisplayName: "Mesh Links",
  description: "A directed, capacity-bounded, lossy transmission link between two mesh sites. Links carry energy flow subject to physical transmission loss.",
  primaryKeyPropertyApiName: "linkId",
  titlePropertyApiName: "linkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    linkId: str(),
    linkName: str(),
    capacityMw: dbl(),
    lossRatePercent: dbl(),
    currentFlowMw: dbl(),
    isChokepoint: bool(),
    lastFlowUpdate: ts(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowSimulation = defineObject({
  apiName: "FlowSimulation",
  displayName: "Flow Simulation",
  pluralDisplayName: "Flow Simulations",
  description: "A simulation run that models energy flow across the mesh network under a given scenario. Sim-only; never dispatches to hikari.",
  primaryKeyPropertyApiName: "simulationId",
  titlePropertyApiName: "simulationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    simulationId: str(),
    scenarioName: str(),
    totalFlowMw: dbl(),
    totalLossMw: dbl(),
    curtailmentMw: dbl(),
    isN1Compliant: bool(),
    runTimestamp: ts(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContingencyReport = defineObject({
  apiName: "ContingencyReport",
  displayName: "Contingency Report",
  pluralDisplayName: "Contingency Reports",
  description: "An N-1 contingency analysis report identifying critical chokepoints and resilience gaps in the mesh network.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportTitle: str(),
    criticalLinkCount: int(),
    resilienceScore: dbl(),
    mostVulnerableSiteId: str(),
    generatedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergyEmission = defineObject({
  apiName: "EnergyEmission",
  displayName: "Energy Emission",
  pluralDisplayName: "Energy Emissions",
  description: "A committed emission record that exports mesh flow data to the kaname 要 energy domain mirror (out/energy-sos.kotoba.edn).",
  primaryKeyPropertyApiName: "emissionId",
  titlePropertyApiName: "emissionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    emissionId: str(),
    emissionPath: str(),
    siteCount: int(),
    linkCount: int(),
    isCommitted: bool(),
    emittedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "A social media publication record generated from mesh flow analysis, used for public communication of energy network status.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publicationText: str(),
    platform: str(),
    isPublished: bool(),
    publishedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasLink = defineLink({
  apiName: "siteHasLink",
  one: {
    object: objMeshSite,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshLink,
    metadata: {
      apiName: "connectedLinks",
      displayName: "connectedLinks",
      pluralDisplayName: "connectedLinks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkLinkConnectsSites = defineLink({
  apiName: "linkConnectsSites",
  one: {
    object: objMeshLink,
    metadata: {
      apiName: "sourceSite",
      displayName: "sourceSite",
      pluralDisplayName: "sourceSite",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshSite,
    metadata: {
      apiName: "targetSites",
      displayName: "targetSites",
      pluralDisplayName: "targetSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "linkId",
});

export const linkSimulationCoversMesh = defineLink({
  apiName: "simulationCoversMesh",
  one: {
    object: objFlowSimulation,
    metadata: {
      apiName: "simulation",
      displayName: "simulation",
      pluralDisplayName: "simulation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshSite,
    metadata: {
      apiName: "simulatedSites",
      displayName: "simulatedSites",
      pluralDisplayName: "simulatedSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "simulationId",
});

export const linkReportAnalyzesSimulation = defineLink({
  apiName: "reportAnalyzesSimulation",
  one: {
    object: objContingencyReport,
    metadata: {
      apiName: "report",
      displayName: "report",
      pluralDisplayName: "report",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowSimulation,
    metadata: {
      apiName: "analyzedSimulations",
      displayName: "analyzedSimulations",
      pluralDisplayName: "analyzedSimulations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkEmissionExportsMesh = defineLink({
  apiName: "emissionExportsMesh",
  one: {
    object: objEnergyEmission,
    metadata: {
      apiName: "emission",
      displayName: "emission",
      pluralDisplayName: "emission",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshSite,
    metadata: {
      apiName: "emittedSites",
      displayName: "emittedSites",
      pluralDisplayName: "emittedSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "emissionId",
});

export const actionRunMeshFlowSimulation = defineCreateObjectAction({
  objectType: objFlowSimulation,
  apiName: "run-mesh-flow-simulation",
  displayName: "Run Mesh Flow Simulation",
  description: "Execute a flow simulation across the mesh network, computing total flow, losses, curtailment, and N-1 compliance for the given scenario.",
  status: "active",
  parameterConfiguration: {
    simulationId: reqStr(),
    scenarioName: reqStr(),
    totalFlowMw: reqDbl(),
    totalLossMw: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateContingencyReport = defineCreateObjectAction({
  objectType: objContingencyReport,
  apiName: "generate-contingency-report",
  displayName: "Generate Contingency Report",
  description: "Produce an N-1 contingency analysis report identifying critical chokepoints and resilience gaps across the mesh network.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    criticalLinkCount: reqInt(),
    resilienceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitEnergySosMirror = defineCreateObjectAction({
  objectType: objEnergyEmission,
  apiName: "emit-energy-sos-mirror",
  displayName: "Emit Energy SOS Mirror",
  description: "Regenerate the committed kaname 要 energy domain mirror (out/energy-sos.kotoba.edn) from current mesh state.",
  status: "active",
  parameterConfiguration: {
    emissionId: reqStr(),
    emissionPath: reqStr(),
    siteCount: reqInt(),
    linkCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialUpdate = defineCreateObjectAction({
  objectType: objSocialPublication,
  apiName: "publish-social-update",
  displayName: "Publish Social Update",
  description: "Generate and publish a social media update summarizing current mesh flow status and resilience metrics.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publicationText: reqStr(),
    platform: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSiteFlow = defineCreateObjectAction({
  objectType: objMeshSite,
  apiName: "update-site-flow",
  displayName: "Update Site Flow",
  description: "Update the current energy flow measurement and import-dependence ratio for a mesh site.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    capacityMw: reqDbl(),
    currentFlowMw: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
