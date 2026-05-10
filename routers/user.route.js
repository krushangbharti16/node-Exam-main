import { Router } from "express";
import { create, deleteUser, getAll, getOne, login, signup, updateUser } from "../controllers/user.controller.js";
import userAuth from "../middlewares/auth.js";

const router=Router()

//CREATE USER ROUTE
router.post('/',create);

//SIGNUP USER ROUTE
router.post('/signup',signup);

//LOGIN USER ROUTE
router.post('/login',login);

//GET ALL USERS ROUTE
router.get('/',userAuth,getAll);

//GET ONE USER ROUTE
router.get('/:id',userAuth,getOne);

//DELETE USER ROUTE
router.delete('/:id',userAuth,deleteUser);

//UPDATE USER ROUTE
router.patch('/:id',userAuth,updateUser);

export default router;
