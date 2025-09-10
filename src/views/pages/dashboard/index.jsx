import React, { useState, useEffect } from "react"
import { Card, Grid, CardContent, Typography, Box, Stack, Paper } from '@mui/material/';
import { Divider, Dropdown, Button, DataTable, Column } from 'primereact';
import { styled } from '@mui/material/styles';
import BarChart from "../../../component/customComponent/bar-chart";
import addemployee from "../../../assets/image/incorporation.png"
import pao from "../../../assets/image/abg.png"

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  flexGrow: 1,
}));

const DepartmentCard = ({ departmentName, departmentNumber }) => {
  return (
    <Grid item xs={4}>

      <Typography gutterBottom component="div" style={{ fontSize: 14, backgroundColor: "#E7F3FC", width: 125, height: 35, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {departmentName}
      </Typography>
      <Typography gutterBottom component="div" style={{ fontSize: 14, fontWeight: 'bold', color: "#747474", width: 125, height: 35, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {departmentNumber}
      </Typography>
    </Grid>
  );
};

const Dashboard = (props) => {
  const [selectedCity, setSelectedCity] = useState(null);
  const cities = [
    { name: 'JAN' },
    { name: 'FEB' },
    { name: 'MAR' },
    { name: 'APR' },
    { name: 'MAY' },
    { name: 'JUNE' },
    { name: 'JUL' },
    { name: 'AUG' },
    { name: 'SEP' },
    { name: 'OCT' },
    { name: 'NOV' },
    { name: 'DEC' },
  ];
  let pur_plan = [
    { first_name: "Amaan Hartley", leave: "12", due: "-2" },
    { first_name: "Eve Farrel", leave: "09", due: "4" },
    { first_name: "Melody Donaldson", leave: "07", due: "7" },
    { first_name: "Hari Herman", leave: "06", due: "10" },
    { first_name: "Ieuan Schroeder", leave: "05", due: "10" },
    { first_name: "Maya Cook", leave: "02", due: "9" },
    { first_name: "Leona Gordon", leave: "01", due: "12" },
  ];
  const departmentNames = [
    'Department 1', 'Department 2', 'Department 3',
    'Department 4', 'Department 5', 'Department 6',
    'Department 7', 'Department 8', 'Department 9'
  ];
  const departmentNumber = [
    '68', '139', '30',
    '12', '76', '43',
    '39', '45', '37'
  ];
  return (
    <>
      <Card sx={{ width: "100%", height: "auto" }} align="center">
        <CardContent>
          <Grid container spacing={1}>
            <Grid item xs={12} md={2} sm={5.5}>
              <Typography gutterBottom variant="h6" component="div" align="center" style={{ color: "#00182E", fontWeight: 'bold' }}>
                Total Employee
              </Typography>
              <Typography gutterBottom component="div" align="center" style={{ color: "#00182E", fontSize: 10 }}>
                Total Number Of Employee
              </Typography>
              <br /><br />
              <Typography gutterBottom variant="h5" component="div" align="center" style={{ color: "#4495FF", fontWeight: 'bold' }}>
                599
              </Typography>
              <Typography gutterBottom component="div" align="center" style={{ color: "#00182E", fontSize: 10 }}>
                Employee
              </Typography>
              {/* <Divider orientation="vertical" variant="inset" /> */}

            </Grid>
            <Grid item xs={12} md={0.2} sm={0.5}>
              <Divider layout="vertical" className="hidden md:flex" />
              <Divider layout="horizontal" className="block sm:hidden" align="center" />

              {/* <div> <hr style={{ border: "none", borderLeft: "3px solid #BEBEBE", height: "20vh" }} /></div> */}
            </Grid>
            {/* <Divider layout="vertical" /> */}
            <Grid item xs={12} md={2} sm={5.5}>

              <Typography gutterBottom variant="h6" component="div" align="center" style={{ color: "#00182E", fontWeight: 'bold' }}>
                Salary Per Month
              </Typography>
              <Typography gutterBottom component="div" align="center" style={{ color: "#00182E", fontSize: 11 }}>
                Total Number Of Employee
              </Typography>
              <br /><br />
              <Typography gutterBottom variant="h5" component="div" align="center" style={{ color: "#0BB783", fontWeight: 'bold' }}>
                14,224,432
              </Typography>
              <Typography gutterBottom component="div" align="center" style={{ color: "#00182E", fontSize: 11 }}>
                THB
              </Typography>
              {/* <Divider orientation="vertical" variant="inset" /> */}
            </Grid>
            <Grid item xs={12} md={0.2} sm={12}>
              <Divider layout="vertical" className="hidden lg:flex" />

              <Divider layout="horizontal" className="flex lg:hidden" align="center" />
            </Grid>
            <Grid item xs={12} md={2} sm={12}>

              <Typography gutterBottom variant="h6" component="div" align="center" style={{ color: "#00182E", fontWeight: 'bold' }}>
                Additional Salary
              </Typography>
              <Typography gutterBottom component="div" align="center" style={{ color: "#00182E", fontSize: 11 }}>
                For 254 Employee Per Month
              </Typography>
              <br /><br />
              <Typography gutterBottom variant="h5" component="div" align="center" style={{ color: "#FBB103", fontWeight: 'bold' }}>
                1,322,989
              </Typography>
              <Typography gutterBottom component="div" align="center" style={{ color: "#00182E", fontSize: 11 }}>
                THB
              </Typography>
              {/* <Divider orientation="vertical" variant="inset" /> */}

            </Grid>
            <Grid item xs={12} md={0.5} sm={12}>
              {/* <div> <hr style={{ border: "none", borderLeft: "3px solid #BEBEBE", height: "28vh" }} /></div> */}
              {/* <div className="flex md:hidden"> <hr style={{  border: "none", borderRight: "3px solid red", height: "28vh"}} /></div> */}
              <Divider layout="vertical" className="hidden lg:flex" />

              <Divider layout="horizontal" className="flex lg:hidden" align="center" />

            </Grid>
            <Grid item xs={12} md={4.5} sm={12}>
              <Typography gutterBottom variant="h6" component="div" align="left" style={{ color: "#00182E", fontWeight: 'bold' }}>
                Total Salary
              </Typography>
              <Typography gutterBottom component="div" align="left" style={{ color: "#00182E", fontSize: 11 }}>
                Department Total Salary Last Month
              </Typography>
              <BarChart />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Grid container spacing={1} p={1}>
        <Grid item xs={12} md={4.5} sm={12}>
          <Card sx={{ width: "100%", height: "100%" }}>
            <CardContent>
              <Typography gutterBottom variant="h6" component="div" style={{ color: "#00182E", fontWeight: 'bold' }}>
                Number Of Employee
              </Typography>
              <Typography gutterBottom component="div" style={{ color: "#00182E", fontSize: 11 }}>
                Number Of Department
              </Typography>
              <br /><br />
              <Grid container spacing={1} align="center">
                {departmentNames.map((departmentName, index) => (
                  <DepartmentCard key={index} departmentName={departmentName} departmentNumber={departmentNumber[index]} />
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4.5} sm={12}>
          <Card sx={{ width: "100%", height: "100%" }}>
            <CardContent>
              <Typography gutterBottom variant="h6" component="div" style={{ color: "#00182E", fontWeight: 'bold' }}>
                Leave Trend
              </Typography>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography gutterBottom component="div" style={{ color: "#00182E", fontSize: 11 }}>
                  Sort By Most Leave Token
                </Typography>
                {/* <div className="card flex justify-content-end"> */}
                <Dropdown value={selectedCity} onChange={(e) => setSelectedCity(e.value)} options={cities} optionLabel="name"
                  placeholder="" className="w-7rem md:w-7rem md:h-2rem sm:w-7rem sm:h-2rem xs:w-7rem xs:h-2rem"
                  style={{ lineHeight: '2rem', display: 'flex', alignItems: 'center', color: '#00182E', borderColor: '#00182E' }}
                  
                //   pt={{
                //     input: { className: "text-xs" },
                //     item: { className: "text-sm" },
                  
                // }} 
                />
                {/* </div> */}
              </div>
              <br />
              <div className="card">
                <DataTable
                  value={pur_plan}
                  tableStyle={{ minWidth: "20rem", fontSize: 12 }}
                  selectionMode="single"
                  // selection={this.state.selectedProduct}
                  // onSelectionChange={(e) => this.setState({ selectedProduct: e.value })}
                  // onRowSelect={this.onRowSelect}
                  rows={7}
                  stripedRows
                  // globalFilter={this.state.global_filter}
                  size="small"
                  className={"text-center"}

                >
                  <Column
                    body={(rowData) => <img src={pao} alt="No." style={{ width: '20px', height: '20px' }} />}
                    header="No."
                    headerStyle={{ backgroundColor: '#00182E', color: "white" }}
                  />
                  {/* <Column field="" header="No." headerStyle={{ backgroundColor: '#00182E', color: "white" }}></Column> */}
                  <Column field="first_name" header="Name" headerStyle={{ backgroundColor: '#00182E', color: "white", textAlign: "center" }}></Column>
                  <Column field="leave" header="Leave" headerStyle={{ backgroundColor: '#00182E', color: "white" }}></Column>
                  <Column field="due" header="Due" headerStyle={{ backgroundColor: '#00182E', color: "white" }} />
                </DataTable>
              </div>
            </CardContent>
          </Card>
        </Grid>
        <Grid container item xs={12} md={3} spacing={1}>
          <Grid item xs={12}>
            <Card align="center" sx={{ width: "100%", height: "100%" }}>
              <CardContent>
                <Typography gutterBottom variant="h6" component="div" align="center" style={{ color: "#00182E", fontWeight: 'bold' }}>
                  Generate Salary
                </Typography>
                <br />
                <div>
                  <Button label="MAY" outlined style={{ backgroundColor: '#E7E7E7BF', color: "black", fontSize: 16, marginRight: '1rem' }} className="h-2rem w-5rem" />
                  
                  <Button label="2023" outlined style={{ backgroundColor: '#E7E7E7BF', color: "black", fontSize: 16 }} className="h-2rem w-5rem" />
                </div>
                <br /> <br />
                <Button label="Generate" severity="secondary" outlined style={{ backgroundColor: '#00182E', color: '#ffffff', fontSize: 18, borderRadius: '0', marginLeft: '1rem' }}
                  className="h-3rem w-18rem md:w-18rem md:h-3rem sm:w-18rem sm:h-3rem xs:w-18rem xs:h-3rem" />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} >
            <Card align="center" sx={{ width: "100%", height: "100%" }}>
              <Button className="border-none"
                style={{ backgroundColor: 'transparent' }}>
                <img alt="Add Employee" src={addemployee} className="h-5rem w-5rem"></img>

              </Button>
              <Typography gutterBottom variant="h6" component="div" align="center" style={{ color: "#00182E", fontWeight: 'bold' }}>
                Add Employee
              </Typography>
              <Typography gutterBottom component="div" align="center" style={{ color: "#00182E", fontSize: 11 }}>
                Add New Employee From Here
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Grid>
    </>
  )
}

export default Dashboard;