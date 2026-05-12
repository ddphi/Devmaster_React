import React from "react";
import StudentItemComponent from "./StudentItemComponent";

function StudentBodyComponent({ students }) {
  return (
    <>
      <div className="card-body">
        <h3 className="card-title">Danh sách sinh viên</h3>
        <div className="table-responsive pt-3">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>#</th>
                <th>Mã sinh viên</th>
                <th>Tên sinh viên</th>
                <th>Tuổi</th>
                <th>Giới tính</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    Không có sinh viên nào để hiển thị
                  </td>
                </tr>
              ) : (
                students.map((student, index) => (
                  <StudentItemComponent
                    key={student.id}
                    student={student}
                    index={index}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default StudentBodyComponent;