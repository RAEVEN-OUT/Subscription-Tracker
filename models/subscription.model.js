import mongoose from "mongoose";
const subscriptionSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,'Name is required'],
        trim:true,
        minLength:[3,'Name must be at least 3 characters long'],
        maxLength:[100,'Name must be at most 100 characters long']
    },
    price:{
        type:Number,
        required:[true,'Price is required'],
        min:[0,'Price must be at least 0']
    },
    currency:{
        type:String,
        required:[true,'Currency is required'],
        enum:{values:['USD','EUR','GBP','INR','AUD','CAD','SGD','JPY','CNY'],message:'Currency must be one of USD, EUR, GBP, INR, AUD, CAD, SGD, JPY, CNY'},
        default:'INR'
    },
    frequency:{
        type:String,
        required:[true,'Frequency is required'],
        enum:{values:['daily','weekly','monthly','yearly'],message:'Frequency must be one of daily, weekly, monthly, yearly'},
        default:'monthly'
    },
    category:{
        type:String,
        required:[true,'Category is required'],
        enum:{values:['sports','entertainment','education','productivity','health','other'],message:'Category must be one of sports, entertainment, education, productivity, health, other'},
        default:'other'
    },
    paymentMethod:{
        type:String,
        required:[true,'Payment method is required'],
        trim:true,
    },
    status:{
        type:String,
        required:[true,'Status is required'],
        enum:{values:['active','expired','canceled'],message:'Status must be one of active, expired, canceled'},
        default:'active'
    },
    startDate:{
        type:Date,
        required:[true,'Start date is required'],
        validate:{
            validator:function(value){
                return value<=new Date();},message:'Start date cannot be in the future'},
        default:Date.now
    },
    renewalDate:{
        type:Date,
        validate:{
            validator:function(value){
                return value>this.startDate;},message:'End date must be after start date'},
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:[true,'User ID is required'],
        index:true
    }
},{timestamps:true});
subscriptionSchema.pre('save',function(next){
    if(!this.renewalDate){
        const renewalPeriods={
            daily:1,
            weekly:7,
            monthly:30,
            yearly:365
        };
        this.renewalDate=new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate()+renewalPeriods[this.frequency]);
    }
    if(this.renewalDate<new Date()){
        this.status='expired';
    }
    next();
});
const Subscription=mongoose.model('Subscription',subscriptionSchema);
export default Subscription;