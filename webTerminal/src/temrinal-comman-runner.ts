import { ADTerminal } from "./teminal-main";

export class ADTerminalCommandRunner {
    private session:string | null = '';
    private ref;
    constructor(session:string, ref:ADTerminal){
        this.session = session;
        this.ref = ref;
    }

    getSession(){
        return this.session??'';
    }
    
    exit(){
        this.ref?.exitApp(this.getSession());
        this.deleteInstance();
    }

    writeLn(...texts:(string | number | object | {[key:string]:any}| Array<any> | undefined | null)[]) {
        const updatedTexts = texts.map(text =>{
            if(typeof text === 'string'){
                return text;
            }else if(typeof text === 'number'){
                return (text as number).toString();
            }else if(typeof text === 'object'){
                return JSON.stringify(text);
            }else if(text === null){
                return 'null';
            }else if(text === undefined){
                return 'undefined';
            }
            return JSON.stringify(text);
        })
        this.ref?.writeLn(updatedTexts.join(' ')+'\n', this.getSession());
    }

    deleteInstance() {

        // Schedule the instance for deletion in the next event loop iteration
        setTimeout(() => {
            for (const key in this) {
                if (Object.prototype.hasOwnProperty.call(this, key)) {
                    delete this[key];
                }
            }
            console.log(this.runCommand,'wont\' show if deleted successfully');
        }, 0);
    }

    runCommand(cmd:string){
        this.ref?.runCommandSameSession(cmd, this);
    }

    updateUserInfo(info:{
        username: string;
        path: string;
    }){
        this.ref?.updateUserInfoInApp(info, this.getSession());
    }
    
    dialogAsync(){
        return this.ref?.dialogAsync(this.getSession())
    }

    clear(){
        this.ref?.clear(this.getSession());
    }
}