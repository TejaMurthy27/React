import ReactDOM from "react-dom/client";

// Example - 1
// JSX - JavaScript XML - React Element
const jsx_singleLine = <h1>Hello React single line</h1>;

// JSX - JavaScript XML - Multiline - React Element
const jsx_multiLine =(
  <div>
    <h1>H1 - Hello React from multiline JSX</h1>
     <h2>H2 - Hello React from multiline JSX</h2>
  </div>
)

// React Component - Functional Component injecting react element
const ReactComponent = ()=>{
  return (
    <div>
      <p>This is a paragraph inside the React component and injecting the react element.</p>
      {jsx_multiLine}
    </div>
  )
}

// Example - 2 React Component - Functional Component
const ReactComponent2 =()=>{
  return(
    <div>
      <h1>Hello React from ReactComponent2</h1>
    </div>
  )
}

// JSX - JavaScript XML - Multiline - Injecting React component
const jsx2_multiLine = (
  <div>
    <h1>H1 - Hello React injecting react component from multiline JSX</h1>
     <ReactComponent2 />
  </div>
)

// Example - 3
// Component Composition
const ReactComponent_3 = () => {
  return (
    <div>
      <h1>H1 - Hello React from ReactComponent_3</h1>
      <ReactComponent2 />
    </div>
  );
};

//Another way of injecting functional component.
const ReactComponent_4 = () => {
  return (
    <div>
      <h1>H1 - Hello React from ReactComponent_4</h1>
      {ReactComponent_3()}
    </div>
  );
};

//Another way of injecting functional component.
const ReactComponent_5 = () => {
  return (
    <div>
      <span>H1 - Hello React from ReactComponent_5<ReactComponent_4/></span>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

// Rendering React element.
//root.render(jsx2_multiLine);

// Rendering React component.
root.render(<ReactComponent_5 />);