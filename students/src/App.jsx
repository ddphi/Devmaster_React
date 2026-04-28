import React, { Component } from 'react'
import StudentHeaderComponent from './components/StudentHeaderComponent'
import StudentBodyComponent from './components/StudentBodyComponent'
import StudentInfoComponent from './components/StudentInfoComponent'

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      students: [
        { id: 1, name: 'Nguyễn Văn A', age: 23, sex: "Nam", birth:"17/03/2006", prov:"HN", address :"Hà Nội"  },
        { id: 2, name: 'Nguyễn Văn B', age: 24, sex: "Nam", birth:"17/04/2005", prov:"QN", address :"Quảng Ninh"  },
        { id: 3, name: 'Nguyễn Văn C', age: 25, sex: "Nam", birth:"17/06/2004", prov:"DN", address :"Đà Nẵng"  },
        { id: 4, name: 'Nguyễn Thị H', age: 23, sex: "Nu", birth:"17/03/2006", prov:"HN", address :"Hà Nội"  },
      ],
      isToggle: false,
      itemStudent: { id: '', name: '', age: 0, sex: 'Nam', birth: "", prov: "HN", address: "" },
      actionName: '',
      searchKeyword: '',
      sortOption: '' 
    }
  }

  handleSearch = (keyword) => {
    this.setState({ searchKeyword: keyword })
  }

  handleSort = (sortData) => {
    this.setState({ sortOption: sortData })
  }

  handleOpenAddForm = () => {
    this.setState({
      isToggle: true,
      actionName: 'ADD',
      itemStudent: { id: '', name: '', age: 0, sex: 'Nam', birth: "", prov: "HN", address: "" }
    })
  }

  handleView = (item) => {
    this.setState({ itemStudent: item, isToggle: true, actionName: 'VIEW' })
  }

  handleEdit = (item) => {
    this.setState({ itemStudent: item, isToggle: true, actionName: 'EDIT' })
  }

  handleDelete = (id) => {
    const newStudents = this.state.students.filter(student => student.id !== id);
    this.setState({ students: newStudents });
  }

  handleIsToggle = (status) => {
    this.setState({ isToggle: status })
  }

  handleSubmitForm = (student) => {
    if (this.state.actionName === 'ADD') {
      // Fix lỗi thêm mới bị trùng ID rỗng
      student.id = 'SV_' + Date.now(); 
      this.setState({
        students: [...this.state.students, student],
        isToggle: false
      });
    } else if (this.state.actionName === 'EDIT') {
      const index = this.state.students.findIndex(item => item.id === student.id);
      if (index !== -1) {
        const newStudents = [...this.state.students];
        newStudents[index] = student;
        this.setState({
          students: newStudents,
          isToggle: false
        });
      }
    }
  }

  render() {
    let displayStudents = [...this.state.students];

    if (this.state.searchKeyword) {
      displayStudents = displayStudents.filter(student => 
        student.name.toLowerCase().includes(this.state.searchKeyword.toLowerCase())
      );
    }

    if (this.state.sortOption) {
      const [sortBy, sortDir] = this.state.sortOption.split('-'); 

      displayStudents.sort((a, b) => {
        if (sortBy === 'name') {
          return sortDir === 'asc' 
            ? a.name.localeCompare(b.name) 
            : b.name.localeCompare(a.name);
        } else if (sortBy === 'age') {
          return sortDir === 'asc' 
            ? a.age - b.age 
            : b.age - a.age;
        }
        return 0;
      });
    }

    return (
      <div className="row">
        <div className="col-lg-7 grid-margin stretch-card">
          <div className="card">
            <StudentHeaderComponent 
              sendIsToggle={this.handleOpenAddForm} 
              handleSearch={this.handleSearch}
              handleSort={this.handleSort}
            />
            <StudentBodyComponent 
              students={displayStudents} 
              sendStudent={this.handleView} 
              handleEdit={this.handleEdit}
              handleDelete={this.handleDelete}
            />
          </div>
        </div>
        {this.state.isToggle && (
          <StudentInfoComponent 
            renderStudent={this.state.itemStudent} 
            actionName={this.state.actionName}
            sendIsToggle={this.handleIsToggle} 
            handleSubmitForm={this.handleSubmitForm}
          />
        )}
      </div>
    )
  }
}