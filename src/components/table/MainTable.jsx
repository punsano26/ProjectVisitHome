import TableHeader from "@components/table/TableHeader";
import TableBody from "@components/table/TableBody";

const MainTable = ({ columns, data }) => {
    return (
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-850 shadow-sm">
        <table className="table">
          <TableHeader columns={columns} />
          <TableBody data={data} columns={columns} />
        </table>
      </div>
    );
  };
  
  export default MainTable;
  