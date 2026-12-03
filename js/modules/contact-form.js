const serviceValues = new Map([
    ['reiki', 'Reiki'],
    ['registros', 'Registros Akáshicos'],
    ['tarot', 'Tarot']
]);

export function initContactForm() {
    const contactForm = document.querySelector('[data-contact-form]');
    if (!contactForm) return;

    const serviceSelect = contactForm.querySelector('#contact-service');
    const status = contactForm.querySelector('[data-form-status]');
    const submitButton = contactForm.querySelector('button[type="submit"]');

    if (!serviceSelect || !status || !submitButton) {
        throw new Error('The contact form is missing a required control.');
    }

    const selectedService = new URLSearchParams(window.location.search).get('servicio');
    const serviceValue = serviceValues.get(selectedService);
    if (serviceValue) serviceSelect.value = serviceValue;

    contactForm.addEventListener('submit', event => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);
        const message = [
            `Hola Priscila, soy ${formData.get('nombre')}.`,
            `Mi dato de contacto es: ${formData.get('respuesta')}.`,
            `Me interesa: ${formData.get('servicio')}.`,
            `Mi consulta: ${formData.get('mensaje')}`
        ].join('\n');
        const whatsappUrl = `https://wa.me/5492944536667?text=${encodeURIComponent(message)}`;
        const popup = window.open(whatsappUrl, '_blank');

        if (popup) {
            popup.opener = null;
            status.textContent = 'Se abrió WhatsApp en otra pestaña. Revisá el mensaje y elegí si querés enviarlo.';
            return;
        }

        status.replaceChildren(
            document.createTextNode('El navegador bloqueó la nueva pestaña. '),
            Object.assign(document.createElement('a'), {
                href: whatsappUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                textContent: 'Abrir el mensaje de WhatsApp'
            })
        );
    });

    submitButton.disabled = false;
}
