class SendMessage{
    send(text:string):void;
    send(phoneNo:number,text:number):void;
    send(phoneNo:string,text:number):void;

    send(text?:string|number,phoneNo?:number|number){
        console.log("Text:",text)
        console.log("PHoneNO:",phoneNo);
        
    }
}
let m1=new SendMessage()
m1.send("full stack")
m1.send(45678987654,298)
m1.send("634567876543",23)