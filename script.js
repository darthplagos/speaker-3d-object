
document.addEventListener('DOMContentLoaded', async () => {
    const viewer = document.getElementById('viewer');
    const rotateButton = document.getElementById('rotate');
    const resetButton = document.getElementById('reset');

    if (!viewer || !rotateButton) return;

    // Ждём полной загрузки компонента Model Viewer
    await customElements.whenDefined('model-viewer');

    // Проверяем начальное состояние вращения
    let isRotating = viewer.hasAttribute('auto-rotate');

    function updateRotation() {
        if (isRotating) {
            viewer.setAttribute('auto-rotate', '');
            rotateButton.textContent = 'Выключить вращение';
            rotateButton.setAttribute('aria-pressed', 'true');
        } else {
            viewer.removeAttribute('auto-rotate');
            rotateButton.textContent = 'Включить вращение';
            rotateButton.setAttribute('aria-pressed', 'false');
        }
    }

    // Включение и отключение вращения
    rotateButton.addEventListener('click', () => {
        isRotating = !isRotating;
        updateRotation();
    });

    // Устанавливаем правильное начальное состояние
    updateRotation();

    // Возврат камеры в начальное положение
    if (resetButton) {
        resetButton.addEventListener('click', () => {
            viewer.cameraOrbit = '-25deg 78deg auto';
            viewer.cameraTarget = 'auto auto auto';
            viewer.fieldOfView = 'auto';
            viewer.resetTurntableRotation();
            viewer.jumpCameraToGoal();
        });
    }
});
