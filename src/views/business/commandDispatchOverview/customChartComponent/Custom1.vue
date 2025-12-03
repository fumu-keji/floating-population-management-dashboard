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
      "#7BB8F0",
      "#1E4A7C",
      "#8FC5F5",
    ],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#4EA8FF",
      textStyle: {
        color: "#ffffff",
      },
    },
    legend: {
      data: ["巡逻轨迹", "应急轨迹", "支援轨迹"],
      textStyle: {
        color: "#ffffff",
      },
      top: 10,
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
          color: "#4EA8FF",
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
          color: "#4EA8FF",
        },
      },
      axisLabel: {
        color: "#ffffff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.2)",
        },
      },
    },
    series: [
      {
        name: "巡逻轨迹",
        type: "line",
        smooth: true,
        data: [120, 132, 101, 134, 90, 230, 210],
        lineStyle: {
          width: 3,
        },
        areaStyle: {
          opacity: 0.3,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(78, 168, 255, 0.8)",
            },
            {
              offset: 1,
              color: "rgba(78, 168, 255, 0.1)",
            },
          ]),
        },
      },
      {
        name: "应急轨迹",
        type: "line",
        smooth: true,
        data: [220, 182, 191, 234, 290, 330, 310],
        lineStyle: {
          width: 3,
        },
        areaStyle: {
          opacity: 0.3,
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
      {
        name: "支援轨迹",
        type: "line",
        smooth: true,
        data: [150, 232, 201, 154, 190, 330, 410],
        lineStyle: {
          width: 3,
        },
        areaStyle: {
          opacity: 0.3,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(17, 70, 126, 0.8)",
            },
            {
              offset: 1,
              color: "rgba(17, 70, 126, 0.1)",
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
