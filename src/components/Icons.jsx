function IconButton(props) {

  const onClick = props.onClick
  const disabled = props.disabled;
  const children = props.children;
  
  return (
    <button onClick={onClick}
      disabled={disabled}
      className="grid size-11.5 place-items-center rounded-full bg-(--btn) text-(--btn-t) transition-all duration-150 hover:-translate-y-px active:scale-95 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffd23f]">
      {children}
    </button>
  )
}

export function UndoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5.5">
      
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </svg>
  )
}

export function NewGameIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5.5">
      
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  )
}

export default IconButton;