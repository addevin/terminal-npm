import { ADTerminalCommandRunner } from './temrinal-comman-runner';
export class ADCommandHost{
    private commonCommands: ITerminalCommandRegister = {
            hello: (cmd:CmdApi)=>{
                cmd.cmdRef.writeLn('Hello world!');
                cmd.cmdRef.exit();
            },
            help: (cmd:CmdApi)=>{
                cmd.cmdRef.writeLn('========== HELP (built-in) =========');
                cmd.cmdRef.writeLn('echo {args} = print on terminal');
                cmd.cmdRef.writeLn('hello = returns a string');
                cmd.cmdRef.writeLn('help = to see basic usage');
                cmd.cmdRef.writeLn('clear = to clear the terminal');
                cmd.cmdRef.exit();
            },
            echo: (cmd:CmdApi)=>{
                cmd.cmdRef.writeLn((cmd.args.join(' ').split(',').join(' ')));
                cmd.cmdRef.exit();
            },
            clear: (cmd:CmdApi)=>{
                cmd.cmdRef.clear();
                cmd.cmdRef.writeLn('Terminal history cleared');
                cmd.cmdRef.exit();
            },
            404: (cmd:CmdApi)=>{
                cmd.cmdRef.writeLn('404: command not found');
                cmd.cmdRef.exit();
            },
            error: (cmd:CmdApi)=>{
                cmd.cmdRef.writeLn('an unknown error occurred!');
                cmd.cmdRef.writeLn('a success!');
                cmd.cmdRef.writeLn('an unknown error occurred!');
                cmd.cmdRef.exit();
            }
        }
        private ignoredCommands:string[] = ['**']; 
    runCommand(cmdArray:Array<string>, cmd:ADTerminalCommandRunner, allowIgnoredCommands?:boolean){
        let cmdFirst = cmdArray[0];
        let toExecute = this.getCommandsToExecute(cmdFirst, allowIgnoredCommands);
        cmdArray.shift();
        const cmdData = {
            cmdRef:cmd,
            args: cmdArray,
            command: cmdFirst
        } as CmdApi;
        return toExecute?.(cmdData);
    }

    private getCommandsToExecute(command:string, allowIgnoredCommands?:boolean){
        if(this.commonCommands['**']){
            return this.commonCommands['**'];
        }
        if(this.commonCommands[command] && typeof this.commonCommands[command] === 'function' && (allowIgnoredCommands || !this.ignoredCommands.includes(command))){
            return this.commonCommands[command];
        }else{
            return this.commonCommands[404];
        }
    }

    registerCommands(newCommands:ITerminalCommandRegister){
        for (const key in newCommands) {
            if (Object.prototype.hasOwnProperty.call(newCommands, key)) {
                if(!newCommands[key]) delete newCommands[key];
            }
        }
        this.commonCommands = {...this.commonCommands, ...newCommands as Required<ITerminalCommandRegister>} as Required<ITerminalCommandRegister>;
    }

    ignoreCommands(...cmds:Array<string>){
        this.ignoredCommands.push(...cmds)
    }
}

export interface CmdApi {
        cmdRef:ADTerminalCommandRunner,
        args: Array<string>,
        command: string
}
export interface ITerminalCommandRegister {
    '**'?: (cmd: CmdApi) => void;
    [key: string]: ((cmd: CmdApi) => void) | undefined;
  }
  