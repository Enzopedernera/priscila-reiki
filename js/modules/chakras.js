export function initChakras() {
    const chakraCard = document.querySelector('#chakra-card');
    const chakraPoints = document.querySelectorAll('.chakra-point');

    if (!chakraCard || !chakraPoints.length) return;

    const chakraName = chakraCard.querySelector('[data-chakra-name]');
    const chakraNumber = chakraCard.querySelector('[data-chakra-number]');
    const chakraLocation = chakraCard.querySelector('[data-chakra-location]');
    const chakraColor = chakraCard.querySelector('[data-chakra-color]');
    const chakraConcept = chakraCard.querySelector('[data-chakra-concept]');
    const chakraSwatch = chakraCard.querySelector('[data-chakra-swatch]');
    const cardFields = [chakraName, chakraNumber, chakraLocation, chakraColor, chakraConcept, chakraSwatch];

    if (cardFields.some(field => !field)) {
        throw new Error('The chakra card is missing a required display field.');
    }

    chakraPoints.forEach((point, index) => {
        point.addEventListener('click', () => {
            chakraPoints.forEach(item => item.setAttribute('aria-pressed', String(item === point)));
            chakraNumber.textContent = String(chakraPoints.length - index).padStart(2, '0');
            chakraName.textContent = point.dataset.name;
            chakraLocation.textContent = point.dataset.location;
            chakraColor.textContent = point.dataset.color;
            chakraConcept.textContent = point.dataset.concept;
            chakraSwatch.style.setProperty('--chakra-color', getComputedStyle(point).getPropertyValue('--chakra-color'));
        });
    });

    const selectedChakra = [...chakraPoints].find(point => point.getAttribute('aria-pressed') === 'true');
    if (selectedChakra) {
        chakraSwatch.style.setProperty('--chakra-color', getComputedStyle(selectedChakra).getPropertyValue('--chakra-color'));
    }
}
