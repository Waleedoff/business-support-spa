export type TapsModel = {
  id: number;
  title: string;
  content?: string;
  notification?: boolean;
  icon?: React.ReactNode;
};

export type StepperProps = {
  title: string;
  description: string;
};
