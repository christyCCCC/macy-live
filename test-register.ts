import { registerUser } from "./server/db";

async function testRegister() {
  try {
    console.log("Testing user registration...");
    
    const result = await registerUser({
      email: "test@example.com",
      password: "test123456",
      name: "測試用戶",
      securityQuestion: "您母親的姓名是?",
      securityAnswer: "測試答案",
    });
    
    console.log("✅ Registration successful!");
    console.log("User:", result);
  } catch (error: any) {
    console.error("❌ Registration failed:");
    console.error(error.message);
  }
}

testRegister();
