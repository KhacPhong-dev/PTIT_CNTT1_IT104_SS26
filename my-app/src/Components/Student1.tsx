import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function Student1() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState("");
  const studentName = searchParams.get("studentName");

  const handleSearch = () => {
    if (inputValue.trim() !== "") {
      setSearchParams({ studentName: inputValue });
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Tìm kiếm sinh viên</h1>
      <input
        type="text"
        placeholder="Nhập tên sinh viên..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: "5px", marginRight: "10px" }}
      />
      <button onClick={handleSearch}>Tìm kiếm</button>

      {studentName && (
        <p style={{ marginTop: "20px" }}>
          Kết quả tìm kiếm: <b>{studentName}</b>
        </p>
      )}
    </div>
  );
}

export default Student1;
