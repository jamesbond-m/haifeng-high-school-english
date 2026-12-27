import index from "virtual:word-origin-index";
import { createOriginLoader } from "./originLoader";

export const originClient = createOriginLoader(index, import.meta.env.BASE_URL);
