# ShopFlow UI Components

A shared React component library for ShopFlow e-commerce applications, built with Next.js, Tailwind CSS, and shadcn/ui. Features comprehensive Storybook documentation.

## Components

- **Buttons** - Multiple variants (default, secondary, outline, ghost, link, destructive) and sizes
- **Forms** - Input fields, labels, select dropdowns, checkboxes with full accessibility
- **Modals/Dialogs** - Accessible dialog components for forms, confirmations, and content
- **Data Tables** - Advanced tables with sorting, filtering, pagination, and row selection

## Tech Stack

- **Next.js 16** - React framework with App Router
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Accessible component primitives built on Radix UI
- **Storybook 10** - Component documentation and testing
- **TanStack Table** - Headless table utilities for advanced data tables
- **Lucide React** - Beautiful & consistent icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
# Start the Next.js development server
npm run dev

# Start Storybook
npm run storybook
```

### Build

```bash
# Build for production
npm run build

# Build Storybook static site
npm run build-storybook
```

## Project Structure

```
shopflow-ui-components/
├── src/
│   ├── app/                    # Next.js App Router
│   │   └── page.tsx            # Demo page showcasing all components
│   ├── components/
│   │   └── ui/                 # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── checkbox.tsx
│   │       ├── select.tsx
│   │       ├── dialog.tsx
│   │       ├── table.tsx
│   │       ├── data-table.tsx  # Advanced DataTable component
│   │       ├── badge.tsx
│   │       └── form.tsx
│   ├── stories/                # Storybook stories
│   │   ├── Button.stories.tsx
│   │   ├── Input.stories.tsx
│   │   ├── Checkbox.stories.tsx
│   │   ├── Select.stories.tsx
│   │   ├── Dialog.stories.tsx
│   │   ├── Table.stories.tsx
│   │   └── DataTable.stories.tsx
│   └── lib/
│       └── utils.ts            # Utility functions (cn)
├── .storybook/                 # Storybook configuration
├── public/
├── tailwind.config.ts
└── package.json
```

## Component Usage

### Button

```tsx
import { Button } from "@/components/ui/button"

// Variants
<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Delete</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><PlusIcon /></Button>
```

### Input

```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<div>
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="Enter email" />
</div>
```

### Dialog

```tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild>
    <Button>Open</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
    </DialogHeader>
    <p>Dialog content here</p>
  </DialogContent>
</Dialog>
```

### DataTable

```tsx
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"

const columns: ColumnDef<User>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
]

<DataTable
  columns={columns}
  data={users}
  searchKey="name"
  searchPlaceholder="Search users..."
/>
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run storybook` | Start Storybook dev server |
| `npm run build-storybook` | Build Storybook static site |

## License

MIT
