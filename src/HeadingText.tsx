export function HeadingText({text}: {text: string}) {
  const split = text.lastIndexOf(' ') + 1
  return <>{text.slice(0, split)}<span className="heading-accent">{text.slice(split)}</span></>
}
