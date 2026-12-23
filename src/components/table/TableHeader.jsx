// ทำ columns เป็น props เพื่อที่จะแสดงคอลัมน์ที่ต้องการแบบไดนามิก
const TableHeader = ({ columns }) => {
    return (
      <thead className="bg-slate-100/80 dark:bg-navy-900/90 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-navy-700">
        <tr>
          <th>
            <input type="checkbox" className="checkbox" />
          </th>
          {columns?.map((col, index) => (
            <th key={index} className="text-center">{col}</th>
          ))}
          <th className="text-center">แก้ไข/ลบ</th>
        </tr>
      </thead>
    );
  };
  

export default TableHeader