import React from "react";

const page = () => {
  return (
    <div className="section-container my-8 pb-12 space-y-6">
      <div className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 rounded-xl p-6 shadow-sm">
        <h2 className="text-red-500 dark:text-rose-400 font-semibold mb-3">
          Text Size
        </h2>
        <div className="text-slate-900 dark:text-slate-100 space-y-1">
          <p className="text-2xl">Hello word</p>
          <p className="text-xl">Hello word</p>
          <p className="text-lg">Hello word</p>
          <p className="text-base">Hello word</p>
          <p className="text-sm">Hello word</p>
          <p className="text-xs">Hello word</p>
        </div>
      </div>

      <div className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 rounded-xl p-6 shadow-sm">
        <h2 className="text-red-500 dark:text-rose-400 font-semibold mb-4">
          Button
        </h2>
        <div className="flex flex-wrap gap-4">
          <button className="btn-scc">Button Success</button>
          <button className="btn-danger">Button Danger</button>
          <button className="btn-warn">Button Warning</button>
          <button className="btn-prev-next">Button Prev &amp; Next</button>
          <button className="btn-login">Button login</button>
        </div>
      </div>

      <div className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 rounded-xl p-6 shadow-sm">
        <h2 className="text-red-500 dark:text-rose-400 font-semibold mb-3">
          Badge
        </h2>
        <div className="flex flex-wrap gap-3">
          <div className="badge badge-outline badge-success">เยี่ยมแล้ว</div>
          <div className="badge badge-outline badge-error">ยังไม่ได้เยี่ยม</div>
        </div>
      </div>

      <div className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 rounded-xl p-6 shadow-sm">
        <h2 className="text-red-500 dark:text-rose-400 font-semibold mb-4">
          Theme Surfaces (Light / Deep Navy Dark)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-xs font-medium">
          <div className="rounded-lg p-4 border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100">
            Canvas
          </div>
          <div className="rounded-lg p-4 border border-slate-200 dark:border-navy-700 bg-slate-100 dark:bg-navy-900 text-slate-900 dark:text-slate-100">
            Chrome
          </div>
          <div className="rounded-lg p-4 border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-850 text-slate-900 dark:text-slate-100">
            Surface
          </div>
          <div className="rounded-lg p-4 border border-slate-200 dark:border-navy-700 bg-slate-200 dark:bg-navy-800 text-slate-900 dark:text-slate-100">
            Interactive
          </div>
          <div className="rounded-lg p-4 border border-slate-300 dark:border-navy-700 bg-slate-300 dark:bg-navy-700 text-slate-900 dark:text-slate-100">
            Border
          </div>
          <div className="rounded-lg p-4 border border-slate-400 dark:border-navy-600 bg-slate-400 dark:bg-navy-600 text-white">
            Strong Border
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
