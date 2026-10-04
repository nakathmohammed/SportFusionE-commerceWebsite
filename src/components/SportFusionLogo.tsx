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
      <span className="sportfusion-copy" aria-hidden="true">
        <span className="sportfusion-wordmark">
          <span className="sf-logo-sport">SPORT</span>
          <span className="sf-logo-fusion">FUSION</span>
        </span>
        <svg
          className="sportfusion-rule"
          viewBox="0 0 100 6"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M1 2.2C27 1.1 70 1.25 99 3.9" />
        </svg>
        <span className="sportfusion-tagline">
          Multiple Brands. One Destination.
        </span>
      </span>
    </div>
  );
}
