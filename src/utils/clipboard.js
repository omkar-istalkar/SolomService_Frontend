import { showNotification } from "../services/notificationService";

/**
 * Copies text to the clipboard with fallback support and toast feedback.
 * Security: Never logs the copied text (especially secrets) to the console.
 *
 * @param {string} text - The text to copy
 * @param {string} label - Friendly label for the toast notification
 * @returns {Promise<boolean>}
 */
export async function copyToClipboard(text, label = "Item") {
  if (!text) {
    showNotification("error", `Nothing to copy for ${label.toLowerCase()}.`);
    return false;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      textArea.setAttribute("readonly", "");
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);
      if (!successful) {
        throw new Error("execCommand copy returned false");
      }
    }

    showNotification("success", `${label} copied to clipboard!`);
    return true;
  } catch (error) {
    showNotification("error", `Failed to copy ${label.toLowerCase()} to clipboard.`);
    return false;
  }
}
