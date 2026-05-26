"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADTerminal = void 0;
const command_host_1 = require("./command-host");
const termina_line_res_1 = require("./components/termina-line-res");
const terminal_line_head_1 = require("./components/terminal-line-head");
const terminal_line_input_1 = require("./components/terminal-line-input");
const terminal_ui_1 = require("./components/terminal-ui");
const temrinal_comman_runner_1 = require("./temrinal-comman-runner");
class ADTerminal extends command_host_1.ADCommandHost {
    constructor() {
        super();
        this.terminalBaseElementFocused = false;
        this.commandHistoryStack = {
            stack: [],
            indexNow: 0
        };
    }
    /**
     * The `init` function initializes the ADTerminalUI component and appends it to the specified
     * element or the document body if no element is specified.
     * @param config - The `config` parameter is an object that contains the configuration options for
     * initializing the terminal. It has one property:
     */
    init(config) {
        var _a, _b, _c, _d;
        customElements.define('ad-terminal-base', terminal_ui_1.ADTerminalUI);
        customElements.define('ad-terminal-line-head', terminal_line_head_1.ADTerminalLineHead);
        customElements.define('ad-terminal-line-input', terminal_line_input_1.ADTerminalLineInput);
        customElements.define('ad-terminal-line-res', termina_line_res_1.ADTerminalLineRes);
        this.terminalBaseElement = new terminal_ui_1.ADTerminalUI();
        if (config === null || config === void 0 ? void 0 : config.appendTo) {
            if (typeof config.appendTo === 'string') {
                (_a = document.querySelector(config.appendTo)) === null || _a === void 0 ? void 0 : _a.appendChild(this.terminalBaseElement);
            }
            else {
                (_c = (_b = config.appendTo) === null || _b === void 0 ? void 0 : _b.appendChild) === null || _c === void 0 ? void 0 : _c.call(_b, this.terminalBaseElement);
            }
        }
        else {
            document.body.appendChild(this.terminalBaseElement);
        }
        this.addInput();
        this.listenGlobalClicks();
        this.updateUserInfo({ username: 'guest@system', path: '~/main' }, (_d = this.currentRunnerSession) !== null && _d !== void 0 ? _d : '');
    }
    updateUserInfo(info = { username: 'guest@system', path: '~/main' }, session) {
        if (!this.validateIdentifierSession(session))
            return;
        this.updatedUserInfo = info;
    }
    // updateUserInfo(info = {username:'guest@system', path:'~/main'}){
    //     this.updatedUserInfo = info;
    // }
    addInput() {
        var _a, _b;
        if (this.latestInputElement)
            this.removeInput();
        const terminalBaseDiv = (_b = (_a = this.terminalBaseElement) === null || _a === void 0 ? void 0 : _a.shadowRoot) === null || _b === void 0 ? void 0 : _b.querySelector('.terminal-base');
        terminalBaseDiv === null || terminalBaseDiv === void 0 ? void 0 : terminalBaseDiv.appendChild(new terminal_line_head_1.ADTerminalLineHead(this.updatedUserInfo));
        this.latestInputElement = new terminal_line_input_1.ADTerminalLineInput();
        terminalBaseDiv === null || terminalBaseDiv === void 0 ? void 0 : terminalBaseDiv.appendChild(this.latestInputElement);
        this.listenInputElement();
        this.latestResElement = undefined;
    }
    dialogAsync(session) {
        return new Promise((resolve, reject) => {
            var _a, _b, _c;
            if (!this.validateIdentifierSession(session))
                return reject({ error: 'Invalid session!' });
            if (this.latestInputElement)
                this.removeInput();
            const terminalBaseDiv = (_b = (_a = this.terminalBaseElement) === null || _a === void 0 ? void 0 : _a.shadowRoot) === null || _b === void 0 ? void 0 : _b.querySelector('.terminal-base');
            this.latestInputElement = new terminal_line_input_1.ADTerminalLineInput();
            terminalBaseDiv === null || terminalBaseDiv === void 0 ? void 0 : terminalBaseDiv.appendChild(this.latestInputElement);
            this.latestResElement = undefined;
            (_c = this.latestInputElement) === null || _c === void 0 ? void 0 : _c.addEventListener('valueChanged', (e) => {
                var _a;
                this.removeInput();
                this.appendResponse(false, false);
                if (e instanceof CustomEvent) {
                    const inputValue = (_a = e.detail) === null || _a === void 0 ? void 0 : _a.value;
                    if (inputValue !== undefined) {
                        resolve({ input: inputValue.toString() });
                    }
                }
            });
        });
    }
    listenGlobalClicks() {
        if (this.terminalBaseElement) {
            this.terminalBaseElement.addEventListener('click', (e) => {
                var _a;
                (_a = this.latestInputElement) === null || _a === void 0 ? void 0 : _a.focusInput();
            });
            this.terminalBaseElement.addEventListener('focus', (e) => {
                this.terminalBaseElementFocused = true;
            });
            this.terminalBaseElement.addEventListener('blur', (e) => {
                this.terminalBaseElementFocused = false;
            });
            this.terminalBaseElement.addEventListener('keydown', (e) => {
                // Check if Ctrl key is pressed (event.ctrlKey) and the pressed key is 'C' (event.key)
                if (e.ctrlKey && e.key === 'c' && this.terminalBaseElementFocused) {
                    // Trigger the copy event on the focused div
                    this.exit();
                }
            });
        }
    }
    listenInputElement() {
        var _a, _b;
        (_a = this.latestInputElement) === null || _a === void 0 ? void 0 : _a.addEventListener('valueChanged', (e) => {
            if (e instanceof CustomEvent) {
                if (e.detail && typeof e.detail.value === 'string') {
                    this.latestReqCommands = e.detail.value.split(' ');
                    this.removeInput();
                    this.appendResponse();
                }
            }
        });
        (_b = this.latestInputElement) === null || _b === void 0 ? void 0 : _b.addEventListener('keyup', (e) => {
            var _a, _b;
            if (e.key === 'ArrowUp') {
                (_a = this.latestInputElement) === null || _a === void 0 ? void 0 : _a.setValue(this.getCommandHistory('prev'));
                // Implement your Arrow Up keyup logic here
            }
            else if (e.key === 'ArrowDown') {
                (_b = this.latestInputElement) === null || _b === void 0 ? void 0 : _b.setValue(this.getCommandHistory('next'));
                // Implement your Arrow Down keyup logic here
            }
        });
    }
    removeInput() {
        var _a;
        if (this.latestInputElement) {
            (_a = this.latestInputElement) === null || _a === void 0 ? void 0 : _a.freeze();
            this.latestInputElement = undefined;
        }
    }
    appendResponse(refreshSession = true, runCommand = true) {
        var _a, _b, _c, _d, _e;
        const terminalBaseDiv = (_b = (_a = this.terminalBaseElement) === null || _a === void 0 ? void 0 : _a.shadowRoot) === null || _b === void 0 ? void 0 : _b.querySelector('.terminal-base');
        this.latestResElement = new termina_line_res_1.ADTerminalLineRes();
        terminalBaseDiv === null || terminalBaseDiv === void 0 ? void 0 : terminalBaseDiv.appendChild(this.latestResElement);
        if (refreshSession)
            this.genIdentifierSession();
        if (runCommand) {
            this.pushToHistoryStack((_c = this.latestReqCommands) !== null && _c !== void 0 ? _c : []);
            this.runCommand((_d = this.latestReqCommands) !== null && _d !== void 0 ? _d : [], new temrinal_comman_runner_1.ADTerminalCommandRunner((_e = this.currentRunnerSession) !== null && _e !== void 0 ? _e : 'noSess', this));
        }
    }
    pushToHistoryStack(command) {
        if (!command)
            return;
        this.commandHistoryStack.stack.push(command.join(' '));
        this.commandHistoryStack.indexNow = this.commandHistoryStack.stack.length - 1;
    }
    getCommandHistory(state = 'prev') {
        let history;
        if (state == 'prev') {
            history = this.commandHistoryStack.stack[this.commandHistoryStack.indexNow];
            if (this.commandHistoryStack.indexNow > 0)
                this.commandHistoryStack.indexNow -= 1;
        }
        else if (state == 'next') {
            history = this.commandHistoryStack.stack[this.commandHistoryStack.indexNow];
            if (this.commandHistoryStack.indexNow < this.commandHistoryStack.stack.length - 1)
                this.commandHistoryStack.indexNow += 1;
        }
        return history ? history : '';
    }
    runCommandSameSession(cmd, currentRunnerSessionRef) {
        var _a;
        if (!this.validateIdentifierSession(currentRunnerSessionRef === null || currentRunnerSessionRef === void 0 ? void 0 : currentRunnerSessionRef.getSession()))
            return;
        this.runCommand((_a = this.latestReqCommands) !== null && _a !== void 0 ? _a : [], currentRunnerSessionRef);
    }
    exit() {
        this.latestResElement = undefined;
        this.addInput();
        this.genIdentifierSession();
    }
    exitApp(session) {
        if (!this.validateIdentifierSession(session))
            return;
        this.latestResElement = undefined;
        this.addInput();
        this.genIdentifierSession();
    }
    writeLn(text, session) {
        var _a;
        if (this.validateIdentifierSession(session)) {
            (_a = this.latestResElement) === null || _a === void 0 ? void 0 : _a.writeLn(text);
        }
    }
    clear(session) {
        var _a, _b, _c;
        if (!this.validateIdentifierSession(session))
            return;
        const terminalBaseDiv = (_b = (_a = this.terminalBaseElement) === null || _a === void 0 ? void 0 : _a.shadowRoot) === null || _b === void 0 ? void 0 : _b.querySelector('.terminal-base');
        if (terminalBaseDiv)
            terminalBaseDiv.innerHTML = '';
        if (this.latestResElement) {
            (_c = this.latestResElement) === null || _c === void 0 ? void 0 : _c.clearValues();
            if (terminalBaseDiv)
                terminalBaseDiv.appendChild(this.latestResElement);
        }
        else {
            this.addInput();
        }
    }
    validateIdentifierSession(session) {
        return session === this.currentRunnerSession;
    }
    genIdentifierSession() {
        const timestamp = Date.now().toString(36);
        const randomPart = Math.random().toString(36).substr(2, 5);
        this.currentRunnerSession = timestamp + randomPart;
    }
}
exports.ADTerminal = ADTerminal;
