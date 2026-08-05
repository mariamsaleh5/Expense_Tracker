import { Request, Response } from "express";
import authService from "../services/auth.service";

class AuthController {
  async register(req: Request, res: Response) {
  console.log("Controller");

  const { name, email, password } = req.body;

  const result = await authService.register(name, email, password);

  return res.status(201).json(result);
}
async login(req: Request, res: Response) {
  const { email, password } = req.body;

  const result = await authService.login(email, password);

  return res.status(200).json(result);
}
async profile(req: Request, res: Response) {
  const result = await authService.profile(req.user);

  return res.status(200).json(result);
}
}

export default new AuthController();