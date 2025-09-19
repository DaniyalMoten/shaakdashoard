import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";
import { Link } from "react-router-dom";

// Define the TypeScript interface for the table rows
interface Order {
  id: number; // Unique identifier for each order
  customerName: string; // Client Name
  product: string; // Product Name
  deliveryDate: string; // Delivery Deadline
  tailor: string; // Assigned Tailor
  status: "Delivered" | "Pending" | "Canceled"; // Status of the order
}

// Dummy table data
const tableData: Order[] = [
  {
    id: 1,
    customerName: "Ali Khan",
    product: "2-Piece Suit",
    deliveryDate: "2025-09-25",
    tailor: "Tailor A",
    status: "Delivered",
  },
  {
    id: 2,
    customerName: "Sara Ahmed",
    product: "Shirt",
    deliveryDate: "2025-09-28",
    tailor: "Tailor B",
    status: "Pending",
  },
  {
    id: 3,
    customerName: "John Doe",
    product: "3-Piece Suit",
    deliveryDate: "2025-09-30",
    tailor: "Tailor A",
    status: "Pending",
  },
  {
    id: 4,
    customerName: "Maria Khan",
    product: "Pants",
    deliveryDate: "2025-10-02",
    tailor: "Tailor C",
    status: "Canceled",
  },
];

export default function RecentOrders() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Recent Orders
          </h3>

        </div>

        <div className="flex items-center gap-3">
        <Link to="./orders">
        
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            See all
          </button>
        </Link>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto">
        <Table>
          {/* Table Header */}
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
            <TableRow>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Customer
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Product
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Delivery Date
              </TableCell>
              
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Tailor
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Status
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {tableData.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="py-3 text-gray-800 font-medium text-theme-sm dark:text-white/90">
                  {order.customerName}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {order.product}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {order.deliveryDate}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {order.tailor}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  <Badge
                    size="sm"
                    color={
                      order.status === "Delivered"
                        ? "success"
                        : order.status === "Pending"
                        ? "warning"
                        : "error"
                    }
                  >
                    {order.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
