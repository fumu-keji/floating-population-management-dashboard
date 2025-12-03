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
    color: ["#4EA8FF", "#3A81C7", "#11467E", "#FFA94D", "#51CF66", "#FF6B6B"],
    tooltip: {
      trigger: "item",
    },
    series: [
      {
        name: "分析结论",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#1a1a1a",
          borderWidth: 2,
        },
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: "bold",
            color: "#ffffff",
          },
        },
        labelLine: {
          show: false,
        },
        data: [
          {
            value: 35,
            name: "优秀",
          },
          {
            value: 28,
            name: "良好",
          },
          {
            value: 20,
            name: "一般",
          },
          {
            value: 10,
            name: "需改进",
          },
          {
            value: 5,
            name: "不合格",
          },
          {
            value: 2,
            name: "待评估",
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
