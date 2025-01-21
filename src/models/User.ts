// import { Schema, model, Document } from "mongoose";


// // Define the TypeScript interface for a User document
// export interface IUser extends Document {
// 	title: string;
// 	medium: string;
// 	price: number;
// 	iban?: string; // Optional field
// }

// // Create the schema
// const userSchema = new Schema<IUser>({
// 	title: { type: String, required: true },
// 	medium: { type: String, required: true },
// 	price: { type: Number, required: true },
// 	iban: { type: String } // Optional by default
// });

// // Create and export the model
// export default model<IUser>("User", userSchema);
