'use client';

import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// ลงทะเบียนคอมโพเนนต์ที่จำเป็นของ Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function MoviesDashboardPage() {
  const [graph01Data, setGraph01Data] = useState<any[]>([]);
  const [graph02Data, setGraph02Data] = useState<any[]>([]);
  const [graph03Data, setGraph03Data] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllCharts() {
      try {
        const [res1, res2, res3] = await Promise.all([
          fetch('/api/graph01'),
          fetch('/api/graph02'),
          fetch('/api/graph03'),
        ]);

        const [data1, data2, data3] = await Promise.all([
          res1.json(),
          res2.json(),
          res3.json(),
        ]);

        setGraph01Data(Array.isArray(data1) ? data1 : []);
        setGraph02Data(Array.isArray(data2) ? data2 : []);
        setGraph03Data(Array.isArray(data3) ? data3 : []);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchAllCharts();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-lg font-medium text-slate-600">กำลังโหลดข้อมูลกราฟ...</p>
      </div>
    );
  }

  // ข้อมูลกราฟที่ 1: แนวโน้มรายได้รวมทั่วโลกรายปี (Line Chart)
  const lineChartData = {
    labels: graph01Data.map((item) => item.release_year ?? item.Year),
    datasets: [
      {
        label: 'รายได้รวมทั่วโลก (USD)',
        data: graph01Data.map((item) => Number(item.sum_total_gross ?? 0)),
        borderColor: 'rgb(37, 99, 235)',
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        tension: 0.3,
        fill: true,
      },
    ],
  };

  // ข้อมูลกราฟที่ 2: สัดส่วนรายได้ Top 10 ค่ายภาพยนตร์ (Doughnut Chart)
  const doughnutChartData = {
    labels: graph02Data.map((item) => item.Distributor),
    datasets: [
      {
        label: 'รายได้รวมทั่วโลก (USD)',
        data: graph02Data.map((item) => Number(item.sum_total_gross ?? 0)),
        backgroundColor: [
          '#2563eb',
          '#16a34a',
          '#eab308',
          '#dc2626',
          '#9333ea',
          '#0891b2',
          '#ea580c',
          '#4f46e5',
          '#db2777',
          '#65a30d',
        ],
        borderWidth: 1,
      },
    ],
  };

  // ข้อมูลกราฟที่ 3: เปรียบเทียบรายได้ในประเทศ vs ทั่วโลกของ Top 10 ภาพยนตร์ (Grouped Bar Chart)
  const barChartData = {
    labels: graph03Data.map((item) => item.Title),
    datasets: [
      {
        label: 'รายได้ในสหรัฐฯ (Domestic Sales)',
        data: graph03Data.map((item) =>
          Number(item.domestic_sales ?? item['Domestic Sales (in $)'] ?? 0)
        ),
        backgroundColor: 'rgba(249, 115, 22, 0.85)',
      },
      {
        label: 'รายได้รวมทั่วโลก (World Wide Sales)',
        data: graph03Data.map((item) =>
          Number(item.worldwide_sales ?? item['World Wide Sales (in $)'] ?? 0)
        ),
        backgroundColor: 'rgba(16, 185, 129, 0.85)',
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="rounded-xl bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-800">
            Hollywood Grossing Movies Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            แสดงผลข้อมูลสถิติรายได้ภาพยนตร์ฮอลลีวูดจาก API ทั้ง 3 เส้น (graph01, graph02, graph03)
          </p>
        </header>

        {/* กราฟที่ 1: Line Chart เต็มความกว้าง */}
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-700">
            1. แนวโน้มรายได้รวมทั่วโลกแยกตามปีที่เข้าฉาย (API: /api/graph01)
          </h2>
          <div className="h-[350px] w-full">
            <Line
              data={lineChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } },
              }}
            />
          </div>
        </section>

        {/* กราฟที่ 2 และ 3: แบ่ง 2 คอลัมน์ */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-700">
              2. สัดส่วนรายได้รวม Top 10 ค่ายภาพยนตร์ (API: /api/graph02)
            </h2>
            <div className="flex h-[380px] w-full items-center justify-center">
              <Doughnut
                data={doughnutChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { position: 'right' } },
                }}
              />
            </div>
          </section>

          <section className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-700">
              3. เปรียบเทียบรายได้ในประเทศ vs ทั่วโลก Top 10 เรื่อง (API: /api/graph03)
            </h2>
            <div className="h-[380px] w-full">
              <Bar
                data={barChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { position: 'top' } },
                }}
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}