---
title: Personal Finance Planning App
summary: A finance app for India that caps your risk tier at what your finances can actually support, and explains why.
period: Final-year project
context: With Shalini Majumdar and Shantanu Nadar, guided by Prof. Kaustubh Kulkarni
problem: Most risk questionnaires ask how much risk you want to take, not how much you can afford to lose. This app keeps the two apart.
role:
  - Built the risk profile workflow.
  - Made the survey behind it, informed by conversations with financial advisors.
  - Built the n8n workflow for rumour verification.
  - Developed the gamification and literacy roadmap.
stack:
  - React Native (Expo)
  - TypeScript
  - FastAPI
  - SQLAlchemy
  - Alembic
  - PostgreSQL
  - scikit-learn
  - pytest
results:
  - All three models placed every prediction within one tier of the true tier on a held-out set of 87 rows.
  - Exact explanations with TreeSHAP, at about 1 to 3 ms per prediction.
  - A deletion test showed the “why this tier” screen reflects what the model relies on.
links: []
research: financial-risk-profiling
featured: false
order: 3
icon: wallet
accent: paper
thumbnail: ../../assets/projects/finance-app/risk-profile-screen.png
thumbnailAlt: The app's risk profile screen
thumbnailPosition: 50% 6%
cover: ../../assets/projects/finance-app/architecture.png
coverAlt: "Architecture diagram. Offline: 436 survey responses are scored, labelled with a rule-based tier, split 80/20, and used to train and compare Random Forest, Gradient Boosting and a neural net, with Random Forest chosen. Online: the mobile app sends answers to the backend; with 4 answers a Random Forest predicts the tier and explains it with SHAP, with all 7 a rule-based score gives it; the final tier is the lower of the stated tier and the user's risk capacity, and is saved with its reasons."
gallery:
  - src: ../../assets/projects/finance-app/risk-profile-screen.png
    alt: "The app's risk profile screen: recommended starting tier 2 of 5, with stated risk preference tier 4 and current capacity limit tier 2, and a next step to reach 4 months of emergency buffer."
    caption: Stated preference is Tier 4, but current capacity limits the final tier to Tier 2. The app shows the user what would raise it.
    size: narrow
  - src: ../../assets/projects/finance-app/model-comparison.png
    alt: "Model comparison table for 7-item and 4-item questionnaires. Random Forest: 79.3% and 78.2% accuracy. Gradient Boosting: 85.1% and 74.7%. MLP neural net: 94.3% and 75.9%. All models place 100% of predictions within one tier."
    caption: Random Forest was chosen over the higher-scoring seven-item MLP because in full mode the tier comes from a deterministic formula, so the MLP’s accuracy would not change any user’s tier, while it would cost exact explanations. With 87 test rows, differences of a few points are within noise.
---

A user can say they are comfortable with high risk, but their final risk tier is the lower of what they stated and a ceiling worked out from their emergency fund, EMI burden, income stability and dependents. From there the app suggests an allocation by asset category (never named funds or stocks), compares debt repayment strategies and flags recurring charges.

The risk questionnaire has seven items, or a four-item quick mode. I compared Random Forest, Gradient Boosting and an MLP on a held-out set of 87 rows. All three placed every prediction within one tier of the true tier, and I chose Random Forest because its explanations are exact (TreeSHAP, about 1 to 3 ms per prediction). In a deletion test, removing the features SHAP ranked highest cut the model’s confidence far more than removing random ones, so the “why this tier” screen reflects what the model relies on.

Every suggestion is stored as an event, so the app can show which inputs and rules produced it. Money is stored as integer paise to avoid rounding errors. The project also has a small research component on rumour verification: a TF-IDF retrieval baseline compared against a version constrained by entity, date and official-source filters, evaluated with MRR, hit rate and precision at k.
