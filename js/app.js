const sliders = ["basic", "premium"];

function updateSlider(name) {
  const slider = document.getElementById(`${name}-slider`);
  const output = document.getElementById(`${name}-value`);
  const icon = document.querySelector(`[data-mute="${name}"]`);
  const value = Number(slider.value);
  slider.style.setProperty("--value", `${value}%`);
  output.textContent = `${value}%`;
  icon.setAttribute("aria-pressed", String(value === 0));
  icon.setAttribute("aria-label", value === 0 ? `Unmute ${name} volume` : `Mute ${name} volume`);
}

sliders.forEach(name => {
  const slider = document.getElementById(`${name}-slider`);
  const muteButton = document.querySelector(`[data-mute="${name}"]`);

  slider.addEventListener("input", () => updateSlider(name));
  muteButton.addEventListener("click", () => {
    const previous = Number(slider.value);
    if (previous > 0) {
      slider.dataset.previousValue = String(previous);
      slider.value = "0";
    } else {
      slider.value = slider.dataset.previousValue || "60";
    }
    updateSlider(name);
  });
  updateSlider(name);
});
