"use client";
import React, { useEffect, useState } from "react";
import UserService from "services/user.service";
import ModalAddpersonnel from "@components/modals/addpersonnel";
import MainTable from "@componentstable/MainTable";

const page = () => {
  const [users, setUsers] = useState([]);
  const [formattedPerson, setForamtttedPerson] = useState([])
  useEffect(() => {
    try {
      UserService.getUsers().then((res) => {
        console.log(res);

        setUsers(res.data?.users);
      });
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    //เช็คไปก่อน ถ้ายังไม่มีข้อมูล ก็ไม่ต้องทำอะไร เช็คๆไปเหอะ
    if(users.length > 0) {
      const newformattedPerson = users.map((user) => ({
        "เลขที่ประจำตัวบุคลากร": user.user_id,
        "คำนำหน้า": user.prefix,
        "ชื่อ": user.first_name,
        "นามสกุล": user.last_name,
        "ตำแหน่ง": user.role?.includes("Admin") ? "เจ้าหน้าที่" : "ครูที่ปรึกษา",
        "ติดต่อ": user.phone || "ยังไม่มีเบอร์โทรศัพท์", // เผื่อ API ไม่มีข้อมูล
        "สถานะ": showStatus(user.status),
      }));
      setForamtttedPerson(newformattedPerson);
    }
  } , [users])
  
  console.log(users);

  const showStatus = (status) => {
    switch (status) {
      case "รับราชการ":
        return <div className="badge badge-soft badge-success">รับราชการ</div>;
      case "เกษียณ":
        return <div className="badge badge-soft badge-warning">เกษียณ</div>;
      default:
        return <div className="badge badge-soft badge-error">ลาออก</div>;
    }
  };

  const columns = [
    "เลขที่ประจำตัวบุคลากร",
    "คำนำหน้า",
    "ชื่อ",
    "นามสกุล",
    "ตำแหน่ง",
    "ติดต่อ",
    "สถานะ",
  ];



  return (
    <div className="section-container p-2 pb-12">
      <h5 className="text-center font-bold text-slate-900 dark:text-slate-100">
        รายชื่อบุคลากร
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
              placeholder="กรอกรายชื่อบุคลากร"
              className="placeholder:text-slate-400"
            />
          </label>
        </div>
      </div>
      <div className="flex justify-end mb-4">
        {" "}
        <button
          onClick={() => document.getElementById("add_personnel").showModal()}
          className="btn border-0 bg-emerald-500 text-white hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          เพิ่มบุคลากร
        </button>
      </div>
      {/* Modal เพิ่มบุคลากร */}
      <ModalAddpersonnel />
      {/* ตารางแสดงรายชื่อบุคลากรในโรงเรียน*/}
      <MainTable columns={columns} data={formattedPerson} />
    </div>
  );
};

export default page;
