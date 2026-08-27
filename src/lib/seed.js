import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/models/Admin";
import Service from "@/models/Service";

const DEFAULT_SERVICES = [
  {
    title: "Airport Transfer",
    description:
      "On-time pickup and drop with flight tracking, meet-and-greet, and roomy luggage space.",
    price: "From ₹799",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    features: ["Flight tracking", "Meet & greet", "Fixed fare"],
    order: 1,
  },
  {
    title: "City Ride",
    description:
      "Quick point-to-point rides across the city with clean cabs and professional drivers.",
    price: "From ₹149",
    image:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
    features: ["AC cabs", "Live tracking", "Cashless pay"],
    order: 2,
  },
  {
    title: "Outstation Trip",
    description:
      "Comfortable intercity travel with experienced drivers and transparent per-km pricing.",
    price: "From ₹12/km",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
    features: ["One-way & round", "Night halt options", "Toll inclusive plans"],
    order: 3,
  },
  {
    title: "Corporate Cab",
    description:
      "Reliable staff transport with monthly billing, dedicated account manager, and SLAs.",
    price: "Custom plans",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
    features: ["Monthly invoicing", "Priority dispatch", "Safety first"],
    order: 4,
  },
];

export async function ensureSeedData() {
  await connectDB();

  const email = (process.env.ADMIN_EMAIL || "admin@rexcab.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const existingAdmin = await Admin.findOne({ email });
  if (!existingAdmin) {
    const hashed = await bcrypt.hash(password, 10);
    await Admin.create({ email, password: hashed, name: "Rex Admin" });
  }

  const count = await Service.countDocuments();
  if (count === 0) {
    await Service.insertMany(DEFAULT_SERVICES);
  }
}
