import logoColor from "../assets/acelera_logo_cor.png";
import logoPb from "../assets/acelera_logo_pb.png";

type BrandLogoProps = {
  /**
   * `color` — logo colorido (`acelera_logo_cor.png`) para fundos claros ou brancos
   * `on-dark` — logo PB em branco via CSS, para fundo azul marinho sem caixa branca
   */
  variant?: "color" | "on-dark";
  className?: string;
};

export function BrandLogo({ variant = "color", className = "h-11 w-auto" }: BrandLogoProps) {
  const isOnDark = variant === "on-dark";

  return (
    <img
      src={isOnDark ? logoPb : logoColor}
      alt="Acelera RH"
      className={`object-contain object-left ${className} ${
        isOnDark ? "brightness-0 invert" : ""
      }`}
      draggable={false}
    />
  );
}
