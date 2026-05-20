/**
 * Veltorix - MÓDULO DE VALIDACIÓN DE FORMULARIOS
 * Realiza validaciones avanzadas en tiempo real de los campos del formulario de contacto (contacto.html).
 * Incluye validación de expresiones regulares para correos y teléfonos, clases de error/éxito visuales
 * y despliegue de notificaciones flotantes dinámicas.
 */

export function initValidation() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const telefonoInput = document.getElementById('telefono');
    const vehiculoInput = document.getElementById('tipo-vehiculo');
    const mensajeInput = document.getElementById('mensaje');
    const alertBox = document.getElementById('form-alert');

    // 1. Expresiones Regulares para validación
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^[0-9]{7,15}$/; // Acepta entre 7 y 15 dígitos continuos

    // 2. Escuchadores de eventos para validación en tiempo real (Blur/Input)
    nombreInput.addEventListener('input', () => validateNombre());
    emailInput.addEventListener('input', () => validateEmail());
    telefonoInput.addEventListener('input', () => validateTelefono());
    vehiculoInput.addEventListener('change', () => validateVehiculo());
    mensajeInput.addEventListener('input', () => validateMensaje());

    // 3. Escuchador de envío del formulario
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Ejecutar todas las validaciones
        const isNombreValid = validateNombre();
        const isEmailValid = validateEmail();
        const isTelefonoValid = validateTelefono();
        const isVehiculoValid = validateVehiculo();
        const isMensajeValid = validateMensaje();

        const isFormValid = isNombreValid && isEmailValid && isTelefonoValid && isVehiculoValid && isMensajeValid;

        if (isFormValid) {
            // Simular el envío exitoso del formulario
            showFormAlert('success', '<i class="fas fa-check-circle"></i> ¡Mensaje enviado con éxito! Nos comunicaremos contigo muy pronto.');
            
            // Restablecer el formulario tras enviar
            contactForm.reset();
            
            // Limpiar clases de estado
            clearFormGroupStates();
        } else {
            showFormAlert('error', '<i class="fas fa-exclamation-triangle"></i> Por favor, corrige los campos marcados en rojo antes de enviar.');
        }
    });

    // --- FUNCIONES DE VALIDACIÓN ---

    function validateNombre() {
        const val = nombreInput.value.trim();
        if (val === '') {
            setError(nombreInput, 'El nombre es obligatorio.');
            return false;
        } else if (val.length < 3) {
            setError(nombreInput, 'El nombre debe tener al menos 3 caracteres.');
            return false;
        }
        setSuccess(nombreInput);
        return true;
    }

    function validateEmail() {
        const val = emailInput.value.trim();
        if (val === '') {
            setError(emailInput, 'El correo electrónico es obligatorio.');
            return false;
        } else if (!emailRegex.test(val)) {
            setError(emailInput, 'Introduce un formato de correo electrónico válido (ej: nombre@dominio.com).');
            return false;
        }
        setSuccess(emailInput);
        return true;
    }

    function validateTelefono() {
        const val = telefonoInput.value.trim();
        // Quitar espacios o guiones si el usuario los introduce, para facilitar la validación
        const cleanedVal = val.replace(/[\s-]/g, '');
        
        if (cleanedVal === '') {
            setError(telefonoInput, 'El número de teléfono es obligatorio.');
            return false;
        } else if (!phoneRegex.test(cleanedVal)) {
            setError(telefonoInput, 'El teléfono debe contener entre 7 y 15 dígitos numéricos.');
            return false;
        }
        setSuccess(telefonoInput);
        return true;
    }

    function validateVehiculo() {
        const val = vehiculoInput.value;
        if (val === '') {
            setError(vehiculoInput, 'Por favor, selecciona un tipo de vehículo.');
            return false;
        }
        setSuccess(vehiculoInput);
        return true;
    }

    function validateMensaje() {
        const val = mensajeInput.value.trim();
        if (val === '') {
            setError(mensajeInput, 'El mensaje no puede estar vacío.');
            return false;
        } else if (val.length < 10) {
            setError(mensajeInput, 'El mensaje es muy corto (mínimo 10 caracteres).');
            return false;
        }
        setSuccess(mensajeInput);
        return true;
    }

    // --- FUNCIONES AUXILIARES ---

    function setError(input, message) {
        const formGroup = input.parentElement;
        const errorText = formGroup.querySelector('.error-message');
        
        formGroup.classList.remove('success');
        formGroup.classList.add('error');
        if (errorText) {
            errorText.textContent = message;
        }
    }

    function setSuccess(input) {
        const formGroup = input.parentElement;
        formGroup.classList.remove('error');
        formGroup.classList.add('success');
    }

    function clearFormGroupStates() {
        const groups = contactForm.querySelectorAll('.form-group');
        groups.forEach(group => {
            group.classList.remove('success', 'error');
        });
    }

    function showFormAlert(type, messageHTML) {
        alertBox.innerHTML = messageHTML;
        alertBox.className = `form-alert ${type}`; // Ej: 'form-alert success'
        
        // Auto-scroll suave hasta el banner de alerta
        alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Ocultar alerta de éxito tras 6 segundos
        if (type === 'success') {
            setTimeout(() => {
                alertBox.classList.remove('success');
                alertBox.style.display = 'none';
            }, 6000);
        }
    }
}
