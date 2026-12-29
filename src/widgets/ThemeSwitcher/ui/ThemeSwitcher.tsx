// react
import { FC } from "react";
// helpers
import { useTheme } from "../../../theme/useTheme";
import { classNames } from "../../../shared/helpers";
import { Theme } from "../../../theme/ThemeContext";
// ui
import { Button } from "../../../shared";
// icons
import LightIcon from "../../../shared/assets/icons/theme-light.svg";
import DarkIcon from "../../../shared/assets/icons/theme-dark.svg";
// styles
import styles from "./ThemeSwitcher.module.scss";
import { ThemeButton } from "../../../shared/ui/Button/Button";

interface ThemeSwitcherProps {
  className?: string;
}

export const ThemeSwitcher = ({ className }: ThemeSwitcherProps) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      className={classNames(styles.ThemeSwitcher, {}, [className])}
      onClick={toggleTheme}
      theme={ThemeButton.CLEAR}
    >
      {theme === Theme.DARK ? <DarkIcon /> : <LightIcon />}
    </Button>
  );
};
