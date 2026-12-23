import { MdUpload } from "react-icons/md";

const AddPicture = ({ set, get, onClick, id }) => {
  return (
    <>
      <div
        className="btn btn-ghost flex flex-col py-30 px-28 border-dashed border-2 rounded-md border-slate-300 bg-slate-50/70 hover:bg-slate-100 dark:border-navy-700 dark:bg-navy-850/70 dark:hover:bg-navy-800 dark:hover:border-navy-600 transition-colors"
        onClick={onClick}
      >
        {get ? (
          <>
            <img
              src={URL.createObjectURL(get)}
              className="w-30 h-28 rounded-md object-cover"
              alt=""
            />
          </>
        ) : (
          <>
            <div>
              <MdUpload className="size-16 text-slate-500 dark:text-slate-400" />
            </div>
            <p className="text-slate-500 dark:text-slate-400">เพิ่มรูปภาพที่นี่</p>
            <p className="text-slate-500 dark:text-slate-400">JPG, PNG (Max 5MB)</p>
          </>
        )}
      </div>{" "}
      <input
        className="hidden"
        type="file"
        id={id}
        accept="image/jpeg, image/png"
        onChange={(e) => set(e.target.files[0])}
      />
    </>
  );
};

export default AddPicture;
