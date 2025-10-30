import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/trending')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/dashboard/trending"!</div>
}
