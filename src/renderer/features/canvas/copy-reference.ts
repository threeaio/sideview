// Verweis auf ein Bild in die Ablage (Knopf an der Marke, Sprachbefehl „… kopieren“). Text: shared/image-reference.ts.

import type { CanvasState } from "../../../shared/contracts.ts";
import { imageReference } from "../../../shared/image-reference.ts";
import { canvasService } from "./canvas-service.ts";

export async function copyImageReference(state: CanvasState, itemId: string): Promise<boolean> {
  const item = state.items.find((i) => i.id === itemId);
  if (!item) return false;
  try {
    // Nicht navigator.clipboard: die App erlaubt der Oberfläche nur das Mikrofon, das Schreiben scheitert still.
    await canvasService.copyText(imageReference(state.name, item));
    return true;
  } catch {
    return false;
  }
}
