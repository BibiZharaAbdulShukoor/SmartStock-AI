import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { ChartColumnIncreasing, ArrowRight } from "lucide-react";
import categoriesData from "../../data/categoriesData";

const CATEGORIES_KEY = "smartstock_categories";

// =====================================
// GET CATEGORIES FROM LOCAL STORAGE
// =====================================

function getCategories() {
  try {
    const saved = localStorage.getItem(CATEGORIES_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : categoriesData;
    }

    return categoriesData;
  } catch (error) {
    console.error("Error loading categories:", error);
    return categoriesData;
  }
}

// =====================================
// SPLIT CATEGORY NAME INTO TWO LINES
// =====================================

function splitLabel(name) {
  const words = String(name || "Unnamed")
    .trim()
    .split(/\s+/);

  if (words.length === 1) {
    return [words[0], ""];
  }

  let firstLine = "";
  let secondLine = "";

  // Divide words into two balanced lines
  words.forEach((word) => {
    if (!firstLine || firstLine.length <= secondLine.length) {
      firstLine += (firstLine ? " " : "") + word;
    } else {
      secondLine += (secondLine ? " " : "") + word;
    }
  });

  return [firstLine, secondLine];
}

// =====================================
// CUSTOM X-AXIS LABEL
// =====================================

function CustomXAxisTick({ x, y, payload }) {
  const [firstLine, secondLine] = splitLabel(payload.value);

  return (
    <g transform={`translate(${x},${y})`}>
      <text textAnchor="middle" fill="var(--text-secondary)" fontSize={10}>
        <tspan x="0" dy="12">
          {firstLine}
        </tspan>

        {secondLine && (
          <tspan x="0" dy="13">
            {secondLine}
          </tspan>
        )}
      </text>
    </g>
  );
}

// =====================================
// CATEGORY OVERVIEW
// =====================================

export default function CategoryOverview() {
  const [categories, setCategories] = useState(getCategories);

  const [isDark, setIsDark] = useState(
    document.documentElement.getAttribute("data-theme") === "dark",
  );

  // =====================================
  // UPDATE CATEGORIES
  // =====================================

  useEffect(() => {
    const updateCategories = () => {
      setCategories(getCategories());
    };

    window.addEventListener("storage", updateCategories);
    window.addEventListener("focus", updateCategories);
    window.addEventListener("smartstock:data-updated", updateCategories);

    return () => {
      window.removeEventListener("storage", updateCategories);
      window.removeEventListener("focus", updateCategories);
      window.removeEventListener("smartstock:data-updated", updateCategories);
    };
  }, []);

  // =====================================
  // DETECT THEME CHANGES
  // =====================================

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.getAttribute("data-theme") === "dark");
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  // =====================================
  // DYNAMIC CHART DATA
  // =====================================

  const chartData = useMemo(() => {
    return categories
      .map((category) => ({
        name: category.name || "Unnamed",
        dresses: Math.max(0, Number(category.totalDresses) || 0),
      }))
      .sort((a, b) => b.dresses - a.dresses)
      .slice(0, 8);
  }, [categories]);

  // =====================================
  // CHART COLORS
  // =====================================

  const chartText = isDark ? "#B8AD9B" : "#51483D";
  const chartMuted = isDark ? "#B8AD9B" : "#81796E";
  const chartBorder = isDark ? "#403727" : "#EDE3D0";
  const chartCursor = isDark ? "#30291E" : "#FBF7F0";
  const tooltipBackground = isDark ? "#211E18" : "#FFFFFF";

  // =====================================
  // UI
  // =====================================

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-colors duration-300">
      {/* HEADER */}

      <div className="mb-5 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-[var(--heading)]">
          <ChartColumnIncreasing className="text-[var(--primary)]" />
          Category Overview
        </h2>

        <Link
          to="/admin/categories/list"
          className="flex items-center gap-1 text-sm font-semibold text-[var(--primary)] transition hover:opacity-80"
        >
          View Details
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* CHART */}

      <div className="h-[290px] w-full">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 20,
                right: 8,
                left: -15,
                bottom: 5,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={true}
                stroke={chartBorder}
              />

              <XAxis
                dataKey="name"
                tick={<CustomXAxisTick />}
                axisLine={{ stroke: chartBorder }}
                tickLine={false}
                interval={0}
                height={45}
              />

              <YAxis
                allowDecimals={false}
                tick={{
                  fill: chartMuted,
                  fontSize: 11,
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                cursor={{ fill: chartCursor }}
                contentStyle={{
                  borderRadius: "12px",
                  border: `1px solid ${chartBorder}`,
                  backgroundColor: tooltipBackground,
                  color: isDark ? "#F5F0E6" : "#292521",
                }}
                labelStyle={{
                  color: isDark ? "#F5F0E6" : "#292521",
                }}
                itemStyle={{
                  color: isDark ? "#D6B36A" : "#C5963D",
                }}
              />

              <Bar
                dataKey="dresses"
                name="Total Dresses"
                fill="var(--primary)"
                radius={[7, 7, 0, 0]}
                barSize={38}
                label={{
                  position: "top",
                  fill: chartText,
                  fontSize: 11,
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
            <ChartColumnIncreasing
              size={34}
              className="text-[var(--text-secondary)]"
            />

            <p className="text-sm font-medium text-[var(--heading)]">
              No category data available
            </p>

            <p className="text-xs text-[var(--text-secondary)]">
              Add categories to see the chart.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
