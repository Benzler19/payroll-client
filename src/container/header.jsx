import React from "react"
import { AppBar, Avatar, Grid, Toolbar } from "@mui/material"
import { Button } from "primereact"
import { Row, Col } from "../component/customComponent"
import IconButton from "@mui/material/IconButton"
import avatar from "../assets/image/user.png"
import Tooltip from "@mui/material/Tooltip"
import MenuIcon from "@mui/icons-material/Menu"

const TheHeader = (props) => {
  const { onDrawerToggle } = props
  const serialized = localStorage.getItem("session-user")
  const parsedData = JSON.parse(serialized)
  if (parsedData && parsedData.username) {
  } else {
    console.log("Username not found")
  }
  return (
    <React.Fragment>
      <AppBar className="border-round-bottom-md" sx={{ backgroundColor: "#00182E" }} position="relative" elevation={0}>
        <div className="flex justify-content-between">
          <label className="hidden lg:block text-3xl">PAYROLL MANAGEMENT</label>
          <Button
            label="Search"
            icon="pi pi-search"
            className="text-color m-auto h-2rem w-3 border-round-xl"
            pt={{ root: { className: "bg-white" }, label: { className: "text-left" } }}
            onClick={() => console.log("idiot")}
          />
          <div className="flex flex-column mr-2  p-1">
            <label className="text-xs text-right ">{parsedData.username}</label>
            <label className="text-xs ">Super Admin</label>
          </div>
          <IconButton color="inherit" sx={{ p: 0.5 }}>
            <Avatar src={avatar} alt="My Avatar" />
          </IconButton>
        </div>
      </AppBar>
    </React.Fragment>
  )
}

export default TheHeader
