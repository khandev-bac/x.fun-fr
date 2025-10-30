import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about/__layout')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello i am about layout</div>
}
