import { ADTerminal } from "./src/teminal-main";

export class WebTerminal {
    private _terminal = new ADTerminal();
    public init = this._terminal.init.bind(this._terminal);
    public runCommand = this._terminal.runCommand.bind(this._terminal);
    public clear = this._terminal.clear.bind(this._terminal);
    public updateUserInfo = this._terminal.updateUserInfo.bind(this._terminal);
    public ignoreCommands = this._terminal.ignoreCommands.bind(this._terminal);
    public registerCommands = this._terminal.registerCommands.bind(this._terminal);
}