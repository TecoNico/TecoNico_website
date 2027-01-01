import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { pages, SITE } from "./site";
export const render = (path: string) => renderToString(<StaticRouter location={path}><App /></StaticRouter>);
