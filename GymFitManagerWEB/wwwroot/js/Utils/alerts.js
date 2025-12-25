
function showSuccess(message, redirectUrl = null) {
    return Swal.fire({
        title: '¡Éxito!',
        text: message,
        icon: 'success',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#198754',
        timer: 4000,
        timerProgressBar: true
    }).then(() => {
        if (redirectUrl) {
            window.location.href = redirectUrl;
        }
    });
}

function showError(message) {
    return Swal.fire({
        title: 'Error',
        text: message,
        icon: 'error',
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#dc3545'
    });
}

function showWarning(message) {
    return Swal.fire({
        title: 'Atención',
        text: message,
        icon: 'warning',
        confirmButtonText: 'Revisar',
        confirmButtonColor: '#ffc107'
    });
}

function showConfirmation(title, message) {
    return Swal.fire({
        title: title,
        text: message,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Sí',
        cancelButtonText: 'No',
        confirmButtonColor: '#198754',
        cancelButtonColor: '#dc3545'
    });
}

function showSuccessToast(message, redirectUrl = null) {
    return Swal.fire({
        icon: 'success',
        title: message,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        background: '#28a745',
        color: '#fff',
        customClass: {
            popup: 'bg-success text-white',
            title: 'text-white'
        },
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    }).then(() => {
        if (redirectUrl) {
            window.location.href = redirectUrl;
        }
    });
}
function showWarningToast(message, redirectUrl = null) {
    return Swal.fire({
        icon: 'warning',
        title: message,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        background: 'rgba(255, 230, 150, 0.6)',
        color: '#000',
        customClass: {
            popup: 'text-dark',
            title: 'text-dark'
        },
        didOpen: (toast) => {
            // Icono de alerta en negro
            const icon = toast.querySelector('.swal2-icon.swal2-warning');
            if (icon) {
                icon.style.borderColor = '#000';
                icon.style.color = '#000';
            }

            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    }).then(() => {
        if (redirectUrl) {
            window.location.href = redirectUrl;
        }
    });
}
