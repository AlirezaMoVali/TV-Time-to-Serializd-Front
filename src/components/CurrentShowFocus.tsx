interface CurrentShowFocusProps {
  name: string;
}

export function CurrentShowFocus({ name }: CurrentShowFocusProps) {
  return (
    <div className="show-focus" aria-live="polite">
      <div className="show-focus__row">
        <span className="show-focus__pulse" aria-hidden="true" />
        <p className="show-focus__name" dir="auto" title={name}>
          {name}
        </p>
      </div>
    </div>
  );
}
