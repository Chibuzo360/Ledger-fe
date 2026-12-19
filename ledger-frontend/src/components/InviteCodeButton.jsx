import React, { useState } from "react";
import { Button, Modal, Select, Input, Typography, Space, message } from "antd";
import { CopyOutlined, UserAddOutlined } from "@ant-design/icons";
import api from "../api/axiosConfig";

const { Text } = Typography;

// NEW: director-only "generate invite code" modal
const InviteCodeButton = () => {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState("worker");
  const [loading, setLoading] = useState(false);
  const [invite, setInvite] = useState(null);

  const link = invite
    ? `${window.location.origin}/register?code=${invite.code}`
    : "";

  const generate = async () => {
    setLoading(true);
    try {
      const res = await api.post("/invites", { role });
      setInvite(res.data);
    } catch (error) {
      if (!error.response) message.error("Cannot reach the server.");
      else if (error.response.status === 403)
        message.error("Only a director can generate invite codes.");
      else message.error("Could not generate a code.");
    } finally {
      setLoading(false);
    }
  };

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      message.success("Copied");
    } catch {
      message.error("Copy failed. Select the text and copy it manually.");
    }
  };

  const close = () => {
    setOpen(false);
    setInvite(null);
  };

  return (
    <>
      <Button icon={<UserAddOutlined />} onClick={() => setOpen(true)}>
        Invite
      </Button>
      <Modal
        title="Invite someone to Ledger"
        open={open}
        onCancel={close}
        footer={null}
      >
        <Space direction="vertical" style={{ width: "100%" }} size="middle">
          <div>
            <Text>They will join as:</Text>
            <Select
              value={role}
              onChange={(v) => {
                setRole(v);
                setInvite(null); // a code is tied to its role, so clear the old one
              }}
              style={{ width: "100%", marginTop: 4 }}
              options={[
                { value: "worker", label: "Worker" },
                { value: "director", label: "Director" },
              ]}
            />
          </div>

          <Button type="primary" block loading={loading} onClick={generate}>
            Generate code
          </Button>

          {invite && (
            <>
              <div>
                <Text type="secondary">Code</Text>
                <Input
                  readOnly
                  value={invite.code}
                  addonAfter={
                    <CopyOutlined onClick={() => copy(invite.code)} />
                  }
                />
              </div>
              <div>
                <Text type="secondary">Registration link</Text>
                <Input
                  readOnly
                  value={link}
                  addonAfter={<CopyOutlined onClick={() => copy(link)} />}
                />
              </div>
              <Text type="secondary">
                Single use. Expires {new Date(invite.expiresAt).toLocaleString()}.
              </Text>
            </>
          )}
        </Space>
      </Modal>
    </>
  );
};

export default InviteCodeButton;