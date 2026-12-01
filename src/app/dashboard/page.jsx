"use client";

import { useState, useEffect } from "react";

import { useRouter } from "next/navigation";

import {
  Layout,
  Menu,
  Avatar,
  Badge,
  Button,
  Card,
  Statistic,
  Table,
  Form,
  Input,
  Select,
  Upload,
  message,
  Option,
} from "antd";
import {
  DashboardOutlined,
  TeamOutlined,
  FileTextOutlined,
  EnvironmentOutlined,
  SettingOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  StarOutlined,
  QuestionCircleOutlined,
  BarChartOutlined,
} from "@ant-design/icons";

import { submitRoadReport, getMyReports } from "../lib/api";

const { Header, Sider, Content, Footer } = Layout;

export default function DashboardPage() {
  const [user, setUser] = useState(null);

  const [isFormReportOpen, setIsFormReportOpen] = useState(false);

  const [ myReports, setMyReports] = useState([]);

  const [form] = Form.useForm();

  const router = useRouter();
  const recentUsers = [
    {
      key: "1",
      name: "Ram Sharma",
      email: "ram@example.com",
      role: "USER",
      status: "Active",
    },
    {
      key: "2",
      name: "Sita Rai",
      email: "sita@example.com",
      role: "VERIFIER",
      status: "Active",
    },
    {
      key: "3",
      name: "Hari Thapa",
      email: "hari@example.com",
      role: "USER",
      status: "Pending",
    },
  ];

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
  ];

  useEffect(() => {
    const savedUser = sessionStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, [user]);

  useEffect(() =>{
    if(user?.role === "ROAD_REPORTER"){
    const fetchMyReports = async()=>{
      try{
      const result = await getMyReports();
      setMyReports(result.reports); 
      }catch(error){
        console.log("Fetch My reports Error", error);
      }

      

    };
    fetchMyReports();
  }
  }, []);

  const role = user?.role;

  console.log("Logged-in user:", user);
  console.log("Logged-in role:", role);

  const menuItems = [
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "users",
      icon: <TeamOutlined />,
      label: "Users",
    },
    {
      key: "reports",
      icon: <FileTextOutlined />,
      label: "Road Reports",
    },
    {
      key: "roads",
      icon: <EnvironmentOutlined />,
      label: "Roads & Routes",
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Settings",
    },
    {
      key: "notifications",
      icon: <BellOutlined />,
      label: "Notifications",
    },
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "My Profile",
    },
    {
      key: "help",
      icon: <QuestionCircleOutlined />,
      label: "Help & Support",
    },
    {
      key: "analytics",
      icon: <BarChartOutlined />,
      label: "Analytics",
    },
  ];

  const roleMenuAccess = {
    USER: [
      "dashboard",
      "roads",
      "notifications",
      "profile",
      "settings",
      "help",
    ],
    ROAD_REPORTER: [
      "dashboard",
      "roads",
      "reports",
      "notifications",
      "profile",
      "settings",
      "help",
    ],
    VERIFIER: [
      "dashboard",
      "roads",
      "reports",
      "notifications",
      "profile",
      "settings",
      "help",
    ],
    ADMIN: [
      "dashboard",
      "users",
      "reports",
      "roads",
      "notifications",
      "profile",
      "settings",
      "help",
      "analytics",
    ],
  };

  const visibleMenuItems = menuItems.filter((item) =>
    roleMenuAccess[role]?.includes(item.key),
  );

  const groupMenuItems = [
    {
      type: "group",
      label: "MAIN",
      children: visibleMenuItems.filter((item) => item.key === "dashboard"),
    },
    {
      type: "group",
      label: "ROAD MANAGEMENT",
      children: visibleMenuItems.filter((item) =>
        ["roads", "reports"].includes(item.key),
      ),
    },
    {
      type: "group",
      label: "ADMINISTRATION",
      children: visibleMenuItems.filter((item) =>
        ["users", "analytics"].includes(item.key),
      ),
    },
    {
      type: "group",
      label: "ACCOUNT",
      children: visibleMenuItems.filter((item) =>
        ["notifications", "profile", "settings", "help"].includes(item.key),
      ),
    },
  ].filter((group) => group.children.length > 0);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    router.push("/");
  };
  return (
    <Layout className="min-h-screen">
      <Header className="!fixed !inset-x-0 !top-0 !z-50 !flex !h-16 !items-center !justify-between !bg-white !px-4 !shadow-sm md:!px-6">
        <div className="flex items-center gap-2">
          <EnvironmentOutlined className="!text-2xl !text-blue-700" />
          <span className="text-lg font-bold text-slate-900">BatoKhula</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm font-medium text-slate-700 sm:block">
            {user ? ` Welcome, ${user.name}-${user.role} ` : "Welcome!"}
          </span>

          <Badge dot>
            <Button
              type="text"
              shape="circle"
              icon={<BellOutlined />}
              aria-label="Notifications"
            />
          </Badge>

          <Button
            type="text"
            shape="circle"
            icon={<UserOutlined />}
            aria-label="Profile"
          />

          <Button
            type="text"
            danger
            shape="circle"
            icon={<LogoutOutlined />}
            aria-label="Logout"
            onClick={handleLogout}
          />
        </div>
      </Header>

      <Layout className="!mt-16">
        <Sider
          width={250}
          theme="light"
          className="!fixed !bottom-0 !left-0 !top-16 !overflow-y-auto !border-r !border-slate-200"
        >
          <Menu
            mode="inline"
            selectedKeys={["dashboard"]}
            items={groupMenuItems}
            className="!border-none !pt-4"
          />
        </Sider>

        <Layout className="!ml-0 md:!ml-[250px]">
          <Content className="min-h-[calc(100vh-128px)] bg-slate-50 p-4 md:p-6">
            {role === "ADMIN" ? (
              <div>
                <h1 className="mb-6 text-2xl font-bold text-slate-900">
                  Admin Dashboard
                </h1>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {/* Keep your four Statistic cards here */}
                </div>

                <Card
                  title="Recently Registered Users"
                  className="mt-6 rounded-xl shadow-sm"
                >
                  <Table
                    columns={columns}
                    dataSource={recentUsers}
                    pagination={{ pageSize: 5 }}
                    scroll={{ x: "max-content" }}
                  />
                </Card>
              </div>
            ) : role === "ROAD_REPORTER" ? (
              <div>
                <h1 className="mb-6 text-2xl font-bold">
                  Road Reporter Dashboard
                </h1>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  <Card className="rounded-xl shadow-sm">
                    <Statistic title="My Reports" value={0} />
                  </Card>

                  <Card className="rounded-xl shadow-sm">
                    <Statistic title="Pending Verification" value={0} />
                  </Card>

                  <Card className="rounded-xl shadow-sm">
                    <Statistic title="Approved Reports" value={0} />
                  </Card>
                </div>

                <div className="mt-6">
                  <Button
                    type="primary"
                    icon={<FileTextOutlined />}
                    size="large"
                    onClick={() => setIsFormReportOpen(true)}
                  >
                    Submit Road Report
                  </Button>
                </div>

                {isFormReportOpen && (
                  <Card title="Submit New Road Report" className="mt-6">
                    <Form
                    form = {form}
                      layout="vertical"
                      onFinish={async(values) => {
                        try{
                        const result = await submitRoadReport(values);
                        console.log("Form Submitted: ", result);

                        message.success("Road Reports Submitted successfully!");
                        form.resetFields(); //reset the form fields
                        setIsFormReportOpen(false);
                        }catch(error){
                          console.error("Submit road Report Error", error);
                          message.error("Failed to submit Road Report");
                        }
                      }}
                    >

                      <Form.Item
                      label="Road Name"
                      name="roadName"
                      rules={[
                        {
                          required:"true",
                          message:"Please Enter the Road Name"
                        },
                      ]}>
                        <Input placeholder="Example: Main Road, Biratnagar"/>
                      </Form.Item>
                      <Form.Item
                        label="Road Location"
                        name="location"
                        rules={[
                          {
                            required: "true",
                            message: "Please ENter the Road Location",
                          },
                        ]}
                      >
                        <Input placeholder="Example Traffic Chowk , Biratnagar" />
                      </Form.Item>

                      <Form.Item
                        label="Issue Type"
                        name="issueType"
                        rules={[
                          {
                            required: "True",
                            message: "Please Select the Issue Type",
                          },
                        ]}
                      >
                        <Select placeholder="Select Road Issue Type">
                          <Select.Option value="POTHOLES">
                            Potholes
                          </Select.Option>
                          <Select.Option value="ROAD_BLOCKAGE">
                            Road Blockage
                          </Select.Option>
                          <Select.Option value="FLOODING">
                            Flooding
                          </Select.Option>
                          <Select.Option value="ROAD_DAMAGE">
                            Road Damage
                          </Select.Option>
                          <Select.Option value="TRAFFIC_RESTRICTION">
                            Traffic Restriction
                          </Select.Option>
                          <Select.Option value="LANDSLIDE">
                            Landslide
                          </Select.Option>
                          <Select.Option value="ACCIDENT">
                            Accident
                          </Select.Option>
                        </Select>
                      </Form.Item>

                      <Form.Item
                        label="Description"
                        name="description"
                        rules={[
                          {
                            required: "true",
                            message: "Please Desccribe the road Issue",
                          },
                        ]}
                      >
                        <Input.TextArea
                          rows={4}
                          placeholder="Describe the road condition ......"
                        />
                      </Form.Item>

                      <Form.Item label="Road Photo (optional)" name="photo">
                        <Upload
                          listType="picture"
                          maxCount={1}
                          beforeUpload={() => false}
                        >
                          <Button icon={<FileTextOutlined />}>
                            Upload Road Photo
                          </Button>
                        </Upload>
                      </Form.Item>
                      <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                          Submit
                        </Button>
                      </Form.Item>
                    </Form>
                  </Card>
                )}
              </div>
            ) : role ? (
              <h1 className="text-2xl font-bold">
                {role === "USER" && "User Dashboard"}
                {role === "VERIFIER" && "Verifier Dashboard"}
              </h1>
            ) : (
              <p>Loading dashboard...</p>
            )}
          </Content>

          <Footer className="!bg-white !text-center !text-slate-500">
            BatoKhula © 2026 — Road information for everyone
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
}
