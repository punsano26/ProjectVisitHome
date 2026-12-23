import React from "react";

const AssessmentStatusCard = () => {
  return (
    <div>
      <div className="card bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 card-md shadow-sm dark:shadow-lg dark:shadow-navy-950/40 h-full w-full">
        <div className="card-body">
          <h2 className="text-center text-lg font-bold text-slate-900 dark:text-slate-100">
            สถานะการประเมิน SDQ
          </h2>
          <div className="text-center bg-slate-100 dark:bg-navy-800 border border-slate-200/80 dark:border-navy-700 text-slate-800 dark:text-slate-100 m-4 p-2 rounded-lg shadow-sm space-x-2">
            <div aria-label="status" className="status status-error" />
            <span className="text-base">นักเรียนยังไม่ได้ประเมิน</span>
          </div>
          <div className="justify-center card-actions">
            <button className="btn-login">คะแนนประเมิน SDQ</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentStatusCard;
