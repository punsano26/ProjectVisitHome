import React from 'react'

const addpersonnel = () => {
    return (
        <div>
          <dialog id="add_personnel" className="modal">
            <div className="modal-box bg-white dark:bg-navy-850 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-navy-700 shadow-xl flex flex-col items-center justify-center w-11/12">
              <h3 className="font-bold text-lg text-center">เพิ่มข้อมูลบุคลากร</h3>
              <div className="flex flex-col items-center justify-center">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend text-slate-700 dark:text-slate-300">คำนำหน้าชื่อ :</legend>
                  <select className="input bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 w-64 md:w-72 border rounded-md p-2">
                    <option value="">เลือกคำนำหน้า</option>
                    <option value="mr">นาย</option>
                    <option value="mrs">นาง</option>
                    <option value="ms">นางสาว</option>
                  </select>
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend text-slate-700 dark:text-slate-300">ชื่อ :</legend>
                  <input
                    type="text"
                    className="input bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 w-64 md:w-72"
                    placeholder="Type here"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend text-slate-700 dark:text-slate-300">นามสกุล :</legend>
                  <input
                    type="text"
                    className="input bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 w-64 md:w-72"
                    placeholder="Type here"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend text-slate-700 dark:text-slate-300">เลขประจำตัว :</legend>
                  <input
                    type="text"
                    className="input bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 w-64 md:w-72"
                    placeholder="Type here"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend text-slate-700 dark:text-slate-300">ตำแหน่ง :</legend>
                  <select className="input bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 w-64 md:w-72 border rounded-md p-2">
                    <option value="">เลือกตำแหน่ง</option>
                    <option value="mr">ครูที่ปรึกษา</option>
                    <option value="mrs">เจ้าหน้าที่ฝ่ายทะเบียน</option>
                  
                  </select>
                </fieldset>
              </div>
    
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
}

export default addpersonnel;