//REGISTROINTERN    O.JS
let currentStepAdmin = 1;
const totalStepsAdmin = 2;

let formAdminData = {
    step1: {},
    step2: {}
};

// Elementos del DOM
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnFinish = document.getElementById('btn-finish');
const stepContents = document.querySelectorAll('.step-content');
const stepperItems = document.querySelectorAll('.stepper-item');

// ===============================
// INICIALIZACIÓN
// ===============================
document.addEventListener('DOMContentLoaded', function () {
    inicializarEventosAdmin();
    cargarDatosInicialesAdmin().then(() => {
        actualizarStepAdmin();
        mostrarContenidoMetodoPagoAdmin();
    });
});

// ===============================
// EVENTOS
// ===============================
function inicializarEventosAdmin() {
    btnNext.addEventListener('click', siguientePasoAdmin);
    btnPrev.addEventListener('click', pasoAnteriorAdmin);
    btnFinish.addEventListener('click', finalizarRegistroAdmin);

    // Validaciones en tiempo real
    setupRealTimeValidation();

    // Cambio de membresía
    const selectMembresia = document.getElementById('membresia');
    if (selectMembresia) {
        selectMembresia.addEventListener('change', actualizarMontoMembresia);
    }

    // Cambio de método de pago
    const selectMetodoPago = document.getElementById('metodoPago');
    if (selectMetodoPago) {
        selectMetodoPago.addEventListener('change', mostrarContenidoMetodoPago);
    }
}

// ===============================
// NAVEGACIÓN DEL STEPPER
// ===============================
function siguientePasoAdmin() {
    if (!validateCurrentStep(currentStepAdmin)) return;
    guardarPasoAdmin();

    if (currentStepAdmin < totalStepsAdmin) {
        currentStepAdmin++;
        actualizarStepAdmin();
    }
}

function pasoAnteriorAdmin() {
    if (currentStepAdmin > 1) {
        currentStepAdmin--;
        actualizarStepAdmin();
    }
}

function actualizarStepAdmin() {
    // Actualizar contenido de los pasos
    stepContents.forEach((content, index) => {
        content.classList.toggle('active', index + 1 === currentStepAdmin);
        content.classList.toggle('d-none', index + 1 !== currentStepAdmin);
    });

    // Actualizar items del stepper
    stepperItems.forEach((item, index) => {
        const step = index + 1;
        item.classList.toggle('active', step === currentStepAdmin);
        item.classList.toggle('completed', step < currentStepAdmin);

        // Actualizar círculo y texto
        const circle = item.querySelector('.stepper-circle');
        const label = item.querySelector('.stepper-label');

        if (step < currentStepAdmin) {
            circle.classList.remove('bg-secondary');
            circle.classList.add('bg-success');
        } else if (step === currentStepAdmin) {
            circle.classList.remove('bg-secondary');
            circle.classList.add('bg-primary');
            label.classList.remove('text-muted');
            label.classList.add('fw-bold');
        } else {
            circle.classList.remove('bg-success', 'bg-primary');
            circle.classList.add('bg-secondary');
            label.classList.remove('fw-bold');
            label.classList.add('text-muted');
        }
    });

    // Controles de navegación
    btnPrev.disabled = currentStepAdmin === 1;

    if (currentStepAdmin === totalStepsAdmin) {
        btnNext.classList.add('d-none');
        btnFinish.classList.remove('d-none');
    } else {
        btnNext.classList.remove('d-none');
        btnFinish.classList.add('d-none');
    }

    // Scroll al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
}



// ===============================
// GUARDAR DATA
// ===============================
function guardarPasoAdmin() {
    if (currentStepAdmin === 1) {
        formAdminData.step1 = {
            TipoDocumento: $('#tipoDocumento').val(),
            NumeroDocumento: $('#numeroDocumento').val(),
            Nombres: $('#nombres').val(),
            Apellidos: $('#apellidos').val(),
            Celular: $('#celular').val(),
            Correo: $('#correo').val(),
            Clave: $('#clave').val(),
            FechaNacimiento: $('#fechaNacimiento').val(),
            Sexo: $('#sexo').val()
        };
    }

    if (currentStepAdmin === 2) {
        const option = $('#membresia option:selected');
        formAdminData.step2 = {
            IdMembresia: parseInt($('#membresia').val()),
            Monto: parseFloat(option.data('precio')),
            MetodoPago: $('#metodoPago option:selected').text()
        };
    }
}

async function finalizarRegistroAdmin() {
    if (!validateCurrentStep(2)) return;
    guardarPasoAdmin();

    const confirm = await Swal.fire({
        title: 'Confirmar registro',
        text: '¿Deseas registrar al socio?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#0d6efd',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, registrar',
        cancelButtonText: 'Cancelar'
    });

    if (!confirm.isConfirmed) return;

    btnFinish.disabled = true;
    btnFinish.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Procesando...';

    const payload = {
        ...formAdminData.step1,
        ...formAdminData.step2,
        Comprobante: generateComprobante()
    };

    try {
        const res = await fetch('/Socios/RegistrarSocio', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (data.success) {
            await Swal.fire({
                icon: 'success',
                title: '¡Registro exitoso!',
                text: 'Socio registrado correctamente',
                confirmButtonColor: '#0d6efd'
            });

            $('#modalSocio').modal('hide');

            document.getElementById('formRegistroAdmin').reset();
            currentStepAdmin = 1;
            actualizarStepAdmin();

            if (typeof tablaSocios !== 'undefined' && tablaSocios.ajax) {
                tablaSocios.ajax.reload();
            }
        } else {
            throw new Error(data.message || 'Error en el registro');
        }
    } catch (err) {
        Swal.fire({
            icon: 'error',
            title: 'Error en el registro',
            text: err.message || 'Ocurrió un error al procesar el registro',
            confirmButtonColor: '#0d6efd'
        });
    } finally {
        btnFinish.disabled = false;
        btnFinish.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i> Finalizar Registro';
    }
}



