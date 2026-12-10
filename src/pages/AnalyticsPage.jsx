import { useMemo, useState } from "react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Archive,
  BellRing,
  CalendarDays,
  CircleDollarSign,
  HandCoins,
  Star,
} from "lucide-react";

const periods = ["Last 7 Days", "Last 30 Days", "This Month"];
const dataByPeriod = {
  "Last 7 Days": {
    bookings: 362,
    orders: 68,
    donations: 68400,
    revenue: 129500,
    bookingTrend: [
      { label: "Mon", value: 42 },
      { label: "Tue", value: 58 },
      { label: "Wed", value: 49 },
      { label: "Thu", value: 72 },
      { label: "Fri", value: 61 },
      { label: "Sat", value: 88 },
      { label: "Sun", value: 75 },
    ],
    orderTrend: [
      { label: "Mon", value: 13 },
      { label: "Tue", value: 16 },
      { label: "Wed", value: 12 },
      { label: "Thu", value: 20 },
      { label: "Fri", value: 18 },
      { label: "Sat", value: 25 },
      { label: "Sun", value: 21 },
    ],
    donationTrend: [
      { label: "Mon", amount: 12000 },
      { label: "Tue", amount: 17500 },
      { label: "Wed", amount: 14800 },
      { label: "Thu", amount: 22600 },
      { label: "Fri", amount: 19400 },
      { label: "Sat", amount: 31800 },
      { label: "Sun", amount: 28400 },
    ],
  },
  "Last 30 Days": {
    bookings: 1428,
    orders: 256,
    donations: 245000,
    revenue: 485000,
    bookingTrend: [
      { label: "1–7 Oct", value: 310 },
      { label: "8–14 Oct", value: 420 },
      { label: "15–21 Oct", value: 490 },
      { label: "22–28 Oct", value: 398 },
    ],
    orderTrend: [
      { label: "1–7 Oct", value: 53 },
      { label: "8–14 Oct", value: 72 },
      { label: "15–21 Oct", value: 81 },
      { label: "22–28 Oct", value: 66 },
    ],
    donationTrend: [
      { label: "Week 1 (1–7 Oct)", amount: 45000 },
      { label: "Week 2 (8–14 Oct)", amount: 62000 },
      { label: "Week 3 (15–21 Oct)", amount: 78000 },
      { label: "Week 4 (22–28 Oct)", amount: 60000 },
    ],
  },
  "This Month": {
    bookings: 1286,
    orders: 231,
    donations: 219500,
    revenue: 438000,
    bookingTrend: [
      { label: "Week 1", value: 284 },
      { label: "Week 2", value: 376 },
      { label: "Week 3", value: 421 },
      { label: "Week 4", value: 205 },
    ],
    orderTrend: [
      { label: "Week 1", value: 48 },
      { label: "Week 2", value: 63 },
      { label: "Week 3", value: 74 },
      { label: "Week 4", value: 46 },
    ],
    donationTrend: [
      { label: "Week 1", amount: 41000 },
      { label: "Week 2", amount: 58500 },
      { label: "Week 3", amount: 72000 },
      { label: "Week 4", amount: 48000 },
    ],
  },
};
const popularPujas = [
  ["Maha Rudrabhishek Puja", 482],
  ["Special Ganesh Archana", 340],
  ["Navagraha Shanti Puja", 265],
  ["Satyanarayan Katha", 198],
  ["Mahamrityunjaya Jaap", 143],
];
const formatCurrency = (value) =>
  `\u20B9${Number(value).toLocaleString("en-IN")}`;

function CardHeading({ title, subtitle, legend, tone = "gold" }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="text-[15px] font-semibold tracking-tight text-temple-heading">
          {title}
        </h2>
        <p className="mt-0.5 text-[10px] text-temple-brown">{subtitle}</p>
      </div>
      {legend && (
        <span className="mt-1 inline-flex items-center gap-1.5 text-[9px] font-semibold text-temple-brown">
          <i
            className={`size-2 rounded-sm ${tone === "muted" ? "bg-[#dfb05f]" : "bg-temple-gold"}`}
          />
          {legend}
        </span>
      )}
    </div>
  );
}

