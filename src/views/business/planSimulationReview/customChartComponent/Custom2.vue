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
    color: [
      "#4EA8FF",
      "#3A81C7",
      "#11467E",
      "#6BA5E8",
      "#2E5F8A",
      "#7FB3ED",
      "#FFA94D",
      "#51CF66",
    ],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    legend: {
      data: ["方案A", "方案B", "方案C", "方案D"],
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
      data: ["启动阶段", "执行阶段", "监控阶段", "评估阶段", "总结阶段"],
      axisLabel: {
        color: "#ffffff",
      },
      axisLine: {
        lineStyle: {
          color: "#4EA8FF",
        },
      },
    },
    yAxis: {
      type: "value",
      axisLabel: {
        color: "#ffffff",
      },
      axisLine: {
        lineStyle: {
          color: "#4EA8FF",
        },
      },
      splitLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.2)",
        },
      },
    },
    series: [
      {
        name: "方案A",
        type: "bar",
        data: [95, 88, 92, 85, 90],
      },
      {
        name: "方案B",
        type: "bar",
        data: [88, 92, 85, 90, 87],
      },
      {
        name: "方案C",
        type: "bar",
        data: [76, 85, 88, 82, 84],
      },
      {
        name: "方案D",
        type: "bar",
        data: [92, 87, 90, 88, 91],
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
