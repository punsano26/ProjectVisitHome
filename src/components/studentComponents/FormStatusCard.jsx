import React from "react";

const FormStatusCard = () => {
  return (
    <div>
      <div className="card bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 card-md shadow-sm dark:shadow-lg dark:shadow-navy-950/40 h-full w-full">
        <div className="card-body">
          <h2 className="text-center text-lg font-bold text-slate-900 dark:text-slate-100">
            สถานะข้อมูลการเยี่ยมบ้าน
          </h2>
          <div className="m-4 flex justify-center">
            {/* For TSX uncomment the commented types below */}
            <div
              className="radial-progress text-indigo-600 dark:text-indigo-400"
              style={{ "--value": 70 } /* as React.CSSProperties */}
              aria-valuenow={70}
              role="progressbar"
            >
              70%
            </div>
          </div>
          <div className="justify-center card-actions">
            <p className="text-base text-center text-slate-700 dark:text-slate-300">
              มีการกรอกข้อมุลเข้ามาแล้ว
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormStatusCard;
