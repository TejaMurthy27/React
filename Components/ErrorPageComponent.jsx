import { useRouteError } from "react-router";

const Error = () => {
  const error = useRouteError();
  console.log(error);
  return(
       <div className="copyright">
        <p>Error : {error.data}</p>
        <p>Status : {error.status}</p>
        <p>StatusText : {error.statusText}</p>
      </div>
  );
}

export default Error;