import bcrypt from "bcrypt";
import { UserDao } from "./user.dao";
import { signToken } from "../../shared/utils/jwt.util";
import { AppError } from "../../shared/utils/AppError";

const userDao = new UserDao();

export class UserService {
  async register(name: string, email: string, password: string) {
    const existing = await userDao.findByEmail(email);
    if (existing) {
      throw new AppError("Email already registered", 409);
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await userDao.create({ name, email, passwordHash });

    const token = signToken({ id: user.id, email: user.email });

    return {
      user: { id: user.id, name: user.name, email: user.email },
      token,
    };
  }

  async login(email: string, password: string) {
    const user = await userDao.findByEmail(email);
    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      throw new AppError("Invalid email or password", 401);
    }

    const token = signToken({ id: user.id, email: user.email });

    return {
      user: { id: user.id, name: user.name, email: user.email },
      token,
    };
  }
}
