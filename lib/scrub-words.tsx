import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react"

/** Wraps each word of some JSX in a span that ScrubText can fade, leaving links and spaces as they are. */
export function scrubWords(node: ReactNode): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string") {
      return child.split(/(\s+)/).map((part, i) =>
        part.trim() ? (
          <span key={i} data-scrub>
            {part}
          </span>
        ) : (
          part
        ),
      )
    }
    if (isValidElement(child)) {
      const el = child as ReactElement<{ children?: ReactNode }>
      return cloneElement(el, undefined, scrubWords(el.props.children))
    }
    return child
  })
}
