
class ADTerminalUI extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });

        // Create a div element and add the specified classes
        const terminalDiv = document.createElement('div');
        terminalDiv.classList.add('terminal-base', 'flex', 'col', 'gap-2');
        terminalDiv.tabIndex = 0
        // Append the div to the shadow root
        shadowRoot.appendChild(terminalDiv);
        const style = document.createElement('style');
        style.textContent = `
        .terminal-base{
            background: #001f3f;
            width: calc(100%-10px);
            height: 100%;
            min-height: 100px;
            font-family: 'Courier New', Courier, monospace;
            font-size: 12px;
            padding: 10px ;
            overflow: hidden;
            cursor: text;
            margin-top:5px;
        }
        
        .gap-2{
            gap: 10px;
        }
        
        .flex{
            display: flex;
        }
        .col{
            flex-direction: column;
        }
        `;
        // Append the style element to the shadow DOM
        shadowRoot.appendChild(style);

    }
}

class ADTerminalLineHead extends HTMLElement {
    constructor(userInfo = {username:'guest', path:''}) {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });

        // Create a div element and add the specified classes
        const terminalHead = document.createElement('div');
        terminalHead.classList.add("flex", "items-center", "gap-2", "p-0");

        const userName = document.createElement('p');
        userName.classList.add('p-0', 'm-0');
        userName.style.color = 'rgb(25, 209, 209)';
        userName.innerText = userInfo.username;
        terminalHead.appendChild(userName);

        const path = document.createElement('p');
        path.classList.add('p-0', 'm-0');
        path.style.color = 'yellow';
        path.innerText = userInfo.path;
        terminalHead.appendChild(path);

        // Append the div to the shadow root
        shadowRoot.appendChild(terminalHead);

        const style = document.createElement('style');
        style.textContent = `
        
        .flex{
            display: flex;
        }
        .col{
            flex-direction: column;
        }
        .items-center{
            align-items: center;
        }
        .flex-1{
            flex: 1;
        }
        .gap-2{
            gap: 10px;
        }
        .p-0{
            padding: 0;
        }
        .m-0{
            margin: 0;
        }
        `;
        // Append the style element to the shadow DOM
        shadowRoot.appendChild(style);
    }
}

class ADTerminalLineInput extends HTMLElement {
    #inputElement;
    #inpContainer;
    currentValue = '';
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });

        // Create a div element and add the specified classes
        const terminalHead = document.createElement('div');
        terminalHead.classList.add("flex", "items-center", "gap-2", "p-0");

        const inpSign = document.createElement('p');
        inpSign.classList.add('p-0', 'm-0');
        inpSign.style.color = 'rgb(25, 209, 209)';
        inpSign.innerText = '$';
        terminalHead.appendChild(inpSign);

        const input = document.createElement('input');
        input.classList.add('terminal-input');
        input.setAttribute('type', 'text');
        input.style.color = 'white';
        
        const inpContainer = document.createElement('p');
        inpContainer.classList.add('p-0', 'm-0', 'flex-1');
        inpContainer.style.color = 'white';
        inpContainer.appendChild(input);
        terminalHead.appendChild(inpContainer);
        this.#inpContainer = inpContainer;
        
        // Append the div to the shadow root
        shadowRoot.appendChild(terminalHead);

        const style = document.createElement('style');
        style.textContent = `
        
        .flex{
            display: flex;
        }
        .col{
            flex-direction: column;
        }
        .items-center{
            align-items: center;
        }
        .flex-1{
            flex: 1;
        }
        .gap-2{
            gap: 10px;
        }
        .p-0{
            padding: 0;
        }
        .m-0{
            margin: 0;
        }
        
        .terminal-input{
            width: 100%;
            outline: none;
            background: transparent;
            color: white;
            font-family: 'Courier New', Courier, monospace;
            font-size: 12px;
            border: 0;
            caret-color: #e3e3e3;
            caret-shape: block;
            cursor: text;
        }
        `;
        // Append the style element to the shadow DOM
        shadowRoot.appendChild(style);
        this.#inputElement = input;
        this.#initListener();
        setTimeout(() => {
            this.focusInput();
        }, 500);
    }

    focusInput() {
        this.#inputElement.focus();
    }

    #initListener(){
        this.#inputElement.addEventListener("keyup", (e) => {
            if(e.key === 'Enter') {
                const inputValue = this.#inputElement.value;
                this.currentValue = inputValue;
                // Emit a custom event with the input value
                const event = new CustomEvent("valueChanged", {
                    bubbles: true,  // Allow the event to bubble up through the DOM
                    detail: { value: inputValue }  // Include the input value in the event details
                });
                this.dispatchEvent(event);
            }
        });
    }

    freeze() {
        const value = this.#inputElement.value
        this.#inputElement.remove();
        this.#inpContainer.innerText = value;
    }

    setValue(value) {
        this.#inputElement.value = value;
    }
}

