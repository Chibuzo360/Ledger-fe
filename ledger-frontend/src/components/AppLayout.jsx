import React from "react";
import { Layout, Menu, Button, Space, Grid } from "antd"; // CHANGED: Space, Grid
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom"; // CHANGED: useLocation
import { useAuth } from "../context/AuthContext";
import { FilterProvider } from "../context/FilterContext";
import InviteCodeButton from "./InviteCodeButton";
import logoMark from "../assets/cav-mark-light.svg";

const { Header, Sider, Content } = Layout;

const AppLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // NEW
  const screens = Grid.useBreakpoint(); // NEW

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // CHANGED: keys are the route paths so the menu highlight follows the URL
  const menuItems = [
    { key: "/dashboard", label: <Link to="/dashboard">Dashboard</Link> },
    {
      key: "/transactions",
      label: <Link to="/transactions">Transactions</Link>,
    },
    { key: "/expenses", label: <Link to="/expenses">Expenses</Link> },
    { key: "/retailers", label: <Link to="/retailers">Retailers</Link> },
    { key: "/product", label: <Link to="/product">Products</Link> },
    { key: "/stock-in", label: <Link to="/stock-in">Stock In</Link> },
  ];

  return (
    <Layout style={{ height: "100vh" }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            margin: 16,
            height: 40,
          }}
        >
          <img src={logoMark} alt="CAV Ledger" style={{ height: 36 }} />
          <span style={{ color: "#fff", fontWeight: 600, letterSpacing: 1.5 }}>
            CAV LEDGER
          </span>
        </div>
        {/* CHANGED: selectedKeys instead of defaultSelectedKeys */}
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
        />
      </Sider>

      <Layout style={{ height: "100vh" }}>
        <Header
          style={{
            background: "#fff",
            padding: "0 16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flex: "0 0 auto",
          }}
        >
          {/* CHANGED: "Welcome," and role hidden on small screens, name truncates */}
          <div
            style={{
              minWidth: 0,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            {screens.md && <span>Welcome, </span>}
            <strong>{user?.name || "User"}</strong>{" "}
            {screens.md && (
              <span style={{ fontSize: 12, color: "#8c8c8c" }}>
                ({user?.role})
              </span>
            )}
          </div>
          {/* CHANGED: no outer <Button> wrapper; Space handles the gap */}
          <Space>
            {user?.role === "director" && <InviteCodeButton />}
            <Button type="primary" danger onClick={handleLogout}>
              Logout
            </Button>
          </Space>
        </Header>

        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            background: "#fff",
            flex: "1 1 auto",
            overflow: "auto",
          }}
        >
          <FilterProvider>
            <Outlet />
          </FilterProvider>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
