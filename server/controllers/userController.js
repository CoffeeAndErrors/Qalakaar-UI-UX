import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Get all users
export const getUsers = async (req, res) => {
  console.log("[GET /api/user] Fetching all users...");
  try {
    const users = await prisma.user.findMany({
      include: {
        hostedEvents: true,
        artistEvents: true,
        coordinatedEvents: true,
        artistProfile: true,
        onboarding: true,  
      },
    });
    // console.log("[GET /api/user] Users fetched:", users.length);
    res.json(users);
  } catch (err) {
    console.error("[GET /api/user] Error fetching users:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

//  Get a single user by ID
export const getUser = async (req, res) => {
  const { id } = req.params;
  console.log(`[GET /api/user/${id}] Fetching user with ID ${id}...`);
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      include: {
        hostedEvents: true,
        artistEvents: true,
        coordinatedEvents: true,
        artistProfile: true,
        onboarding: true,  
      },
    });

    if (!user) {
      console.warn(`[GET /api/user/${id}] User not found`);
      return res.status(404).json({ error: "User not found" });
    }

    console.log(`[GET /api/user/${id}] User fetched:`, user);
    res.json(user);
  } catch (err) {
    console.error(`[GET /api/user/${id}] Error fetching user:`, err);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};

//  Create new user
export const createUser = async (req, res) => {
  console.log("[POST /api/user] Creating new user with data:", req.body);
  try {
    const { firstName, lastName, email, password, role, band, image } = req.body;

    const newUser = await prisma.user.create({
      data: { firstName, lastName, email, password, role, band, image },
    });

    console.log("[POST /api/user] User created:", newUser);
    res.status(201).json(newUser);
  } catch (err) {
    console.error("[POST /api/user] Error creating user:", err);
    res.status(500).json({ error: "Failed to create user" });
  }
};

//  Update user
export const updateUser = async (req, res) => {
  const { id } = req.params;
  console.log(`[PUT /api/user/${id}] Updating user with data:`, req.body);
  try {
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: req.body,
    });

    console.log(`[PUT /api/user/${id}] User updated:`, updatedUser);
    res.json(updatedUser);
  } catch (err) {
    console.error(`[PUT /api/user/${id}] Error updating user:`, err);
    res.status(500).json({ error: "Failed to update user" });
  }
};

// ✅ Delete user
export const deleteUser = async (req, res) => {
  const { id } = req.params;
  console.log(`[DELETE /api/user/${id}] Deleting user...`);
  try {
    await prisma.user.delete({ where: { id: parseInt(id) } });
    console.log(`[DELETE /api/user/${id}] User deleted successfully`);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(`[DELETE /api/user/${id}] Error deleting user:`, err);
    res.status(500).json({ error: "Failed to delete user" });
  }
};
