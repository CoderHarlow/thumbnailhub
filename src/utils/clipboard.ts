/**
 * Copies text to the clipboard. Returns true on success, false otherwise —
 * never throws, so callers can safely show a toast either way.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // Fallback for older / non-secure contexts.
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const succeeded = document.execCommand("copy");
    document.body.removeChild(textArea);
    return succeeded;
  } catch {
    return false;
  }
}
