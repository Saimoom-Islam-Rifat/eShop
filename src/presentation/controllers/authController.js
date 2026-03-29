import { registerUser, loginUser } from "../../business/authBusiness.js";

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await registerUser(email, password);

    res.status(201).json({
      message: "User created successfully",
      user: { id: user._id, email: user.email },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const token = await loginUser(email, password);

    res.json({ token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
