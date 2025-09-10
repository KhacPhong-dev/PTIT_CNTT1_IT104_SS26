import { Suspense, lazy } from "react";

const LazyLoadComp = lazy(() => import("../Components/LazyLoadComp"));

function B8() {
  return (
    <div>
      <h1>Ví dụ Lazy Loading</h1>
      <Suspense
        fallback={
          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h3>Đang tải dữ liệu...</h3>
          </div>
        }
      >
        <LazyLoadComp />
      </Suspense>
    </div>
  );
}

export default B8;
