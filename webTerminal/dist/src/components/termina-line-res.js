"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADTerminalLineRes = void 0;
class ADTerminalLineRes extends HTMLElement {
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
        resText.innerText = '';
        terminalRes.appendChild(resText);
        this.resText = resText;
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
    writeLn(text) {
        this.resText.innerText += text;
    }
    clearValues() {
        this.resText.innerText = '';
    }
}
exports.ADTerminalLineRes = ADTerminalLineRes;
