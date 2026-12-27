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
       // send | json | redirect | end | render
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

restaurantController.processLogin = (req: Request, res: Response) => {
    try {
        console.log("processLogin");
        res.send("Done")
    } catch (err){
        console.log("Error, processLogin:", err);
    }

};
restaurantController.processSignup = (req: Request, res: Response) => {
    try {
        console.log("processSignup");
        res.send("Sign Up Done")
    } catch (err){
        console.log("Error, processSignup:", err);
    }

};
export default restaurantController;