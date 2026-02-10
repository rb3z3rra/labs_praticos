import { Router } from "express";
import UserController from "../controller/UserController";
import UserService from "../services/UserService";

const userRouter = Router();
const userService = new UserService();
const userController = new UserController(userService);

userRouter.get('/user', (req, res) => userController.getAllUsers(req, res));
userRouter.get('/user/:id', (req, res) => userController.getById(req, res));
userRouter.post('/user', (req, res) => userController.addUser(req, res));
userRouter.put('/user/:id', (req, res) => userController.updateUser(req, res));
userRouter.delete('/user/:id', (req, res) => userController.deleteUser(req, res));

export default userRouter;