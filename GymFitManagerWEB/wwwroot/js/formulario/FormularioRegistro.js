//REGISTROEXTERNO.JS
let currentStep = 1;
const totalSteps = 2;
let formData = {
    step1: {},
    step2: {}
};

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnFinish = document.getElementById('btn-finish');
const stepContents = document.querySelectorAll('.step-content');
const stepperItems = document.querySelectorAll('.stepper-item');

document.addEventListener('DOMContentLoaded', function () {
    initializeEventListeners();
    cargarDatosIniciales().then(() => {
        loadSavedData();
        updateStep();
        mostrarContenidoMetodoPago();
    });
});

function initializeEventListeners() {
    btnNext.addEventListener('click', handleNextStep);
    btnPrev.addEventListener('click', handlePrevStep);
    btnFinish.addEventListener('click', handleFinish);

    setupRealTimeValidation();

    const selectMembresia = document.getElementById('membresia');
    if (selectMembresia) {
        selectMembresia.addEventListener('change', actualizarMontoMembresia);
    }
    const selectMetodoPago = document.getElementById('metodoPago');
    if (selectMetodoPago) {
        selectMetodoPago.addEventListener('change', mostrarContenidoMetodoPago);
    }
}

async function cargarDatosIniciales() {
    try {
        await Promise.all([
            cargarTiposDocumento(),
            cargarSexo(),
            cargarMembresias(),
            cargarMetodosPago()
        ]);
    } catch (error) {
        console.error('Error al cargar datos iniciales:', error);
    }
}


function actualizarMontoMembresia() {
    const selectMembresia = document.getElementById('membresia');
    const inputMonto = document.getElementById('monto');

    if (selectMembresia && inputMonto) {
        const selectedOption = selectMembresia.options[selectMembresia.selectedIndex];
        const precio = selectedOption.getAttribute('data-precio');

        if (precio) {
            inputMonto.value = `S/ ${parseFloat(precio).toFixed(2)}`;
            formData.step2.monto = parseFloat(precio);
        } else {
            inputMonto.value = '';
            formData.step2.monto = 0;
        }
    }
}
//siguiente paso
function handleNextStep() {
    if (validateCurrentStep(currentStep)) {
        saveCurrentStepData();
        if (currentStep < totalSteps) {
            currentStep++;
            updateStep();
        }
    }
}
//paso previo
function handlePrevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateStep();
    }
}
//actualizar paso
function updateStep() {
    stepContents.forEach((content, index) => {
        content.classList.toggle('active', index + 1 === currentStep);
    });

    stepperItems.forEach((item, index) => {
        const step = index + 1;
        item.classList.toggle('active', step === currentStep);
        item.classList.toggle('completed', step < currentStep);
    });

    btnPrev.disabled = currentStep === 1;

    if (currentStep === totalSteps) {
        btnNext.style.display = 'none';
        btnFinish.style.display = 'flex';
    } else {
        btnNext.style.display = 'flex';
        btnFinish.style.display = 'none';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function saveCurrentStepData() {
    if (currentStep === 1) {
        formData.step1 = {
            tipoDocumento: document.getElementById('tipoDocumento').value,
            numeroDocumento: document.getElementById('numeroDocumento').value,
            apellidos: document.getElementById('apellidos').value,
            nombres: document.getElementById('nombres').value,
            celular: document.getElementById('celular').value,
            telefono: document.getElementById('telefono').value || null,
            fechaNacimiento: document.getElementById('fechaNacimiento').value,
            sexo: document.getElementById('sexo').value,
            correo: document.getElementById('correo').value,
            clave: document.getElementById('clave').value
        };
        sessionStorage.setItem('registroStep1', JSON.stringify(formData.step1));
    } else if (currentStep === 2) {
        const selectMembresia = document.getElementById('membresia');
        const selectedOption = selectMembresia.options[selectMembresia.selectedIndex];

        formData.step2 = {
            idMembresia: parseInt(document.getElementById('membresia').value),
            monto: parseFloat(selectedOption.getAttribute('data-precio')) || 0,
            metodoPago: document.getElementById('metodoPago').value
        };

        sessionStorage.setItem('registroStep2', JSON.stringify(formData.step2));
    }
}

function loadSavedData() {
    const savedStep1 = sessionStorage.getItem('registroStep1');
    if (savedStep1) {
        try {
            const data = JSON.parse(savedStep1);
            Object.keys(data).forEach(key => {
                const input = document.getElementById(key);
                if (input && data[key]) {
                    input.value = data[key];
                }
            });
        } catch (error) {
            console.error('Error al cargar datos guardados:', error);
        }
    }
    
}
//paso final
async function handleFinish() {
    if (!validateCurrentStep(currentStep)) {
        return;
    }

    saveCurrentStepData();

    const result = await Swal.fire({
        title: '¿Confirmar registro?',
        text: '¿Estás seguro de que deseas completar el registro?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#FFD000',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, registrar',
        cancelButtonText: 'Cancelar'
    });

    if (!result.isConfirmed) {
        return;
    }

    btnFinish.disabled = true;
    btnFinish.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Procesando...';

    try {
        const registroData = {
            Nombre: formData.step1.nombres,
            Apellido: formData.step1.apellidos,
            DNI: formData.step1.numeroDocumento,
            Celular: formData.step1.celular,
            Telefono: formData.step1.telefono,
            Email: formData.step1.correo,
            IdSexo: parseInt(formData.step1.sexo),
            FechaNacimiento: formData.step1.fechaNacimiento,
            ClaveHash: formData.step1.clave, 
            Salt: formData.step1.clave, 
            IdMembresia: formData.step2.idMembresia,
            Monto: formData.step2.monto,
            MetodoPago: getMetodoPagoNombre(formData.step2.metodoPago),
            Comprobante: generateComprobante()
        };

        console.log('Datos a enviar:', registroData);

        // Enviar datos al servidor
        const response = await fetch('/FormularioRegistro/RegistrarSocio', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(registroData)
        });

        const data = await response.json();

        if (data.success) {
            sessionStorage.removeItem('registroStep1');
            sessionStorage.removeItem('registroStep2');

            await Swal.fire({
                icon: 'success',
                title: '¡Registro exitoso!',
                confirmButtonColor: '#FFD000',
                confirmButtonText: 'Ir al inicio'
            });

            window.location.href = '/Landing/Index';
        } else {
            throw new Error(data.message || 'Error al registrar el socio');
        }
    } catch (error) {
        console.error('Error:', error);
        Swal.fire({
            icon: 'error',
            title: 'Error en el registro',
            text: error.message || 'Ocurrió un error al procesar el registro. Por favor, intente nuevamente.',
            confirmButtonColor: '#FFD000'
        });
    } finally {
        btnFinish.disabled = false;
        btnFinish.innerHTML = '<i class="bi bi-check-circle"></i> Finalizar Registro';
    }
}



