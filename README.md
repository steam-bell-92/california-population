# California Population Predictor

## Problem Statement

California housing data contains many related features, making it difficult to estimate a population-related target consistently.

## Solution

**Problem:** Raw California housing records need cleaning and feature preparation before regression analysis.

**Solution:** This project uses linear regression and robust scaling to train a population prediction model and export browser-ready parameters for a static website.

## Project Structure

```text
california-population/
├── code/
│   ├── model.ipynb
│   └── model.py
├── data/
│   ├── california_housing_train.csv
│   └── images/
│       └── Locations.png
├── web/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── .gitignore
├── LICENSE.md
├── README.md
└── requirements.txt
```

## Tech Stack

- Python, pandas, NumPy
- scikit-learn
- matplotlib, seaborn, Plotly
- HTML, CSS, JavaScript

## Usage

```bash
python -m pip install -r requirements.txt
```

Replace the header-only `data/california_housing_train.csv` placeholder with the California housing dataset, then run:

```bash
python code/model.py
python -m http.server 8000 --directory web
```

Open `http://localhost:8000`.

## License

Licensed under the MIT License. See [LICENSE.md](LICENSE.md).
