import {
  
  ArrowUpIcon,
 
  
} from "../../icons";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../components/ui/table/index";
import Badge from "../../components/ui/badge/Badge";


// Define the TypeScript interface for the table rows
interface Order {
    id: number; // Unique identifier for each order
    customerName: string; // Client Name
    product: string; // Product Name
    deliveryDate: string; // Delivery Deadline
    paymentStatus: string; // Payment Status
    status: "Delivered" | "Pending" | "Canceled"; // Status of the order
}

// Dummy table data
const tableData: Order[] = [
    { id: 1, customerName: "Ali Khan", product: "2-Piece Suit", deliveryDate: "2025-09-25", tailor: "Tailor A", status: "Delivered", paymentStatus: "Paid" },
    { id: 2, customerName: "Sara Ahmed", product: "Shirt", deliveryDate: "2025-09-28", tailor: "Tailor B", status: "Pending", paymentStatus: "Unpaid" },
    { id: 3, customerName: "John Doe", product: "3-Piece Suit", deliveryDate: "2025-09-30", tailor: "Tailor A", status: "Pending", paymentStatus: "Paid" },
    { id: 4, customerName: "Maria Khan", product: "Pants", deliveryDate: "2025-10-02", tailor: "Tailor C", status: "Canceled", paymentStatus: "Unpaid" },
    { id: 5, customerName: "Ahmed Raza", product: "Shirt", deliveryDate: "2025-10-05", tailor: "Tailor B", status: "Delivered", paymentStatus: "Paid" },
    { id: 6, customerName: "Bilal Hussain", product: "Kurta", deliveryDate: "2025-10-07", tailor: "Tailor A", status: "Pending", paymentStatus: "Unpaid" },
    { id: 7, customerName: "Hina Malik", product: "Pants", deliveryDate: "2025-10-10", tailor: "Tailor C", status: "Delivered", paymentStatus: "Paid" },
    { id: 8, customerName: "David Smith", product: "Shalwar Kameez", deliveryDate: "2025-10-12", tailor: "Tailor B", status: "Pending", paymentStatus: "Unpaid" },
    { id: 9, customerName: "Fatima Noor", product: "2-Piece Suit", deliveryDate: "2025-10-14", tailor: "Tailor A", status: "Delivered", paymentStatus: "Paid" },
    { id: 10, customerName: "Usman Ali", product: "Blazer", deliveryDate: "2025-10-15", tailor: "Tailor C", status: "Pending", paymentStatus: "Unpaid" },
    { id: 11, customerName: "Sophia Lee", product: "3-Piece Suit", deliveryDate: "2025-10-16", tailor: "Tailor B", status: "Delivered", paymentStatus: "Paid" },
    { id: 12, customerName: "Khalid Mehmood", product: "Shirt", deliveryDate: "2025-10-18", tailor: "Tailor A", status: "Canceled", paymentStatus: "Unpaid" },
    { id: 13, customerName: "Emily Brown", product: "Dress", deliveryDate: "2025-10-20", tailor: "Tailor C", status: "Pending", paymentStatus: "Unpaid" },
    { id: 14, customerName: "Omar Farooq", product: "Pants", deliveryDate: "2025-10-21", tailor: "Tailor A", status: "Delivered", paymentStatus: "Paid" },
    { id: 15, customerName: "Ayesha Siddiqui", product: "2-Piece Suit", deliveryDate: "2025-10-23", tailor: "Tailor B", status: "Pending", paymentStatus: "Unpaid" },
    { id: 16, customerName: "Michael Scott", product: "Blazer", deliveryDate: "2025-10-25", tailor: "Tailor C", status: "Delivered", paymentStatus: "Paid" },
    { id: 17, customerName: "Zara Khan", product: "3-Piece Suit", deliveryDate: "2025-10-27", tailor: "Tailor A", status: "Pending", paymentStatus: "Unpaid" },
    { id: 18, customerName: "Imran Qureshi", product: "Kurta", deliveryDate: "2025-10-29", tailor: "Tailor B", status: "Delivered", paymentStatus: "Paid" },
    { id: 19, customerName: "Rachel Green", product: "Shirt", deliveryDate: "2025-10-30", tailor: "Tailor C", status: "Pending", paymentStatus: "Unpaid" },
    { id: 20, customerName: "Nida Shah", product: "Dress", deliveryDate: "2025-11-01", tailor: "Tailor A", status: "Delivered", paymentStatus: "Paid" },
    { id: 21, customerName: "Waqar Ali", product: "Pants", deliveryDate: "2025-11-03", tailor: "Tailor B", status: "Canceled", paymentStatus: "Unpaid" },
    { id: 22, customerName: "Jessica Parker", product: "2-Piece Suit", deliveryDate: "2025-11-05", tailor: "Tailor A", status: "Pending", paymentStatus: "Unpaid" },
    { id: 23, customerName: "Hamza Khan", product: "Blazer", deliveryDate: "2025-11-06", tailor: "Tailor C", status: "Delivered", paymentStatus: "Paid" },
    { id: 24, customerName: "Linda Taylor", product: "Shalwar Kameez", deliveryDate: "2025-11-08", tailor: "Tailor B", status: "Pending", paymentStatus: "Unpaid" },
    { id: 25, customerName: "Saad Malik", product: "3-Piece Suit", deliveryDate: "2025-11-10", tailor: "Tailor A", status: "Delivered", paymentStatus: "Paid" },
];



export default function MajidOrders() {
    return (
        <>


            <div className="overflow-hidden  rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
                <div className="overflow-hidden  bg-white    pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] ">
                    <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                                Recent Orders
                            </h3>
                        </div>

                        {/* Filters + Search */}
                        <div className="flex items-center gap-3">
                            {/* Search Bar */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search by customer..."
                                    className="w-56 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 shadow-theme-xs focus:border-primary focus:ring focus:ring-primary/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                                // TODO: Add onChange logic for filtering
                                />
                                <svg
                                    className="absolute right-3 top-2.5 h-5 w-5 text-gray-400"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.65 6.65a7.5 7.5 0 015.5 9.5z" />
                                </svg>
                            </div>

                            {/* Status Filter */}
                            <select className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 shadow-theme-xs focus:border-primary focus:ring focus:ring-primary/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                                <option value="">All Status</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Pending">Pending</option>
                                <option value="Canceled">Canceled</option>
                            </select>

                            {/* Tailor Filter */}

                            {/* Payment Status Filter */}
                            <select className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 shadow-theme-xs focus:border-primary focus:ring focus:ring-primary/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                                <option value="">All Payments</option>
                                <option value="Paid">Paid</option>
                                <option value="Unpaid">Unpaid</option>
                            </select>

                        </div>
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
                                <TableCell
                                    isHeader
                                    className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                >
                                    Payment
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
                                    <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                                        {order.paymentStatus}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
            <div className="grid grid-cols-12 gap-4 md:gap-6 mt-6">
                <div className="flex items-end rounded-2xl border border-gray-200 bg-white justify-between mt-5 col-span-3  px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
                    <div className="flex flex-col">
                        <div className="text-sm flex-1 text-gray-500 dark:text-gray-400">
                            Balance 
                        </div>
                        <div className="mt-2 flex-1 font-bold text-red-800 text-title-sm dark:text-white/90">

                            <h4 >
                                3,782
                                <span className=" xl:ml-8 sm:ml-0"   >
                                    
                                <Badge color="success" >
                                    <ArrowUpIcon />
                                    11.01%
                                </Badge>
                                </span>
                            </h4>
                        </div>
                    </div>

                </div>

            </div>

        
                  

            

        </>
    );
}

