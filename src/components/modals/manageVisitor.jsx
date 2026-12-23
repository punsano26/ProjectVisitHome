"use client"
import React,{useEffect, useState} from 'react'

const ManageVisitor = ({name, lastname}) => {
    
  return (
    <dialog id={name} className="modal">
      <div className="modal-box bg-white dark:bg-navy-850 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-navy-700 shadow-xl flex flex-col items-center justify-center w-11/12 max-w-3xl">
      <button className="btn btn-sm btn-circle btn-ghost text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 absolute right-2 top-2">✕</button>
        <h3 className="font-bold text-lg text-center">จัดการข้อมูล</h3>
        <div className='flex items-center justify-center space-x-2 text-slate-700 dark:text-slate-300'>
            <h4>{name}</h4><h4>{lastname}</h4>
        </div>
       
        <div className="modal-action flex items-center justify-center">
          <form method="dialog" className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0 flex-wrap justify-center">
            <button type="submit" className="btn bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200 dark:bg-navy-800 dark:hover:bg-navy-700 dark:text-slate-100 dark:border-navy-600">ประเมิน SDQ</button>
            <button type="submit" className="btn bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200 dark:bg-navy-800 dark:hover:bg-navy-700 dark:text-slate-100 dark:border-navy-600">ดูเส้นทาง</button>
            <button type="submit" className="btn bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200 dark:bg-navy-800 dark:hover:bg-navy-700 dark:text-slate-100 dark:border-navy-600">ผลการเยี่ยมบ้าน</button>
            <button type="submit" className="btn bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200 dark:bg-navy-800 dark:hover:bg-navy-700 dark:text-slate-100 dark:border-navy-600">ข้อมูลการเยี่ยมบ้าน</button>
            <button type="submit" className="btn bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200 dark:bg-navy-800 dark:hover:bg-navy-700 dark:text-slate-100 dark:border-navy-600">พิมพ์เอกสาร</button>
          </form>
        </div>
      </div>
    </dialog>
  )
}

export default ManageVisitor
