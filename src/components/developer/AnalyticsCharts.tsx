import { motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useMenu } from '../../context/MenuContext'

const chartColors = {
  gold: '#c9a962',
  glow: '#e8a86a',
  cream: '#f5f0e8',
}

const tooltipStyle = {
  backgroundColor: 'rgba(26, 24, 22, 0.95)',
  border: '1px solid rgba(201, 169, 98, 0.2)',
  borderRadius: '12px',
  color: '#f5f0e8',
}

export function AnalyticsCharts() {
  const { analytics } = useMenu()

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <ChartPanel
        title="Menu Popularity"
        subtitle="Top viewed items"
        index={0}
      >
        <BarChart
          data={analytics.menuPopularity}
          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(201,169,98,0.08)" />
          <XAxis
            dataKey="name"
            tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval={0}
            angle={-25}
            textAnchor="end"
            height={60}
          />
          <YAxis
            tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey="views" fill={chartColors.gold} radius={[6, 6, 0, 0]} opacity={0.85} />
        </BarChart>
      </ChartPanel>

      <ChartPanel
        title="Category Performance"
        subtitle="Orders by category"
        index={1}
      >
        <BarChart
          data={analytics.categoryPerformance}
          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(201,169,98,0.08)" />
          <XAxis
            dataKey="category"
            tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey="orders" fill={chartColors.gold} radius={[6, 6, 0, 0]} opacity={0.85} />
        </BarChart>
      </ChartPanel>

      <ChartPanel title="Traffic Overview" subtitle="Weekly visits" index={2}>
        <AreaChart
          data={analytics.trafficOverview}
          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="grad-traffic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={chartColors.glow} stopOpacity={0.35} />
              <stop offset="100%" stopColor={chartColors.gold} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(201,169,98,0.08)" />
          <XAxis
            dataKey="day"
            tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="visits"
            stroke={chartColors.gold}
            fill="url(#grad-traffic)"
            strokeWidth={2}
          />
        </AreaChart>
      </ChartPanel>

      <ChartPanel
        title="Restaurant Activity"
        subtitle="Hourly peak times"
        index={3}
      >
        <AreaChart
          data={analytics.restaurantActivity}
          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="grad-activity" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={chartColors.glow} stopOpacity={0.35} />
              <stop offset="100%" stopColor={chartColors.gold} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(201,169,98,0.08)" />
          <XAxis
            dataKey="hour"
            tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="activity"
            stroke={chartColors.gold}
            fill="url(#grad-activity)"
            strokeWidth={2}
          />
        </AreaChart>
      </ChartPanel>
    </div>
  )
}

function ChartPanel({
  title,
  subtitle,
  index,
  children,
}: {
  title: string
  subtitle: string
  index: number
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="glass-panel rounded-2xl p-5"
    >
      <h3 className="font-display text-lg text-cream">{title}</h3>
      <p className="text-xs text-cream/45">{subtitle}</p>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
