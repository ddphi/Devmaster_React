import React, { useState } from "react";

function StudentInfoComponent({ onSubmit, onClose }) {
  const [studentI, setStudentI] = useState({
    id: "",
    name: "",
    age: 0,
    sex: "Nam",
    birth: "",
    prov: "HN",
    adress: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudentI({
      ...studentI,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(studentI);
  };

  const handlerClose = (e) => {
    e.preventDefault();
    onClose();
  };

  return (
    <>
      <div className="col-5 grid-margin">
        <div className="card">
          <div className="card-body">
            <h3 className="card-title">Thông tin sinh viên</h3>
            <form className="form-sample">
              <div className="form-group row">
                <label className="col-sm-3 col-form-label">Mã sinh viên</label>
                <div className="col-sm-9">
                  <input
                    type="text"
                    className="form-control"
                    name="id"
                    value={studentI.id}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group row">
                <label className="col-sm-3 col-form-label">Tên sinh viên</label>
                <div className="col-sm-9">
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={studentI.name}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group row">
                <label className="col-sm-3 col-form-label">Tuổi</label>
                <div className="col-sm-9">
                  <input
                    type="text"
                    className="form-control"
                    name="age"
                    value={studentI.age}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group row">
                <label className="col-sm-3 col-form-label">Giới tính</label>
                <div className="col-sm-9">
                  <select
                    name="sex"
                    value={studentI.sex}
                    onChange={handleChange}
                    className="form-control"
                  >
                    <option value="Nam">Nam</option>
                    <option value="Nu">Nữ</option>
                  </select>
                </div>
              </div>
              <div className="form-group row">
                <label className="col-sm-3 col-form-label">Ngày sinh</label>
                <div className="col-sm-9">
                  <input
                    name="birth"
                    value={studentI.birth}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="dd/mm/yyyy"
                  />
                </div>
              </div>
              <div className="form-group row">
                <label className="col-sm-3 col-form-label">Nơi sinh</label>
                <div className="col-sm-9">
                  <select
                    className="form-control"
                    name="prov"
                    value={studentI.prov}
                    onChange={handleChange}
                  >
                    <option value="HN">Hà Nội</option>
                    <option value="HCM">TP. Hồ Chí Minh</option>
                    <option value="DN">Đà Nẵng</option>
                    <option value="QN">Quảng Ninh</option>
                  </select>
                </div>
              </div>
              <div className="form-group row">
                <label className="col-sm-3 col-form-label">Địa chỉ</label>
                <div className="col-sm-9">
                  <textarea
                    name="adress"
                    value={studentI.adress}
                    onChange={handleChange}
                    className="form-control"
                    defaultValue={""}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary me-2"
                onClick={handleSubmit}
              >
                Thêm
              </button>
              <button type="button" className="btn btn-primary me-2">
                Mặc định
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlerClose}
              >
                Close
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default StudentInfoComponent;