// Project metadata and public resource links. Paths are relative to index.html.
window.REHAB_PROJECT = {
  title: 'RehabHand3D: A Benchmark for Near-Field Hand Mesh Reconstruction in Rehabilitation',
  authors: 'Anonymous Authors',
  affiliations: '',
  venue: '',
  paper: '',
  code: '',
  datasets: '',
  abstract: 'Reconstructing 3D hands during rehabilitation is challenging due to complex finger articulations, deformable-object interactions, and severe joint occlusions. However, existing hand reconstruction datasets lack rehabilitation-specific activities paired with accurate 3D mesh annotations. To address this gap, we introduce RehabHand3D, a rehabilitation-oriented dataset comprising approximately 432K synchronized multi-view RGB images paired with accurate MANO mesh annotations, capturing 12 healthy participants performing 13 motions across three functional categories: Strength, ROM & Coordination, and Dexterity. We also establish a subject-disjoint benchmark for evaluating joint, surface, and finger joint-angle reconstruction accuracy across these categories, which present varying levels of reconstruction difficulty. To address complex hand articulations and joint occlusions, we propose LoopHand, a monocular 3D hand reconstruction framework combining latent-space recurrence with geometry-guided residual refinement. Specifically, an interval-conditioned, weight-shared Looped Transformer progressively integrates visual and MANO task representations, while a joint–surface geometry-guided refiner iteratively corrects MANO parameters using decoded hand geometry. LoopHand achieves competitive performance against state-of-the-art methods on DexYCB and HO3Dv3. On RehabHand3D, it achieves better overall performance across evaluation metrics than our HaMeR-based baseline trained on the same four datasets.',
  overview: 'LoopHand reconstructs a 3D hand mesh from a single RGB image. A weight-shared Looped Transformer combines DINOv3 image features with MANO task tokens to predict an initial hand and retain visual features for refinement. At each refinement step, the predicted joints and mesh surface guide where the model looks in those features. It then updates pose, shape, and camera parameters and decodes the mesh again.',
  framework: '',
  groundTruth: ['video/rehabhand3d-ground-truth-web.mp4']
};
