import {T} from "../libs/types/common";
import { Request, Response } from "express";
import MemberService from "../models/Member.service"; 
import { LoginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";

const memberService = new MemberService();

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
restaurantController.processSignup = async (req: Request, res: Response) => {
    try {
        console.log("processSignup");
        console.log("body:", req.body);

        const newMember: MemberInput = req.body;
        newMember.memberType = MemberType.RESTAURENT;
        
        const result = await memberService.processSignup(newMember);
        // TODO: Sessions Authentication
        res.send(result)
    } catch (err){
        console.log("Error, processSignup:", err);
        res.send(err);
    }

};
restaurantController.processLogin = async (req: Request, res: Response) => {
    try {
        console.log("processLogin");
        console.log(req.body);
        const input:LoginInput = req.body;

        const result = await memberService.processLogin(input)
        // TODO: Sessions Authentication
        res.send(result)
    } catch (err){
        console.log("Error, processLogin:", err);
        res.send(err);
    }

};

export default restaurantController;