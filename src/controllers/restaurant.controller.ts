import {T} from "../libs/types/common";
import { Request, Response } from "express";
import MemberService from "../models/Member.service"; 

const restaurantController: T = {};

restaurantController.goHome = (req: Request, res: Response) => { 
    try {
       res.send("Home Page"); 
    } catch (err) {
        console.log("Error, goHome:", err);
    }
    
};
restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        res.send("Log-in Page"); 
    } catch (err){
        console.log("Error, goLogin:", err);
    }

};
restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        res.send("Sign-up Page"); 
    } catch (err){
        console.log("Error, goSignup:", err);
    }

};
export default restaurantController;