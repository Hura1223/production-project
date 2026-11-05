// react
import { ButtonHTMLAttributes, FC } from "react";
// helpers
import { classNames } from "../../helpers";
// styles
import cls from "./Button.module.scss";

export enum ThemeButton {
  CLEAR = "clear",
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  theme?: ThemeButton;
}

export const Button: FC<ButtonProps> = (props) => {
  const { className, children, theme, ...otherProps } = props;

  return (
    <button
      className={classNames(
        cls.Button,
        { [cls[theme as ThemeButton]]: true },
        [],
      )}
      {...otherProps}
    >
      {children}
    </button>
  );
};
