'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'

import { monthLabel } from '../../../lib/dashboard'
import { getMonthlyUserRegistrations } from '../../../services/api'
import type { ActivityItem } from '../../../types/dashboard'

function isActivityList(value: unknown): value is ActivityItem[] {
  return Array.isArray(value)
    && value.length === 6
    && value.every((item) => (
      typeof item?.month === 'string'
      && /^\d{4}-\d{2}$/.test(item.month)
      && typeof item.value === 'number'
      && Number.isFinite(item.value)
      && item.value >= 0
    ))
}

export default function ActivityChart() {
  const [activity, setActivity] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await getMonthlyUserRegistrations()
        const rows: unknown = response.data?.data?.monthly_registrations

        if (!isActivityList(rows)) {
          throw new Error('Format data pertumbuhan pengguna dari server tidak valid.')
        }

        if (!cancelled) setActivity(rows)
      } catch (err: unknown) {
        if (cancelled) return

        console.error('Monthly user registrations error:', err)
        const responseMessage = axios.isAxiosError(err)
          ? err.response?.data?.message
          : undefined
        setError(
          typeof responseMessage === 'string'
            ? responseMessage
            : err instanceof Error
              ? err.message
              : 'Data pertumbuhan pengguna gagal dimuat.',
        )
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [retry])

  const hasRegistrations = activity.some((item) => item.value > 0)
  const maxValue = Math.max(...activity.map((item) => item.value), 1)
  const niceMax = Math.ceil(maxValue / 4) * 4
  const yTicks = [1, 0.75, 0.5, 0.25, 0].map((r) => Math.round(niceMax * r))

  const bars = activity.map((item) => ({
    label: monthLabel(item.month),
    value: item.value,
    height: Math.round((item.value / niceMax) * 100),
  }))

  return (
    <section className="d-card">
      <div className="d-card-head">
        <div>
          <h3>Pertumbuhan Pengguna</h3>
          <p>Pengguna baru yang mendaftar setiap bulan</p>
        </div>
        <div className="d-period">
          <span className="d-period-label">6 Bulan</span>
        </div>
      </div>

      {loading ? (
        <div className="d-chart-state" role="status">Memuat data pertumbuhan pengguna...</div>
      ) : error ? (
        <div className="d-chart-state" role="alert">
          <p>{error}</p>
          <button type="button" className="d-chart-retry" onClick={() => setRetry((value) => value + 1)}>
            Coba lagi
          </button>
        </div>
      ) : !hasRegistrations ? (
        <div className="d-chart-state" role="status">
          Belum ada pendaftaran pengguna dalam 6 bulan terakhir.
        </div>
      ) : (
        <div className="d-chart">
          <div className="d-chart-y">
            {yTicks.map((t, i) => (
              <span key={`${t}-${i}`}>{t}</span>
            ))}
          </div>

          <div className="d-chart-area">
            <div className="d-chart-grid">
              <span /><span /><span /><span /><span />
            </div>

            <div
              className="d-bars"
              style={{ gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` }}
            >
              {bars.map((bar, i) => (
                <div className="d-bar-item" key={`${bar.label}-${i}`}>
                  <div className="d-bar-wrap">
                    <div
                      className="d-bar"
                      style={{ height: `${bar.height}%` }}
                      title={`${bar.label}: ${bar.value}`}
                    />
                  </div>
                  <span>{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
