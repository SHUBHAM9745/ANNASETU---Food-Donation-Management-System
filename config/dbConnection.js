const mongoose = require("mongoose");
const dns = require("dns");

const connectDB = async () => {
	dns.setServers(["8.8.8.8", "8.8.4.4"]);

	const remoteUri = process.env.MONGO_URI;
	const localUri = process.env.LOCAL_MONGO_URI || "mongodb://127.0.0.1:27017/annasetu";
	const options = {
		useNewUrlParser: true,
		useUnifiedTopology: true,
		serverSelectionTimeoutMS: 10000,
		connectTimeoutMS: 10000,
	};

	try {
		if (!remoteUri) throw new Error("MONGO_URI is not defined in .env");
		await mongoose.connect(remoteUri, options);
		console.log("MongoDB connected via remote Atlas URI...");
	} catch (err) {
		console.error("Remote MongoDB connection failed:", err.message);
		console.warn("Attempting local MongoDB fallback...");

		try {
			await mongoose.connect(localUri, options);
			console.log("MongoDB connected via local fallback.");
		} catch (localErr) {
			console.error("Local MongoDB connection failed:", localErr.message);
			process.exit(1);
		}
	}
};

module.exports = connectDB;