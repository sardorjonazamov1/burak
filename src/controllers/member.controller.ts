import {T} from "../libs/types/common";
import { Request, Response } from "express";

const memberController: T = {

};
memberController.goHome = (req: Request, res: Response) => { 
    try {
       res.send("Home Page"); 
    } catch (err) {
        console.log("Error, goHome:", err);
    }
    
};
memberController.getLogin = (req: Request, res: Response) => {
    try {
        res.send("Log-in Page"); 
    } catch (err){
        console.log("Error, goLogin:", err);
    }

};
memberController.getSignup = (req: Request, res: Response) => {
    try {
        res.send("Sign-up Page"); 
    } catch (err){
        console.log("Error, goSignup:", err);
    }

};
export default memberController;