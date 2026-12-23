# California Population Predictor

A small HTML/CSS/JavaScript website that runs the trained linear regression model in the browser.

## Run

1. Put `california_housing_train.csv` in `data/raw/`.
2. Install dependencies: `python -m pip install -r requirements.txt`.
3. Train and export the model: `python notebooks\california_housing_train.py`.
4. Start the site: `python -m http.server 8000 --directory WEBSITE`, then open `http://localhost:8000`.

Training saves the browser-ready model to `WEBSITE/model.json`.