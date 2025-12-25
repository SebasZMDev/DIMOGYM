let tablaSocios;

$(document).ready(function () {
    inicializarTabla();
});

function inicializarTabla() {
    if ($.fn.DataTable.isDataTable('#tablaSocios')) {
        $('#tablaSocios').DataTable().destroy();
    }

    tablaSocios = $('#tablaSocios').DataTable({
        processing: true,
        serverSide: false, 
        responsive: true,
        autoWidth: false,
        pageLength: 10,
        lengthMenu: [10, 25, 50, 100],
        order: [[0, "asc"]], 
        dom: '<"row"<"col-sm-12 col-md-6"l><"col-sm-12 col-md-6 text-end mb-3"f>>t<"row"<"col-sm-12 col-md-5"i><"col-sm-12 col-md-7"p>>',

        ajax: {
            url: '/Socios/ListarSocios',
            type: 'GET',
            dataSrc: '', 
            error: function (xhr, error, code) {
                console.error("Error al cargar socios:", error);
            }
        },

        columns: [
            {
                data: null,
                title: 'Nombre Completo',
                render: function (data, type, row) {
                    return `${row.nombre} ${row.apellido}`;
                }
            },
            { data: 'dni', title: 'DNI', className: 'text-center' },
            {
                data: 'celular',
                title: 'Celular',
                className: 'text-center',

            },
            {
                data: 'telefono',
                title: 'Teléfono',
                className: 'text-center',

            },
            {
                data: 'email',
                title: 'Email',
                className: 'text-center',
                render: function (data) { return data || '-'; }
            },
            {
                data: 'fechaNacimiento',
                title: 'F. Nacimiento',
                className: 'text-center',
                render: function (data) {
                    if (!data) return '-';
                        return new Date(data).toLocaleDateString('es-PE');
                }
            },
            {
                data: 'activo',
                title: 'Estado',
                className: 'text-center',
                render: function (data) {
                    return data
                        ? '<span class="badge bg-success">Activo</span>'
                        : '<span class="badge bg-danger">Inactivo</span>';
                }
            },
            {   
                data: 'nombreMembresia',
                title: 'Membresia',
                className: 'text-center',

            },
            {
                data: null,
                title: 'Acciones',
                orderable: false,
                className: 'text-center',
                render: function (data, type, row) {
                    return `
                        <div class="btn-group btn-group-sm">
                            <button class="btn btn-outline-primary btn-editar" data-id="${row.idSocio}" title="Editar">
                                <i class="bi bi-pencil-square"></i>
                            </button>
                            <button class="btn btn-outline-danger btn-eliminar" data-id="${row.idSocio}" title="Eliminar">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>`;
                }
            }
        ],

        language: {
            url: '//cdn.datatables.net/plug-ins/1.13.7/i18n/es-ES.json'
        }
    });
}
// socios.js
$('#modalSocio').on('shown.bs.modal', function () {
    // Reiniciar el wizard al paso 1
    currentStep = 1;
    updateStep();

    // Limpiar campos del formulario anterior
    document.getElementById("formRegistroAdmin").reset();
});