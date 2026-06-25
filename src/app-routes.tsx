import React from "react";
import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainLayout } from "src/components/common/main-layout";

import { appRoutesObj } from "./app.paths";
// import App from "./App";

const ExamplePage = React.lazy(() => import("./pages/checker/example-page"));
const RmCodeUpdatePage = React.lazy(
  () => import("./pages/maker/rm-code-update/rm-code-update-page"),
);
const NotFoundPage = React.lazy(() => import("./pages/404"));

const withSuspense = (WrappedComponent: JSX.Element) => {
  return (
    <Suspense
      fallback={<div className="text-primary-200 pt-10">Loading...</div>}
    >
      {WrappedComponent}
    </Suspense>
  );
};

export function AppRouting() {
  return (
    <Suspense
      fallback={<div className="text-primary-200 pt-10">Loading...</div>}
    >
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route
              key="homepage"
              path={appRoutesObj.getBasePath()}
              element={withSuspense(<RmCodeUpdatePage />)}
            />

            <Route
              key="examplePage"
              path={appRoutesObj.getExamplePagePath()}
              element={withSuspense(<ExamplePage />)}
            />

            <Route
              key="rmCodeUpdate"
              path={appRoutesObj.getRmCodeUpdatePagePath()}
              element={withSuspense(<RmCodeUpdatePage />)}
            />

            <Route
              key="notDefined"
              path="*"
              element={withSuspense(<NotFoundPage />)}
            />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </Suspense>
  );
}
