const dns = require("dns");
const mongoose = require("mongoose");

// Force Node to resolve DNS (including the SRV record Atlas needs) via Google's
// DNS servers. Fixes "querySrv ECONNREFUSED" errors caused by some ISPs/routers
// whose default DNS resolver doesn't support SRV record lookups.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("MONGO_URI is not set. Add it to your .env file.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;