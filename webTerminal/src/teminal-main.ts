import { ADCommandHost } from './command-host';
import { ADTerminalLineRes } from "./components/termina-line-res";
import { ADTerminalLineHead } from "./components/terminal-line-head";
import { ADTerminalLineInput } from "./components/terminal-line-input";
import { ADTerminalUI } from "./components/terminal-ui";
import { ADTerminalCommandRunner } from './temrinal-comman-runner';

export class ADTerminal extends ADCommandHost{
    private terminalBaseElement?:HTMLElement;
    private terminalBaseElementFocused:boolean = false;
    private latestInputElement?: ADTerminalLineInput;
    private latestReqCommands?:Array<string>;
    private latestResElement?:ADTerminalLineRes;
    private currentRunnerSession?:string;
    private updatedUserInfo?:{
        username: string;
        path: string;
    };
    private commandHistoryStack = {
        stack:[] as string[], 
        indexNow:0
    };

    constructor(){
        super();
    }
    

    /**
     * The `init` function initializes the ADTerminalUI component and appends it to the specified
     * element or the document body if no element is specified.
     * @param config - The `config` parameter is an object that contains the configuration options for
     * initializing the terminal. It has one property:
     */
    init(config ?: {appendTo?:string | HTMLElement, runCommand?:string}) {
        customElements.define('ad-terminal-base', ADTerminalUI);
        customElements.define('ad-terminal-line-head', ADTerminalLineHead);
        customElements.define('ad-terminal-line-input', ADTerminalLineInput);
        customElements.define('ad-terminal-line-res', ADTerminalLineRes);

        this.terminalBaseElement = new ADTerminalUI();
        if(config?.appendTo){
            if(typeof config.appendTo === 'string'){
                document.querySelector(config.appendTo)?.appendChild(this.terminalBaseElement);
            }else{
                config.appendTo?.appendChild?.(this.terminalBaseElement);
            }
        }else{
            document.body.appendChild(this.terminalBaseElement);
        }
        this.listenGlobalClicks();
        this.updateUserInfoInApp({username:'guest@system', path:'~/main'}, this.currentRunnerSession??'');
        if(config?.runCommand){
            this.latestReqCommands = config?.runCommand.split(' ')??[] 
            this.appendResponse();
        }else{
            this.addInput();
        }
    }

    updateUserInfoInApp(info = {username:'guest@system', path:'~/main'}, session:string){
        if(!this.validateIdentifierSession(session))return;
        this.updatedUserInfo = info;
    }

    updateUserInfo(info = {username:'guest@system', path:'~/main'}){
        this.updatedUserInfo = info;
    }
    
    private addInput() {
        if(this.latestInputElement) this.removeInput();
        const terminalBaseDiv = this.terminalBaseElement?.shadowRoot?.querySelector('.terminal-base');
        terminalBaseDiv?.appendChild(new ADTerminalLineHead(this.updatedUserInfo));
        this.latestInputElement = new ADTerminalLineInput();
        terminalBaseDiv?.appendChild(this.latestInputElement);
        this.listenInputElement();
        this.latestResElement = undefined;
    }

    dialogAsync(session:string) {
        return new Promise<{error?:string, input?:string | null}>((resolve, reject) => {
            if(!this.validateIdentifierSession(session))return reject({error: 'Invalid session!'});
            if(this.latestInputElement) this.removeInput();
            const terminalBaseDiv = this.terminalBaseElement?.shadowRoot?.querySelector('.terminal-base');
            this.latestInputElement = new ADTerminalLineInput();
            terminalBaseDiv?.appendChild(this.latestInputElement);
            this.latestResElement = undefined;
            this.latestInputElement?.addEventListener('valueChanged', (e: Event) => {
                this.removeInput();
                this.appendResponse(false, false);
            
                if (e instanceof CustomEvent) {
                    const inputValue = (e.detail as { value?: string })?.value;
                    if (inputValue !== undefined) {
                        resolve({ input: inputValue.toString() });
                    }
                }
            });
        })
    }

