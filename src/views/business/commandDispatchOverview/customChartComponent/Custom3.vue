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
    color: ["#4EA8FF", "#3A81C7", "#11467E", "#6BA5E8", "#2E5F8A", "#7BB8F0"],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#4EA8FF",
      textStyle: {
        color: "#ffffff",
      },
    },
    radar: {
      indicator: [
        {
          name: "响应速度",
          max: 100,
        },
        {
          name: "资源调配",
          max: 100,
        },
        {
          name: "路径优化",
          max: 100,
        },
        {
          name: "风险控制",
          max: 100,
        },
        {
          name: "执行效率",
          max: 100,
        },
        {
          name: "协同能力",
          max: 100,
        },
      ],
      axisName: {
        color: "#ffffff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.3)",
        },
      },
      splitArea: {
        areaStyle: {
          color: ["rgba(78, 168, 255, 0.1)", "rgba(78, 168, 255, 0.05)"],
        },
      },
      axisLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.5)",
        },
      },
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: [92, 88, 85, 78, 90, 86],
            name: "当前调度",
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
            value: [85, 82, 88, 92, 78, 84],
            name: "优化建议",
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
        ],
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
