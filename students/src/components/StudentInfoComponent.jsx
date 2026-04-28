import React, { Component } from 'react'

export default class StudentInfoComponent extends Component {
    constructor(props) {
        super(props);
        this.state = {
            student: this.props.renderStudent
        }
    }

    componentDidUpdate(prevProps) {
        if (prevProps.renderStudent !== this.props.renderStudent) {
            this.setState({
                student: this.props.renderStudent
            })
        }
    }

    changeIsToggle = () => {
        this.props.sendIsToggle(false)
    }

    handleChange = (e) => {
        const { name, value } = e.target;
        this.setState({
            student: {
                ...this.state.student,
                [name]: value
            }
        });
    }

    handleSubmit = (e) => {
        e.preventDefault();
        this.props.handleSubmitForm(this.state.student);
    }

    render() {
        const { actionName } = this.props;
        const isView = actionName === 'VIEW';

        return (
            <div className="col-5 grid-margin">
                <div className="card">
                    <div className="card-body">
                        <h3 className="card-title">
                            {actionName === 'ADD' ? 'Thêm mới sinh viên' : 'Thông tin sinh viên'}
                        </h3>
                        <form className="form-sample" onSubmit={this.handleSubmit}>
                            <div className="form-group row">
                                <label className="col-sm-3 col-form-label">Mã sinh viên</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control"
                                        name="id"
                                        value={this.state.student.id}
                                        onChange={this.handleChange}
                                        readOnly={true}
                                    />
                                </div>
                            </div>
                            <div className="form-group row">
                                <label className="col-sm-3 col-form-label">Tên sinh viên</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control"
                                        name="name"
                                        value={this.state.student.name}
                                        onChange={this.handleChange}
                                        readOnly={isView}
                                    />
                                </div>
                            </div>
                            <div className="form-group row">
                                <label className="col-sm-3 col-form-label">Tuổi</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control"
                                        name="age"
                                        value={this.state.student.age}
                                        onChange={this.handleChange}
                                        readOnly={isView}
                                    />
                                </div>
                            </div>
                            <div className="form-group row">
                                <label className="col-sm-3 col-form-label">Giới tính</label>
                                <div className="col-sm-9">
                                    <select className="form-control"
                                        name="sex"
                                        value={this.state.student.sex}
                                        onChange={this.handleChange}
                                        disabled={isView}>
                                        <option value="Nam">Nam</option>
                                        <option value="Nu">Nữ</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group row">
                                <label className="col-sm-3 col-form-label">Ngày sinh</label>
                                <div className="col-sm-9">
                                    <input className="form-control" placeholder="dd/mm/yyyy"
                                        name="birth"
                                        value={this.state.student.birth}
                                        onChange={this.handleChange}
                                        readOnly={isView}
                                    />
                                </div>
                            </div>
                            <div className="form-group row">
                                <label className="col-sm-3 col-form-label">Nơi sinh</label>
                                <div className="col-sm-9">
                                    <select className="form-control"
                                        name="prov"
                                        value={this.state.student.prov}
                                        onChange={this.handleChange}
                                        disabled={isView}>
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
                                    <textarea className="form-control"
                                        name="address"
                                        style = {{ height: 'auto' }}
                                        value={this.state.student.address}
                                        onChange={this.handleChange}
                                        readOnly={isView}
                                    />
                                </div>
                            </div>
                            {!isView && (
                                <button type="submit" className="btn btn-primary me-2">
                                    Submit
                                </button>
                            )}
                            <button type="button" onClick={this.changeIsToggle} className="btn btn-warning me-2">
                                Close
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        )
    }
}