import { useMemo, useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { ContractStatusItem, ContractStatusKey } from '@/types/clm'

interface DonutChartDatum extends ContractStatusItem {
  fill: string
}

interface DonutTooltipProps {
  active?: boolean
  payload?: ReadonlyArray<{
    payload?: DonutChartDatum
  }>
  theme: 'dark' | 'light'
}

function DonutTooltipContent({ active, payload, theme }: DonutTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  const datum = payload[0]?.payload
  if (!datum) {
    return null
  }

  const isDarkChart = theme === 'dark'

  return (
    <div
      className="w-[140px] rounded-xl border px-3.5 py-2.5 opacity-100"
      style={{
        backgroundColor: isDarkChart ? '#FFFDF7' : '#241B17',
        color: isDarkChart ? '#1C1917' : '#FFFDF9',
        borderColor: isDarkChart ? '#E5DEC9' : '#463730',
        boxShadow: isDarkChart
          ? '0 12px 28px -6px rgba(0, 0, 0, 0.45)'
          : '0 12px 28px -6px rgba(28, 20, 16, 0.35)',
      }}
    >
      <div className="flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: datum.fill }}
        />
        <span className="truncate text-xs font-semibold leading-tight">{datum.label}</span>
      </div>
      <div className="mt-1.5 text-lg font-bold leading-none tabular-nums">
        {datum.count}
      </div>
      <div
        className="mt-0.5 text-[11px] font-medium"
        style={{ color: isDarkChart ? '#57534E' : '#E7D8CE' }}
      >
        Contracts
      </div>
    </div>
  )
}

interface StatusDonutChartProps {
  data: ContractStatusItem[]
  total: number
  colors: Record<ContractStatusKey, string>
  dark?: boolean
  tooltipTheme?: 'dark' | 'light'
  totalLabel?: string
  size?: number
  innerRadius?: number
  outerRadius?: number
  onSliceClick?: (item: ContractStatusItem) => void
}

export function StatusDonutChart({
  data,
  total,
  colors,
  dark = true,
  tooltipTheme,
  totalLabel = 'total',
  size = 176,
  innerRadius = 56,
  outerRadius = 78,
  onSliceClick,
}: StatusDonutChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const resolvedTooltipTheme = tooltipTheme ?? (dark ? 'dark' : 'light')

  const chartData: DonutChartDatum[] = useMemo(
    () =>
      data.map((item) => ({
        ...item,
        fill: colors[item.key],
      })),
    [data, colors],
  )

  // Place tooltip cleanly outside the donut ring so it never overlaps the centered total
  const tooltipPosition = useMemo(() => {
    const tooltipWidth = 140
    const centeredX = Math.round((size - tooltipWidth) / 2)

    if (hoveredIndex === null || total <= 0 || !data[hoveredIndex]) {
      return { x: centeredX, y: size + 10 }
    }

    let cumulative = 0
    for (let i = 0; i < hoveredIndex; i += 1) {
      cumulative += data[i].count
    }
    const midFraction = (cumulative + data[hoveredIndex].count / 2) / total
    const theta = -Math.PI / 2 + midFraction * Math.PI * 2
    const ux = Math.cos(theta)
    const uy = Math.sin(theta)

    if (ux > 0.65 && Math.abs(uy) < 0.65) {
      return {
        x: size + 12,
        y: Math.round(size / 2 - 38),
      }
    }

    if (uy < 0) {
      return {
        x: centeredX,
        y: -86,
      }
    }

    return {
      x: centeredX,
      y: size + 10,
    }
  }, [hoveredIndex, data, total, size])

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center">
        <span
          className={
            dark
              ? 'text-2xl font-bold tracking-tight text-white tabular-nums'
              : 'text-2xl font-bold tracking-tight text-slate-900 tabular-nums'
          }
        >
          {total}
        </span>
        <span className={dark ? 'text-[11px] text-slate-400' : 'text-[11px] text-slate-500'}>
          {totalLabel}
        </span>
      </div>

      <div className="donut-roll-enter relative z-20 h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart style={{ overflow: 'visible' }}>
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              paddingAngle={1.5}
              stroke="none"
              startAngle={90}
              endAngle={-270}
              isAnimationActive
              animationBegin={0}
              animationDuration={900}
              animationEasing="ease-out"
              onMouseEnter={(_entry, index) => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={(_entry, index) => {
                const item = data[index]
                if (onSliceClick && item) {
                  onSliceClick(item)
                }
              }}
              style={{ cursor: onSliceClick ? 'pointer' : 'default' }}
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.key}
                  fill={entry.fill}
                  className={onSliceClick ? 'cursor-pointer outline-none' : 'outline-none'}
                />
              ))}
            </Pie>
            <Tooltip
              position={tooltipPosition}
              allowEscapeViewBox={{ x: true, y: true }}
              wrapperStyle={{ zIndex: 50, outline: 'none', pointerEvents: 'none' }}
              content={(tooltipProps) => (
                <DonutTooltipContent
                  active={tooltipProps.active}
                  payload={tooltipProps.payload as ReadonlyArray<{ payload?: DonutChartDatum }>}
                  theme={resolvedTooltipTheme}
                />
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
