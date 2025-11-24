import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { NavLink, useNavigate } from "react-router";
import { Role } from "../../../helpers/constants";

export default function Navbar({ role }: any) {
  const navigate = useNavigate();
  const onLogOut = () => {
    if (role === Role.ADMIN) {
      localStorage.removeItem("ledger-admin");
      return navigate("/admin-login");
    } else {
      localStorage.removeItem("ledger-client");
      return navigate("/login");
    }
  };
  console.log(role);
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          background: "#1976d2",
        }}
      >
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <NavLink to={role === Role.ADMIN ? "/admin/analytics" : "/"}>
              Ledger App
            </NavLink>
          </Typography>

          {role === Role.ADMIN && (
            <NavLink to="/admin/dashboard"> Transactions </NavLink>
          )}
          <Button color="inherit" onClick={() => onLogOut()}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
