"use client";
import * as yup from "yup";
import { useFormik } from "formik";

const addclass = () => {
  const { handleChange, values, handleBlur, errors, touched, handleSubmit } =
    useFormik({
      initialValues: {
        grade: "",
        room: "",
        advisor: "",
      },
      validationSchema: yup.object().shape({
        grade: yup.string().required("กรุณาเลือกชั้นเรียน"),
        room: yup
          .string()
          .matches(/^\d+$/, { message: "กรุณากรอกเป็นตัวเลข" })
          .required("กรุณากรอกห้องเรียน"),
        advisor: yup.string().required("กรุณาเลือกครูที่ปรึกษา"),
      }),
      onSubmit: (values) => {
        console.log(values);
      },
    });
  return (
    <dialog id="add_class" className="modal">
      <div className="modal-box bg-white dark:bg-navy-850 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-navy-700 shadow-xl flex flex-col items-center justify-center w-11/12">
        <h3 className="font-bold text-lg text-center">เพิ่มชั้นเรียน</h3>
        <div className="flex flex-col items-center justify-center">
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-slate-700 dark:text-slate-300">ชั้นเรียน :</legend>
            <select
              className="select validator bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 w-64 md:w-72"
              name="grade"
              value={values.grade}
              onBlur={handleBlur}
              onChange={handleChange}
            >
              <option value="1">ม.1</option>
              <option value="2">ม.2</option>
              <option value="3">ม.3</option>
              <option value="4">ม.4</option>
              <option value="5">ม.5</option>
              <option value="6">ม.6</option>
            </select>
            <div className="validator-hint">{errors.grade}</div>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-slate-700 dark:text-slate-300">ห้อง :</legend>
            <input
              type="text"
              className="input validator bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 w-64 md:w-72"
              placeholder="ห้องเรียน"
              name="room"
              pattern="\d+"
              required
              value={values.room}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <div className="validator-hint">{errors.room}</div>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-slate-700 dark:text-slate-300">เลือกคุณครูที่ปรึกษา :</legend>
            <select
              className="select validator bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 w-64 md:w-72 border rounded-md p-2"
              name="advisor"
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.advisor}
            >
              <option value="ครูนัฐวุฒิ แฝงนาง">ครูนัฐวุฒิ แฝงนาง</option>
              <option value="ครูภูวดล ปิ่ยกูล">ครูภูวดล ปิ่ยกูล</option>
              <option value="ครูนงรักษ์ ทับบัว">ครูนงรักษ์ ทับบัว</option>
            </select>
            <div className="validator-hint">{errors.advisor}</div>
          </fieldset>
        </div>

        <div className="modal-action">
          <form method="dialog mt-2">
            <button className="btn border-0 bg-red-500 text-white hover:bg-red-600 dark:bg-rose-600 dark:hover:bg-rose-500 mr-8">ยกเลิก</button>
            <button onClick={handleSubmit} className="btn border-0 bg-emerald-500 text-white hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500">
              บันทึก
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
};

export default addclass;
