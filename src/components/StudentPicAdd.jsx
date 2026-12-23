import { FaPlus } from "react-icons/fa6";

const StudentPicAdd = ({ set, get, id, onClick }) => {
  return (
    <div
      className="w-[13.2rem] h-[17.6rem] border rounded-lg flex justify-center items-center bg-white border-slate-300 hover:bg-slate-50 dark:bg-navy-800 dark:border-navy-600 dark:hover:bg-navy-700 hover:cursor-pointer p-1 transition-colors"
      onClick={onClick}
    >
      {get ? (
        <img
          src={URL.createObjectURL(get)}
          className="w-full h-full object-cover"
        />
      ) : (
        <FaPlus className="size-24 text-slate-500 dark:text-slate-300" />
      )}
      <input
        type="file"
        className="hidden"
        id={id}
        onChange={(e) => set(e.target.files[0])}
      />
    </div>
  );
};

export default StudentPicAdd;
