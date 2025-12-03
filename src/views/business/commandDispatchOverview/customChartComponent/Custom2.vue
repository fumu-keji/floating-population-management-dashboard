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
    color: ["#4EA8FF", "#3A81C7", "#11467E", "#6BA5E8", "#2E5F8A"],
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#4EA8FF",
      textStyle: {
        color: "#ffffff",
      },
    },
    series: [
      {
        type: "sunburst",
        data: [
          {
            name: "最优路径",
            value: 85,
            itemStyle: {
              color: "#4EA8FF",
            },
            children: [
              {
                name: "快速响应",
                value: 45,
                itemStyle: {
                  color: "#6BA5E8",
                },
              },
              {
                name: "资源优化",
                value: 40,
                itemStyle: {
                  color: "#8FC5F5",
                },
              },
            ],
          },
          {
            name: "备选路径",
            value: 65,
            itemStyle: {
              color: "#3A81C7",
            },
            children: [
              {
                name: "成本控制",
                value: 35,
                itemStyle: {
                  color: "#2E5F8A",
                },
              },
              {
                name: "风险规避",
                value: 30,
                itemStyle: {
                  color: "#1E4A7C",
                },
              },
            ],
          },
          {
            name: "应急路径",
            value: 45,
            itemStyle: {
              color: "#11467E",
            },
          },
        ],
        radius: [0, "90%"],
        label: {
          rotate: "radial",
          color: "#ffffff",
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
