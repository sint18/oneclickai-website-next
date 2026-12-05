import Image from "next/image"
import type { CSSProperties, ReactNode } from "react"
import { Check, Play, Plus, Square } from "lucide-react"

import {
  desktopAppNewRecapLabel,
  desktopAppRecaps,
  desktopBatchDemo,
  desktopBatchStatusLabels,
  desktopRecapActiveStage,
  desktopRecapStages,
  desktopRunningDemo,
  desktopRunningPanels,
  desktopSetupDemo,
  desktopSetupTabs,
  desktopStills,
  desktopVoiceProfiles,
} from "@/lib/site-content"
import { cn } from "@/lib/utils"

const editingTabs = desktopSetupTabs.slice(0, 3)
const previewSubtitle = desktopRunningDemo.narration[0].text
const writtenNarration = desktopRunningDemo.narration.slice(0, 2)
const runningEpisodeProgress = 46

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

function ScreenHeader({
  title,
  meta,
  action,
}: {
  title: string
  meta: ReactNode
  action: ReactNode
}) {
  return (
    <div className="app-screen__header">
      <div className="app-screen__heading">
        <strong>{title}</strong>
        <span>{meta}</span>
      </div>
      {action}
    </div>
  )
}

function Sidebar({ children }: { children: ReactNode }) {
  return (
    <div className="app-screen__sidebar">
      <span className="app-screen__new">
        <Plus aria-hidden="true" />
        {desktopAppNewRecapLabel}
      </span>
      <ul>{children}</ul>
    </div>
  )
}

function StageCard({ status, timeLeft }: { status: string; timeLeft: string }) {
  return (
    <div className="app-screen__card">
      <ol className="app-screen__stages">
        {desktopRecapStages.map((stage, index) => {
          const isDone = index < desktopRecapActiveStage
          return (
            <li
              className={cn(
                isDone && "is-done",
                index === desktopRecapActiveStage && "is-active"
              )}
              key={stage}
            >
              <span aria-hidden="true" />
              <em>
                {isDone ? <Check aria-hidden="true" /> : null}
                {stage}
              </em>
            </li>
          )
        })}
      </ol>
      <div className="app-screen__status">
        <span>{status}</span>
        <span>{timeLeft}</span>
      </div>
    </div>
  )
}

function PanelHeading({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="app-screen__panel-heading">
      <strong>{title}</strong>
      <span>{meta}</span>
    </div>
  )
}

function Segmented({
  options,
  active,
}: {
  options: readonly string[]
  active: number
}) {
  return (
    <span className="app-screen__segmented">
      {options.map((option, index) => (
        <span className={cn(index === active && "is-active")} key={option}>
          {option}
        </span>
      ))}
    </span>
  )
}

