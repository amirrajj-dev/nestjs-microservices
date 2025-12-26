import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User extends Document {
  @Prop({ required: true, unique: true, index: true })
  clerkUserId: string;
  @Prop({ required: true, unique: true, trim: true })
  email: string;
  @Prop({
    required: true,
    unique: true,
    trim: true,
    minlength: 4,
    maxLength: 40,
  })
  name: string;
  @Prop({ enum: ['user', 'admin'], default: 'user', required: true })
  role: 'user' | 'admin';
  @Prop({ required: true })
  lastSeenAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
