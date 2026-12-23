"use client";
import { useEffect, useState } from "react";
import { BiSolidEdit } from "react-icons/bi";
import { AiOutlineDelete } from "react-icons/ai";
import ModalAddStudent from "@components/modals/addstudent";
import ModalEditStudent from "@componentsmodals/editStudent";

const page = ({ params }) => {
  const { year, id } = params;
  const [classroom, setClassroom] = useState(null);
  console.log(classroom);

  useEffect(() => {
    const fetchClassroom = async () => {
      try {
        const res = await fetch("/api/classroom");
        const data = await res.json();
        console.log("data", data);

        setClassroom(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchClassroom();
  }, []);

  return (
    <div className="p-2 min-h-screen pb-12 section-container">
      <h5 className="text-center font-bold text-slate-900 dark:text-slate-100">
        มัธยมศึกษาปีที่
        <span className="">
          {" "}
          {classroom?.grade} / {classroom?.room}
        </span>
      </h5>
      {/* ฟีเจอร์เสริม */}
      <div className="flex items-center justify-between m-2 mt-4 mb-4">
        {/* Dropdown ชิดซ้าย */}
        <div className="dropdown dropdown-bottom mr-4">
          <div
            tabIndex={0}
            role="button"
            className="btn bg-white dark:bg-navy-800 border border-slate-300 dark:border-navy-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-navy-700"
          >
            ทั้งหมด
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 text-slate-800 dark:text-slate-100 rounded-box z-1 w-52 p-2 shadow-md dark:shadow-navy-950/60"
          >
            <li>
              <a>Item 1</a>
            </li>
            <li>
              <a>Item 2</a>
            </li>
          </ul>
        </div>

        {/* Search + Button ชิดขวา */}
        <div className="flex items-center gap-4">
          <label className="input bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              required
              placeholder="กรอกชื่อนักเรียน"
              className="placeholder:text-slate-400"
            />
          </label>
        </div>
      </div>
      <div className="flex justify-end">
        <button
          onClick={() => document.getElementById("add_student").showModal()}
          className="btn border-0 bg-emerald-500 text-white hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          เพิ่มนักเรียน
        </button>
      </div>
      <div className="flex gap-4 justify-start my-3 text-slate-700 dark:text-slate-300">
        {" "}
        <h6>
          ครูที่ปรึกษา :<span>ณัฐวุฒ แฝงนาง</span>
        </h6>
        <h6>
          ข้อมูลติดต่อ :<span></span>
        </h6>
      </div>
      {/* ตารางแสดงรายชื่อนักเรียนขอห้องนี้ */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-850 shadow-sm">
        <table className="table">
          {/* head */}
          <thead className="bg-slate-100/80 dark:bg-navy-900/90 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-navy-700">
            <tr>
              <th>
                <label>
                  <input type="checkbox" className="checkbox" />
                </label>
              </th>
              <th className="text-center">เลขที่</th>
              <th className="text-center">เลขที่ประจำตัวนักเรียน</th>
              <th className="">คำนำหน้า</th>
              <th>ชื่อ</th>
              <th>นามสกุล</th>
              <th className="text-center">แก้ไข/ลบ</th>
            </tr>
          </thead>
          <tbody>
            {classroom?.students?.length > 0 &&
              classroom.students.map((item, index) => {
                return (
                  <tr
                    key={index}
                    className="border-b border-slate-100 dark:border-navy-800 hover:bg-slate-50 dark:hover:bg-navy-800/70 text-slate-800 dark:text-slate-200 transition-colors"
                  >
                    <th>
                      <label>
                        <input type="checkbox" className="checkbox" />
                      </label>
                    </th>
                    <td className="text-center">{item.no}</td>
                    <td className="text-center">
                      <span>{item.studentId}</span>
                    </td>
                    <td className="">
                      <span>{item.prefix}</span>
                    </td>
                    <td>
                      <span>{item.first_name}</span>
                    </td>
                    <td>
                      <span>{item.last_name}</span>
                    </td>
                    <td className="flex gap-4 items-center justify-center">


                      <button
                        onClick={() =>
                          document.getElementById(index).showModal()
                        }
                        className="btn btn-outline btn-warning"
                      >

                        <BiSolidEdit />
                      </button>
                      <button className="btn btn-outline btn-error">
                        <AiOutlineDelete />
                      </button>

                    </td>
                    <ModalEditStudent std={item} id={index} />
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
      <ModalAddStudent />
    </div>
  );
};

export default page;
