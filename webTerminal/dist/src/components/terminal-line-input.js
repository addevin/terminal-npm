"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADTerminalLineInput = void 0;
class ADTerminalLineInput extends HTMLElement {
    constructor() {
        super();
        this.currentValue = '';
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
        this.inpContainer = inpContainer;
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
            caret-color: e3e3e3;
            caret-shape: block;
            cursor: text;
        }
        `;
        // Append the style element to the shadow DOM
        shadowRoot.appendChild(style);
        this.inputElement = input;
        this.initListener();
        setTimeout(() => {
            this.focusInput();
        }, 500);
    }
    focusInput() {
        this.inputElement.focus();
    }
    initListener() {
        this.inputElement.addEventListener("keyup", (e) => {
            if (e.key === 'Enter') {
                const inputValue = this.inputElement.value;
                this.currentValue = inputValue;
                // Emit a custom event with the input value
                const event = new CustomEvent("valueChanged", {
                    bubbles: true, // Allow the event to bubble up through the DOM
                    detail: { value: inputValue } // Include the input value in the event details
                });
                this.dispatchEvent(event);
            }
        });
    }
    freeze() {
        const value = this.inputElement.value;
        this.inputElement.remove();
        this.inpContainer.innerText = value;
    }
    setValue(value) {
        this.inputElement.value = value;
    }
}
exports.ADTerminalLineInput = ADTerminalLineInput;