function SummaryCard({ label, value, Icon, blue = false }) {
  return (
    <article className="temple-card flex min-h-[82px] items-center justify-between gap-3 px-4 py-3 sm:px-[18px]">
      <div className="min-w-0">
        <p className="text-[9px] font-semibold tracking-wide text-temple-brown">
          {label}
        </p>
        <p className="mt-1.5 break-words text-[22px] font-bold leading-tight tracking-tight text-temple-ink">
          {value}
        </p>
      </div>
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-lg ${blue ? "bg-[#dce5fa] text-[#3c568c]" : "bg-temple-cream text-[#684600]"}`}
      >
        <Icon size={18} strokeWidth={1.8} />
      </span>
    </article>
  );
}

function BarOverview({
  title,
  subtitle,
  legend,
  data,
  color,
  footerLeft,
  footerRight,
}) {
  return (
    <section className="temple-card min-w-0 p-4 sm:p-[18px]">
      <CardHeading
        title={title}
        subtitle={subtitle}
        legend={legend}
        tone={color === "#dfb05f" ? "muted" : "gold"}
      />
      <div className="mt-4 h-[190px] w-full sm:h-[205px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 16, right: 0, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              stroke="#ecebe7"
              strokeDasharray="2 3"
            />
            <XAxis
              dataKey="label"
              axisLine={{ stroke: "#e7e5e0" }}
              tickLine={false}
              tick={{ fill: "#655b4c", fontSize: 9, fontWeight: 600 }}
              dy={9}
            />
            <YAxis hide />
            <Tooltip
              cursor={{ fill: "#faf7f0" }}
              contentStyle={{
                border: "1px solid #eee9df",
                borderRadius: 10,
                fontSize: 11,
              }}
              formatter={(value) => [
                value.toLocaleString("en-IN"),
                title.startsWith("Bookings") ? "Bookings" : "Orders",
              ]}
            />
            <Bar
              dataKey="value"
              fill={color}
              radius={[4, 4, 0, 0]}
              maxBarSize={34}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#f8f7f4] px-3 py-2.5 text-[9px] text-temple-brown">
        <span>{footerLeft}</span>
        <b className="text-[#8b6208]">{footerRight}</b>
      </div>
    </section>
  );
}

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("Last 30 Days");
  const data = dataByPeriod[period];
  const maxPujaBookings = useMemo(
    () => Math.max(...popularPujas.map(([, count]) => count)),
    [],
  );

  return (
    <div className="p-4 pb-8 sm:px-6 sm:py-6 lg:px-7">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-temple-ink sm:text-[24px]">
            Analytics
          </h1>
          <p className="mt-0.5 text-[11px] text-temple-brown">
            Overview of your temple&apos;s bookings, orders and donations.
          </p>
        </div>
        <div
          className="flex items-center gap-1 rounded-xl border border-[#efeee9] bg-white p-1 shadow-sm"
          role="group"
          aria-label="Analytics date range"
        >
          <CalendarDays
            className="mx-2 text-temple-brown"
            size={15}
            aria-hidden="true"
          />
          {periods.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPeriod(item)}
              aria-pressed={period === item}
              className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[9px] font-semibold transition-colors sm:px-3 ${period === item ? "bg-temple-gold text-[#493200]" : "text-temple-brown hover:bg-[#f7f4ed]"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryCard
          label="TOTAL PUJA BOOKINGS"
          value={data.bookings.toLocaleString("en-IN")}
          Icon={BellRing}
        />
        <SummaryCard
          label="TOTAL PRASAD ORDERS"
          value={data.orders.toLocaleString("en-IN")}
          Icon={Archive}
        />
        <SummaryCard
          label="TOTAL DONATIONS"
          value={formatCurrency(data.donations)}
          Icon={HandCoins}
        />
        <SummaryCard
          label="TOTAL REVENUE"
          value={formatCurrency(data.revenue)}
          Icon={CircleDollarSign}
          blue
        />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <BarOverview
          title="Bookings Overview"
          subtitle={`Puja bookings trend (${period})`}
          legend="Completed & Scheduled"
          data={data.bookingTrend}
          color="#f0ad20"
          footerLeft={
            <>
              Peak week:{" "}
              <b>
                {
                  data.bookingTrend.reduce((peak, week) =>
                    week.value > peak.value ? week : peak,
                  ).label
                }
              </b>
            </>
          }
          footerRight={`${data.bookings.toLocaleString("en-IN")} Total Bookings`}
        />
        <BarOverview
          title="Orders Overview"
          subtitle={`Prasad orders volume (${period})`}
          legend="Orders Dispatched"
          data={data.orderTrend}
          color="#dfb05f"
          footerLeft={
            <>
              Average fulfillment: <b>1.4 days</b>
            </>
          }
          footerRight={`${data.orders.toLocaleString("en-IN")} Dispatched Boxes`}
        />
      </div>

      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(260px,1fr)]">
        <section className="temple-card min-w-0 p-4 sm:p-[18px]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <CardHeading
              title="Donation Overview"
              subtitle="Donation amounts received over time"
            />
            <div className="mt-1 flex items-center gap-3 text-[9px] font-semibold text-temple-brown">
              <span className="inline-flex items-center gap-1.5">
                <i className="size-2 rounded-full bg-[#8a6300]" />
                General Seva
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="size-2 rounded-full bg-[#efae24]" />
                Annadanam
              </span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <strong className="text-[27px] font-bold tracking-tight text-temple-ink">
              {formatCurrency(data.donations)}
            </strong>
            <span className="text-[10px] text-temple-brown">
              collected in {period.toLowerCase()}
            </span>
          </div>
          <div className="mt-1 h-[185px] w-full sm:h-[205px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={data.donationTrend}
                margin={{ top: 12, right: 4, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="donationFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#efae24" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#efae24" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  vertical={false}
                  stroke="#ecebe7"
                  strokeDasharray="2 3"
                />
                <XAxis
                  dataKey="label"
                  axisLine={{ stroke: "#e7e5e0" }}
                  tickLine={false}
                  tick={{ fill: "#655b4c", fontSize: 9, fontWeight: 600 }}
                  dy={9}
                  interval={0}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    border: "1px solid #eee9df",
                    borderRadius: 10,
                    fontSize: 11,
                  }}
                  formatter={(value) => [formatCurrency(value), "Donations"]}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="none"
                  fill="url(#donationFill)"
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#8a6300"
                  strokeWidth={2.5}
                  dot={{
                    r: 4,
                    fill: "#fff",
                    stroke: "#8a6300",
                    strokeWidth: 2.5,
                  }}
                  activeDot={{ r: 6 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#f7f6f3] p-3">
              <div className="flex items-center justify-between gap-2 text-[9px] font-semibold text-temple-brown">
                <span>General Seva Fund</span>
                <span className="text-[#8b6208]">63.2%</span>
              </div>
              <strong className="mt-1 block text-[16px] font-bold">
                {formatCurrency(Math.round(data.donations * 0.632))}
              </strong>
            </div>
            <div className="rounded-lg bg-[#f7f6f3] p-3">
              <div className="flex items-center justify-between gap-2 text-[9px] font-semibold text-temple-brown">
                <span>Annadanam Offering</span>
                <span className="text-[#8b6208]">36.8%</span>
              </div>
              <strong className="mt-1 block text-[16px] font-bold">
                {formatCurrency(Math.round(data.donations * 0.368))}
              </strong>
            </div>
          </div>
        </section>

        <section className="temple-card min-w-0 p-4 sm:p-[18px]">
          <div className="flex items-start justify-between gap-3">
            <CardHeading
              title="Popular Puja"
              subtitle="Top 5 most booked Pujas"
            />
            <Star size={17} className="mt-1 shrink-0 text-[#8b6208]" />
          </div>
          <ol className="mt-8 flex flex-col gap-5">
            {popularPujas.map(([name, count], index) => (
              <li key={name} className="min-w-0">
                <div className="mb-1 flex items-center gap-2">
                  <span
                    className={`grid size-[19px] shrink-0 place-items-center rounded-full text-[9px] font-bold ${index === 0 ? "bg-[#ffdda6] text-[#7b5100]" : "bg-[#ececea] text-[#4d4d4a]"}`}
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[11px] font-semibold text-[#333432]">
                    {name}
                  </span>
                  <span className="shrink-0 rounded-full bg-[#efefed] px-2 py-0.5 text-[9px] text-[#555650]">
                    {Math.round((count * data.bookings) / 1428)} Bookings
                  </span>
                </div>
                <div className="ml-[27px] h-1.5 overflow-hidden rounded-full bg-[#e9e9e6]">
                  <div
                    className="h-full rounded-full bg-temple-gold"
                    style={{ width: `${(count / maxPujaBookings) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