class ADTerminalLineRes extends HTMLElement {
    #resText;
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });

        // Create a div element and add the specified classes
        const terminalRes = document.createElement('div');
        terminalRes.classList.add("flex", "items-start", "gap-2", "p-0");

        const resSign = document.createElement('p');
        resSign.classList.add('p-0', 'm-0');
        resSign.style.color = 'rgb(25, 209, 209)';
        resSign.innerText = '>';
        terminalRes.appendChild(resSign);
        
        const resText = document.createElement('p');
        resText.classList.add('p-0', 'm-0');
        resText.style.color = 'white';
        resText.innerText  = '';
        terminalRes.appendChild(resText);
        this.#resText = resText;
        
        // Append the div to the shadow root
        shadowRoot.appendChild(terminalRes);

        const style = document.createElement('style');
        style.textContent = `
        
        .flex{
            display: flex;
        }
        .col{
            flex-direction: column;
        }
        .items-center{
            align-items: center;
        }
        .items-start{
            align-items: start;
        }
        .flex-1{
            flex: 1;
        }
        .gap-2{
            gap: 10px;
        }
        .p-0{
            padding: 0;
        }
        .m-0{
            margin: 0;
        }
        
        `;
        // Append the style element to the shadow DOM
        shadowRoot.appendChild(style);
    }

    writeLn(text){
        this.#resText.innerText += text;
    }

    clearValues(){
        this.#resText.innerText = '';
    }
}


class ADCommandHost{
    #commonCommands = {
            hello: (cmd)=>{
                cmd.cmdRef.writeLn('Hello world!');
                cmd.cmdRef.exit();
            },
            help: (cmd)=>{
                cmd.cmdRef.writeLn('========== HELP (built-in) =========');
                cmd.cmdRef.writeLn('echo {args} = print on terminal');
                cmd.cmdRef.writeLn('hello = returns a string');
                cmd.cmdRef.writeLn('help = to see basic usage');
                cmd.cmdRef.writeLn('clear = to clear the terminal');
                cmd.cmdRef.exit();
            },
            echo: (cmd)=>{
                cmd.cmdRef.writeLn((cmd.args.join(' ').split(',').join(' ')));
                cmd.cmdRef.exit();
            },
            clear: (cmd)=>{
                cmd.cmdRef.clear();
                cmd.cmdRef.writeLn('Terminal history cleared');
                cmd.cmdRef.exit();
            },
            404: (cmd)=>{
                cmd.cmdRef.writeLn('404: command not found');
                cmd.cmdRef.exit();
            },
            error: (cmd)=>{
                cmd.cmdRef.writeLn('an unknown error occurred!');
                cmd.cmdRef.writeLn('a success!');
                cmd.cmdRef.writeLn('an unknown error occurred!');
                cmd.cmdRef.exit();
            }
        }
        #ignoredCommands = ['**']; 
    runCommand(cmdArray, cmd, allowIgnoredCommands){
        let cmdFirst = cmdArray[0];
        let toExecute = this.#getCommandsToExecute(cmdFirst);
        cmdArray.shift();
        const cmdData = {
            cmdRef:cmd,
            args: cmdArray,
            command: cmdFirst
        }
        return toExecute(cmdData, allowIgnoredCommands);
    }

    #getCommandsToExecute(command, allowIgnoredCommands){
        if(this.#commonCommands['**']){
            return this.#commonCommands['**'];
        }
        if(this.#commonCommands[command] && typeof this.#commonCommands[command] === 'function' && (allowIgnoredCommands || !this.#ignoredCommands.includes(command))){
            return this.#commonCommands[command];
        }else{
            return this.#commonCommands[404];
        }
    }

    registerCommands(newCommands){
        this.#commonCommands = {...this.#commonCommands, ...newCommands}
    }

    ignoreCommands(...cmds){
        this.#ignoredCommands.push(...cmds)
    }
}

