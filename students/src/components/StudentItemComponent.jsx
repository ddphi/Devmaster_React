import React from 'react'

function StudentItemComponent(props) {
    var { student, index, sendStudent, handleEdit, handleDelete } = props;

    const handleView = () => {
        sendStudent(student)
    }

    const onEdit = () => {
        handleEdit(student)
    }

    const onDelete = () => {
        handleDelete(student.id)
    }

    return (
        <tr>
            <td>{index + 1}</td>
            <td>{student.id}</td>
            <td>{student.name}</td>
            <td>{student.age}</td>
            <td>{student.sex}</td>
            <td>
                <div className="template-demo">
                    <button
                        type="button"
                        className="btn btn-danger btn-icon-text"
                        onClick={handleView}
                    >
                        Xem
                    </button>
                    <button
                        type="button"
                        className="btn btn-warning btn-icon-text"
                        onClick={onEdit}
                    >
                        Sửa
                    </button>
                    <button
                        type="button"
                        className="btn btn-success btn-icon-text"
                        onClick={onDelete}
                    >
                        Xóa
                    </button>
                </div>
            </td>
        </tr>
    )
}

export default StudentItemComponent