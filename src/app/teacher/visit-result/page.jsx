"use client";
import { useState } from "react";
import React from "react";
import AddPicture from "@componentsAddPicture";

const page = () => {
  const [homepic, setHomepic] = useState(null);
  const [familypic, setFamilypic] = useState(null);

  const handleAddHome = () => {
    document.getElementById("addhomepic").click();
  };
  const handleAddFamily = () => {
    document.getElementById("addfamilypic").click();
  };

  return (
    <div className="section-container pb-12">
      <div className="flex justify-center items-center mt-4">
        <h5 className="font-semibold text-slate-900 dark:text-slate-100">
          ข้อมูลของ <span>นาย</span> <span>กิตติพงษ์</span>
        </h5>
      </div>

      <div className="md:flex mx-auto justify-between w-8/12 gap-6">
        {/* ส่วนปุ่มเพิ่มรูปภาพบ้านกับรูปภาพนักเรียน */}
        <div className="flex flex-col justify-center items-center mt-4">
          <h3 className="mb-2 text-slate-800 dark:text-slate-200">รูปถ่ายสภาพบ้าน</h3>
          <AddPicture
            set={setHomepic}
            get={homepic}
            onClick={handleAddHome}
            id={"addhomepic"}
          />
          <fieldset className="fieldset my-6">
            <legend className="fieldset-legend text-slate-700 dark:text-slate-300">
              คำอธิบายภาพ :
            </legend>
            <input
              type="text"
              className="input w-92 bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              placeholder="กรอกคำอธิบายภาพ"
            />
          </fieldset>
        </div>
        <div className="flex flex-col justify-center items-center mt-4">
          <h3 className="mb-2 text-slate-800 dark:text-slate-200">รูปถ่ายกับครอบครัว</h3>
          <AddPicture
            set={setFamilypic}
            get={familypic}
            onClick={handleAddFamily}
            id={"addfamilypic"}
          />
          <fieldset className="fieldset my-6">
            <legend className="fieldset-legend text-slate-700 dark:text-slate-300">
              คำอธิบายภาพ :
            </legend>
            <input
              type="text"
              className="input w-92 bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              placeholder="ชั้นเรียน"
            />
          </fieldset>
        </div>
      </div>

      <div className="md:flex w-8/12 mx-auto">
        <fieldset className="fieldset">
          <legend className="fieldset-legend text-slate-700 dark:text-slate-300">
            ความคิดเห็นของอาจารย์ :
          </legend>
          <textarea
            className="textarea textarea-lg w-98 md:w-128 bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            placeholder="กรอกคำอธิบายภาพ"
          />
        </fieldset>
      </div>

      <div className="flex justify-end mr-6 my-4">
        <button className="btn border-0 bg-red-500 text-white hover:bg-red-600 dark:bg-rose-600 dark:hover:bg-rose-500 mr-8">
          ยกเลิก
        </button>
        <button className="btn border-0 bg-emerald-500 text-white hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500">
          บันทึก
        </button>
      </div>
    </div>
  );
};

export default page;
