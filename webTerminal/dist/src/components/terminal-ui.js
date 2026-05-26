"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADTerminalUI = void 0;
class ADTerminalUI extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });
        // Create a div element and add the specified classes
        const terminalDiv = document.createElement('div');
        terminalDiv.classList.add('terminal-base', 'flex', 'col', 'gap-2');
        terminalDiv.tabIndex = 0;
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
exports.ADTerminalUI = ADTerminalUI;
