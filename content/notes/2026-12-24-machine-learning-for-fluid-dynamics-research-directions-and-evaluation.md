---
title: "Machine Learning for Fluid Dynamics: Research Directions"
date: 2026-12-24
course: Research
summary: Reading notes grouping machine learning applications in fluid mechanics by engineering task, input/output structure and evaluation criteria.
homeSummary: Reading notes on machine learning directions and evaluation criteria in fluid mechanics.
tags: Computational fluid dynamics, Machine learning, Aerodynamics
---

After reading three review papers on machine learning for fluid mechanics [1–3], I organised the main research directions by the engineering problem they address, what data they take as input and how they are usually evaluated.

## Research directions

| Direction | Engineering problem | Input | Output | Representative methods | Primary evaluation |
|---|---|---|---|---|---|
| Flow feature extraction and reconstruction | Identify coherent structures or recover fields from limited observations | Flow snapshots, sparse sensor measurements | Flow features, compact representations or reconstructed fields | POD, autoencoders, sparse sensing, super-resolution | Reconstruction error; preservation of physically important structures |
| Flow prediction and reduced-order modelling | Predict flow fields or their temporal evolution at lower cost | Initial flow state, past observations, operating conditions | Future flow states or reduced-order dynamics | DMD, Koopman methods, SINDy, neural networks | Field error, long-term stability, generalisation, speed |
| CFD enhancement and turbulence closure | Improve model accuracy or computational efficiency | Local flow variables, gradients, coarse CFD or reference data | Closure terms, corrections or improved solver components | Data-driven RANS closures, hybrid physics–ML models | Agreement with reference data, physical consistency and robustness |
| Aerodynamic surrogate modelling | Predict aerodynamic responses across geometries and operating conditions | Geometry parameters, angle of attack, Reynolds number, boundary conditions | Aerodynamic coefficients or flow fields | Gaussian process regression, MLPs, neural operators | Errors in aerodynamic coefficients or fields, extrapolation, evaluation cost |
| Aerodynamic optimisation | Improve design performance under engineering constraints | Design variables, objectives and constraints | Candidate or optimised geometries and predicted performance | Bayesian optimisation, surrogate-assisted optimisation | Improvement in objective, constraint satisfaction and independent CFD validation |
| Flow control | Regulate unsteady flow or improve flow performance | Sensor observations, flow states and control history | Control commands or policies | Learning-based control, reinforcement learning, model-based control | Control performance, stability, actuation cost and constraint satisfaction |

The grouping above is arranged by engineering task, so several cross-cutting tools—such as physics-informed loss functions and uncertainty quantification—appear across more than one category.

## How ML fits into CFD workflows

Conventional CFD discretises and solves the governing equations directly for a given geometry and set of boundary conditions. Most practical ML approaches in fluid dynamics do not replace the solver outright; instead, they sit alongside it—accelerating repeated parametric evaluations, correcting coarse or RANS-level closures, or reconstructing fields from sparse measurements.

Two points stand out from the recent critical review by Taira et al. [3]: first, model performance depends heavily on how well the underlying CFD training data are verified; second, reporting field-averaged error alone is rarely sufficient without checking physical consistency (such as conservation and force coefficients) and generalisation to unseen geometries or Reynolds numbers. For my own next steps, building a verified, automated OpenFOAM pipeline for aerodynamic cases is a prerequisite before testing surrogate models or neural operators.

## Reading context

[1] S. L. Brunton, B. R. Noack, and P. Koumoutsakos, 
“Machine learning for fluid mechanics,” 
*Annual Review of Fluid Mechanics*, vol. 52, 
pp. 477–508, 2020. 
[DOI](https://doi.org/10.1146/annurev-fluid-010719-060214)

[2] R. Vinuesa and S. L. Brunton, 
“Enhancing computational fluid dynamics with machine learning,” 
*Nature Computational Science*, vol. 2, 
pp. 358–366, 2022. 
[DOI](https://doi.org/10.1038/s43588-022-00264-7)

[3] K. Taira, G. Rigas, and K. Fukami, 
“Machine learning in fluid dynamics: A critical assessment,” 
*Physical Review Fluids*, vol. 10, 
Art. no. 090701, 2025. 
[DOI](https://doi.org/10.1103/8t52-mtb9)
