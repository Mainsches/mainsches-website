import { buildRouteOpenGraphImage } from "@/lib/og/createRouteOpenGraphImage";

const og = buildRouteOpenGraphImage("services", ["de"]);
export const { size, contentType, dynamicParams, generateStaticParams, alt } = og;
export default og.default;