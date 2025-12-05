import { useEffect, useState } from "react";
import {
  Table,
  Modal,
  Button,
  TextInput,
  Group,
  Loader,
  ScrollArea,
  ActionIcon,
  Avatar,
  Container,
  Title,
  Text,
  Divider,
  Stack,
} from "@mantine/core";
import { showNotification } from "@mantine/notifications";
import { IconEdit, IconTrash, IconPlus, IconMail, IconPhone } from "@tabler/icons-react";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  type UserPayload,
  type UserResponse,
} from "../services/usersapi";

export default function UsersPage() {
  const [users, setUsers] = useState<UserResponse[]>([]);
  const [loading, setLoading] = useState(false);

  const [openModal, setOpenModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);

  const [form, setForm] = useState<Partial<UserPayload>>({
    name: "",
    email: "",
    contactNumber: "",
    company: "",
    address: "",
  });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
      showNotification({ title: "Error", message: "Failed to load users", color: "red" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  function openCreate() {
    setIsEditing(false);
    setEditingUserId(null);
    setForm({ name: "", email: "", contactNumber: "", company: "", address: "" });
    setOpenModal(true);
  }

  async function openEdit(id: number) {
    setLoading(true);
    try {
      const u = await getUserById(id);
      setForm({
        name: u.name,
        email: u.email,
        contactNumber: u.contactNumber,
        company: u.company,
        address: u.address,
      });
      setEditingUserId(u.id);
      setIsEditing(true);
      setOpenModal(true);
    } catch (err) {
      console.error(err);
      showNotification({ title: "Error", message: "Failed to fetch user", color: "red" });
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (key: keyof UserPayload, value: string) => {
    setForm((s) => ({ ...s, [key]: value }));
  };

  const validateForm = () => {
    if (!form.name || form.name.trim() === "") {
      showNotification({ title: "Validation", message: "Name is required", color: "yellow" });
      return false;
    }
    if (!form.email || form.email.trim() === "") {
      showNotification({ title: "Validation", message: "Email is required", color: "yellow" });
      return false;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      showNotification({ title: "Validation", message: "Provide a valid email", color: "yellow" });
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      if (isEditing && editingUserId) {
        await updateUser(editingUserId, form as Partial<UserPayload>);
        showNotification({ title: "Success", message: "User updated", color: "green" });
      } else {
        await createUser(form as UserPayload);
        showNotification({ title: "Success", message: "User created", color: "green" });
      }
      setOpenModal(false);
      fetchUsers();
    } catch (err: any) {
      console.error(err);
      const msg = err?.response?.data?.error ?? "Failed to save user";
      showNotification({ title: "Error", message: String(msg), color: "red" });
    }
  };

  const handleDelete = async (id: number) => {
    // native confirm is fine here — replace with a Mantine confirm modal if you prefer
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await deleteUser(id);
      showNotification({ title: "Deleted", message: "User deleted", color: "green" });
      fetchUsers();
    } catch (err) {
      console.error(err);
      showNotification({ title: "Error", message: "Failed to delete", color: "red" });
    }
  };

  const rows = users.map((u) => (
    <tr key={u.id}>
      <td>
        <Group gap="sm">
          <Avatar radius="xl">{u.name.charAt(0).toUpperCase()}</Avatar>
          <div>
            <Text fw={700}>{u.name}</Text>
            <Text size="xs" color="dimmed">
              {u.company}
            </Text>
          </div>
        </Group>
      </td>
      <td>
        <Group gap={6}>
          <IconMail size={16} />
          <Text size="sm">{u.email}</Text>
        </Group>
      </td>
      <td>
        <Group gap={6}>
          <IconPhone size={16} />
          <Text size="sm">{u.contactNumber ?? "-"}</Text>
        </Group>
      </td>
      <td>{u.address ?? "-"}</td>
      <td>{new Date(u.createdAt).toLocaleString()}</td>
      <td>
        <Group gap={4}>
          <ActionIcon onClick={() => openEdit(u.id)} title="Edit">
            <IconEdit />
          </ActionIcon>
          <ActionIcon color="red" onClick={() => handleDelete(u.id)} title="Delete">
            <IconTrash />
          </ActionIcon>
        </Group>
      </td>
    </tr>
  ));

  return (
    <Container size="lg">
      <Group justify="apart" my="md">
        <Title order={3}>Users</Title>
        <Button
  leftSection={<IconPlus size={16} />}
  onClick={openCreate}
>
  Add user
</Button>

      </Group>

      <Divider />

      {loading ? (
        <Group justify="center" my="xl">
          <Loader />
        </Group>
      ) : (
        <ScrollArea>
          <Table verticalSpacing="sm" highlightOnHover>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Address</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>{rows.length ? rows : <tr><td colSpan={6}><Text ta="center">No users found</Text></td></tr>}</tbody>
          </Table>
        </ScrollArea>
      )}

      <Modal opened={openModal} onClose={() => setOpenModal(false)} title={isEditing ? "Edit user" : "Create user"}>
        <Stack gap="sm">
          <TextInput
            label="Name"
            value={form.name}
            onChange={(e) => handleChange("name", e.currentTarget.value)}
            required
          />
          <TextInput
            label="Email"
            value={form.email}
            onChange={(e) => handleChange("email", e.currentTarget.value)}
            required
          />
          <TextInput
            label="Contact Number"
            value={form.contactNumber}
            onChange={(e) => handleChange("contactNumber", e.currentTarget.value)}
          />
          <TextInput label="Company" value={form.company} onChange={(e) => handleChange("company", e.currentTarget.value)} />
          <TextInput label="Address" value={form.address} onChange={(e) => handleChange("address", e.currentTarget.value)} />

          <Group justify="right" mt="sm">
            <Button variant="outline" onClick={() => setOpenModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>{isEditing ? "Update" : "Create"}</Button>
          </Group>
        </Stack>
      </Modal>
    </Container>
  );
}
