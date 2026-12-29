// react
import { Suspense } from "react";
// routing
import { AppRouter } from "../providers/router";
// helper
import { classNames } from "../../shared/helpers";
import { useTheme } from "../../theme/useTheme";
// ui
import { Navbar } from "../../widgets/Navbar";
import { Sidebar } from "../../widgets/Sidebar";
// styles
import "../../styles/index.scss";

export const App = () => {
  const { theme } = useTheme();

  return (
    <div className={classNames("app", {}, [theme])}>
      <Suspense fallback="">
        <Navbar />
        <div className="content-page">
          <Sidebar />
          <AppRouter />
        </div>
      </Suspense>
    </div>
  );
};
