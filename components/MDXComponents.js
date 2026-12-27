import CodeBlock from './CodeBlock'
import CustomLink from './Link'
import Mermaid from './Mermaid'

const MDXComponents = {
  a: CustomLink,
  pre: CodeBlock,
  Mermaid,
}

export default MDXComponents
