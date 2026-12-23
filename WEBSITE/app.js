const form = document.querySelector("#prediction-form");
const statusMessage = document.querySelector("#model-status");
const predictButton = document.querySelector("#predict-button");
const result = document.querySelector("#result");
const prediction = document.querySelector("#prediction");

let model;

function predictPopulation(values, trainedModel) {
  return values.reduce((total, value, index) => {
    const scaledValue = (value - trainedModel.center[index]) / trainedModel.scale[index];
    return total + scaledValue * trainedModel.coefficients[index];
  }, trainedModel.intercept);
}

async function loadModel() {
  try {
    const response = await fetch("./model.json");
    if (!response.ok) {
      throw new Error(response.status === 404
        ? "Model not found — train the model first"
        : `Model request failed (${response.status})`);
    }

    const loadedModel = await response.json();
    const featureCount = Array.isArray(loadedModel.features) ? loadedModel.features.length : 0;
    const validArrays = ["center", "scale", "coefficients"].every(
      (key) => Array.isArray(loadedModel[key])
        && loadedModel[key].length === featureCount
        && loadedModel[key].every(Number.isFinite)
    );
    const validFeatures = Array.isArray(loadedModel.features)
      && loadedModel.features.every(
        (feature) => typeof feature === "string" && form.elements.namedItem(feature)
      );
    const validScale = Array.isArray(loadedModel.scale)
      && loadedModel.scale.every((value) => value > 0);

    if (!featureCount || !validArrays || !validFeatures || !validScale || !Number.isFinite(loadedModel.intercept)) {
      throw new Error("Invalid model file — retrain to regenerate it");
    }

    model = loadedModel;
    predictButton.disabled = false;
    statusMessage.textContent = "Model ready";
    statusMessage.classList.add("ready");
  } catch (error) {
    statusMessage.textContent = error instanceof Error ? error.message : String(error);
    statusMessage.classList.add("error");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!model || !form.reportValidity()) {
    return;
  }

  const formValues = new FormData(form);
  const values = model.features.map((feature) => Number(formValues.get(feature)));
  const estimate = predictPopulation(values, model);
  prediction.value = Math.max(0, Math.round(estimate)).toLocaleString();
  result.hidden = false;
});

loadModel();
