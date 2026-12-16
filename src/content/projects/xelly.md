---
title: Xelly
summary: Full-stack app that cleans, clusters, analyses and forecasts messy trade data from Excel or CSV.
period: May 2025 – Jul 2025
context: Independent project, built during my AI/ML internship at Avalon Global Research
problem: Consulting analysts often work with messy Excel files of raw trade data, full of inconsistent entries, typos and non-standard names. Cleaning and grouping them by hand is slow and error-prone, and Excel is limited for deeper analysis and forecasting.
role:
  - Built the whole app on my own, frontend and backend.
  - Worked with business analysts on requirements and validated outputs against manually checked samples.
  - Deployed it to 5 analysts.
stack:
  - React
  - Flask
  - TF-IDF + cosine similarity
  - Sentence Transformers
  - Prophet
  - Linear & polynomial regression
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
order: 4
icon: table
accent: lime
---

Xelly lets analysts work with trade data without writing code.

## What it does

- **Upload and clean.** Drag in an `.xlsx` or `.csv` file. Xelly trims spaces, normalises formats, converts currency to USD and converts units (for example UQC to KG). You can preview the cleaned data and download it.
- **Cluster similar entries.** TF-IDF with cosine similarity, plus Sentence Transformers, groups entries like “Petroleum coke” and “Petroleum coke bulk”. The similarity threshold is adjustable, and you can accept or reject each suggested replacement.
- **Filter and analyse.** Detects import vs export, filters by city, supplier, HS code, value and year, and shows top importer–supplier pairs, market share, unit-price trends and importer–supplier heatmaps.
- **Forecast.** Two-year forecasts of quantity or unit price using linear regression, polynomial regression and Prophet, reporting MAE, RMSE and R², along with seasonal patterns and historical trends.
- **Company dashboard.** Transaction counts, unique products, time range, quantity and price metrics, and product-level transaction records.

## Architecture

A React frontend hosted on Vercel talks to a Flask API hosted on Render. The backend is split into blueprints for upload and cleaning, clustering, filtering, company metrics and forecasting. Both are served over HTTPS, keys live in environment variables, and the API enforces CORS policies and server-side validation.
