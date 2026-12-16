import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMeshSite = defineObject({
  apiName: "MeshSite",
  displayName: "Mesh Site",
  pluralDisplayName: "Mesh Sites",
  description: "A physical energy site within the amime mesh network, representing a node in the multi-site flow topology.",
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
    lastUpdated: ts(),
    linkId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshLink = defineObject({
  apiName: "MeshLink",
  displayName: "Mesh Link",
  pluralDisplayName: "Mesh Links",
  description: "A capacity-bounded, lossy energy transport link connecting two mesh sites.",
  primaryKeyPropertyApiName: "linkId",
  titlePropertyApiName: "linkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    linkId: str(),
    sourceSiteId: str(),
    targetSiteId: str(),
    capacityMw: dbl(),
    lossRatePercent: dbl(),
    currentFlowMw: dbl(),
    isChokepoint: bool(),
    siteId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowSimulation = defineObject({
  apiName: "FlowSimulation",
  displayName: "Flow Simulation",
  pluralDisplayName: "Flow Simulations",
  description: "A simulation run modelling aggregate energy flow across the mesh network under specified conditions.",
  primaryKeyPropertyApiName: "simulationId",
  titlePropertyApiName: "simulationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    simulationId: str(),
    simulationName: str(),
    totalFlowMw: dbl(),
    totalLossMw: dbl(),
    curtailmentMw: dbl(),
    isN1Contingency: bool(),
    simulatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContingencyReport = defineObject({
  apiName: "ContingencyReport",
  displayName: "Contingency Report",
  pluralDisplayName: "Contingency Reports",
  description: "An N-1 contingency analysis report identifying critical chokepoints and resilience metrics.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportTitle: str(),
    criticalChokepoints: int(),
    resilienceScore: dbl(),
    affectedSites: int(),
    generatedAt: ts(),
    isPublished: bool(),
    simulationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergyEmission = defineObject({
  apiName: "EnergyEmission",
  displayName: "Energy Emission",
  pluralDisplayName: "Energy Emissions",
  description: "An energy emission record emitted to the kaname 要 energy domain mirror for cross-domain aggregation.",
  primaryKeyPropertyApiName: "emissionId",
  titlePropertyApiName: "emissionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    emissionId: str(),
    sourceSiteId: str(),
    emittedMw: dbl(),
    emittedAt: ts(),
    isMirrored: bool(),
    siteId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "A social update publication derived from mesh flow analysis, used for stakeholder communication.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publicationTitle: str(),
    summaryText: str(),
    relatedSimulationId: str(),
    publishedAt: ts(),
    isApproved: bool(),
    simulationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkLinkConnectsSite = defineLink({
  apiName: "linkConnectsSite",
  one: {
    object: objMeshLink,
    metadata: {
      apiName: "targetSite",
      displayName: "targetSite",
      pluralDisplayName: "targetSite",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshSite,
    metadata: {
      apiName: "sourceSites",
      displayName: "sourceSites",
      pluralDisplayName: "sourceSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "linkId",
});

export const linkSimulationProducesReport = defineLink({
  apiName: "simulationProducesReport",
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
    object: objContingencyReport,
    metadata: {
      apiName: "generatedReports",
      displayName: "generatedReports",
      pluralDisplayName: "generatedReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "simulationId",
});

export const linkSiteEmitsEnergy = defineLink({
  apiName: "siteEmitsEnergy",
  one: {
    object: objMeshSite,
    metadata: {
      apiName: "siteViaSiteEmitsEnergy",
      displayName: "siteViaSiteEmitsEnergy",
      pluralDisplayName: "siteViaSiteEmitsEnergy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergyEmission,
    metadata: {
      apiName: "emissions",
      displayName: "emissions",
      pluralDisplayName: "emissions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSimulationInformsPublication = defineLink({
  apiName: "simulationInformsPublication",
  one: {
    object: objFlowSimulation,
    metadata: {
      apiName: "simulationViaSimulationInformsPublication",
      displayName: "simulationViaSimulationInformsPublication",
      pluralDisplayName: "simulationViaSimulationInformsPublication",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPublication,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "simulationId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "amimeMeshFlowNetworkToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "amimeMeshFlowNetworkGovernedRecords",
      displayName: "amimeMeshFlowNetworkGovernedRecords",
      pluralDisplayName: "amimeMeshFlowNetworkGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshSite,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "amimeMeshFlowNetworkToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "amimeMeshFlowNetworkDomainItems",
      displayName: "amimeMeshFlowNetworkDomainItems",
      pluralDisplayName: "amimeMeshFlowNetworkDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshSite,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionUpdateSiteFlow = defineCreateObjectAction({
  objectType: objMeshSite,
  apiName: "update-site-flow",
  displayName: "Update Site Flow",
  description: "Updates the current energy flow and import-dependence ratio for a mesh site based on latest flow measurements.",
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

export const actionRunMeshFlowSimulation = defineCreateObjectAction({
  objectType: objFlowSimulation,
  apiName: "run-mesh-flow-simulation",
  displayName: "Run Mesh Flow Simulation",
  description: "Initiates a new flow simulation across the mesh network, modelling aggregate energy transport under specified conditions.",
  status: "active",
  parameterConfiguration: {
    simulationId: reqStr(),
    simulationName: reqStr(),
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
  description: "Generates an N-1 contingency report identifying critical chokepoints and computing resilience metrics for the mesh network.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    criticalChokepoints: reqInt(),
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
  description: "Emits an energy emission record to the kaname 要 energy domain mirror for cross-domain aggregation and validation.",
  status: "active",
  parameterConfiguration: {
    emissionId: reqStr(),
    sourceSiteId: reqStr(),
    emittedMw: reqDbl(),
    emittedAt: reqTs(),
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
  description: "Publishes a social update derived from mesh flow analysis results for stakeholder communication.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publicationTitle: reqStr(),
    summaryText: reqStr(),
    relatedSimulationId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
