// ─── Vectify – Main Plugin Thread ───────────────────────────────────────────
// Runs in Figma's main thread. Communicates with the UI iframe via messages.

figma.showUI(__html__, { width: 380, height: 560, themeColors: true });

figma.ui.onmessage = async (msg) => {
  // ── Insert traced SVG into the canvas ──────────────────────────────────────
  if (msg.type === 'insert-svg') {
    try {
      const svgString = msg.svg;

      // createNodeFromSvg parses the SVG and creates editable vector children
      // inside a FrameNode on the current page.
      const node = figma.createNodeFromSvg(svgString);
      node.name = msg.name || 'Traced Vector';

      figma.currentPage.appendChild(node);

      // Center the newly created node in the current viewport
      figma.viewport.scrollAndZoomIntoView([node]);

      // Select it so the user can immediately edit it
      figma.currentPage.selection = [node];

      figma.ui.postMessage({ type: 'insert-success' });
    } catch (err) {
      figma.ui.postMessage({
        type: 'insert-error',
        message: String(err),
      });
    }
    return;
  }

  // ── Close plugin ───────────────────────────────────────────────────────────
  if (msg.type === 'close-plugin') {
    figma.closePlugin();
  }
};
