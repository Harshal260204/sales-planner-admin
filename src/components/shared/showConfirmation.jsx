import Swal from "sweetalert2";

export const showConfirmation = (
    title,
    text,
    confirmButtonText,
    cancelButtonText,
    warning = "warning",
    confirmCallback,
    cancelCallback
) => {
    Swal.fire({
        title: title,
        text: text,
        icon: warning,
        showCancelButton: true,
        confirmButtonText: confirmButtonText || "Confirm",
        cancelButtonText: cancelButtonText || "Cancel",
    }).then((result) => {
        if (result.isConfirmed) {
            confirmCallback();
        } else if (result.isDismissed) {
            cancelCallback?.();
        }
    });
};
