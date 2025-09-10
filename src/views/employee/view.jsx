import React, { Component } from "react"
import { EmployeeModel } from "../../models"
import { Card, Dropdown, Button, DataTable, Column, Menu, Divider, InputText } from "primereact"
import edit from "../../assets/image/edit.png"
import user from "../../assets/image/user.png"
import { Loading, Row, Col, InsertModal, ConsiderationModal, Enum } from "../../component/customComponent"
import pen from "../../assets/image/pen.png"
import excel from "../../assets/image/excel.png"
const employee_model = new EmployeeModel()
class View extends Component {
  constructor(props) {
    super(props)
    this.state = {
      loading: false,
      show_modal: false,
      show_consideration_modal: false,
    }
  }

  componentDidMount() {
    this.fetchData()
  }

  fetchData = () =>
    this.setState({ loading: true }, async () => {
      let employee = await employee_model.getEmployeeBy()
      this.setState({
        employee: employee.data,
        selectedProduct: employee.data[0],
        loading: false,
      })
    })
  header = () => (
    <Row>
      <Col md={3}>
        <p className="text-3xl m-0 p-" style={{ color: "#00182E" }}>
          รายชื่อพนักงาน
        </p>
      </Col>
      <Col md={3}>
        <span className="p-input-icon-left">
          <i className="pi pi-search" />
          <InputText
            icon="pi pi-true"
            style={{ height: "2.5rem" }}
            className="m-0 w-full border-round-3xl p-inputtext-sm text-xl  "
            placeholder="ค้นหาพนักงาน"
          />
        </span>
      </Col>
      <Col md={6}>
        <div className="flex flex-wrap justify-content-end gap-1">
          <Button
            icon={<img src={pen} style={{ height: "1.5rem", marginLeft: "-15px" }}></img>}
            style={{ height: "2rem", background: "#00182E" }}
            className="m-0 border-round-left-xl border-noround-right border-none"
            label="พิจารณาเงินเดือน"
            pt={{ label: { className: "m-4" } }}
            onClick={(e) => this.setState({ show_consideration_modal: true })}
          />
          <Button
            style={{ height: "2rem", background: "#44CB82" }}
            className="border-noround-left border-round-right-xl w-8rem border-none"
            label="รายงาน"
            pt={{ label: { className: "m-0" } }}
          >
            <img src={excel} style={{ height: "1.5rem" }} />
          </Button>
        </div>
      </Col>
    </Row>
  )
  positionReveal = (data, type) => {
    if (type == 1) {
      return Enum.positionEnum.find((item) => item.id == data).name ?? "ไม่พบข้อมูล"
    }
    else if (type == 2) {
      return Enum.positionLevelEnum.find((item) => item.id == data).name ?? "ไม่พบข้อมูล"
    }
    else if (type == 3) {
      return Enum.positionTypeEnum.find((item) => item.id == data).name ?? "ไม่พบข้อมูล"
    }
    else if (type == 4) {
      return Enum.gender.find((item) => item.id == data).name ?? "ไม่พบข้อมูล"
    }
    else {
      return 'ไม่พบข้อมูล'
    }
  }

  onRowSelect = async (event) => {
    let employeeData = this.state.selectedProduct;
    if (event) {
      employeeData = await employee_model.getEmployeeById({
        employee_table_uuid: event.data.employee_table_uuid
      })
      
    }
    this.setState({
      employeeData: employeeData.data[0]
    })
  }

