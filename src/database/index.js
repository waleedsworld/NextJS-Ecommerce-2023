import mongoose from "mongoose";

const configOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
};

const connectToDB = async () => {
  const connectionUrl = process.env.MONGODB_URI;

  if (!connectionUrl) {
    throw new Error(
      "MONGODB_URI is not set. Add it to your .env.local (see .env.example)."
    );
  }

  // Reuse an existing connection in dev / serverless to avoid connection storms.
  if (mongoose.connection.readyState >= 1) return;

  try {
    await mongoose.connect(connectionUrl, configOptions);
    console.log("Ecommerce database connected successfully!");
  } catch (err) {
    console.error(`Error connecting to the database: ${err.message}`);
    throw err;
  }
};

export default connectToDB;
