import { cva } from "class-variance-authority";

const button = cva( [
    "rounded-full",
    "px-6",
    "text-[13px]",
    "font-bold",
    "transition-colors",
    "duration-200",
  ], {
  variants: {
    variant: {
      primary: "text-white bg-main-purple hover:bg-main-purple-hover",
      secondary: "text-(--main-purple) bg-(--light-grey) hover:bg-(--lines-light) dark:bg-(--very-dark-grey) dark:hover:bg-(--lines)",
      destructive: "text-white bg-red hover:bg-red-hover",
    },
    size: {
      sm: "h-10",
      lg: "h-12",
    },
    isFullWidth: {
      true: "w-full",
    },
    isDisabled: {
      true: "cursor-not-allowed opacity-25 hover:bg-main-purple",
    },
  },

  defaultVariants: {
    variant: "primary",
    size: "lg",
  },
});

const Button = ({
  children,
  variant,
  size,
  isFullWidth,
  className,
  isDisabled,
  ...props
}) => {
  return (
    <button
      className={button({ variant, size, isFullWidth, className, isDisabled })}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;