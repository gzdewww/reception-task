import type { PlansState } from "./types";

type StateWithPlans = { plans: PlansState };

export const selectPlans = (state: StateWithPlans) => state.plans.items;

export const selectPlanById = (
  state: StateWithPlans,
  planId: number | undefined,
) => selectPlans(state).find((plan) => plan.id === planId);
