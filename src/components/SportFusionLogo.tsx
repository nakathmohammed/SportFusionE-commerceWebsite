import symbol from "@/imports/SPORTFUSION_S_SYMBOL.png"
import fullReference from "@/imports/SPORTFUSION_FULL_REFERENCE.png"
import headerLogo from "../assets/sportfusion-header-logo.png"

interface Props {
  variant: "header" | "loading" | "footer"
}

export default function SportFusionLogo({ variant }: Props) {
  if (variant === "header") {
    return (
      <div
        className="sportfusion-logo sportfusion-logo-header"
        role="img"
        aria-label="SportFusion"
      >
        <img className="sportfusion-header-art" src={headerLogo} alt="" />
      </div>
    )
  }

  if (variant === "footer") {
    return (
      <div
        className="sportfusion-logo sportfusion-logo-footer"
        role="img"
        aria-label="SportFusion — Multiple Brands. One Destination."
      >
        <img
          className="sportfusion-footer-reference"
          src={fullReference}
          alt=""
        />
      </div>
    )
  }

  return (
    <div
      className={`sportfusion-logo sportfusion-logo-${variant}`}
      role="img"
      aria-label="SportFusion"
    >
      <img
        src={symbol}
        alt=""
        decoding="sync"
        fetchPriority="high"
        draggable="false"
      />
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
  )
}
