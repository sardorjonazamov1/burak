import { MemberType } from "../libs/enums/member.enum";
import Errors, { HttpCode, Message } from "../libs/Errors";
import { MemberInput, Member } from "../libs/types/member";
import MemberModel from "../schema/Member.model";

class MemberService {
    private readonly memberModel;

    constructor() {
        this.memberModel = MemberModel;
    }

    public async processSignup(input: MemberInput): Promise<Member> { 
        const exist = await this.memberModel
         .findOne({memberType: MemberType.RESTAURENT})
         .exec();

        if(exist) throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
        try{
        const result = await this.memberModel.create(input);
       
        //const tempResult = new this.memberModel(input);
        //const result = await tempResult.save();
        result.memberPassword = "";
        return result as unknown as Member;
        } catch(err){
            throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
        }
        
    }   
}

export default MemberService;

 //methodimiz async bolmasa Promise ishlatilmaydi va : void boladi