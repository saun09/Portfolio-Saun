---
title: Xelly
summary: Full-stack app that cleans, clusters, analyses and forecasts messy trade data from Excel or CSV.
story:
  - "Analysts at AGR Knowledge Services (Avalon Global Research) work from Excel files full of typos, where the same product turns up under several names. Xelly finds the near-duplicates and suggests merges, and the analyst accepts or ignores each one. Merge blindly and hydrochloric acid 10% and 20% become the same product."
  - "I built all of it on my own during my internship there, from May to July 2025, with Divesh Khemani as my supervisor. It cleans 30,000+ rows in a run, forecasts quantity and price, and cut data preparation time in half for the five analysts I deployed it to."
period: May 2025 – Jul 2025
context: Internship project at AGR Knowledge Services (Avalon Global Research), built on my own. Supervisor, Divesh Khemani
problem: Analysts at AGR work with trade and chemical data in Excel files full of typos, inconsistent names and mixed units. Cleaning and grouping them by hand is slow and error-prone, and Excel is limited for deeper analysis and forecasting.
role:
  - Built the whole app on my own, frontend and backend.
  - Worked with business analysts on requirements and validated outputs against manually checked samples.
  - Deployed it to 5 analysts.
stack:
  - React
  - Flask
  - Pandas
  - Scikit-learn
  - TF-IDF + cosine similarity
  - Sentence Transformers
  - Prophet
  - Linear & polynomial regression
  - Plotly
  - Vercel
  - Render
results:
  - Cleans and groups 30,000+ rows per run.
  - Reduced data preparation time by 50%.
  - Deployed to 5 analysts.
links:
  - label: Live app
    url: https://clean-excel.vercel.app
featured: false
order: 5
icon: table
accent: lime
thumbnail: ../../assets/projects/xelly/upload.png
thumbnailAlt: Xelly upload page
thumbnailPosition: 35% 40%
cover: ../../assets/projects/xelly/upload.png
coverAlt: "Xelly's upload page: a sidebar with Upload Data and Standardize, Cosine Clustering and Analysis Catalog, and a three-step flow (upload, cluster, choose analysis) above a drop zone for CSV and XLSX files."
gallery:
  - src: ../../assets/projects/xelly/cosine-clustering.png
    alt: "Cosine similarity clustering on the item description column, with a similarity threshold of 0.8 and a preview of the clustered rows; importer names are blurred."
    caption: Clustering near-duplicate item descriptions with TF-IDF and cosine similarity. The user sets the threshold. Importer names are blurred.
  - src: ../../assets/projects/xelly/merge-suggestions.png
    alt: "Two suggested merges, each showing the original name, the suggested name, a similarity score (87% and 100%) and an Accept button."
    caption: Every suggested merge can be accepted or ignored, so different products are never collapsed by accident.
  - src: ../../assets/projects/xelly/forecast.png
    alt: "A two-year forecast line chart, and a model comparison table of MAE, RMSE and R² for the linear, polynomial and selected models."
    caption: Forecasts from linear regression, polynomial regression and Prophet, with MAE, RMSE and R² for each and the best fit highlighted.
  - src: ../../assets/projects/xelly/trade-analysis.png
    alt: Trade analysis tables listing the top importer and supplier combinations (importer names blurred) and the top exporting countries by trade value.
    caption: Trade analysis, such as top importer and supplier pairs. Importer names are blurred.
  - src: ../../assets/projects/xelly/trend-analysis.png
    alt: "Detailed trend analysis with three panels: historical trends, a two-year forecast summary and seasonal insights."
    caption: Historical trends, a two-year forecast summary and seasonal insights.
---

Xelly is a web app that cleans these files, groups near-duplicate names, and forecasts quantity or price for a chosen company and product. Grouping uses TF-IDF and cosine similarity, with a threshold the user sets and an accept-or-ignore choice on every suggested merge. That choice matters, because a blind merge would collapse “hydrochloric acid 10%” and “hydrochloric acid 20%” into one product. I also used Sentence Transformers to group names by meaning rather than spelling.

For forecasting, the app fits linear regression, polynomial regression and Prophet, reports MAE, RMSE and R² for each, and highlights the best fit. It also produces trade analysis such as top importer-supplier pairs, market share and unit price trends.

The backend is Flask and Pandas, deployed on Render, and the frontend is React, deployed on Vercel.
