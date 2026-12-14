import { APP_URL } from "@/constants";

export const absoluteUrl = (path = "") => `${APP_URL}${path}`;
