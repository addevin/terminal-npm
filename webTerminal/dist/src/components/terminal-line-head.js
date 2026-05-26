"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADTerminalLineHead = void 0;
class ADTerminalLineHead extends HTMLElement {
    constructor(userInfo = { username: 'guest', path: '' }) {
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
exports.ADTerminalLineHead = ADTerminalLineHead;
