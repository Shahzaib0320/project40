import { ReactNode } from 'react'

const Container = ({ children }: { children: ReactNode }) => {
  return <div className="max-w-5xl mx-auto px-4">{children}</div>
}

export default Container
