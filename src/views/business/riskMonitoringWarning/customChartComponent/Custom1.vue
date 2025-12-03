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
      trigger: "item",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#3A81C7",
      textStyle: {
        color: "#ffffff",
      },
    },
    legend: {
      orient: "vertical",
      left: "left",
      textStyle: {
        color: "#ffffff",
      },
    },
    series: [
      {
        name: "风险类型",
        type: "pie",
        radius: "50%",
        data: [
          {
            value: 35,
            name: "人口聚集异常",
          },
          {
            value: 28,
            name: "流动人员激增",
          },
          {
            value: 22,
            name: "异常人口流动",
          },
          {
            value: 15,
            name: "区域密度超标",
          },
          {
            value: 12,
            name: "人员滞留风险",
          },
          {
            value: 8,
            name: "跨区域流动",
          },
          {
            value: 5,
            name: "其他风险",
          },
        ],
        label: {
          show: false,
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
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
