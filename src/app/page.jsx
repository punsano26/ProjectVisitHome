export default function Home() {
  return (
    <div>
      <div className="hero relative">
        <img
          src="./hero-school.jpg"
          alt="school"
          className="h-screen w-screen object-cover"
        />
        <div className="hero-overlay bg-slate-900/35 dark:bg-navy-950/60 transition-colors duration-200" />
        <div className="hero-content text-center relative z-10">
          <h1 className="text-white text-2xl md:text-4xl p-2 font-bold text-center drop-shadow-md">
            ระบบบันทึกการเยี่ยมบ้านโรงเรียนบางแพปฐมพิทยา
          </h1>
        </div>
      </div>
    </div>
  );
}
