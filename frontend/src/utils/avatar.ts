/** Cores derivadas da paleta Acelera RH */
const AVATAR_COLORS = [
  "bg-acelera-navy",
  "bg-acelera-deep",
  "bg-acelera-blue",
  "bg-acelera-red",
  "bg-acelera-gray",
  "bg-acelera-navy/80",
  "bg-acelera-deep/90",
  "bg-acelera-blue/90",
] as const;

export function getInitials(nome: string): string {
  const parts = nome.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getAvatarColor(nome: string): string {
  let hash = 0;
  for (let i = 0; i < nome.length; i++) {
    hash = nome.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
