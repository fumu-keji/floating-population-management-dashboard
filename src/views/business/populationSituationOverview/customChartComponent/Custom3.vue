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
    tooltip: {},
    animationDurationUpdate: 1500,
    animationEasingUpdate: "quinticInOut",
    series: [
      {
        type: "graph",
        layout: "force",
        force: {
          repulsion: 100,
          gravity: 0.1,
          edgeLength: 100,
          layoutAnimation: true,
        },
        roam: true,
        label: {
          show: true,
          color: "#ffffff",
        },
        data: [
          {
            name: "人口中心",
            symbolSize: 80,
            x: 300,
            y: 300,
          },
          {
            name: "流动人口",
            symbolSize: 60,
            x: 200,
            y: 200,
          },
          {
            name: "常住人口",
            symbolSize: 60,
            x: 400,
            y: 200,
          },
          {
            name: "户籍人口",
            symbolSize: 50,
            x: 150,
            y: 350,
          },
          {
            name: "外来人口",
            symbolSize: 50,
            x: 450,
            y: 350,
          },
          {
            name: "学生群体",
            symbolSize: 40,
            x: 100,
            y: 150,
          },
          {
            name: "务工群体",
            symbolSize: 40,
            x: 500,
            y: 150,
          },
          {
            name: "老年群体",
            symbolSize: 40,
            x: 300,
            y: 450,
          },
        ],
        links: [
          {
            source: "人口中心",
            target: "流动人口",
          },
          {
            source: "人口中心",
            target: "常住人口",
          },
          {
            source: "流动人口",
            target: "户籍人口",
          },
          {
            source: "流动人口",
            target: "外来人口",
          },
          {
            source: "常住人口",
            target: "学生群体",
          },
          {
            source: "常住人口",
            target: "务工群体",
          },
          {
            source: "常住人口",
            target: "老年群体",
          },
        ],
        lineStyle: {
          opacity: 0.9,
          width: 2,
          curveness: 0,
          color: "#4EA8FF",
        },
        itemStyle: {
          color: "#3A81C7",
          borderColor: "#ffffff",
          borderWidth: 2,
        },
        emphasis: {
          focus: "adjacency",
          lineStyle: {
            width: 4,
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
