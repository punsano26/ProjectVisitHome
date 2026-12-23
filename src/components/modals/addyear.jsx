import React from "react";

const addyear = () => {
  return (
    <div>
      <dialog id="add_year" className="modal">
        <div className="modal-box bg-white dark:bg-navy-850 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-navy-700 shadow-xl flex flex-col items-center justify-center w-11/12">
          <h3 className="font-bold text-lg text-center">ปีการศึกษา</h3>
          <input
            className="input bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 text-center rounded-md mt-2 w-64 md:w-72 border h-12"
            type="date"
          />
          <div className="modal-action">
            <form method="dialog mt-2">
              <button className="btn border-0 bg-red-500 text-white hover:bg-red-600 dark:bg-rose-600 dark:hover:bg-rose-500 mr-8">ยกเลิก</button>
              <button className="btn border-0 bg-emerald-500 text-white hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500">บันทึก</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default addyear;
