"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADCommandHost = void 0;
class ADCommandHost {
    constructor() {
        this.commonCommands = {
            hello: (cmd) => {
                cmd.cmdRef.writeLn('Hello world!');
                cmd.cmdRef.exit();
            },
            help: (cmd) => {
                cmd.cmdRef.writeLn('========== HELP (built-in) =========');
                cmd.cmdRef.writeLn('echo {args} = print on terminal');
                cmd.cmdRef.writeLn('hello = returns a string');
                cmd.cmdRef.writeLn('help = to see basic usage');
                cmd.cmdRef.writeLn('clear = to clear the terminal');
                cmd.cmdRef.exit();
            },
            echo: (cmd) => {
                cmd.cmdRef.writeLn((cmd.args.join(' ').split(',').join(' ')));
                cmd.cmdRef.exit();
            },
            clear: (cmd) => {
                cmd.cmdRef.clear();
                cmd.cmdRef.writeLn('Terminal history cleared');
                cmd.cmdRef.exit();
            },
            404: (cmd) => {
                cmd.cmdRef.writeLn('404: command not found');
                cmd.cmdRef.exit();
            },
            error: (cmd) => {
                cmd.cmdRef.writeLn('an unknown error occurred!');
                cmd.cmdRef.writeLn('a success!');
                cmd.cmdRef.writeLn('an unknown error occurred!');
                cmd.cmdRef.exit();
            }
        };
        this.ignoredCommands = ['**'];
    }
    runCommand(cmdArray, cmd, allowIgnoredCommands) {
        let cmdFirst = cmdArray[0];
        let toExecute = this.getCommandsToExecute(cmdFirst);
        cmdArray.shift();
        const cmdData = {
            cmdRef: cmd,
            args: cmdArray,
            command: cmdFirst
        };
        return toExecute(cmdData, allowIgnoredCommands);
    }
    getCommandsToExecute(command, allowIgnoredCommands) {
        if (this.commonCommands['**']) {
            return this.commonCommands['**'];
        }
        if (this.commonCommands[command] && typeof this.commonCommands[command] === 'function' && (allowIgnoredCommands || !this.ignoredCommands.includes(command))) {
            return this.commonCommands[command];
        }
        else {
            return this.commonCommands[404];
        }
    }
    registerCommands(newCommands) {
        this.commonCommands = Object.assign(Object.assign({}, this.commonCommands), newCommands);
    }
    ignoreCommands(...cmds) {
        this.ignoredCommands.push(...cmds);
    }
}
exports.ADCommandHost = ADCommandHost;
