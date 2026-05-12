import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";



@Schema({ timestamps: true  })
export class User {
    @Prop({ required: true})
    name: string;

    @Prop({ required: true})
    surname: string;

    @Prop({ required: true, unique: true})
    mail: string;

    @Prop({ required: true })
    password: string;

    @Prop({
        type: String,
        enum: UserRole,
        default: UserRole.USER,
    })
    role: UserRole;

    @Prop({ default: true })
    isActive: boolean;
    
}


export const UserSchema = SchemaFactory.createForClass(User);