function RecapPanels() {
  const { source, narration } = desktopRunningPanels

  return (
    <div className="app-screen__panels">
      <section className="app-screen__card app-screen__card--source">
        <PanelHeading meta={source.meta} title={source.title} />
        <ul className="app-screen__lines">
          {source.lines.map((line) => (
            <li key={line.time}>
              <time>{line.time}</time>
              <span lang="zh">{line.text}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="app-screen__card">
        <PanelHeading meta={narration.meta} title={narration.title} />
        <ul className="app-screen__lines">
          {writtenNarration.map((line, index) => (
            <li key={line.text}>
              <time>{narration.times[index]}</time>
              <span>{line.text}</span>
            </li>
          ))}
          <li aria-hidden="true">
            <time>{narration.times[writtenNarration.length]}</time>
            <span className="app-screen__skeleton">
              <i />
              <i />
            </span>
          </li>
        </ul>
      </section>
    </div>
  )
}

export function RunningScreen() {
  return (
    <div className="app-screen app-screen--running">
      <Sidebar>
        {desktopAppRecaps.map((recap) => (
          <li
            className={cn(recap.progress !== null && "is-active")}
            key={recap.title}
          >
            <Still sizes="6rem" src={recap.still} priority />
            <span className="app-screen__recap-text">
              <span>{recap.title}</span>
              {recap.progress !== null ? (
                <ProgressBar value={recap.progress} />
              ) : null}
            </span>
          </li>
        ))}
      </Sidebar>
      <div className="app-screen__main">
        <ScreenHeader
          action={
            <span className="app-screen__ghost-button">
              {desktopRunningDemo.cancelLabel}
            </span>
          }
          meta={desktopRunningDemo.meta}
          title={desktopRunningDemo.film}
        />
        <StageCard
          status={desktopRunningDemo.step}
          timeLeft={desktopRunningDemo.timeLeft}
        />
        <RecapPanels />
      </div>
    </div>
  )
}

export function SetupScreen() {
  return (
    <div className="app-screen app-screen--setup">
      <ScreenHeader
        action={
          <span className="app-screen__link">
            {desktopSetupDemo.changeFilmLabel}
          </span>
        }
        meta={
          <>
            <b>{desktopSetupDemo.readyLabel}</b> · {desktopSetupDemo.filmMeta}
          </>
        }
        title={desktopSetupDemo.film}
      />
      <div className="app-screen__setup-body">
        <div className="app-screen__setup-preview">
          <div className="app-screen__preview">
            <Image
              alt=""
              fill
              sizes="(max-width: 52rem) 100vw, 40vw"
              src={desktopStills.lastHarbor}
            />
            <span className="app-screen__subtitle">{previewSubtitle}</span>
          </div>
          <span className="app-screen__ghost-button">
            <Play aria-hidden="true" />
            {desktopSetupDemo.sampleLabel}
          </span>
          <small>{desktopSetupDemo.previewNote}</small>
        </div>
        <div className="app-screen__panel">
          <div className="app-screen__tabs">
            {editingTabs.map((tab, index) => (
              <span className={cn(index === 0 && "is-active")} key={tab.name}>
                {tab.name}
              </span>
            ))}
          </div>
          <div className="app-screen__fields">
            <div className="app-screen__field">
              <span>{desktopSetupDemo.languageLabel}</span>
              <Segmented active={0} options={desktopSetupDemo.languages} />
            </div>
            <div className="app-screen__field">
              <span>{desktopSetupDemo.voiceLabel}</span>
              <ul className="app-screen__voices">
                {desktopVoiceProfiles.map((voice, index) => {
                  const isActive = index === 0
                  return (
                    <li className={cn(isActive && "is-active")} key={voice}>
                      <span className="app-screen__play" aria-hidden="true">
                        {isActive ? <Square /> : <Play />}
                      </span>
                      {voice}
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="app-screen__field">
              <span>{desktopSetupDemo.lengthLabel}</span>
              <Segmented
                active={desktopSetupDemo.activeLength}
                options={desktopSetupDemo.lengths}
              />
            </div>
          </div>
          <div className="app-screen__panel-foot">
            <span>
              {desktopSetupDemo.estimate}
              <small>{desktopSetupDemo.rememberNote}</small>
            </span>
            <span className="app-screen__primary">
              {desktopSetupDemo.action}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function BatchScreen() {
  const segmentCount = desktopBatchDemo.episodes.length

  return (
    <div className="app-screen app-screen--batch">
      <Sidebar>
        {desktopBatchDemo.episodes.map((episode) => (
          <li className={`is-${episode.status}`} key={episode.name}>
            <Still sizes="6rem" src={episode.still} />
            <span className="app-screen__recap-text">
              <span>{episode.name}</span>
              {episode.status === "running" ? (
                <ProgressBar value={runningEpisodeProgress} />
              ) : null}
              <small>{desktopBatchStatusLabels[episode.status]}</small>
            </span>
          </li>
        ))}
      </Sidebar>
      <div className="app-screen__main">
        <ScreenHeader
          action={
            <span className="app-screen__ghost-button">
              {desktopBatchDemo.cancelLabel}
            </span>
          }
          meta={`${desktopBatchDemo.title} · ${desktopBatchDemo.meta}`}
          title={desktopBatchDemo.current}
        />
        <div className="app-screen__summary">
          <span>{desktopBatchDemo.summary}</span>
          <span
            className="app-screen__segments"
            aria-hidden="true"
            style={
              {
                "--segments": segmentCount,
                "--progress": `${runningEpisodeProgress}%`,
              } as CSSProperties
            }
          >
            {desktopBatchDemo.episodes.map((episode) => (
              <i className={`is-${episode.status}`} key={episode.name} />
            ))}
          </span>
          <span>{desktopBatchDemo.timeLeft}</span>
        </div>
        <StageCard
          status={desktopBatchDemo.step}
          timeLeft={desktopBatchDemo.videoTimeLeft}
        />
        <RecapPanels />
      </div>
    </div>
  )
}
