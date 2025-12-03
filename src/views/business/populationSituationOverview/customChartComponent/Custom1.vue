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
      "#3A81C7",
      "#4EA8FF",
      "#11467E",
      "#2E7CD6",
      "#5B9BD5",
      "#70AD47",
      "#FFC000",
      "#ED7D31",
    ],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#3A81C7",
      textStyle: {
        color: "#ffffff",
      },
    },
    legend: {
      data: ["流入人口", "流出人口"],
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
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
      axisLine: {
        lineStyle: {
          color: "#3A81C7",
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
          color: "#3A81C7",
        },
      },
      axisLabel: {
        color: "#ffffff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(58, 129, 199, 0.2)",
        },
      },
    },
    series: [
      {
        name: "流入人口",
        type: "line",
        smooth: true,
        data: [320, 332, 301, 334, 390, 330, 320, 342, 378, 365, 358, 326],
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(58, 129, 199, 0.6)",
            },
            {
              offset: 1,
              color: "rgba(58, 129, 199, 0.1)",
            },
          ]),
        },
        lineStyle: {
          width: 3,
        },
      },
      {
        name: "流出人口",
        type: "line",
        smooth: true,
        data: [220, 182, 191, 234, 290, 330, 310, 298, 276, 265, 278, 287],
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(78, 168, 255, 0.6)",
            },
            {
              offset: 1,
              color: "rgba(78, 168, 255, 0.1)",
            },
          ]),
        },
        lineStyle: {
          width: 3,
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
