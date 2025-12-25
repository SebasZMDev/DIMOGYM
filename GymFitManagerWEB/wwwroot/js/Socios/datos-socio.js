const STORAGE_KEY_DATOS_SOCIO = 'datos_socio_temp';

let restaurandoDatos = false;


function guardarDatosPersonalesEnStorage() {
    if (restaurandoDatos) {
        return;
    }


    const datos = {
        IdTipoDocumento: parseInt($('#tipoDocumento').val()) || 0,
        NumDocumento: $('#numeroDocumento').val()?.trim() || '',
        ApellidoPaterno: $('#apellidos').val()?.trim() || '',
        PrimerNombre: $('#nombres').val()?.trim() || '',
        FechaNacimiento: $('#fechaNacimiento').val() || '',
        IdCargo: parseInt($('#cargoPostulacion').val()) || 0,
        IdSexo: parseInt($('#sexo').val()) || 0,
        IdEstadoCivil: parseInt($('#estadocivil').val()) || 0,
        Correo: $('#correo').val()?.trim() || '',
        Celular: $('#celular').val()?.trim() || '',
        TelefonoFijo: $('#telefonoFijo').val()?.trim() || null,
        Departamento: $('#selectDepartamento').val() || '',
        Provincia: $('#selectProvincia').val() || '',
        IdUbigeo: parseInt($('#selectDistrito').val()) || 0,
        Direccion: $('#direccion').val()?.trim() || '',
        Referencia: $('#referencia').val()?.trim() || ''
    };

    sessionStorage.setItem(STORAGE_KEY_DATOS_SOCIO, JSON.stringify(datos));
}

function cargarDatosPersonalesDesdeStorage() {
    const datosGuardados = sessionStorage.getItem(STORAGE_KEY_DATOS_PERSONALES);
    if (!datosGuardados) {
        return;
    }

    const d = JSON.parse(datosGuardados);

    restaurandoDatos = true;

    $('#numeroDocumento').val(d.NumDocumento || '');
    $('#apellidoPaterno').val(d.ApellidoPaterno || '');
    $('#apellidoMaterno').val(d.ApellidoMaterno || '');
    $('#primerNombre').val(d.PrimerNombre || '');
    $('#segundoNombre').val(d.SegundoNombre || '');
    $('#fechaNacimiento').val(d.FechaNacimiento || '');
    $('#correo').val(d.Correo || '');
    $('#celular').val(d.Celular || '');
    $('#telefonoFijo').val(d.TelefonoFijo || '');
    $('#direccion').val(d.Direccion || '');
    $('#referencia').val(d.Referencia || '');

    $('#tipoDocumento').val(d.IdTipoDocumento?.toString() || '');
    $('#cargoPostulacion').val(d.IdCargo?.toString() || '');
    $('#sexo').val(d.IdSexo?.toString() || '');
    $('#estadocivil').val(d.IdEstadoCivil?.toString() || '');

    if (d.IdSistemaPension) {
        $(`#pension_${d.IdSistemaPension}`).prop('checked', true);
    }


    if (d.Departamento && UBIGEOS_DATA.length > 0) {
        const $dep = $('#selectDepartamento');
        const $prov = $('#selectProvincia');
        const $dist = $('#selectDistrito');

        setTimeout(() => {
            if ($dep.find(`option[value="${d.Departamento}"]`).length) {
                $dep.val(d.Departamento);

                llenarSelectProvincias(
                    UBIGEOS_DATA,
                    d.Departamento,
                    'selectProvincia',
                    'selectDistrito',
                    'none',
                    () => {
                        if (d.Provincia && $prov.find(`option[value="${d.Provincia}"]`).length) {
                            $prov.val(d.Provincia);

                            llenarSelectDistritos(
                                UBIGEOS_DATA,
                                d.Provincia,
                                'selectDistrito',
                                'none',
                                () => {
                                    if (d.IdUbigeo) {
                                        $dist.val(d.IdUbigeo?.toString());
                                    }
                                    restaurandoDatos = false;
                                }
                            );

                        } else {
                            restaurandoDatos = false;
                        }
                    }
                );
            } else {
                restaurandoDatos = false;
            }
        }, 50);
    } else {
        restaurandoDatos = false;
    }
}

