import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/occasion")({ beforeLoad: () => { throw redirect({ to: "/events", statusCode: 301 }); } });
