import React from "react";

const Footer = () => {
  return (
    <>
      {/* footer */}
      <div className="footer">
        <footer className="footer sm:footer-horizontal bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-navy-800 p-10">
          <aside>
            <img
              className="w-20 h-20"
              src="../logoschool.png"
              alt=""
            />
            <p>
              โรงเรียนบางแพปฐมพิทยา
              <br />
              159 หมู่ 3 ต.บางแพ อ.บางแพ จ.ราชบุรี 70160
            </p>
          </aside>
          <nav>
            <h6 className="footer-title text-slate-900 dark:text-slate-100 opacity-90">ช่องทางติดต่อ</h6>
            <a className="link link-hover hover:text-indigo-600 dark:hover:text-indigo-300">โทรศัพท์ :</a>
            <a className="link link-hover hover:text-indigo-600 dark:hover:text-indigo-300">โทรสาร :</a>
          </nav>
          <nav>
            <h6 className="footer-title text-slate-900 dark:text-slate-100 opacity-90">เกี่ยวกับ</h6>
            <a className="link link-hover hover:text-indigo-600 dark:hover:text-indigo-300">ทะเบียนวัดผลโรงเรียนบางแพปฐมพิทยา</a>
            <a className="link link-hover hover:text-indigo-600 dark:hover:text-indigo-300">
              เว็บแอดมิน ว่าที่ร้อยตรี ภูวดล ปิ่นกูล
            </a>
            <a className="link link-hover hover:text-indigo-600 dark:hover:text-indigo-300">Software Engineering</a>
          </nav>
        </footer>
      </div>
    </>
  );
};

export default Footer;
