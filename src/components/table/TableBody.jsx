import { BiSolidEdit } from "react-icons/bi";
import { AiOutlineDelete } from "react-icons/ai";

const TableBody = ({ data, columns }) => {
  return (
    <tbody>
      {data?.map((item, index) => (
        <tr
          key={index}
          className="border-b border-slate-100 dark:border-navy-800 hover:bg-slate-50 dark:hover:bg-navy-800/70 text-slate-800 dark:text-slate-200 transition-colors"
        >
          <td>
            <input type="checkbox" className="checkbox" />
          </td>
          {columns?.map((column, idex) => (
            <td key={idex} className="text-center">{item[column]}</td>
          ))}
          <td className="flex gap-4 items-center justify-center">
            <BiSolidEdit className="cursor-pointer text-amber-600 dark:text-amber-400 hover:opacity-80" />
            <AiOutlineDelete className="cursor-pointer text-red-500 dark:text-rose-400 hover:opacity-80" />
          </td>
        </tr>
      ))}
    </tbody>
  );
};

export default TableBody