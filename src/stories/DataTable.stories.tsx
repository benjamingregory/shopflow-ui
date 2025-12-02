import type { Meta, StoryObj } from "@storybook/react"
import { ColumnDef } from "@tanstack/react-table"
import { DataTable, DataTableColumnHeader } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, ArrowUpDown } from "lucide-react"

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

// Sample data types
type Payment = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

type User = {
  id: number
  name: string
  email: string
  role: string
  status: "active" | "inactive" | "pending"
  createdAt: string
}

// Sample data
const payments: Payment[] = [
  { id: "m5gr84i9", amount: 316, status: "success", email: "ken99@example.com" },
  { id: "3u1reuv4", amount: 242, status: "success", email: "abe45@example.com" },
  { id: "derv1ws0", amount: 837, status: "processing", email: "monserrat44@example.com" },
  { id: "5kma53ae", amount: 874, status: "success", email: "silas22@example.com" },
  { id: "bhqecj4p", amount: 721, status: "failed", email: "carmella@example.com" },
  { id: "p8fj29dk", amount: 452, status: "pending", email: "john@example.com" },
  { id: "q9ek38fl", amount: 189, status: "success", email: "sarah@example.com" },
  { id: "r0fl47gm", amount: 623, status: "processing", email: "mike@example.com" },
  { id: "s1gm56hn", amount: 945, status: "success", email: "lisa@example.com" },
  { id: "t2hn65io", amount: 278, status: "failed", email: "david@example.com" },
]

const users: User[] = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "active", createdAt: "2024-01-15" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Editor", status: "active", createdAt: "2024-02-20" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Viewer", status: "inactive", createdAt: "2024-03-10" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", role: "Editor", status: "active", createdAt: "2024-04-05" },
  { id: 5, name: "Charlie Wilson", email: "charlie@example.com", role: "Viewer", status: "pending", createdAt: "2024-05-12" },
  { id: 6, name: "Diana Prince", email: "diana@example.com", role: "Admin", status: "active", createdAt: "2024-06-18" },
  { id: 7, name: "Edward Norton", email: "edward@example.com", role: "Viewer", status: "inactive", createdAt: "2024-07-22" },
  { id: 8, name: "Fiona Apple", email: "fiona@example.com", role: "Editor", status: "active", createdAt: "2024-08-30" },
]

// Column definitions
const paymentColumns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge
          variant={
            status === "success"
              ? "default"
              : status === "processing"
              ? "secondary"
              : status === "pending"
              ? "outline"
              : "destructive"
          }
        >
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
  },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Amount" />
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"))
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)
      return <div className="font-medium">{formatted}</div>
    },
  },
  {
    id: "actions",
    cell: () => (
      <Button variant="ghost" size="icon">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    ),
  },
]

const userColumns: ColumnDef<User>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
    cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => {
      const role = row.getValue("role") as string
      return (
        <Badge variant={role === "Admin" ? "default" : "secondary"}>
          {role}
        </Badge>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge
          variant={
            status === "active"
              ? "default"
              : status === "pending"
              ? "secondary"
              : "destructive"
          }
        >
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Created" />
    ),
  },
]

export const Default: Story = {
  render: () => <DataTable columns={paymentColumns} data={payments} />,
}

export const WithSearch: Story = {
  render: () => (
    <DataTable
      columns={paymentColumns}
      data={payments}
      searchKey="email"
      searchPlaceholder="Filter emails..."
    />
  ),
}

export const UsersTable: Story = {
  render: () => (
    <DataTable
      columns={userColumns}
      data={users}
      searchKey="name"
      searchPlaceholder="Search users..."
    />
  ),
}

export const EmptyState: Story = {
  render: () => (
    <DataTable
      columns={paymentColumns}
      data={[]}
      searchKey="email"
      searchPlaceholder="Filter emails..."
    />
  ),
}

// Simple columns without sorting for basic example
const simpleColumns: ColumnDef<Payment>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => `$${row.getValue("amount")}`,
  },
]

export const SimpleTable: Story = {
  render: () => <DataTable columns={simpleColumns} data={payments.slice(0, 5)} />,
}
