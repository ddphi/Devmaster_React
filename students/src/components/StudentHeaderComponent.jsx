import React, { Component } from 'react'

export default class StudentHeaderComponent extends Component {
    constructor(props) {
        super(props);
        this.state = {
            keyword: '' 
        }
    }

    changeIsToggle = () => {
        this.props.sendIsToggle()
    }

    handleChangeSearch = (e) => {
        this.setState({ keyword: e.target.value });
    }

    handleSearchSubmit = (e) => {
        e.preventDefault(); 
        this.props.handleSearch(this.state.keyword);
    }

    handleSortChange = (e) => {
        this.props.handleSort(e.target.value);
    }

    render() {
        return (
            <div className="card-header">
                <div className="row">
                    <div className="col-3">
                        <button type="button" className="btn btn-primary btn-icon-text" onClick={this.changeIsToggle}>
                            Thêm mới sinh viên
                        </button>
                    </div>
                    <div className="col-6">
                        <form className="search-form" onSubmit={this.handleSearchSubmit}>
                            <i className="icon-search" />
                            <input
                                type="search"
                                className="form-control"
                                placeholder="Nhập tên cần tìm..."
                                title="Search here"
                                value={this.state.keyword}
                                onChange={this.handleChangeSearch}
                            />
                            <button type="submit" className="btn btn-primary btn-icon-text">
                                Tìm kiếm
                            </button>
                        </form>
                    </div>
                    <div className="col-3 d-flex align-items-center">
                        <select className="form-control" onChange={this.handleSortChange}>
                            <option value="">Sắp xếp mặc định</option>
                            <option value="name-asc">Tên (A - Z)</option>
                            <option value="name-desc">Tên (Z - A)</option>
                            <option value="age-asc">Tuổi (Tăng dần)</option>
                            <option value="age-desc">Tuổi (Giảm dần)</option>
                        </select>
                    </div>
                </div>
            </div>
        )
    }
}