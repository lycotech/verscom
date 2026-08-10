import { Suspense } from "react";
import SubsidiariesManager from "./SubsidiariesManager";

export default function SubsidiariesDashboardPage() {
  return (
    <Suspense fallback={<div className="h-64" />}>
      <SubsidiariesManager />
    </Suspense>
  );
}
