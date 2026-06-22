import {
  ColorsEnum,
  SizesEnum,
  VariantsEnum,
} from "src/core/enums/BusinessSupport.enum";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: SizesEnum;
  variant?: VariantsEnum;
  color?: ColorsEnum;
  icon?: JSX.Element;
}

const sizeClasses: Record<SizesEnum, string> = {
  [SizesEnum.Small]: "px-4 h-9 text-xs",
  [SizesEnum.Medium]: "px-6 h-10 text-sm",
  [SizesEnum.Large]: "px-8 h-12 text-base",
};

const variantColorClasses: Record<VariantsEnum, Record<ColorsEnum, string>> = {
  [VariantsEnum.Filled]: {
    [ColorsEnum.Primary]:
      "text-white bg-primary hover:bg-primary-600 focus:ring-2 focus:ring-primary-600",
    [ColorsEnum.Secondary]:
      "text-white bg-secondary hover:bg-secondary-600 focus:ring-2 focus:ring-secondary-600",
    [ColorsEnum.Danger]:
      "text-white bg-danger hover:bg-danger-600 focus:ring-2 focus:ring-danger-600",
    [ColorsEnum.Success]:
      "text-white bg-success hover:bg-success-600 focus:ring-2 focus:ring-success-600",
    [ColorsEnum.Warning]:
      "text-white bg-warning hover:bg-warning-600 focus:ring-2 focus:ring-warning-600",
    [ColorsEnum.Accent]:
      "text-white bg-accent hover:bg-accent-600 focus:ring-2 focus:ring-accent-600",
    [ColorsEnum.Muted]:
      "text-white bg-muted hover:bg-muted-600 focus:ring-2 focus:ring-muted-600",
    [ColorsEnum.White]:
      "text-primary bg-white hover:bg-gray-100 focus:ring-2 focus:ring-gray-200",
    [ColorsEnum.Gradual]:
      "text-white bg-gradient-to-r from-primary to-accent focus:ring-2",
  },
  [VariantsEnum.Outline]: {
    [ColorsEnum.Primary]:
      "bg-transparent border border-primary text-primary hover:bg-primary hover:text-white focus:bg-primary focus:text-white",
    [ColorsEnum.Secondary]:
      "bg-transparent border border-secondary text-secondary hover:bg-secondary hover:text-white focus:bg-secondary focus:text-white",
    [ColorsEnum.Danger]:
      "bg-transparent border border-danger text-danger hover:bg-danger hover:text-white focus:bg-danger focus:text-white",
    [ColorsEnum.Success]:
      "bg-transparent border border-success text-success hover:bg-success hover:text-white focus:bg-success focus:text-white",
    [ColorsEnum.Warning]:
      "bg-transparent border border-warning text-warning hover:bg-warning hover:text-white focus:bg-warning focus:text-white",
    [ColorsEnum.Accent]:
      "bg-transparent border border-accent text-accent hover:bg-accent hover:text-white focus:bg-accent focus:text-white",
    [ColorsEnum.Muted]:
      "bg-transparent border border-muted text-muted hover:bg-muted hover:text-white focus:bg-muted focus:text-white",
    [ColorsEnum.White]:
      "bg-transparent border border-white text-white hover:bg-white hover:text-primary",
    [ColorsEnum.Gradual]:
      "bg-transparent border border-primary text-primary hover:bg-primary hover:text-white",
  },
  [VariantsEnum.Muted]: {
    [ColorsEnum.Primary]:
      "text-primary bg-primary bg-opacity-10 hover:bg-opacity-20 focus:ring-2 focus:ring-primary",
    [ColorsEnum.Secondary]:
      "text-secondary bg-secondary bg-opacity-10 hover:bg-opacity-20 focus:ring-2 focus:ring-secondary",
    [ColorsEnum.Danger]:
      "text-danger bg-danger bg-opacity-10 hover:bg-opacity-20 focus:ring-2 focus:ring-danger",
    [ColorsEnum.Success]:
      "text-success bg-success bg-opacity-10 hover:bg-opacity-20 focus:ring-2 focus:ring-success",
    [ColorsEnum.Warning]:
      "text-warning bg-warning bg-opacity-10 hover:bg-opacity-20 focus:ring-2 focus:ring-warning",
    [ColorsEnum.Accent]:
      "text-accent bg-accent bg-opacity-10 hover:bg-opacity-20 focus:ring-2 focus:ring-accent",
    [ColorsEnum.Muted]:
      "text-muted bg-muted bg-opacity-10 hover:bg-opacity-20 focus:ring-2 focus:ring-muted",
    [ColorsEnum.White]:
      "text-white bg-white bg-opacity-10 hover:bg-opacity-20 focus:ring-2 focus:ring-white",
    [ColorsEnum.Gradual]:
      "text-primary bg-primary bg-opacity-10 hover:bg-opacity-20 focus:ring-2 focus:ring-primary",
  },
  [VariantsEnum.Link]: {
    [ColorsEnum.Primary]:
      "bg-transparent text-primary hover:text-primary-600 underline-offset-2 hover:underline",
    [ColorsEnum.Secondary]:
      "bg-transparent text-secondary hover:text-secondary-600 underline-offset-2 hover:underline",
    [ColorsEnum.Danger]:
      "bg-transparent text-danger hover:text-danger-600 underline-offset-2 hover:underline",
    [ColorsEnum.Success]:
      "bg-transparent text-success hover:text-success-600 underline-offset-2 hover:underline",
    [ColorsEnum.Warning]:
      "bg-transparent text-warning hover:text-warning-600 underline-offset-2 hover:underline",
    [ColorsEnum.Accent]:
      "bg-transparent text-accent hover:text-accent-600 underline-offset-2 hover:underline",
    [ColorsEnum.Muted]:
      "bg-transparent text-muted hover:text-muted-600 underline-offset-2 hover:underline",
    [ColorsEnum.White]:
      "bg-transparent text-white hover:text-gray-200 underline-offset-2 hover:underline",
    [ColorsEnum.Gradual]:
      "bg-transparent text-primary hover:text-primary-600 underline-offset-2 hover:underline",
  },
  [VariantsEnum.White]: {
    [ColorsEnum.Primary]:
      "bg-white text-primary hover:bg-primary hover:text-white",
    [ColorsEnum.Secondary]:
      "bg-white text-secondary hover:bg-secondary hover:text-white",
    [ColorsEnum.Danger]:
      "bg-white text-danger hover:bg-danger hover:text-white",
    [ColorsEnum.Success]:
      "bg-white text-success hover:bg-success hover:text-white",
    [ColorsEnum.Warning]:
      "bg-white text-warning hover:bg-warning hover:text-white",
    [ColorsEnum.Accent]:
      "bg-white text-accent hover:bg-accent hover:text-white",
    [ColorsEnum.Muted]: "bg-white text-muted hover:bg-muted hover:text-white",
    [ColorsEnum.White]: "bg-white text-gray-700 hover:bg-gray-100",
    [ColorsEnum.Gradual]:
      "bg-white text-primary hover:bg-primary hover:text-white",
  },
  [VariantsEnum.None]: {
    [ColorsEnum.Primary]: "",
    [ColorsEnum.Secondary]: "",
    [ColorsEnum.Danger]: "",
    [ColorsEnum.Success]: "",
    [ColorsEnum.Warning]: "",
    [ColorsEnum.Accent]: "",
    [ColorsEnum.Muted]: "",
    [ColorsEnum.White]: "",
    [ColorsEnum.Gradual]: "",
  },
  [VariantsEnum.Gradual]: {
    [ColorsEnum.Primary]:
      "text-white bg-gradient-to-r from-primary to-accent hover:opacity-90 focus:ring-2 focus:ring-primary",
    [ColorsEnum.Secondary]:
      "text-white bg-gradient-to-r from-secondary to-muted hover:opacity-90 focus:ring-2 focus:ring-secondary",
    [ColorsEnum.Danger]:
      "text-white bg-gradient-to-r from-danger to-warning hover:opacity-90 focus:ring-2 focus:ring-danger",
    [ColorsEnum.Success]:
      "text-white bg-gradient-to-r from-success to-accent hover:opacity-90 focus:ring-2 focus:ring-success",
    [ColorsEnum.Warning]:
      "text-white bg-gradient-to-r from-warning to-danger hover:opacity-90 focus:ring-2 focus:ring-warning",
    [ColorsEnum.Accent]:
      "text-white bg-gradient-to-r from-accent to-primary hover:opacity-90 focus:ring-2 focus:ring-accent",
    [ColorsEnum.Muted]:
      "text-white bg-gradient-to-r from-muted to-secondary hover:opacity-90 focus:ring-2 focus:ring-muted",
    [ColorsEnum.White]:
      "text-primary bg-gradient-to-r from-white to-gray-100 hover:opacity-90 focus:ring-2 focus:ring-gray-200",
    [ColorsEnum.Gradual]:
      "text-white bg-gradient-to-r from-primary to-accent hover:opacity-90 focus:ring-2 focus:ring-primary",
  },
};

export const Button: React.FC<ButtonProps> = ({
  color = ColorsEnum.Primary,
  size = SizesEnum.Medium,
  variant = VariantsEnum.Filled,
  icon = null,
  ...props
}) => {
  const variantClasses = variantColorClasses[variant]?.[color] ?? "";

  return (
    <button
      {...props}
      aria-label={props["aria-label"]}
      className={`inline-flex items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-40 ${sizeClasses[size]} ${variantClasses} ${props.className ?? ""}`}
    >
      {icon ? (
        <>
          <span className="mx-2 inline-block">{props.children}</span>
          <span className="inline-block">{icon}</span>
        </>
      ) : (
        <span>{props.children}</span>
      )}
    </button>
  );
};
