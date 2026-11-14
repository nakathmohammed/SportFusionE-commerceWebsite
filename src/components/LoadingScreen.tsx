import { useEffect, useState } from "react"
import SportFusionLogo from "./SportFusionLogo"
import heroBackground from "@/imports/hero_BG.png"
import logoSymbol from "@/imports/SPORTFUSION_S_SYMBOL.png"

interface Props {
  onReady: () => void
  onComplete: () => void
}

type IntroPhase = "reveal" | "pause" | "loading" | "ready" | "entering"

export default function LoadingScreen({ onReady, onComplete }: Props) {
  const [phase, setPhase] = useState<IntroPhase>("reveal")

  useEffect(() => {
    let active = true
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    const revealDuration = reducedMotion ? 500 : 1850
    const loadingDelay = reducedMotion ? 750 : 2300
    const loadingDuration = reducedMotion ? 700 : 1300

    const loadAsset = (src: string) =>
      new Promise<void>((resolve) => {
        const image = new Image()
        image.onload = () => resolve()
        image.onerror = () => resolve()
        image.src = src
        if (image.complete) resolve()
      })

    const assets = Promise.allSettled([
      loadAsset(heroBackground),
      loadAsset(logoSymbol),
      document.fonts?.ready ?? Promise.resolve(),
    ])
    const safetyTimeout = new Promise<void>((resolve) =>
      window.setTimeout(resolve, 3500),
    )
    const assetsReady = Promise.race([
      assets.then(() => undefined),
      safetyTimeout,
    ])

    const pauseTimer = window.setTimeout(() => {
      if (active) setPhase("pause")
    }, revealDuration)

    const loadingTimer = window.setTimeout(() => {
      if (!active) return
      setPhase("loading")
      Promise.all([
        assetsReady,
        new Promise<void>((resolve) =>
          window.setTimeout(resolve, loadingDuration),
        ),
      ]).then(() => {
        if (!active) return
        setPhase("ready")
        onReady()
      })
    }, loadingDelay)

    return () => {
      active = false
      window.clearTimeout(pauseTimer)
      window.clearTimeout(loadingTimer)
    }
  }, [onReady])

  const enterSite = () => {
    if (phase !== "ready") return
    setPhase("entering")
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    window.setTimeout(onComplete, reducedMotion ? 450 : 1000)
  }

  return (
    <div
      className={`sf-intro sf-intro-${phase}`}
      role="button"
      tabIndex={phase === "ready" ? 0 : -1}
      aria-label={
        phase === "ready" ? "Enter SportFusion" : "SportFusion intro is loading"
      }
      aria-busy={phase !== "ready" && phase !== "entering"}
      onClick={enterSite}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          enterSite()
        }
      }}
    >
      <img
        className="sf-intro-background"
        src={heroBackground}
        alt=""
        decoding="async"
        fetchPriority="high"
        draggable="false"
      />
      <div className="sf-intro-shade" />
      <div className="sf-intro-light sf-intro-light-left" />
      <div className="sf-intro-light sf-intro-light-right" />

      <div className="sf-intro-content">
        <div className="sf-intro-logo">
          <SportFusionLogo variant="loading" />
        </div>

        <div className="sf-intro-progress" aria-hidden="true">
          <span />
        </div>

        <p className="sf-intro-status" aria-live="polite">
          {phase === "loading"
            ? "PREPARING YOUR EXPERIENCE"
            : phase === "ready" || phase === "entering"
              ? "CLICK ANYWHERE TO ENTER"
              : "\u00A0"}
        </p>
        {phase === "ready" && (
          <span className="sf-intro-enter-line" aria-hidden="true" />
        )}
      </div>

      <div className="sf-intro-blast" aria-hidden="true" />
      <div className="sf-intro-wipe" aria-hidden="true" />
    </div>
  )
}
