import bcrypt from "bcrypt";
import pool from "../config/database";
import jwt from "jsonwebtoken";

class AuthService {
  async register(name: string, email: string, password: string) {
  const existingUser = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  if (existingUser.rows.length > 0) {
    return {
      success: false,
      message: "Email already exists",
    };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await pool.query(
    `INSERT INTO users (name, email, password)
     VALUES ($1, $2, $3)
     RETURNING id, name, email, created_at`,
    [name, email, hashedPassword]
  );

  const user = newUser.rows[0];

  // Generate JWT
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d",
    }
  );

  return {
    success: true,
    message: "User registered successfully",
    token,
    user,
  };
}

  async login(email: string, password: string) {
    // Check if user exists
    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userResult.rows.length === 0) {
      return {
        success: false,
        message: "Invalid email or password",
      };
    }

    const user = userResult.rows[0];

    // Compare password
   const isPasswordValid = await bcrypt.compare(
  password,
  user.password
);

if (!isPasswordValid) {
  return {
    success: false,
    message: "Invalid email or password",
  };
}

const token = jwt.sign(
  {
    id: user.id,
    email: user.email,
  },
  process.env.JWT_SECRET as string,
  {
    expiresIn: "7d",
  }
);


    return {
  success: true,
  message: "Login successful",
  token,
  hasFaceRegistered: !!user.face_embedding,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
  },
};
  }
  async profile(user: any) {
  const result = await pool.query(
    `SELECT id, name, email, created_at
     FROM users
     WHERE id = $1`,
    [user.id]
  );

  if (result.rows.length === 0) {
    return {
      success: false,
      message: "User not found",
    };
  }

  return {
    success: true,
    message: "Profile loaded successfully",
    user: result.rows[0],
  };
}
}

export default new AuthService();