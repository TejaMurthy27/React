import ReactDOM from "react-dom/client";

// Example - 1
// JSX - JavaScript XML - React Element
const jsx_singleLine = <h1>Hello World, JSX intoduced</h1>;

// JSX - JavaScript XML - Multiline - React Element
const jsx_multiLine = (
    <div>
        <h1>Hello example1, JSX intoduced</h1>
    </div>
);

// React Component - Functional Component
const ReactComponent = () =>{
    return (
        <div>
            <h1>Hello from React Component</h1>

            {jsx_multiLine}

            <p>This is a paragraph inside a React component.</p>
        </div>
    );
}


// Example - 2
// React Component - Functional Component
const ReactComponent2 = () =>{
    return (
        <div>
            <h1>Hello from React Component 2</h1>

            <p>This is a paragraph inside a React component.</p>
        </div>
    );
}

// JSX - JavaScript XML - Multiline - React Element
const jsx2_multiLine = (
    <div>
        <h1>Hello example2, JSX intoduced</h1>
        {<ReactComponent2 />}
    </div>
);

// Example - 3
// Component Composition
const ReactComponent_1 = () =>{
    return (
        <div>
            <h1>React Component 1</h1>

            <p>This is a paragraph inside a React component. -1</p>
        </div>
    );
}

//Another way of injecting functional component.
const ReactComponent_2 = () =>{
    return (
        <div>
            <h1>React Component 2</h1>
            
            {ReactComponent_1()}
            <p>This is a paragraph inside a React component.-2 </p>
        </div>
    );
}


const root = ReactDOM.createRoot(document.getElementById("root"));

// Rendering React element.
//root.render(jsx2_multiLine);

// Rendering React component.
root.render(<ReactComponent_2 />);