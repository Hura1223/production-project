// react
import { ButtonHTMLAttributes, FC } from "react";
// helpers
import { classNames } from "../../helpers";
// styles
import styles from "./Button.module.scss";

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
        styles.button,
        { [styles[theme as ThemeButton]]: true },
        [className],
      )}
      {...otherProps}
    >
      {children}
    </button>
  );
};