function inicializarDatosPersonales() {

    restaurandoDatos = false;

    Promise.all([
        obtenerUbigeos("selectDepartamento", "selectProvincia", "selectDistrito"),
        cargarTiposDocumento(),
        cargarSexo(),
        cargarEstadoCivil(),
        cargarCargosPostulacion(),
        cargarTiposPension()
    ]).then(() => {

        cargarDatosPersonalesDesdeStorage();

        $('#form-content').off('.dp');

        $('#form-content').on('change.dp input.dp', 'input, select, textarea', function () {
            guardarDatosPersonalesEnStorage();
        });

        $('#form-content').on('change.dp', 'input[name="sistemaPension"]', function () {
            if (this.checked) {
                $('input[name="sistemaPension"]').not(this).prop('checked', false);
            }
            guardarDatosPersonalesEnStorage();
        });

    }).catch(err => {
        alert("Error al cargar algunos datos del formulario");
    });
}

window.inicializarDatosPersonales = inicializarDatosPersonales;
window.cargarDatosPersonalesDesdeStorage = cargarDatosPersonalesDesdeStorage;
window.guardarDatosPersonalesEnStorage = guardarDatosPersonalesEnStorage;

function obtenerUbigeos(selectDepartamentoId, selectProvinciaId, selectDistritoId) {
    return $.ajax({
        url: '/Utils/ListarUbigeos',
        type: 'GET',
        dataType: 'json'
    }).then(({ data }) => {

        UBIGEOS_DATA = data;

        llenarSelectDepartamento(data, selectDepartamentoId, selectProvinciaId, selectDistritoId);

        return data;
    }).catch(err => {
        console.error('Error al obtener ubigeos:', err);
        throw err; // Propaga el error a Promise.all
    });
}

function llenarSelectDepartamento(ubigeos, selectDepartamentoId, selectProviciaId, selectDistritoId, defaultValues = 'none', callback = null) {
    if (defaultValues === 'none') {
        $('#' + selectDepartamentoId).empty();
    } else if (defaultValues === 'yes') {
        $('#' + selectDepartamentoId).find('option').not(':first').remove();
    } else {
        $('#' + selectDepartamentoId).empty();
    }
    $('#' + selectDepartamentoId).append('<option value="">--Seleccionar--</option>');
    let departamentos = [];
    ubigeos.forEach(ubigeo => {
        if (!departamentos.some(dep => dep.cod_dep_sunat === ubigeo.cod_dep_sunat)) {
            departamentos.push({
                cod_dep_sunat: ubigeo.cod_dep_sunat,
                desc_dep_sunat: ubigeo.desc_dep_sunat
            });
        }
    });
    departamentos.forEach(dep => {
        $('#' + selectDepartamentoId).append(
            $('<option>', { value: dep.cod_dep_sunat, text: dep.desc_dep_sunat })
        );
    });

    if (callback) {
        callback();
    }

    $('#' + selectDepartamentoId).off('change').on('change', function () {
        let departamentoSeleccionado = $(this).val();

        $('#' + selectDistritoId).empty().append('<option value="">--Seleccionar--</option>');

        llenarSelectProvincias(ubigeos, departamentoSeleccionado, selectProviciaId, selectDistritoId, defaultValues);

        if (!restaurandoDatos) {
            guardarDatosPersonalesEnStorage();
        }
    });
}

function llenarSelectProvincias(ubigeos, cod_dep_sunat, selectProvinciaId, selectDistritoId, defaultValues = 'none', callback = null) {
    if (defaultValues === 'none') {
        $('#' + selectProvinciaId).empty();
    } else if (defaultValues === 'yes') {
        $('#' + selectProvinciaId).find('option').not(':first').remove();
    } else {
        $('#' + selectProvinciaId).empty();
    }
    $('#' + selectProvinciaId).append('<option value="">--Seleccionar--</option>');

    $('#' + selectDistritoId).empty().append('<option value="">--Seleccionar--</option>');

    let provincias = ubigeos.filter(u => u.cod_dep_sunat === cod_dep_sunat)
        .map(u => ({
            cod_prov_sunat: u.cod_prov_sunat,
            desc_prov_sunat: u.desc_prov_sunat
        }));
    let provinciasUnicas = [...new Set(provincias.map(p => JSON.stringify(p)))].map(p => JSON.parse(p));
    provinciasUnicas.forEach(prov => {
        $('#' + selectProvinciaId).append(
            $('<option>', { value: prov.cod_prov_sunat, text: prov.desc_prov_sunat })
        );
    });

    if (callback) {
        callback();
    }

    $('#' + selectProvinciaId).off('change').on('change', function () {
        let provinciaSeleccionada = $(this).val();

        llenarSelectDistritos(ubigeos, provinciaSeleccionada, selectDistritoId, defaultValues);

        if (!restaurandoDatos) {
            guardarDatosPersonalesEnStorage();
        }
    });
}

