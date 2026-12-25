---
title: "Machine Learning for Fluid Dynamics: Research Directions"
date: 2026-12-24
course: Research
summary: Reading notes summarising AI–CFD research directions and comparing conventional and AI-assisted workflows for future reference and reflection.
homeSummary: Reviewed the literature and summarised AI–CFD research directions and modelling workflows.
tags: Computational fluid dynamics, Machine learning, Aerodynamics
---

Following an initial reading of the literature on machine learning for fluid mechanics, I summarised several research directions for future reference and reflection. The aim was to develop a preliminary understanding of how machine learning can complement conventional CFD.

## Research directions

| Direction | Engineering problem | Input | Output | Representative methods | Primary evaluation |
|---|---|---|---|---|---|
| Flow feature extraction and reconstruction | Identify coherent structures or recover fields from limited observations | Flow snapshots, sparse sensor measurements | Flow features, compact representations or reconstructed fields | POD, autoencoders, sparse sensing, super-resolution | Reconstruction error; preservation of physically important structures |
| Flow prediction and reduced-order modelling | Predict flow fields or their temporal evolution at lower cost | Initial flow state, past observations, operating conditions | Future flow states or reduced-order dynamics | DMD, Koopman methods, SINDy, neural networks | Field error, long-term stability, generalisation, speed |
| CFD enhancement and turbulence closure | Improve model accuracy or computational efficiency | Local flow variables, gradients, coarse CFD or reference data | Closure terms, corrections or improved solver components | Data-driven RANS closures, hybrid physics–ML models | Agreement with reference data, physical consistency and robustness |
| Aerodynamic surrogate modelling | Predict aerodynamic responses across geometries and operating conditions | Geometry parameters, angle of attack, Reynolds number, boundary conditions | Aerodynamic coefficients or flow fields | Gaussian process regression, MLPs, neural operators | Errors in aerodynamic coefficients or fields, extrapolation, evaluation cost |
| Aerodynamic optimisation | Improve design performance under engineering constraints | Design variables, objectives and constraints | Candidate or optimised geometries and predicted performance | Bayesian optimisation, surrogate-assisted optimisation | Improvement in objective, constraint satisfaction and independent CFD validation |
| Flow control | Regulate unsteady flow or improve flow performance | Sensor observations, flow states and control history | Control commands or policies | Learning-based control, reinforcement learning, model-based control | Control performance, stability, actuation cost and constraint satisfaction |

This classification is an engineering-oriented synthesis rather than a taxonomy taken verbatim from a single paper. Physics-informed learning and uncertainty quantification can support multiple directions.

## Conventional and AI-assisted workflows

Conventional CFD solves the governing equations numerically for specified geometries and boundary conditions. AI-assisted approaches introduce learned models that use simulation or experimental data to improve prediction, accelerate calculations or support design and control.

The literature helped clarify how these approaches can be combined in different workflows, rather than treating machine learning as a universal replacement for CFD. These notes serve as a personal reference for identifying suitable research problems and methods in future studies.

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
