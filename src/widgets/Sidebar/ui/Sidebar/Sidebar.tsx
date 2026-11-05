// react
import { FC, useState } from "react";
// helpers
import { classNames } from "../../../../shared/helpers";
// styles
import styles from "./Sidebar.module.scss";
import { ThemeSwitcher } from "../../../ThemeSwitcher";

interface SidebarProps {
  className?: string;
}

export const Sidebar: FC<SidebarProps> = ({}) => {
  const [collapsed, setCollapsed] = useState(false);

  const onToggle = () => {
    setCollapsed((prev) => !prev);
  };
  console.log(styles);
  return (
    <div
      className={classNames(
        styles.sidebar,
        { [styles.collapsed]: collapsed },
        [],
      )}
    >
      <button onClick={onToggle}>Toggle</button>
      <div className={styles.switchers}>
        <ThemeSwitcher />
      </div>
    </div>
  );
};
