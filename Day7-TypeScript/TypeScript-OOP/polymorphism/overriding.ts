class WhatsappOldVersion {
    sendMessage(): void {
        console.log("User Send Text msg , images , contact , put status , voice call, video call.. ");
    }
}

class WhatsappNewVersion extends WhatsappOldVersion {
    sendMessage(): void {
        console.log("payment transactions , meta AI, status UI..");
    }
}
let v3 = new WhatsappNewVersion()
v3.sendMessage()