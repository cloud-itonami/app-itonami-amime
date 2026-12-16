<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-amime — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-amime-v1`
- **Display Name**: Amime Mesh Flow Network
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `amimeMeshFlowNetworkToRepositoryAnchor` -> `gov.RepositoryAnchor`, `amimeMeshFlowNetworkToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MeshSite` (PK: `siteId`) — A physical energy site within the amime mesh network, representing a node in the multi-site flow topology.
- `MeshLink` (PK: `linkId`) — A capacity-bounded, lossy energy transport link connecting two mesh sites.
- `FlowSimulation` (PK: `simulationId`) — A simulation run modelling aggregate energy flow across the mesh network under specified conditions.
- `ContingencyReport` (PK: `reportId`) — An N-1 contingency analysis report identifying critical chokepoints and resilience metrics.
- `EnergyEmission` (PK: `emissionId`) — An energy emission record emitted to the kaname 要 energy domain mirror for cross-domain aggregation.
- `SocialPublication` (PK: `publicationId`) — A social update publication derived from mesh flow analysis, used for stakeholder communication.
