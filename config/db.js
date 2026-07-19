import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect(
        "mongodb://foodUser:1234567891011@cluster0-shard-00-00.kj5g5.mongodb.net:27017,cluster0-shard-00-01.kj5g5.mongodb.net:27017,cluster0-shard-00-02.kj5g5.mongodb.net:27017/food-delivery?ssl=true&replicaSet=atlas-zhitgb-shard-0&authSource=admin&appName=Cluster0"
    ).then(() => console.log("db connected"));

}