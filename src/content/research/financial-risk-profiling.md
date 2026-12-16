---
title: "Think Before You Risk: Explainable and Capacity-Constrained Financial Risk Profiling"
shortTitle: Financial risk profiling
status: under-review
venue: International Conference on Computational Intelligence in Data Science 2027
year: 2026
authors: [TODO]
summary: An India-focused framework that recommends the lower of a person’s risk tolerance and their financial capacity, judged by emergency savings, EMI burden, income stability and insurance. Every recommendation can be inspected through SHAP explanations and rule replay.
contribution: The paper comes out of my final-year project, a personal finance planning app for India. I built its risk profile workflow and made the survey behind it, informed by conversations with financial advisors.
links: []
project: finance-app
gallery:
  - src: ../../assets/research/financial-risk-profiling/app-model-explanation.png
    alt: "The app's model explanation screen: a Tier 2 (Conservative) prediction at 72% confidence from 4 of 7 questions, with a prompt to answer the remaining 3 and a list of the answers that moved the prediction."
    caption: "The “why this tier” screen. With only the 4 quick-mode answers, the Random Forest predicts the tier and shows which answers moved it."
    size: narrow
  - src: ../../assets/research/financial-risk-profiling/app-target-mix.png
    alt: "The app's target mix screen for tier 3 of 5: a donut chart of a ₹7,65,000 portfolio split into cash 8%, debt 45%, equity 31%, real assets 12% and alternatives 4%, with a note that equity is capped at 31% by the user's finances."
    caption: "The recommended mix. The user leans towards more equity, but their finances support at most 31%, so that is what the app shows, along with what would raise the limit."
    size: narrow
  - src: ../../assets/research/financial-risk-profiling/architecture.png
    alt: "Architecture diagram. Offline: 434 questionnaire responses are scored, labelled with a rule-based tier, split 80/20, and used to train and compare Random Forest, Gradient Boosting and a neural net. Online: with 4 answers a Random Forest predicts the tier with SHAP; with 7, rule-based scoring gives it; the final tier is the lower of the stated tier and risk capacity, saved with its reasons."
    caption: "How the risk profiling module works: offline training, and the online path from answers to a final tier capped by risk capacity."
  - src: ../../assets/research/financial-risk-profiling/model-selection.png
    alt: "Table: Random Forest 79.3% (7 items) and 78.2% (4 items, best), exact TreeSHAP, deployed. Gradient Boosting 85.1% and 74.7%, MLP 94.3% and 75.9%, both research candidates without exact per-prediction SHAP."
    caption: "Why the Random Forest is in production: best 4-item accuracy and exact per-prediction explanations."
  - src: ../../assets/research/financial-risk-profiling/test-performance-table.png
    alt: "Held-out test performance table (347 training, 87 test rows) for Random Forest, Gradient Boosting and MLP at 7 and 4 items: accuracy, balanced accuracy, macro and weighted F1, Cohen's kappa, within one tier (100% for all) and macro ROC-AUC."
    caption: "Held-out test results. Random Forest was chosen over the higher-scoring seven-item MLP because in full mode the tier comes from a deterministic formula, so the MLP’s accuracy would not change any user’s tier, while it would cost exact explanations. With 87 test rows, differences of a few points are within noise."
  - src: ../../assets/research/financial-risk-profiling/tier-distribution.png
    alt: "Bar chart of 434 respondents by risk tier, split into train and test: T1 49, T2 132, T3 135, T4 93, T5 25."
    caption: "How the 434 respondents spread across the five risk tiers, with a stratified 80/20 train/test split."
  - src: ../../assets/research/financial-risk-profiling/cm-all-models.png
    alt: "Six row-normalised confusion matrices for Random Forest, Gradient Boosting and MLP at 7 and 4 items; the production Random Forest is outlined."
    caption: "Confusion matrices for every model. Errors are almost always one tier away."
  - src: ../../assets/research/financial-risk-profiling/shap-example.png
    alt: "SHAP bar chart for one prediction of tier 3 at 57% confidence: windfall allocation +0.151, investment horizon +0.131, drawdown reaction +0.064, friend description +0.045, goal +0.029, experience −0.031, sure-gain trade-off −0.021."
    caption: "An example explanation from the production model: which answers pushed this person towards tier 3, and which pushed away."
  - src: ../../assets/research/financial-risk-profiling/permutation-importance.png
    alt: "Permutation feature importance for all three models: windfall allocation and sure-gain trade-off cause the largest accuracy drops when shuffled."
    caption: "Which questions matter most: shuffling the windfall and sure-gain answers hurts accuracy the most."
  - src: ../../assets/research/financial-risk-profiling/learning-curves.png
    alt: "Learning curves from 5-fold stratified cross-validation for 7 and 4 items, accuracy against training examples from about 50 to 350, with ±1 SD bands."
    caption: "Learning curves: accuracy still rising with more training data, especially for the full questionnaire."
  - src: ../../assets/research/financial-risk-profiling/accuracy-comparison.png
    alt: "Bar chart of held-out accuracy: 7 items RF 79.3%, GB 85.1%, MLP 94.3%; 4 items RF 78.2%, GB 74.7%, MLP 75.9%."
    caption: "Held-out accuracy, production vs research models."
    more: true
  - src: ../../assets/research/financial-risk-profiling/evaluation-metrics.png
    alt: "Grouped bars of accuracy, balanced accuracy, macro and weighted F1, Cohen's kappa and macro ROC-AUC for each model, 7 and 4 items."
    caption: "Evaluation metrics on the held-out test set."
    more: true
  - src: ../../assets/research/financial-risk-profiling/per-tier-f1.png
    alt: "Per-tier F1 scores for each model at 7 and 4 items."
    caption: "Per-tier F1 score."
    more: true
  - src: ../../assets/research/financial-risk-profiling/cm-rf-full.png
    alt: "Confusion matrix, Random Forest, 7 items, 79.3% accuracy, counts and recall."
    caption: "Confusion matrix: Random Forest, 7 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/cm-rf-reduced.png
    alt: "Confusion matrix, Random Forest, 4 items, 78.2% accuracy, counts and recall."
    caption: "Confusion matrix: Random Forest, 4 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/cm-gb-full.png
    alt: "Confusion matrix, Gradient Boosting, 7 items, 85.1% accuracy, counts and recall."
    caption: "Confusion matrix: Gradient Boosting, 7 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/cm-gb-reduced.png
    alt: "Confusion matrix, Gradient Boosting, 4 items, 74.7% accuracy, counts and recall."
    caption: "Confusion matrix: Gradient Boosting, 4 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/cm-mlp-full.png
    alt: "Confusion matrix, MLP, 7 items, 94.3% accuracy, counts and recall."
    caption: "Confusion matrix: MLP, 7 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/cm-mlp-reduced.png
    alt: "Confusion matrix, MLP, 4 items, 75.9% accuracy, counts and recall."
    caption: "Confusion matrix: MLP, 4 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/roc-micro.png
    alt: "Micro-averaged ROC curves. 7 items: RF AUC 0.980, GB 0.975, MLP 0.995. 4 items: RF 0.942, GB 0.951, MLP 0.946."
    caption: "Micro-averaged ROC, production vs research models."
    more: true
  - src: ../../assets/research/financial-risk-profiling/roc-rf-full.png
    alt: "One-vs-rest ROC curves per tier, Random Forest, 7 items."
    caption: "ROC per tier: Random Forest, 7 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/roc-rf-reduced.png
    alt: "One-vs-rest ROC curves per tier, Random Forest, 4 items."
    caption: "ROC per tier: Random Forest, 4 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/roc-gb-full.png
    alt: "One-vs-rest ROC curves per tier, Gradient Boosting, 7 items."
    caption: "ROC per tier: Gradient Boosting, 7 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/roc-gb-reduced.png
    alt: "One-vs-rest ROC curves per tier, Gradient Boosting, 4 items."
    caption: "ROC per tier: Gradient Boosting, 4 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/roc-mlp-full.png
    alt: "One-vs-rest ROC curves per tier, MLP, 7 items."
    caption: "ROC per tier: MLP, 7 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/roc-mlp-reduced.png
    alt: "One-vs-rest ROC curves per tier, MLP, 4 items."
    caption: "ROC per tier: MLP, 4 items."
    more: true
  - src: ../../assets/research/financial-risk-profiling/rf-impurity-importance.png
    alt: "Impurity-based feature importance for the production Random Forest; windfall allocation leads at 23.8% (7 items) and 32.5% (4 items)."
    caption: "Production Random Forest feature importance (impurity-based)."
    more: true
  - src: ../../assets/research/financial-risk-profiling/rf-trees.png
    alt: "Random Forest train and test accuracy against number of trees, up to 300; final test accuracy 79.3% (7 items) and 78.2% (4 items)."
    caption: "Production Random Forest: accuracy vs number of trees."
    more: true
  - src: ../../assets/research/financial-risk-profiling/gb-training-curves.png
    alt: "Gradient Boosting training deviance and train vs test accuracy per boosting stage, up to 200 iterations."
    caption: "Gradient Boosting staged training curves."
    more: true
  - src: ../../assets/research/financial-risk-profiling/mlp-loss.png
    alt: "MLP training loss with hidden layers (16, 8): final 0.028 after 859 epochs (7 items) and 0.355 after 1551 epochs (4 items)."
    caption: "MLP training loss curve."
    more: true
order: 1
---

The framework was validated with 5 finance experts and 129 respondents (Cronbach’s α = 0.80; Spearman’s ρ = 0.748). An ordinal logistic regression beat the deployed Random Forest, 78.8% against 68.8% (p = 0.011).

On 5,000 simulated profiles, capping recommendations at financial capacity cut resource-exhaustion violations from 5.88% to 1.64%.

The paper is under review at the International Conference on Computational Intelligence in Data Science 2027.
