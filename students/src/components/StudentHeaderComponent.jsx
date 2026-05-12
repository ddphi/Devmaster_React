import React from "react";

function StudentHeaderComponent({ onToggleForm }) {
  return (
    <>
      <div className="card-header">
        <div className="row">
          <div className="col-3 ">
            <button
              type="button"
              onClick={() => onToggleForm(true)}
              className="btn btn-primary btn-icon-text"
            >
              Thêm mới sinh viên
            </button>
          </div>
          <div className="col-6 ">
            <form className="search-form" onSubmit={(e) => e.preventDefault()}>
              <i className="icon-search" />
              <input
                name="search"
                type="search"
                className="form-control"
                placeholder="Search Here"
                title="Search here"
              />
              <button type="submit" className="btn btn-primary btn-icon-text">
                Tìm kiếm
              </button>
            </form>
          </div>
          <div className="col-3 d-flex align-items-center">
            <select className="form-control">
              <option value="">Sắp xếp</option>
              <option value="sv-asc">Mã SV ASC</option>
              <option value="sv-desc">Mã SV DESC</option>
              <option value="name-asc">Tên ASC</option>
              <option value="name-desc">Tên DESC</option>
              <option value="age-asc">Tuổi ASC</option>
              <option value="age-desc">Tuổi DESC</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
}

export default StudentHeaderComponent;