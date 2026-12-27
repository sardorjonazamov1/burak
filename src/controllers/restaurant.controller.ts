import {T} from "../libs/types/common";
import { Request, Response } from "express";
import MemberService from "../models/Member.service"; 

const restaurantController: T = {};

restaurantController.goHome = (req: Request, res: Response) => { 
    try {
        // LOGIC
        // SERVICE MODEL
        // ...
        console.log("goHome");
       res.send("Home Page"); 
    } catch (err) {
        console.log("Error, goHome:", err);
    }
    
};
restaurantController.getLogin = (req: Request, res: Response) => {
    try {
         console.log("getLogin");
        res.send("Log-in Page"); 
    } catch (err){
        console.log("Error, goLogin:", err);
    }

};
restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        console.log("getSignup");
        res.send("Sign-up Page"); 
    } catch (err){
        console.log("Error, goSignup:", err);
    }

};
export default restaurantController;