function llenarSelectDistritos(ubigeos, cod_prov_sunat, selectDistritoId, defaultValues = 'none', callback = null) {
    if (defaultValues === 'none') {
        $('#' + selectDistritoId).empty();
    } else if (defaultValues === 'yes') {
        $('#' + selectDistritoId).find('option').not(':first').remove();
    } else {
        $('#' + selectDistritoId).empty();
    }
    $('#' + selectDistritoId).append('<option value="">--Seleccionar--</option>');
    let distritos = ubigeos.filter(u => u.cod_prov_sunat === cod_prov_sunat)
        .map(u => ({
            idUbigeo: u.idUbigeo,
            desc_ubigeo_sunat: u.desc_ubigeo_sunat
        }));
    distritos.forEach(dist => {
        $('#' + selectDistritoId).append(
            $('<option>', { value: dist.idUbigeo, text: dist.desc_ubigeo_sunat })
        );
    });

    if (callback) {
        callback();
    }

    $('#' + selectDistritoId).off('change').on('change', function () {
        if (!restaurandoDatos) {
            guardarDatosPersonalesEnStorage();
        }
    });
}

function cargarTiposDocumento() {
    return $.ajax({
        url: '/Utils/ListarTiposDocumento',
        type: 'GET',
        dataType: 'json'
    }).then(({ success, data }) => {
        if (!success) {
            alert('No se pudieron cargar los tipos de documento');
            return;
        }
        const $select = $('#tipoDocumento')
            .empty()
            .append('<option selected disabled>--Seleccionar--</option>');
        data.forEach(({ idTipoDocumento, nombre }) => {
            $select.append(`<option value="${idTipoDocumento}">${nombre}</option>`);
        });
    }).catch(() => {
        alert('Error de conexión al cargar tipos de documento');
    });
}

function cargarSexo() {
    return $.ajax({
        url: '/Utils/ListarSexo',
        type: 'GET',
        dataType: 'json'
    }).then(response => {
        if (response.success) {
            const select = $('#sexo');
            select.empty().append('<option value="">--Seleccionar--</option>');
            response.data.forEach(item => {
                select.append(`<option value="${item.idSexo}">${item.nombre}</option>`);
            });
        }
    }).catch(() => {
        alert('Error al cargar sexo');
    });
}

function cargarEstadoCivil() {
    return $.ajax({
        url: '/Utils/ListarEstadoCivil',
        type: 'GET',
        dataType: 'json'
    }).then(response => {
        if (response.success) {
            const select = $('#estadocivil');
            select.empty().append('<option value="">--Seleccionar--</option>');
            response.data.forEach(item => {
                select.append(`<option value="${item.idEstadoCivil}">${item.nombre}</option>`);
            });
        }
    }).catch(() => {
        alert('Error al cargar estado civil');
    });
}

function cargarCargosPostulacion() {
    return $.ajax({
        url: '/Utils/ListarCargosPostulacion',
        type: 'GET',
        dataType: 'json'
    }).then(response => {
        if (response.success) {
            const select = $('#cargoPostulacion');
            select.empty().append('<option value="">--Seleccionar--</option>');
            response.data.forEach(item => {
                select.append(`<option value="${item.idCargo}">${item.cargo}</option>`);
            });
        }
    }).catch(() => {
        alert('Error al cargar cargos de postulación');
    });
}

function cargarTiposPension() {
    return $.ajax({
        url: '/Utils/ListarTiposPension',
        type: 'GET',
        dataType: 'json'
    }).then(response => {
        if (response.success) {
            const contenedor = $('#contenedorPensiones');
            contenedor.empty();
            response.data.forEach(item => {
                const checkboxId = `pension_${item.idSistemaPension}`;
                contenedor.append(`
                    <div class="form-check form-check-inline">
                        <input class="form-check-input x-checkbox-pension" type="checkbox"
                               name="sistemaPension" id="${checkboxId}" value="${item.idSistemaPension}">
                        <label class="form-check-label" for="${checkboxId}">${item.nombre}</label>
                    </div>
                `);
            });
            $('#contenedorPensiones .x-checkbox-pension').on('change', function () {
                if (this.checked) {
                    $('#contenedorPensiones .x-checkbox-pension').not(this).prop('checked', false);
                }
            });
        }
    }).catch(() => {
        alert('Error al cargar sistemas de pensión');
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("fechaNacimiento");
    if (input && typeof configurarFechaMaximaHoy === 'function') {
        configurarFechaMaximaHoy(input);
    }
});