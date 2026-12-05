import Image from "next/image"
import type { CSSProperties } from "react"
import { Play, Plus } from "lucide-react"

import {
  desktopAppNewRecapLabel,
  desktopAppRecaps,
  desktopBatchDemo,
  desktopBatchStatusLabels,
  desktopRecapActiveStage,
  desktopRecapStages,
  desktopRunningDemo,
  desktopSetupDemo,
  desktopSetupTabs,
  desktopStills,
  desktopVoiceProfiles,
} from "@/lib/site-content"
import { cn } from "@/lib/utils"

const editingTabs = desktopSetupTabs.slice(0, 3)
const previewSubtitle = desktopRunningDemo.narration[0].text

function Still({
  src,
  sizes,
  className,
  priority = false,
}: {
  src: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  return (
    <span className={cn("app-screen__still", className)}>
      <Image alt="" fill priority={priority} sizes={sizes} src={src} />
    </span>
  )
}

function FramePreview({ priority = false }: { priority?: boolean }) {
  return (
    <div className="app-screen__preview">
      <Image
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 52rem) 100vw, 40vw"
        src={desktopStills.lastHarbor}
      />
      <span className="app-screen__subtitle">{previewSubtitle}</span>
    </div>
  )
}

function ProgressBar({ value }: { value: number }) {
  return (
    <span
      className="app-screen__bar"
      style={{ "--progress": `${value}%` } as CSSProperties}
    >
      <i />
    </span>
  )
}

function RecapSidebar() {
  return (
    <div className="app-screen__sidebar">
      <span className="app-screen__new">
        <Plus aria-hidden="true" />
        {desktopAppNewRecapLabel}
      </span>
      <ul>
        {desktopAppRecaps.map((recap) => (
          <li
            className={cn(recap.progress !== null && "is-active")}
            key={recap.title}
          >
            <Still sizes="6rem" src={recap.still} />
            <span className="app-screen__recap-text">
              <span>{recap.title}</span>
              {recap.progress !== null ? (
                <ProgressBar value={recap.progress} />
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function StageTrack() {
  return (
    <ol className="app-screen__stages">
      {desktopRecapStages.map((stage, index) => (
        <li
          className={cn(
            index < desktopRecapActiveStage && "is-done",
            index === desktopRecapActiveStage && "is-active"
          )}
          key={stage}
        >
          <span aria-hidden="true" />
          {stage}
        </li>
      ))}
    </ol>
  )
}

export function RunningScreen() {
  return (
    <div className="app-screen app-screen--running">
      <RecapSidebar />
      <div className="app-screen__main">
        <div className="app-screen__heading">
          <strong>{desktopRunningDemo.film}</strong>
          <span>မြန်မာ · Shoon</span>
        </div>
        <FramePreview priority />
        <StageTrack />
        <div className="app-screen__status">
          <span>{desktopRunningDemo.step}</span>
          <span>{desktopRunningDemo.timeLeft}</span>
        </div>
      </div>
    </div>
  )
}

export function SetupScreen() {
  return (
    <div className="app-screen app-screen--setup">
      <div className="app-screen__setup-preview">
        <div className="app-screen__heading">
          <strong>{desktopSetupDemo.film}</strong>
          <span>{desktopSetupDemo.filmMeta}</span>
        </div>
        <FramePreview />
        <span className="app-screen__ghost-button">
          <Play aria-hidden="true" />
          {desktopSetupDemo.sampleLabel}
        </span>
      </div>
      <div className="app-screen__panel">
        <div className="app-screen__tabs">
          {editingTabs.map((tab, index) => (
            <span className={cn(index === 0 && "is-active")} key={tab.name}>
              {tab.name}
            </span>
          ))}
        </div>
        <ul className="app-screen__voices">
          {desktopVoiceProfiles.map((voice, index) => (
            <li className={cn(index === 0 && "is-active")} key={voice}>
              <span className="app-screen__play" aria-hidden="true">
                <Play />
              </span>
              {voice}
            </li>
          ))}
        </ul>
        <div className="app-screen__panel-foot">
          <span>{desktopSetupDemo.estimate}</span>
          <span className="app-screen__primary">{desktopSetupDemo.action}</span>
        </div>
      </div>
    </div>
  )
}

export function BatchScreen() {
  const segmentCount = desktopBatchDemo.episodes.length

  return (
    <div className="app-screen app-screen--batch">
      <div className="app-screen__heading app-screen__heading--split">
        <strong>{desktopBatchDemo.title}</strong>
        <span className="app-screen__ghost-button">
          {desktopBatchDemo.cancelLabel}
        </span>
      </div>
      <div className="app-screen__summary">
        <span>{desktopBatchDemo.summary}</span>
        <span
          className="app-screen__segments"
          aria-hidden="true"
          style={{ "--segments": segmentCount } as CSSProperties}
        >
          {desktopBatchDemo.episodes.map((episode) => (
            <i className={`is-${episode.status}`} key={episode.name} />
          ))}
        </span>
        <span>{desktopBatchDemo.timeLeft}</span>
      </div>
      <ul className="app-screen__episodes">
        {desktopBatchDemo.episodes.map((episode) => (
          <li className={`is-${episode.status}`} key={episode.name}>
            <Still sizes="7rem" src={episode.still} />
            <span className="app-screen__episode-name">{episode.name}</span>
            {episode.status === "running" ? (
              <span className="app-screen__episode-progress">
                <ProgressBar value={46} />
                <small>{desktopBatchStatusLabels.running}</small>
              </span>
            ) : (
              <small className="app-screen__chip">
                {desktopBatchStatusLabels[episode.status]}
              </small>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
