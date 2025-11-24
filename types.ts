export enum ViewId {
  BASICS = 'basics',
  LINEAR_LAB = 'linear_lab',
  TRANSFORMATIONS = 'transformations',
  PIECEWISE = 'piecewise',
  PROBLEMS = 'problems'
}

export interface NavItem {
  id: ViewId;
  label: string;
  icon: React.ReactNode;
  description: string;
}

export interface Point {
  x: number;
  y: number;
}

export interface LinearParams {
  m: number; // slope (a)
  c: number; // intercept (b)
}
