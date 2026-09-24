import React, { useEffect, useState } from "react";
import {
    closeNotification,
    subscribeToNotifications
} from "../services/notificationService";

const toastStyles = {
    error: {
        background: "rgba(127, 29, 29, 0.94)",
        border: "1px solid rgba(248, 113, 113, 0.7)",
        iconBackground: "rgba(248, 113, 113, 0.18)",
        iconColor: "#fef2f2"
    },
    success: {
        background: "rgba(20, 83, 45, 0.94)",
        border: "1px solid rgba(134, 239, 172, 0.7)",
        iconBackground: "rgba(34, 197, 94, 0.18)",
        iconColor: "#ecfdf5"
    },
    warning: {
        background: "rgba(120, 53, 15, 0.94)",
        border: "1px solid rgba(253, 186, 116, 0.7)",
        iconBackground: "rgba(251, 146, 60, 0.18)",
        iconColor: "#fff7ed"
    },
    info: {
        background: "rgba(30, 64, 175, 0.94)",
        border: "1px solid rgba(147, 197, 253, 0.7)",
        iconBackground: "rgba(96, 165, 250, 0.18)",
        iconColor: "#eff6ff"
    }
};

const toastIcons = {
    error: "⚠",
    success: "✓",
    warning: "!",
    info: "i"
};

export default function GlobalNotification() {
    const [notification, setNotification] = useState({
        show: false,
        type: "info",
        message: "",
        closing: false
    });

    useEffect(() => {
        const unsubscribe = subscribeToNotifications(setNotification);
        return unsubscribe;
    }, []);

    if (!notification.show) {
        return null;
    }

    const activeToast = toastStyles[notification.type] || toastStyles.info;

    return (
        <>
            <style>
                {`
                    @keyframes toastSlideIn {
                        from {
                            opacity: 0;
                            transform: translateX(30px);
                        }
                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    @keyframes toastSlideOut {
                        from {
                            opacity: 1;
                            transform: translateX(0);
                        }
                        to {
                            opacity: 0;
                            transform: translateX(24px);
                        }
                    }

                    .global-toast-enter {
                        animation: toastSlideIn 0.35s ease forwards;
                    }

                    .global-toast-exit {
                        animation: toastSlideOut 0.35s ease forwards;
                    }
                `}
            </style>

            <div
                role="alert"
                aria-live="assertive"
                className={
                    notification.closing
                        ? "global-toast-exit"
                        : "global-toast-enter"
                }
                style={{
                    position: "fixed",
                    top: "90px",
                    right: "25px",
                    zIndex: 9999,
                    width: "min(400px, calc(100vw - 40px))",
                    maxWidth: "calc(100vw - 40px)",
                    borderRadius: "14px",
                    background: activeToast.background,
                    border: activeToast.border,
                    boxShadow: "0 20px 40px rgba(15, 23, 42, 0.45)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    overflow: "hidden"
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "14px 16px",
                        color: "#f8fafc"
                    }}
                >
                    <div
                        style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "15px",
                            fontWeight: "700",
                            background: activeToast.iconBackground,
                            color: activeToast.iconColor,
                            boxShadow:
                                "inset 0 1px 2px rgba(255,255,255,0.2)"
                        }}
                    >
                        {toastIcons[notification.type] || "i"}
                    </div>

                    <div
                        style={{
                            flex: 1,
                            fontSize: "14px",
                            fontWeight: "600",
                            lineHeight: 1.45,
                            color: "#f8fafc"
                        }}
                    >
                        {notification.message}
                    </div>

                    <button
                        type="button"
                        onClick={closeNotification}
                        aria-label="Close notification"
                        style={{
                            border: "none",
                            background: "transparent",
                            color: "rgba(255,255,255,0.9)",
                            cursor: "pointer",
                            fontSize: "22px",
                            lineHeight: 1,
                            padding: "0",
                            marginLeft: "2px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "20px",
                            height: "20px"
                        }}
                    >
                        ×
                    </button>
                </div>
            </div>
        </>
    );
}
