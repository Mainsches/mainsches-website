import { buildRouteOpenGraphImage } from "@/lib/og/createRouteOpenGraphImage";

const og = buildRouteOpenGraphImage("privacy", ["de"]);
export const { size, contentType, dynamicParams, generateStaticParams, alt } = og;
export default og.default;