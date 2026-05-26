"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADTerminalCommandRunner = void 0;
class ADTerminalCommandRunner {
    constructor(session, ref) {
        this.session = '';
        this.session = session;
        this.ref = ref;
    }
    getSession() {
        var _a;
        return (_a = this.session) !== null && _a !== void 0 ? _a : '';
    }
    exit() {
        var _a;
        (_a = this.ref) === null || _a === void 0 ? void 0 : _a.exitApp(this.getSession());
        this.deleteInstance();
    }
    writeLn(...texts) {
        var _a;
        const updatedTexts = texts.map(text => {
            if (typeof text === 'string') {
                return text;
            }
            else if (typeof text === 'number') {
                return text.toString();
            }
            else if (typeof text === 'object') {
                return JSON.stringify(text);
            }
            return JSON.stringify(text);
        });
        (_a = this.ref) === null || _a === void 0 ? void 0 : _a.writeLn(updatedTexts.join(' ') + '\n', this.getSession());
    }
    deleteInstance() {
        // Schedule the instance for deletion in the next event loop iteration
        setTimeout(() => {
            for (const key in this) {
                if (Object.prototype.hasOwnProperty.call(this, key)) {
                    delete this[key];
                }
            }
            console.log(this.runCommand, 'wont\' show if deleted successfully');
        }, 0);
    }
    runCommand(cmd) {
        var _a;
        (_a = this.ref) === null || _a === void 0 ? void 0 : _a.runCommandSameSession(cmd, this);
    }
    updateUserInfo(info) {
        var _a;
        (_a = this.ref) === null || _a === void 0 ? void 0 : _a.updateUserInfo(info, this.getSession());
    }
    dialogAsync() {
        var _a;
        return (_a = this.ref) === null || _a === void 0 ? void 0 : _a.dialogAsync(this.getSession());
    }
    clear() {
        var _a;
        (_a = this.ref) === null || _a === void 0 ? void 0 : _a.clear(this.getSession());
    }
}
exports.ADTerminalCommandRunner = ADTerminalCommandRunner;
