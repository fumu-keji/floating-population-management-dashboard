<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    color: ["#3A81C7", "#4EA8FF", "#11467E"],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#3A81C7",
      textStyle: {
        color: "#ffffff",
      },
    },
    legend: {
      data: ["高风险", "中风险", "低风险"],
      textStyle: {
        color: "#ffffff",
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"],
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
      axisLabel: {
        color: "#ffffff",
      },
    },
    yAxis: {
      type: "value",
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
      axisLabel: {
        color: "#ffffff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(255,255,255,0.1)",
        },
      },
    },
    series: [
      {
        name: "高风险",
        type: "line",
        stack: "Total",
        data: [2, 3, 5, 8, 12, 9, 6],
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(237, 125, 49, 0.8)",
            },
            {
              offset: 1,
              color: "rgba(237, 125, 49, 0.1)",
            },
          ]),
        },
      },
      {
        name: "中风险",
        type: "line",
        stack: "Total",
        data: [5, 8, 12, 15, 18, 14, 10],
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(255, 192, 0, 0.8)",
            },
            {
              offset: 1,
              color: "rgba(255, 192, 0, 0.1)",
            },
          ]),
        },
      },
      {
        name: "低风险",
        type: "line",
        stack: "Total",
        data: [10, 15, 20, 25, 30, 28, 22],
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(58, 129, 199, 0.8)",
            },
            {
              offset: 1,
              color: "rgba(58, 129, 199, 0.1)",
            },
          ]),
        },
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