    private listenGlobalClicks() {
        if(this.terminalBaseElement){
            this.terminalBaseElement.addEventListener('click', (e) => {
                const selection = window.getSelection();
                if (!selection || selection.toString().trim() === '') {
                    this.latestInputElement?.focusInput();
                }
            });
            this.terminalBaseElement.addEventListener('focus', (e) => {
                this.terminalBaseElementFocused = true
            });
            this.terminalBaseElement.addEventListener('blur', (e) => {
                this.terminalBaseElementFocused = false
            });
            this.terminalBaseElement.addEventListener('keydown',  (e) => {
                const selection = window.getSelection();
                if (!selection || selection.toString().trim() === '') {
                    // Check if Ctrl key is pressed (event.ctrlKey) and the pressed key is 'C' (event.key)
                    if (e.ctrlKey && e.key === 'c' && this.terminalBaseElementFocused) {
                        // Trigger the exit on the running terminal session
                        this.exit();
                    }
                }
            });
        }
    }
    
    private listenInputElement(){
        this.latestInputElement?.addEventListener('valueChanged', (e) => {
            if (e instanceof CustomEvent) {
                if (e.detail && typeof e.detail.value === 'string') {
                    this.latestReqCommands = e.detail.value.split(' ');
                    this.removeInput();
                    this.appendResponse();
                }
            }
        });
        this.latestInputElement?.addEventListener('keyup', (e) => {
            if (e.key === 'ArrowUp') {
                this.latestInputElement?.setValue(this.getCommandHistory('prev'));
                // Implement your Arrow Up keyup logic here
            } else if (e.key === 'ArrowDown') {
                this.latestInputElement?.setValue(this.getCommandHistory('next'));
                // Implement your Arrow Down keyup logic here
            }
        });
    }
    
    private removeInput() {
        if(this.latestInputElement){
            this.latestInputElement?.freeze();
            this.latestInputElement = undefined;
        }
    }

    private appendResponse(refreshSession = true, runCommand = true){
        const terminalBaseDiv = this.terminalBaseElement?.shadowRoot?.querySelector('.terminal-base');
        this.latestResElement = new ADTerminalLineRes();
        terminalBaseDiv?.appendChild(this.latestResElement);
        if(refreshSession) this.genIdentifierSession();
        if(runCommand){
            this.pushToHistoryStack(this.latestReqCommands??[]);
            this.runCommand(this.latestReqCommands??[], new ADTerminalCommandRunner(this.currentRunnerSession??'noSess',this));
        }
    }
    
    private pushToHistoryStack(command: Array<string>){
        if(!command)return;
        this.commandHistoryStack.stack.push(command.join(' '));
        this.commandHistoryStack.indexNow = this.commandHistoryStack.stack.length - 1;
    }

    private getCommandHistory(state = 'prev'){
        let history;
        if(state == 'prev'){
            history = this.commandHistoryStack.stack[this.commandHistoryStack.indexNow];
            if(this.commandHistoryStack.indexNow>0)this.commandHistoryStack.indexNow -= 1;
        }else if(state == 'next'){
            history = this.commandHistoryStack.stack[this.commandHistoryStack.indexNow];
            if(this.commandHistoryStack.indexNow<this.commandHistoryStack.stack.length-1)this.commandHistoryStack.indexNow += 1;
        }
        return history?history:'';
    }
    
    runCommandSameSession(cmd:string, currentRunnerSessionRef:ADTerminalCommandRunner){
        if(!this.validateIdentifierSession(currentRunnerSessionRef?.getSession()))return;
        this.runCommand(this.latestReqCommands??[], currentRunnerSessionRef);
    }
    
    exit(){
        this.latestResElement = undefined;
        this.addInput();
        this.genIdentifierSession();
    }
    exitApp(session:string){
        if(!this.validateIdentifierSession(session))return;
        this.latestResElement = undefined;
        this.addInput();
        this.genIdentifierSession();
    }

    writeLn(text:string, session:string){
        if(this.validateIdentifierSession(session)){
            this.latestResElement?.writeLn(text);
        }
    }

    clear(session:string){
        if(!this.validateIdentifierSession(session))return;
        const terminalBaseDiv = this.terminalBaseElement?.shadowRoot?.querySelector('.terminal-base');
        if(terminalBaseDiv) terminalBaseDiv.innerHTML = '';
        if(this.latestResElement){
            this.latestResElement?.clearValues();
            if(terminalBaseDiv)terminalBaseDiv.appendChild(this.latestResElement);
        }else{
            this.addInput();
        }
    }

    private validateIdentifierSession(session:string){
        return session === this.currentRunnerSession
    }

    
    private genIdentifierSession(){
        const timestamp = Date.now().toString(36);
        const randomPart = Math.random().toString(36).substr(2, 5);
        this.currentRunnerSession = timestamp + randomPart;
    }
}
