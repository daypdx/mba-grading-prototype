import { routeMetadata, SitePage } from "../site";
export const metadata = routeMetadata("/about");
export default function Page() { return <SitePage path="/about" />; }
