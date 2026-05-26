"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebTerminal = void 0;
const teminal_main_1 = require("./src/teminal-main");
class WebTerminal {
    constructor() {
        this._terminal = new teminal_main_1.ADTerminal();
        this.init = this._terminal.init;
        this.runCommand = this._terminal.runCommand;
        this.clear = this._terminal.clear;
        this.updateUserInfo = this._terminal.updateUserInfo;
        this.ignoreCommands = this._terminal.ignoreCommands;
        this.registerCommands = this._terminal.registerCommands;
    }
}
exports.WebTerminal = WebTerminal;
