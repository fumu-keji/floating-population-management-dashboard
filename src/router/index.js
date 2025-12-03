import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/Skeleton.vue"),
    redirect: { name: "populationSituationOverview" },
    children: [
      {
        path: "populationSituationOverview",
        name: "populationSituationOverview",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/populationSituationOverview/populationSituationOverview.vue"),
      },
      {
        path: "riskMonitoringWarning",
        name: "riskMonitoringWarning",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/riskMonitoringWarning/riskMonitoringWarning.vue"),
      },
      {
        path: "commandDispatchOverview",
        name: "commandDispatchOverview",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/commandDispatchOverview/commandDispatchOverview.vue"),
      },
      {
        path: "planSimulationReview",
        name: "planSimulationReview",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/planSimulationReview/planSimulationReview.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
