const viewer = document.getElementById('viewer');
const rotateButton = document.getElementById('rotate');
const resetButton = document.getElementById('reset');

// Включение и отключение автовращения
rotateButton.addEventListener('click', () => {
  const on = viewer.toggleAttribute('auto-rotate');
  rotateButton.setAttribute('aria-pressed', on);
  rotateButton.textContent = on ? 'Выключить вращение' : 'Включить вращение';
});

// Возврат камеры в начальное положение
resetButton.addEventListener('click', () => {
  viewer.cameraOrbit = '-25deg 78deg auto';
  viewer.cameraTarget = 'auto auto auto';
  viewer.fieldOfView = 'auto';
  viewer.resetTurntableRotation();
  viewer.jumpCameraToGoal();
});
