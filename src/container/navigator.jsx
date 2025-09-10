import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Row, Col } from "../component/customComponent"
import { Button } from "primereact/button"
import accessMenu from "./menu"
import dashboardblack from "../assets/image/dashboard-black.png"
import dashboardwhite from "../assets/image/dashboard-white.png"
import idcardblack from "../assets/image/id-card-black.png"
import idcardwhite from "../assets/image/id-card-white.png"
import compensationblack from "../assets/image/compensation-black.png"
import compensationwhite from "../assets/image/compensation-white.png"
import acceptblack from "../assets/image/accept-black.png"
import acceptwhite from "../assets/image/accept-white.png"
import usergearblack from "../assets/image/user-gear-black.png"
import usergearwhite from "../assets/image/user-gear-white.png"
import { useHistory } from "react-router-dom"
export default function TheNavigator(props, PERMISSIONS, USER) {
  const history = useHistory()
  const [menuItems, setMenuItems] = useState(accessMenu({ PERMISSIONS }))
  const [buttonselected, setButtonSelected] = useState("")

  useEffect(() => {
    fetchData()
  }, [PERMISSIONS, USER])

  const fetchData = async () => {
    try {
      setMenuItems(accessMenu({ PERMISSIONS, USER }))
    } catch (error) {}
  }

  const handleMenuClick = (id) => {
    if (id === "ออกจากระบบ") {
      logout()
    }
  }

  const logout = async () => {
    localStorage.clear()
    window.location.reload()
  }

  return (
    <div className="flex flex-wrap gap-1 bg-white border-round-lg">
      <div className="flex-grow-1 ">
        <Button
          className="w-full border-round-left-lg border-noround-right border-none"
          icon={<img src={buttonselected === "dashboard" ? dashboardwhite : dashboardblack} className="h-4rem" />}
          label={
            <>
              <span style={{fontSize:35}}>Dashboard</span>
              <br />
              <span style={{fontSize:11}}>recent updates & Report</span>
            </>
          }
          pt={{
            label: { style: { color: `${buttonselected === "dashboard" ? "white" : "#00182E"}` } },
            root: { style: { backgroundColor: `${buttonselected === "dashboard" ? "#00182E" : "white"}` } },
          }}
          onClick={() => {
            setButtonSelected("dashboard")
            history.push("/")
          }}
        ></Button>
      </div>
      <div className="flex-grow-1">
        <Button
          className="w-full border-noround border-none"
          icon={<img src={buttonselected === "employee" ? idcardwhite : idcardblack} className="h-4rem" />}
          label={
            <>
              <span style={{fontSize:35}}>Employees</span>
              <br />
              <span style={{fontSize:11}}>recent updates & Report</span>
            </>
          }
          pt={{
            label: { style: { color: `${buttonselected === "employee" ? "white" : "#00182E"}` } },
            root: { style: { backgroundColor: `${buttonselected === "employee" ? "#00182E" : "white"}` } },
          }}
          onClick={() => {
            setButtonSelected("employee")
            history.push("/employee")
          }}
        ></Button>
      </div>
      <div className="flex-grow-1">
        <Button
          className="w-full border-noround border-none"
          icon={<img src={buttonselected === "compensation" ? compensationwhite : compensationblack} className="h-4rem" />}
          label={
            <>
              <span style={{fontSize:35}}>Salary</span>
              <br />
              <span style={{fontSize:11}}>Salary Report</span>
            </>
          }
          pt={{
            label: { style: { color: `${buttonselected === "compensation" ? "white" : "#00182E"}` } },
            root: { style: { backgroundColor: `${buttonselected === "compensation" ? "#00182E" : "white"}` } },
          }}
          onClick={() => {
            setButtonSelected("compensation")
            history.push("/compensation")
          }}
        ></Button>
      </div>
      <div className="flex-grow-1">
        <Button
          className="w-full border-noround border-none"
          icon={<img src={buttonselected === "accept" ? acceptwhite : acceptblack} className="h-4rem" />}
          label={
            <>
              <span style={{fontSize:35}}>Allow & Ded</span>
              <br />
              <span style={{fontSize:11}}>Allowances & Deductions</span>
            </>
          }
          pt={{
            label: { style: { color: `${buttonselected === "accept" ? "white" : "#00182E"}` } },
            root: { style: { backgroundColor: `${buttonselected === "accept" ? "#00182E" : "white"}` } },
          }}
          onClick={() => {
            setButtonSelected("accept")
            history.push("/accept")
          }}
        ></Button>
      </div>
      <div className="flex-grow-1">
        <Button
          className="w-full border-round-right border-noround-left border-none"
          icon={<img src={buttonselected === "usergear" ? usergearwhite : usergearblack} className="h-4rem" />}
          label={
            <>
              <span style={{fontSize:35}}>Admin</span>
              <br />
              <span style={{fontSize:11}}>department,salary,personal</span>
            </>
          }
          pt={{
            label: { style: { color: `${buttonselected === "usergear" ? "white" : "#00182E"}` } },
            root: { style: { backgroundColor: `${buttonselected === "usergear" ? "#00182E" : "white"}` } },
          }}
          onClick={() => {
            setButtonSelected("usergear")
            history.push("/usergear")
          }}
        ></Button>
      </div>
    </div>
  )
}

{
  /* <Link style={{ textDecoration: "none" }} to="/">
        <List disablePadding>
          <ListItem sx={{ ...itemCategory, fontSize: 20, color: '#fff' }}>
            CCTV Live Streaming
          </ListItem>
        </List>
      </Link>

      <List disablePadding>
        {menuItems.map((item, index) => (
          <ListItem disablePadding key={index} sx={styles.listItem}>
            <Link to={item.to} style={{ textDecoration: "none", color: "white", width:"100%"}}>
              <ListItemButton>
                {item.icon ? (
                  <ListItemIcon>
                    {item.icon}
                  </ListItemIcon>
                ) : (
                  <img src={item.src} alt={item.name} style={styles.image} />
                )}
                <ListItemText primary={item.name} />
              </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>

      {Logout.map(({ id, name }) => (
        <Box
          key={id}
          sx={{
            position: "fixed",
            bottom: 10,
            left: 0,
            width: 256,
          }}
        >
          <Divider sx={{ mb: 2 }} />
          {name.map(({ id: log_out, icon }) => (
            <ListItem disablePadding key={log_out}>
              <ListItemButton onClick={() => handleMenuClick(log_out)} sx={item}>
                <ListItemIcon>{icon}</ListItemIcon>
                <ListItemText>{log_out}</ListItemText>
              </ListItemButton>
            </ListItem>
          ))}
        </Box>
      ))} */
}
