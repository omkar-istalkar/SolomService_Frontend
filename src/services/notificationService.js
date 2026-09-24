const listeners = new Set();

const durationMap = {
    error: 4000,
    success: 3500,
    warning: 4500,
    info: 3500
};

let notification = {
    show: false,
    type: "info",
    message: "",
    closing: false
};

let dismissTimer = null;

const emit = () => {
    listeners.forEach((listener) => listener({ ...notification }));
};

export const showNotification = (type = "info", message = "") => {
    if (!message) return;

    if (dismissTimer) {
        clearTimeout(dismissTimer);
        dismissTimer = null;
    }

    notification = {
        show: true,
        type,
        message,
        closing: false
    };

    emit();

    dismissTimer = setTimeout(() => {
        closeNotification();
    }, durationMap[type] || 4000);
};

export const closeNotification = () => {
    if (!notification.show) return;

    notification = {
        ...notification,
        closing: true
    };

    emit();

    setTimeout(() => {
        notification = {
            show: false,
            type: "info",
            message: "",
            closing: false
        };
        emit();
    }, 350);
};

export const subscribeToNotifications = (listener) => {
    listeners.add(listener);
    listener({ ...notification });

    return () => {
        listeners.delete(listener);
    };
};

export const getCurrentNotification = () => ({ ...notification });
