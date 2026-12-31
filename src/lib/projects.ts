// projects.ts
// Business areas a case study can belong to. The Portfolio filter lists them in this order.
export const PROJECT_AREAS = ['Finance', 'Operations', 'Sales and service', 'People', 'Data and integration'] as const;

export type ProjectArea = (typeof PROJECT_AREAS)[number];
