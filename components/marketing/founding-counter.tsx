"use client"

import { useSyncExternalStore } from "react"

const tickIntervalMs = 1000

function subscribeToClock(onTick: () => void) {
  const timer = window.setInterval(onTick, tickIntervalMs)
  return () => window.clearInterval(timer)
}

function currentSecond() {
  return Math.floor(Date.now() / tickIntervalMs)
}

function noSecondOnServer() {
  return null
}

function useCurrentSecond() {
  return useSyncExternalStore(subscribeToClock, currentSecond, noSecondOnServer)
}

function splitRemaining(totalSeconds: number) {
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

function twoDigits(value: number) {
  return String(value).padStart(2, "0")
}

function formatInVisitorLocale(isoDate: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoDate))
}

function toSecond(isoDate: string) {
  return Math.floor(new Date(isoDate).getTime() / tickIntervalMs)
}

function subscribeOnce() {
  return () => {}
}

function isOnClient() {
  return true
}

function isOnServer() {
  return false
}

export function ReleaseDate({
  releaseAt,
  fallbackLabel,
}: {
  releaseAt: string
  fallbackLabel: string
}) {
  const mounted = useSyncExternalStore(subscribeOnce, isOnClient, isOnServer)

  return (
    <time dateTime={releaseAt}>
      {mounted ? formatInVisitorLocale(releaseAt) : fallbackLabel}
    </time>
  )
}

export function FoundingCountdown({ releaseAt }: { releaseAt: string }) {
  const nowSecond = useCurrentSecond()
  const remaining = nowSecond === null ? null : Math.max(toSecond(releaseAt) - nowSecond, 0)

  if (remaining === 0) {
    return <span className="founding-countdown">Pre-order ဈေး ပြီးသွားပါပြီ</span>
  }

  const parts = remaining === null ? null : splitRemaining(remaining)

  return (
    <span className="founding-countdown" role="timer" aria-live="off">
      <span>Pre-order ဈေး ကျန်ချိန်</span>
      <span className="founding-countdown__clock">
        <span>{parts ? parts.days : "–"}</span>
        <small>ရက်</small>
        <span>
          {parts
            ? `${twoDigits(parts.hours)}:${twoDigits(parts.minutes)}:${twoDigits(parts.seconds)}`
            : "––:––:––"}
        </span>
      </span>
    </span>
  )
}
