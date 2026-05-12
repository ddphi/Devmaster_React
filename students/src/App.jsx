import { useState } from "react";
import "./App.css";
import StudentHeaderComponent from "./components/StudentHeaderComponent";
import StudentBodyComponent from "./components/StudentBodyComponent";
import StudentInfoComponent from "./components/StudentInfoComponent";

function App() {
  const [students, setStudents] = useState([
    {
      id: "SV01",
      name: "Nguyễn Văn A",
      age: 23,
      sex: "Nam",
      birth: "17/03/2006",
      prov: "HN",
      adress: "Hà Nội",
    },
    {
      id: "SV02",
      name: "Nguyễn Văn B",
      age: 24,
      sex: "Nam",
      birth: "17/04/2005",
      prov: "QN",
      adress: "Quảng Ninh",
    },
    {
      id: "SV03",
      name: "Nguyễn Văn C",
      age: 25,
      sex: "Nam",
      birth: "17/06/2004",
      prov: "DN",
      adress: "Đà Nẵng",
    },
    {
      id: "SV04",
      name: "Nguyễn Thị H",
      age: 23,
      sex: "Nu",
      birth: "17/03/2006",
      prov: "HN",
      adress: "Hà Nội",
    },
  ]);

  const [isToggle, setIsToggle] = useState(false);

  const handleToggleForm = (status) => {
    setIsToggle(status);
  };

  const handleAddStudent = (newStudent) => {
    if (newStudent.id === "") {
      alert("Mã Id không được để trống");
    } else {
      let isExist = students.find((item) => item.id === newStudent.id);
      if (isExist) {
        alert("Trùng mã sinh viên");
      } else {
        setStudents([...students, newStudent]);
        setIsToggle(false);
      }
    }
  };

  return (
    <>
      <div className="row">
        <div className="col-lg-7 grid-margin stretch-card">
          <div className="card">
            <StudentHeaderComponent onToggleForm={handleToggleForm} />
            <StudentBodyComponent students={students} />
          </div>
        </div>
        {isToggle && (
          <StudentInfoComponent
            onSubmit={handleAddStudent}
            onClose={() => setIsToggle(false)}
          />
        )}
      </div>
    </>
  );
}

export default App;