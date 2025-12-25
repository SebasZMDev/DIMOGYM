//AUXILIARES.JS

function validateCurrentStep(currentStep) {
    const currentContent = document.getElementById(`step-${currentStep}`);
    const inputs = currentContent.querySelectorAll('input[required], select[required]');
    let isValid = true;
    let firstInvalidInput = null;

    inputs.forEach(input => {
        const value = input.value.trim();
        let errorMessage = '';

        input.classList.remove('is-invalid');
        const feedbackElement = input.nextElementSibling;
        if (feedbackElement && feedbackElement.classList.contains('invalid-feedback')) {
            feedbackElement.remove();
        }

        if (!value) {
            errorMessage = 'Este campo es obligatorio';
            isValid = false;
        } else {
            errorMessage = validateSpecificField(input.id, value);
            if (errorMessage) {
                isValid = false;
            }
        }

        if (errorMessage) {
            input.classList.add('is-invalid');
            const feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            feedback.textContent = errorMessage;
            input.parentNode.appendChild(feedback);

            if (!firstInvalidInput) {
                firstInvalidInput = input;
            }
        }
    });

    // Validar paso 2
    if (currentStep === 2) {
        // Validar membresía
        const membresia = document.getElementById('membresia');
        if (!membresia || !membresia.value) {
            showWarning("Por favor, seleccione una membresia")
            isValid = false;
        }

        // Validar método de pago
        const metodoPago = document.getElementById('metodoPago');
        if (!metodoPago || !metodoPago.value) {
            showWarning("Por favor, seleccione un metodo de pago")
            isValid = false;
        }
    }

    if (!isValid && firstInvalidInput) {
        firstInvalidInput.focus();
        firstInvalidInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    return isValid; actualizarMontoMembresia
}



function validateSpecificField(fieldId, value) {
    switch (fieldId) {
        case 'numeroDocumento':
            if (!/^\d{8}$/.test(value)) {
                return 'El DNI debe tener 8 dígitos';
            }
            break;

        case 'celular':
            if (!/^\d{9}$/.test(value)) {
                return 'El celular debe tener 9 dígitos';
            }
            break;

        case 'correo':
            if (!isValidEmail(value)) {
                return 'Ingrese un correo válido';
            }
            break;

        case 'clave':
            if (value.length < 6) {
                return 'La contraseña debe tener al menos 6 caracteres';
            }
            break;

        case 'confirmarClave':
            const clave = document.getElementById('clave')?.value;
            if (value !== clave) {
                return 'Las contraseñas no coinciden';
            }
            break;

        case 'fechaNacimiento':
            const edad = calcularEdad(new Date(value));
            if (edad < 16) {
                return 'Debes ser mayor de 16 años';
            }
            if (edad > 100) {
                return 'Fecha de nacimiento inválida';
            }
            break;
    }
    return '';
}


function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


function calcularEdad(fechaNacimiento) {
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - fechaNacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    return edad;
}


function setupRealTimeValidation() {
    // Solo números para documento
    const numeroDocumento = document.getElementById('numeroDocumento');
    if (numeroDocumento) {
        numeroDocumento.addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '').substring(0, 8);
        });
    }

    // Solo números para celular
    const celular = document.getElementById('celular');
    if (celular) {
        celular.addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '').substring(0, 9);
        });
    }

    // Solo números para teléfono
    const telefono = document.getElementById('telefono');
    if (telefono) {
        telefono.addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '').substring(0, 15);
        });
    }
    const camposTexto = ['nombres', 'apellidos'];

    camposTexto.forEach(function (id) {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', function () {
                this.value = this.value.replace(/\d/g, '');
            });
        }
    });

    // Validación de confirmación de contraseña en tiempo real
    const confirmarClave = document.getElementById('confirmarClave');
    const clave = document.getElementById('clave');

    if (confirmarClave && clave) {
        confirmarClave.addEventListener('input', function () {

            const parentDiv = this.closest('.col-md-6');

            const existingError = parentDiv.querySelector('.invalid-feedback');
            if (existingError) {
                existingError.remove();
            }

            this.classList.remove('is-invalid');

            if (this.value && this.value !== clave.value) {
                this.classList.add('is-invalid');

                const errorDiv = document.createElement('div');
                errorDiv.className = 'invalid-feedback';
                errorDiv.style.display = 'block'; // Forzamos que se muestre
                errorDiv.textContent = 'Las contraseñas no coinciden';

                parentDiv.appendChild(errorDiv);
            }
        });
    }
}