class ADTerminal extends ADCommandHost{
    #terminalBaseElement;
    #terminalBaseElementFocused;
    #latestInputElement;
    #latestReqCommands;
    #latestResElement;
    #currentRunnerSession;
    #updatedUserInfo;
    #commandHistoryStack = {
        stack:[], 
        indexNow:0
    };

    constructor(){
        super();
    }
    
    /**
     * @param {config :{appendTo:string}} 
     * 
     */
    init(config) {
        customElements.define('ad-terminal-base', ADTerminalUI);
        customElements.define('ad-terminal-line-head', ADTerminalLineHead);
        customElements.define('ad-terminal-line-input', ADTerminalLineInput);
        customElements.define('ad-terminal-line-res', ADTerminalLineRes);

        this.#terminalBaseElement = new ADTerminalUI();
        if(config?.appendTo){
            console.log(document.querySelector(config.appendTo),config.appendTo);
            document.querySelector(config.appendTo)?.appendChild(this.#terminalBaseElement);
        }else{
            document.body.appendChild(this.#terminalBaseElement);
        }
        this.#addInput();
        this.#listenGlobalClicks();
        this.updateUserInfo({username:'guest@system', path:'~/main'}, this.#currentRunnerSession);
    }

    updateUserInfo(info = {username:'guest@system', path:'~/main'}, session){
        if(!this.#validateIdentifierSession(session))return;
        this.#updatedUserInfo = info;
    }

    updateUserInfo(info = {username:'guest@system', path:'~/main'}){
        this.#updatedUserInfo = info;
    }
    
    #addInput() {
        if(this.#latestInputElement) this.#removeInput();
        const terminalBaseDiv = this.#terminalBaseElement.shadowRoot.querySelector('.terminal-base');
        terminalBaseDiv.appendChild(new ADTerminalLineHead(this.#updatedUserInfo));
        this.#latestInputElement = new ADTerminalLineInput();
        terminalBaseDiv.appendChild(this.#latestInputElement);
        this.#listenInputElement();
        this.#latestResElement = undefined;
    }

    dialogAsync(session) {
        return new Promise((resolve, reject) => {
            if(!this.#validateIdentifierSession(session))return reject({error: 'Invalid session!'});
            if(this.#latestInputElement) this.#removeInput();
            const terminalBaseDiv = this.#terminalBaseElement.shadowRoot.querySelector('.terminal-base');
            this.#latestInputElement = new ADTerminalLineInput();
            terminalBaseDiv.appendChild(this.#latestInputElement);
            this.#latestResElement = undefined;
            this.#latestInputElement?.addEventListener('valueChanged', (e) => {
                this.#removeInput();
                this.#appendResponse(false, false);
                resolve({input: e.detail.value.toString()});
            });
        })
    }

    #listenGlobalClicks() {
        if(this.#terminalBaseElement){
            this.#terminalBaseElement.addEventListener('click', (e) => {
                this.#latestInputElement?.focusInput();
            });
            this.#terminalBaseElement.addEventListener('focus', (e) => {
                this.#terminalBaseElementFocused = true
            });
            this.#terminalBaseElement.addEventListener('blur', (e) => {
                this.#terminalBaseElementFocused = false
            });
            this.#terminalBaseElement.addEventListener('keydown',  (e) => {
                // Check if Ctrl key is pressed (event.ctrlKey) and the pressed key is 'C' (event.key)
                if (e.ctrlKey && e.key === 'c' && this.#terminalBaseElementFocused) {
                    // Trigger the copy event on the focused div
                    this.exit();
                }
            });
        }
    }
    
    #listenInputElement(){
        this.#latestInputElement?.addEventListener('valueChanged', (e) => {
            this.#latestReqCommands = e.detail.value.split(' ');
            this.#removeInput();
            this.#appendResponse();
        });
        this.#latestInputElement?.addEventListener('keyup', (e) => {
            if (e.key === 'ArrowUp') {
                this.#latestInputElement.setValue(this.#getCommandHistory('prev'));
                // Implement your Arrow Up keyup logic here
            } else if (e.key === 'ArrowDown') {
                this.#latestInputElement.setValue(this.#getCommandHistory('next'));
                // Implement your Arrow Down keyup logic here
            }
        });
    }
    
    #removeInput() {
        if(this.#latestInputElement){
            this.#latestInputElement?.freeze();
            this.#latestInputElement = undefined;
        }
    }

    #appendResponse(refreshSession = true, runCommand = true){
        const terminalBaseDiv = this.#terminalBaseElement.shadowRoot.querySelector('.terminal-base');
        this.#latestResElement = new ADTerminalLineRes();
        terminalBaseDiv.appendChild(this.#latestResElement);
        if(refreshSession) this.#genIdentifierSession();
        if(runCommand){
            this.#pushToHistoryStack(this.#latestReqCommands);
            this.runCommand(this.#latestReqCommands, new ADTerminalCommandRunner(this.#currentRunnerSession,this));
        }
    }
    
    #pushToHistoryStack(command){
        if(!command)return;
        this.#commandHistoryStack.stack.push(command.join(' '));
        this.#commandHistoryStack.indexNow = this.#commandHistoryStack.stack.length - 1;
    }

    #getCommandHistory(state = 'prev'){
        let history;
        if(state == 'prev'){
            history = this.#commandHistoryStack.stack[this.#commandHistoryStack.indexNow];
            if(this.#commandHistoryStack.indexNow>0)this.#commandHistoryStack.indexNow -= 1;
        }else if(state == 'next'){
            history = this.#commandHistoryStack.stack[this.#commandHistoryStack.indexNow];
            if(this.#commandHistoryStack.indexNow<this.#commandHistoryStack.stack.length-1)this.#commandHistoryStack.indexNow += 1;
        }
        return history?history:'';
    }
    
    runCommandSameSession(cmd, currentRunnerSessionRef){
        if(!this.#validateIdentifierSession(currentRunnerSessionRef?.getSession()))return;
        this.runCommand(this.#latestReqCommands, currentRunnerSessionRef);
    }
    
    exit(){
        this.#latestResElement = undefined;
        this.#addInput();
        this.#genIdentifierSession();
    }
    exitApp(session){
        if(!this.#validateIdentifierSession(session))return;
        this.#latestResElement = undefined;
        this.#addInput();
        this.#genIdentifierSession();
    }

    writeLn(text, session){
        if(this.#validateIdentifierSession(session)){
            this.#latestResElement?.writeLn(text);
        }
    }

    clear(session){
        if(!this.#validateIdentifierSession(session))return;
        const terminalBaseDiv = this.#terminalBaseElement.shadowRoot.querySelector('.terminal-base');
        this.#terminalBaseElement.shadowRoot.querySelector('.terminal-base').innerHTML = '';
        if(this.#latestResElement){
            this.#latestResElement?.clearValues();
            terminalBaseDiv.appendChild(this.#latestResElement);
        }else{
            this.#addInput();
        }
    }

    #validateIdentifierSession(session){
        return session === this.#currentRunnerSession
    }

    
    #genIdentifierSession(){
        const timestamp = Date.now().toString(36);
        const randomPart = Math.random().toString(36).substr(2, 5);
        this.#currentRunnerSession = timestamp + randomPart;
    }
}


class ADTerminalCommandRunner {
    #session = '';
    #ref;
    constructor(session, ref){
        this.#session = session;
        this.#ref = ref;
    }

    getSession(){
        return this.#session;
    }
    
    exit(){
        this.#ref?.exitApp(this.getSession());
        this.#deleteInstance();
    }

    writeLn(...texts){
        const updatedTexts = texts.map(text =>{
            if(typeof text === 'string'){
                return text;
            }else if(typeof text === 'number'){
                return text.toString();
            }else if(typeof text === 'object'){
                return JSON.stringify(text);
            }
        })
        this.#ref?.writeLn(updatedTexts.join(' ')+'\n', this.getSession());
    }

    #deleteInstance() {
        // Use Symbol to make the property unreferenceable from outside
        const instanceSymbol = Symbol('ADTerminalCommandRunner');
        this[instanceSymbol] = this;

        // Schedule the instance for deletion in the next event loop iteration
        setTimeout(() => {
            // Ensure that the instance still exists before attempting to delete it
            if (this[instanceSymbol]) {
                // Delete instance properties (optional)
                this.#session = null;
                this.#ref = null;

                // Delete the instance itself
                delete this[instanceSymbol];
            }
        }, 0);
    }

    runCommand(cmd){
        this.#ref?.runCommandSameSession(cmd, this);
    }

    updateUserInfo(info){
        this.#ref?.updateUserInfo(info, this.getSession());
    }
    
    dialogAsync(){
        return this.#ref?.dialogAsync(this.getSession())
    }

    clear(){
        this.#ref?.clear(this.getSession());
    }
}