"use client";
import { useContext } from "react";
import { AuthContext } from "contexts/auth.context";

const Navbar = () => {
  const {
    GoogleLogin,
    user,
    logout,
    isLoading,
    isLoggingIn,
    authError,
    clearAuthError,
  } = useContext(AuthContext);

  const userRole =
    typeof user?.role === "string"
      ? user.role.toLowerCase()
      : Array.isArray(user?.role)
        ? user.role[0]?.toLowerCase()
        : null;

  const isBusy = isLoading || isLoggingIn;

  const getNavLinks = (role) => {
    switch (role) {
      case "admin":
        return (
          <>
            <li>
              <a href="/admin">หน้าหลัก</a>
            </li>
            <li>
              <a href="/admin/personnel">บุคลากร</a>
            </li>
          </>
        );
      case "teacher":
        return (
          <>
            <li>
              <a href="/teacher">หน้าหลัก</a>
            </li>
            <li>
              <a href="/teacher">รายชื่อนักเรียน</a>
            </li>
            <li>
              <a href="/teacher">ผลประเมิน SDQ</a>
            </li>
          </>
        );
      case "student":
        return (
          <>
            <li>
              <a href="/student">หน้าหลัก</a>
            </li>
            <li>
              <a href="/student">จัดการข้อมูลการเยี่ยมบ้าน</a>
            </li>
            <li tabIndex={0}>
              <details>
                <summary>ประเมิน SDQ</summary>
                <ul className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 text-slate-800 dark:text-slate-100 shadow-md dark:shadow-navy-950/60 rounded-box">
                  <li>
                    <a href="/student">ผู้ปกครอง</a>
                  </li>
                  <li>
                    <a href="/student">นักเรียน</a>
                  </li>
                </ul>
              </details>
            </li>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="navbar bg-white/95 dark:bg-navy-900/95 backdrop-blur-md border-b border-slate-200 dark:border-navy-800 text-slate-900 dark:text-slate-100 shadow-sm dark:shadow-navy-950/40">
        <div className="navbar-start">
          {user && (
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-900 dark:text-slate-100"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 text-slate-800 dark:text-slate-100 rounded-box z-1 mt-3 w-52 p-2 shadow-md dark:shadow-navy-950/60"
              >
                {userRole && getNavLinks(userRole)}
              </ul>
            </div>
          )}
          <a className="btn btn-ghost text-sm text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-navy-800">
            <img src="../logoschool.png" alt="logoschool" className="w-8 h-8" />
            <h3 className="hidden md:block md:text-sm">
              ระบบบันทึกการเยี่ยมบ้านโรงเรียนบางแพปฐมพิทยา
            </h3>
          </a>
        </div>

        {user && (
          <div className="navbar-center hidden lg:flex">
            <div className="menu menu-horizontal px-1">
              {userRole && getNavLinks(userRole)}
            </div>
          </div>
        )}

        <div className="navbar-end gap-2">
          {user ? (
            <>
              <span className="hidden sm:inline text-sm font-medium truncate max-w-44 text-slate-700 dark:text-slate-200">
                {user.name || user.email}
              </span>
              <button
                onClick={logout}
                disabled={isBusy}
                className="btn btn-danger"
              >
                {isLoggingIn ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : null}
                ลงชื่อออกจากระบบ
              </button>
            </>
          ) : (
            <button
              onClick={GoogleLogin}
              disabled={isBusy}
              className="btn btn-login"
            >
              {isBusy ? (
                <span className="loading loading-spinner loading-xs" />
              ) : null}
              เข้าสู่ระบบ
            </button>
          )}
        </div>
      </div>

      {authError && (
        <div role="alert" className="alert alert-error rounded-none justify-between dark:bg-rose-950/90 dark:text-rose-100 dark:border-b dark:border-rose-800">
          <span>{authError}</span>
          <button
            type="button"
            onClick={clearAuthError}
            className="btn btn-sm btn-ghost"
            aria-label="ปิดข้อความแจ้งเตือน"
          >
            ปิด
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