//METODOS DE CARGA
function cargarTiposDocumento() {
    return $.ajax({
        url: '/Utils/ListarTiposDocumento',
        type: 'GET',
        dataType: 'json'
    }).then(response => {
        const data = response.success ? response.data : response;
        const $select = $('#tipoDocumento');
        $select.empty().append('<option value="">--Seleccionar--</option>');

        data.forEach(item => {
            $select.append(`<option value="${item.idTipoDocumento}">${item.nombre}</option>`);
        });
    })
}

function cargarSexo() {
    return $.ajax({
        url: '/Utils/ListarSexo',
        type: 'GET',
        dataType: 'json'
    }).then(response => {
        const data = response.success ? response.data : response;
        const $select = $('#sexo');
        $select.empty().append('<option value="">--Seleccionar--</option>');

        data.forEach(item => {
            $select.append(`<option value="${item.idSexo}">${item.sexo}</option>`);
        });
    })
}

function cargarMembresias() {
    return $.ajax({
        url: '/Utils/ListarMembresias',
        type: 'GET',
        dataType: 'json'
    }).then(response => {
        const data = response.success ? response.data : response;
        const $select = $('#membresia');
        $select.empty().append('<option value="">--Seleccionar--</option>');

        data.forEach(item => {
            const duracionTexto = item.duracionDias === 30 ? 'Mensual' :
                item.duracionDias === 90 ? 'Trimestral' :
                    item.duracionDias === 365 ? 'Anual' :
                        `${item.duracionDias} días`;

            $select.append(
                `<option value="${item.idMembresia}" 
                         data-precio="${item.precio}" 
                         data-duracion="${item.duracionDias}">
                    ${item.nombre} - S/ ${item.precio} (${duracionTexto})
                </option>`
            );
        });
    })
}

function cargarMetodosPago() {
    return $.ajax({
        url: '/Utils/ListarMetodoPago',
        type: 'GET',
        dataType: 'json'
    }).then(response => {
        const data = response.success ? response.data : response;
        const $select = $('#metodoPago');
        $select.empty().append('<option value="">--Seleccionar--</option>');

        data.forEach(item => {
            $select.append(`<option value="${item.idMetodoPago}">${item.nombre}</option>`);
        });
    })
}



function getMetodoPagoNombre(idMetodoPago) {
    const select = document.getElementById('metodoPago');
    const option = select.querySelector(`option[value="${idMetodoPago}"]`);
    return option ? option.textContent : '';
}

