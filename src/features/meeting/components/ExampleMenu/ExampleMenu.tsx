import { useEffect, useRef, useState } from "react";
import { BookOpenText, ChevronDown } from "lucide-react";
import { styles } from "./exampleMenu.styles";
import { examples } from "../../constants/meetingExamples";

type ExampleMenuProps = {
  disabled: boolean;
  onSelect: (value: string) => void;
};

const ExampleMenu = ({ disabled, onSelect }: ExampleMenuProps) => {
  const [showMenu, setShowMenu] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const picker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showMenu) return;

    const outside = (e: Event) => {
      if (!picker.current?.contains(e.target as Node)) setShowMenu(false);
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowMenu(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [showMenu]);

  return (
    <div className={styles.container} ref={picker}>
      <button
        ref={trigger}
        className={styles.trigger}
        aria-expanded={showMenu}
        disabled={disabled}
        onClick={() => setShowMenu(!showMenu)}
      >
        <BookOpenText className={styles.icon} size={16} />
        Пример
        <ChevronDown size={14} />
      </button>

      {showMenu && (
        <div className={styles.dropdown}>
          {examples.map(([label, value]) => (
            <button
              className={styles.menuItem}
              key={label}
              onClick={() => {
                setShowMenu(false);
                onSelect(value);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExampleMenu;