  render() {
    return (
      <>
        <Loading show={this.state.loading} />
        <Card>
          <Row>
            <Col md={8}>
              {this.header()}
              <DataTable
                value={this.state?.employee}
                tableStyle={{ minWidth: "50rem" }}
                selectionMode="single"
                selection={this.state.selectedProduct}
                onSelectionChange={(e) => this.setState({ selectedProduct: e.value })}
                onRowSelect={this.onRowSelect}
                rows={10}
                rowsPerPageOptions={[10, 20, 30, 50]}
                stripedRows
                globalFilter={this.state.global_filter}
                size="small"
                className={"text-center"}
              >
                <Column field={(row) => `${row.first_name} ${row.last_name}`} header="ชื่อ-นามสกุล" headerStyle={{ background: "white" }}></Column>
                <Column field={(row) => this.positionReveal(row.position_table_uuid,1)} header="ตำแหน่ง" headerStyle={{ background: "white" }}></Column>
                <Column field={(row) => this.positionReveal(row.position_type_id,3)} header="ประเภทตำแหน่ง" headerStyle={{ background: "white" }}></Column>
                <Column field={(row) => this.positionReveal(row.position_level_id,2)} header="ระดับตำแหน่ง" headerStyle={{ background: "white" }}></Column>
                <Column field={(row) => row.position_number} header="เลขที่ตำแหน่ง" headerStyle={{ background: "white" }}></Column>
                <Column field={(row) => row.salary} header="เงินเดือน" headerStyle={{ background: "white" }} />
              </DataTable>
            </Col>
            <Col md={1}>
              <Divider layout="vertical" />
            </Col>
            {this.state.employee ? (
              <Col md={3}>
                <div className="flex justify-content-between flex-wrap">
                  <Button className="h-1rem bg-white" text disabled={true} />
                  <p className="m-0 ">{this.state.selectedProduct.position_number}</p>
                  <Button
                    icon={<img src={edit} className="h-1rem"></img>}
                    className="h-1rem"
                    text
                    onClick={() => this.setState({ show_modal: true })}
                  />
                </div>
                <div className="flex justify-content-center flex-wrap mt-1">
                  <img src={user} className=" h-6rem" />
                </div>
                <p className="flex justify-content-center m-2">
                  {`${this.state.selectedProduct.first_name} ${this.state.selectedProduct.last_name}`}
                </p>
                <p className="flex justify-content-center flex-wrap m-0">{this.positionReveal(this.state.selectedProduct.position_table_uuid, 1)}</p>
                <Row>
                  <Col md={6}>
                    <p className="text-center m-0"> อายุ</p>
                  </Col>
                  <Col md={6}>
                    <p className="text-center m-0"> เพศ</p>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <p className="text-center m-0"> {this.state.selectedProduct.age}</p>
                  </Col>
                  <Col md={6}>
                    <p className="text-center m-0"> {this.positionReveal(this.state.selectedProduct.gender, 4)}</p>
                  </Col>
                </Row>
                <p className="flex justify-content-center m-0"> ที่อยู่</p>
                <p className="flex justify-content-center m-0">
                  {" "}
                  องค์การบริหารส่วนจังหวัดนครราชสีมา
                </p>
                <DataTable
                  value={this.state?.pur_plan}
                  tableStyle={{ minWidth: "20rem", fontSize: 12 }}
                  selectionMode="single"
                  selection={this.state.selectedProduct}
                  onSelectionChange={(e) => this.setState({ selectedProduct: e.value })}
                  onRowSelect={this.onRowSelect}
                  rows={6}
                  stripedRows
                  globalFilter={this.state.global_filter}
                  size="small"
                  className={"text-center"}
                >
                  <Column field="school_name" header="ปี" headerStyle={{ background: "#00182E", color: "white" }}></Column>
                  <Column field="fiscal_year" header="เงินเดือนปัจจุบัน" headerStyle={{ background: "#00182E", color: "white" }}></Column>
                  <Column field="project_name" header="การประเมิน" headerStyle={{ background: "#00182E", color: "white" }}></Column>
                  <Column field="" header="เงินเดือนใหม่" headerStyle={{ background: "#00182E", color: "white" }} />
                </DataTable>
              </Col>
            ) : (
              <div>ไม่พบข้อมูล</div>
            )}
          </Row>
        </Card>
        <InsertModal id={this.state.id} show={this.state.show_modal} onClose={() => this.setState({ show_modal: false }, () => this.fetchData())} />
        <ConsiderationModal
          id={this.state.id}
          show={this.state.show_consideration_modal}
          onClose={() => this.setState({ show_consideration_modal: false }, () => this.fetchData())}
        />
      </>
    )
  }
}

export default View