function generateComprobante() {
    const fecha = new Date();
    const year = fecha.getFullYear();
    const month = String(fecha.getMonth() + 1).padStart(2, '0');
    const day = String(fecha.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `COMP-${year}${month}${day}-${random}`;
}

// === NUEVA FUNCIONALIDAD: Contenido dinámico por método de pago ===
function mostrarContenidoMetodoPago() {
    const selectMetodo = document.getElementById('metodoPago');
    const contenedor = document.getElementById('contenido-metodo-pago');
    const metodoSeleccionado = selectMetodo.options[selectMetodo.selectedIndex]?.text.toLowerCase().trim();

    contenedor.innerHTML = ''; // Limpiar contenido anterior

    if (!metodoSeleccionado || metodoSeleccionado === '--seleccionar--') {
        return;
    }

    let html = '';

    if (metodoSeleccionado.includes('tarjeta')) {
        html = `
            <div class="card-simulator text-white p-4 rounded-4 position-relative">
                <div class="card-chip mb-4">
                    <img src="/images/chip.png" alt="Chip">
                </div>
                <div class="card-number fs-4 fw-bold" id="display-numero">•••• •••• •••• ••••</div>
                <div class="row mt-4">
                    <div class="col-8">
                        <small class="opacity-75 text-uppercase">Titular</small>
                        <div class="fw-bold" id="display-titular">NOMBRE APELLIDO</div>
                    </div>

                    <div class="col-4 text-end">
                        <small class="opacity-75 text-uppercase">Vence</small>
                        <div id="display-expiry">MM/AA</div>
                    </div>
                </div>
                
            </div>

            <div class="row g-3 mt-4">
                <div class="col-12">
                    <label class="form-label text-white">Número de Tarjeta <span class="text-danger">*</span></label>
                    <input type="text" class="form-control" id="numeroTarjeta" placeholder="1234 5678 9012 3456" maxlength="19">
                </div>
                <div class="col-12">
                    <label class="form-label text-white">Nombre del Titular <span class="text-danger">*</span></label>
                    <input type="text" class="form-control" id="titularTarjeta" placeholder="Nombre Titular" maxlength="25">
                </div>
                <div class="col-6">
                    <label class="form-label text-white">Expiración <span class="text-danger">*</span></label>
                    <input type="text" class="form-control" id="expiracionTarjeta" placeholder="MM/AA" maxlength="5">
                </div>
                <div class="col-6">
                    <label class="form-label text-white">CVV <span class="text-danger">*</span></label>
                    <input type="password" class="form-control" id="cvvTarjeta" placeholder="123" maxlength="3">
                </div>
            </div>
        `;
    }
    else if (metodoSeleccionado.includes('yape')) {
        html = `
        <div class="text-center my-4">
            <h5 class="mb-4 text-white">Escanea el QR con Yape para pagar</h5>
            
            <div class="qr-yape-container d-inline-block p-4 bg-white rounded-4 shadow-lg">
                <img src="/images/yape-qr.png"
                     alt="QR Yape DIMOGYM"
                     class="img-fluid rounded"
                     style="max-width: 300px; width: 100%; height: auto;">
            </div>                     
        </div>
    `;
    }
    else if (metodoSeleccionado.includes('efectivo')) {
        html = `
            <div class="alert-efectivo">
                <i class="bi bi-cash-stack fs-1" style="color: #FFD000;"></i>
                <h5 class="mt-3">Pago en Efectivo</h5>
                <p>Acércate a recepción para realizar el pago en efectivo.</p>
                <p><strong>Horario:</strong><br>
                   Lunes a Viernes: 6:00 am - 10:00 pm<br>
                   Sábados y Domingos: 8:00 am - 8:00 pm
                </p>
                <p class="mb-0 text-muted">Tu membresía se activará inmediatamente al confirmar el pago.</p>
            </div>
        `;
    }

    contenedor.innerHTML = html;

    // Si es tarjeta, agregar vista previa en tiempo real
    if (metodoSeleccionado.includes('tarjeta')) {
        setupVistaPreviaTarjeta();
    }
}

// Vista previa en tiempo real para la tarjeta
function setupVistaPreviaTarjeta() {
    $('#numeroTarjeta').off('input').on('input', function () {
        let val = $(this).val().replace(/\s/g, '').match(/.{1,4}/g);
        $(this).val(val ? val.join(' ') : '');
        $('#display-numero').text(val ? val.join(' ') : '•••• •••• •••• ••••');
    });

    $('#titularTarjeta').off('input').on('input', function () {
        $('#display-titular').text($(this).val().toUpperCase() || 'NOMBRE APELLIDO');
    });

    $('#expiracionTarjeta').off('input').on('input', function () {
        let val = $(this).val().replace(/\D/g, '').match(/.{1,2}/g);
        if (val) $(this).val(val.join('/'));
        $('#display-expiry').text(val ? val.join('/') : 'MM/AA');
    });
}

function toggleVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    const icon = btn.querySelector('i');

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("bi-eye");
        icon.classList.add("bi-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("bi-eye-slash");
        icon.classList.add("bi-eye");
    }
}