import React from "react";
import { useRouter } from "next/navigation";
export const Stepper = ({ step }) => {
  const router = useRouter();
  return (
    <div>
      {/* Stepper section */}
      <div className="flex justify-center my-4">
        <ul className="steps text-slate-700 dark:text-slate-300">
          <li
            onClick={() => router.push("/student/add-selfinfo")}
            className={`step hover:cursor-pointer transition-colors ${
              step >= 1
                ? "step-warning text-slate-900 dark:text-slate-100 font-medium"
                : ""
            }`}
          >
            ข้อมูลส่วนตัว
          </li>
          <li
            onClick={() => router.push("/student/add-relation")}
            className={`step hover:cursor-pointer transition-colors ${
              step >= 2
                ? "step-warning text-slate-900 dark:text-slate-100 font-medium"
                : ""
            }`}
          >
            ข้อมูลความสัมพันธ์ในครอบครัว
          </li>
          <li
            onClick={() => router.push("/student/add-familystatus")}
            className={`step hover:cursor-pointer transition-colors ${
              step >= 3
                ? "step-warning text-slate-900 dark:text-slate-100 font-medium"
                : ""
            }`}
          >
            ข้อมูลสถานะครัวเรือน
          </li>
          <li
            onClick={() => router.push("/student/add-behavior")}
            className={`step hover:cursor-pointer transition-colors ${
              step >= 4
                ? "step-warning text-slate-900 dark:text-slate-100 font-medium"
                : ""
            }`}
          >
            ข้อมูลพฤติกรรมและความเสี่ยง
          </li>
        </ul>
      </div>
    </div>
  );
};
