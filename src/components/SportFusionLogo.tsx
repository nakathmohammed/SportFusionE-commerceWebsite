import symbol from "@/imports/SPORTFUSION_S_SYMBOL.png";

interface Props {
  variant: "header" | "loading" | "footer";
}

export default function SportFusionLogo({ variant }: Props) {
  return (
    <div
      className={`sportfusion-logo sportfusion-logo-${variant}`}
      role="img"
      aria-label="SportFusion"
    >
      <img src={symbol} alt="" />
      <span className="sportfusion-wordmark" aria-hidden="true">
        <span className="sf-logo-sport">SPORT</span>
        <span className="sf-logo-fusion">FUSION</span>
      </span>
    </div>
  );
}
