"use client";
import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  plugins,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = ({ accounts }: DoughnutChartProps) => {
  const data = {
    labels: ["Bank 1", "Bank 2", "Bank 3"],
    datasets: [
      {
        label: "Amount",
        data: [300, 500.35, 200],
        backgroundColor: ["#1944ff", "#2878f9", "#7ebfff"],
        hoverOffset: 4,
      },
    ],
  };
  return (
    <Doughnut
      data={data}
      options={{
        cutout: "70%",
        plugins: { legend: { display: false } },
      }}
    />
  );
};

export default DoughnutChart;
