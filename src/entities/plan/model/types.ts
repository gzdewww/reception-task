export interface Plan {
  id: number;
  title: string;
  visits: number | null;
  days: number;
  price: number;
}

export interface PlansState {
  items: Plan[];
}
