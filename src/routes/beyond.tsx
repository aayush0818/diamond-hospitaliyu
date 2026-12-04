import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/beyond")({ beforeLoad: () => { throw redirect({ to: "/house", statusCode: 301 }); } });
