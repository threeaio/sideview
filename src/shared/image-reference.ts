// Verweis auf ein Bild zum Einfügen im Chat (5.12.: „eine id oder so in die Ablage kopieren, die ich Claude geben
// kann, damit er weiß, hierum geht es“). Englisch, weil er für den Agenten ist, wie die Texte des MCP-Servers.
// Enthält, was der Agent sofort braucht (Datei, Herkunft), und wie er den Rest holt (sideview_get).

import type { ImageItem } from "./contracts.ts";

export function imageReference(canvas: string, item: Pick<ImageItem, "id" | "title" | "path" | "origin" | "versions">): string {
  const parts = [`Sideview image "${item.title}" (id ${item.id}) on canvas "${canvas}"`, `file ${item.path}`];
  // Bei Dateien ist die Herkunft der Pfad selbst; nur eine andere Quelle (Website, Figma) zählt extra.
  if (item.origin && item.origin.ref !== item.path && item.origin.kind !== "file") parts.push(`from ${item.origin.ref}`);
  if (item.versions?.length) parts.push(`version ${item.versions.length + 1} of ${item.versions.length + 1}`);
  return `${parts.join(", ")}. Details: sideview_get canvas "${canvas}".`;
}
