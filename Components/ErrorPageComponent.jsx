import { useRouteError } from "react-router";

const Error = () => {
  const error = useRouteError();
  console.log(error);
  return(
       <div className="copyright">
        <h1>Oops! Something went wrong.</h1>
        <h2>Available routes are contact and about</h2>
        <p>Error : {error.data}</p>
        <p>Status : {error.status}</p>
        <p>StatusText : {error.statusText}</p>
      </div>
  );
}

export default Error;