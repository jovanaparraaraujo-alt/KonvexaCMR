import dotenv from "dotenv";
import supabase from "./config/supabase.js";

dotenv.config();

async function testConnection() {
  const { data, error } = await supabase
    .from("clientes")
    .select("*");

  if (error) {
    console.log("❌ Error:", error.message);
  } else {
    console.log("✅ Conexión exitosa");
    console.log(data);
  }
}

testConnection();