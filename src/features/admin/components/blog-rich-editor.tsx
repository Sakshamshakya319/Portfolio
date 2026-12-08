"use client";

import CharacterCount from "@tiptap/extension-character-count";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Table,
  TableCell,
  TableHeader,
  TableRow,
} from "@tiptap/extension-table";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import TextAlign from "@tiptap/extension-text-align";
import { type Editor, EditorContent, useEditor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import StarterKit from "@tiptap/starter-kit";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  CheckSquare,
  ChevronDown,
  Code,
  FileCode2,
  Highlighter,
  Image as ImageIcon,
  Info,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  MoreHorizontal,
  Plus,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Table as TableIcon,
  Trash2,
  Underline as UnderlineIcon,
  Undo2,
  Unlink,
} from "lucide-react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { isSafeArticleLinkHref } from "@/lib/cms/document";
import { buildPublicMediaUrl } from "@/lib/cms/slug";
import { CODE_BLOCK_LANGUAGES, type TiptapDoc } from "@/lib/cms/types";
import { MediaPickerDialog } from "./media-picker-dialog";
import { CalloutExtension } from "./tiptap-callout-extension";

type SlashCommandItem = Readonly<{
  id: string;
  label: string;
  description: string;
  run: (editor: Editor, openImagePicker: () => void) => void;
}>;

const SLASH_COMMANDS: readonly SlashCommandItem[] = [
  {
    id: "h2",
    label: "Heading 2",
    description: "Major section heading",
    run: (ed) => ed.chain().focus().setHeading({ level: 2 }).run(),
  },
  {
    id: "h3",
    label: "Heading 3",
    description: "Subsection heading",
    run: (ed) => ed.chain().focus().setHeading({ level: 3 }).run(),
  },
  {
    id: "h4",
    label: "Heading 4",
    description: "Sub-topic heading",
    run: (ed) => ed.chain().focus().setHeading({ level: 4 }).run(),
  },
  {
    id: "code",
    label: "Code Block",
    description: "Syntax-highlighted technical block",
    run: (ed) => ed.chain().focus().setCodeBlock({ language: "typescript" }).run(),
  },
  {
    id: "callout-info",
    label: "Info Callout",
    description: "Editorial note or architecture context",
    run: (ed) => ed.chain().focus().setCallout("info").run(),
  },
  {
    id: "callout-tip",
    label: "Tip Callout",
    description: "Recommended engineering practice",
    run: (ed) => ed.chain().focus().setCallout("tip").run(),
  },
  {
    id: "callout-warning",
    label: "Warning Callout",
    description: "Important caveat or security boundary",
    run: (ed) => ed.chain().focus().setCallout("warning").run(),
  },
  {
    id: "table",
    label: "Table",
    description: "Insert 3×3 comparison table",
    run: (ed) =>
      ed
        .chain()
        .focus()
        .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
        .run(),
  },
  {
    id: "bullet",
    label: "Bullet List",
    description: "Unordered list items",
    run: (ed) => ed.chain().focus().toggleBulletList().run(),
  },
  {
    id: "ordered",
    label: "Numbered List",
    description: "Ordered step list",
    run: (ed) => ed.chain().focus().toggleOrderedList().run(),
  },
  {
    id: "tasks",
    label: "Task Checklist",
    description: "Interactive checklist items",
    run: (ed) => ed.chain().focus().toggleTaskList().run(),
  },
  {
    id: "quote",
    label: "Blockquote",
    description: "Editorial quotation or pull quote",
    run: (ed) => ed.chain().focus().toggleBlockquote().run(),
  },
  {
    id: "image",
    label: "Image",
    description: "Insert from Media Library or upload",
    run: (_ed, openPicker) => openPicker(),
  },
  {
    id: "hr",
    label: "Divider",
    description: "Horizontal section rule",
    run: (ed) => ed.chain().focus().setHorizontalRule().run(),
  },
];

type ToolbarMenuId = "structure" | "lists" | "align" | "insert" | "more" | null;

function ToolbarIconButton({
  active = false,
  disabled = false,
  label,
  shortcut,
  tabIndex = -1,
  onClick,
  children,
}: Readonly<{
  active?: boolean;
  disabled?: boolean;
  label: string;
  shortcut?: string;
  tabIndex?: 0 | -1;
  onClick: () => void;
  children: ReactNode;
}>) {
  const titleText = shortcut ? `${label} (${shortcut})` : label;
  return (
    <button
      aria-label={label}
      aria-pressed={active}
      className={`inline-flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D] ${
        active
          ? "bg-[#25372D] text-white"
          : "text-[#424742] hover:bg-[#EEF1EC] hover:text-[#171A17]"
      } disabled:cursor-not-allowed disabled:opacity-40`}
      disabled={disabled}
      onClick={onClick}
      onMouseDown={(e) => e.preventDefault()}
      tabIndex={tabIndex}
      title={titleText}
      type="button"
    >
      {children}
    </button>
  );
}

function DropdownMenuRow({
  active = false,
  shortcut,
  onClick,
  children,
}: Readonly<{
  active?: boolean;
  shortcut?: string;
  onClick: () => void;
  children: ReactNode;
}>) {
  return (
    <button
      aria-checked={active}
      className={`flex min-h-9 w-full items-center justify-between gap-3 rounded-md px-2.5 text-left text-xs font-medium transition-colors ${
        active
          ? "bg-[#EEF1EC] text-[#171A17]"
          : "text-[#2A2E2A] hover:bg-[#F5F7F4] hover:text-[#171A17]"
      }`}
      onClick={onClick}
      onMouseDown={(e) => e.preventDefault()}
      role="menuitemcheckbox"
      type="button"
    >
      <span className="flex items-center gap-2">{children}</span>
      <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#6B706B]">
        {shortcut ? <span>{shortcut}</span> : null}
        {active ? <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#25372D]" /> : null}
      </span>
    </button>
  );
}

/**
 * Full-featured client-only Tiptap ProseMirror editor featuring a unified writing sheet,
 * grouped scrollbar-free responsive toolbar, roving keyboard focus, floating BubbleMenu,
 * '/' slash commands, tables, syntax-tagged code blocks, callouts, and Media Library integration.
 */
export function BlogRichEditor({
  contentJson,
  onChange,
  onWordCountChange,
  focusMode = false,
  documentHeader,
}: Readonly<{
  contentJson: TiptapDoc;
  onChange: (nextDoc: TiptapDoc) => void;
  onWordCountChange?: (stats: { words: number; characters: number }) => void;
  focusMode?: boolean;
  documentHeader?: ReactNode;
}>) {
  const [, setForceTick] = useState(0);
  const [openMenu, setOpenMenu] = useState<ToolbarMenuId>(null);
  const [mediaDialogOpen, setMediaDialogOpen] = useState(false);

  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [linkHref, setLinkHref] = useState("https://");
  const [linkError, setLinkError] = useState<string | null>(null);

  const [slashQuery, setSlashQuery] = useState<string | null>(null);
  const [slashIndex, setSlashIndex] = useState(0);

  const [imageAltInput, setImageAltInput] = useState("");
  const [imageCaptionInput, setImageCaptionInput] = useState("");

  const toolbarRef = useRef<HTMLDivElement>(null);

  const filteredSlashCommands =
    slashQuery === null
      ? []
      : SLASH_COMMANDS.filter((item) =>
          `${item.label} ${item.description}`
            .toLowerCase()
            .includes(slashQuery.toLowerCase()),
        );

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: {
            rel: "noopener noreferrer nofollow",
            class: "text-[#25372D] underline underline-offset-4",
          },
        },
        codeBlock: {
          HTMLAttributes: {
            class: "studio-code-block",
          },
        },
      }),
      Highlight.configure({
        HTMLAttributes: {
          class: "rounded-xs bg-amber-200/80 px-0.5 text-[#171A17]",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Image.configure({
        HTMLAttributes: {
          class: "my-6 max-h-[520px] w-auto rounded-md border border-[#E2E5E0]",
        },
      }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Table.configure({ resizable: false }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({
        placeholder:
          "Start writing your story, or type '/' on a new line for headings, code blocks, callouts, tables, and media…",
      }),
      CharacterCount,
      CalloutExtension,
    ],
    content: contentJson,
    editorProps: {
      attributes: {
        class:
          "studio-tiptap-prosemirror min-h-[460px] w-full outline-none text-[#171A17] leading-relaxed",
        "aria-label": "Article rich-text editor",
      },
      handleKeyDown: (view, event) => {
        if (slashQuery !== null && filteredSlashCommands.length > 0) {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setSlashIndex((prev) => (prev + 1) % filteredSlashCommands.length);
            return true;
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setSlashIndex(
              (prev) =>
                (prev - 1 + filteredSlashCommands.length) %
                filteredSlashCommands.length,
            );
            return true;
          }
          if (event.key === "Escape") {
            event.preventDefault();
            setSlashQuery(null);
            return true;
          }
          if (event.key === "Enter") {
            event.preventDefault();
            const chosen = filteredSlashCommands[slashIndex] ?? filteredSlashCommands[0];
            if (chosen && editor) {
              const { from } = view.state.selection;
              const parentStart = view.state.selection.$from.start();
              editor
                .chain()
                .focus()
                .deleteRange({ from: parentStart, to: from })
                .run();
              chosen.run(editor, () => setMediaDialogOpen(true));
              setSlashQuery(null);
            }
            return true;
          }
        }
        return false;
      },
    },
    onSelectionUpdate: ({ editor: activeEditor }) => {
      setForceTick((n) => n + 1);
      if (activeEditor.isActive("image")) {
        const attrs = activeEditor.getAttributes("image");
        setImageAltInput(typeof attrs.alt === "string" ? attrs.alt : "");
        setImageCaptionInput(typeof attrs.title === "string" ? attrs.title : "");
      }
      const { $from } = activeEditor.state.selection;
      const lineText = $from.parent.textBetween(
        0,
        $from.parentOffset,
        undefined,
        "\ufffc",
      );
      const slashMatch = lineText.match(/^\/([a-z0-9-]*)$/i);
      if (slashMatch && $from.parent.type.name === "paragraph") {
        setSlashQuery(slashMatch[1] ?? "");
        setSlashIndex(0);
      } else if (slashQuery !== null) {
        setSlashQuery(null);
      }
    },
    onUpdate: ({ editor: activeEditor }) => {
      setForceTick((n) => n + 1);
      const json = activeEditor.getJSON() as TiptapDoc;
      onChange(json);

      const words = activeEditor.storage.characterCount?.words?.() ?? 0;
      const characters = activeEditor.storage.characterCount?.characters?.() ?? 0;
      onWordCountChange?.({ words, characters });

      const { $from } = activeEditor.state.selection;
      const lineText = $from.parent.textBetween(
        0,
        $from.parentOffset,
        undefined,
        "\ufffc",
      );
      const slashMatch = lineText.match(/^\/([a-z0-9-]*)$/i);
      if (slashMatch && $from.parent.type.name === "paragraph") {
        setSlashQuery(slashMatch[1] ?? "");
        setSlashIndex(0);
      } else {
        setSlashQuery(null);
      }
    },
  });

  useEffect(() => {
    if (!editor || editor.isDestroyed) {
      return;
    }
    const words = editor.storage.characterCount?.words?.() ?? 0;
    const characters = editor.storage.characterCount?.characters?.() ?? 0;
    onWordCountChange?.({ words, characters });
  }, [editor, onWordCountChange]);

  useEffect(() => {
    if (openMenu === null) {
      return;
    }
    const handlePointerDown = (event: PointerEvent) => {
      if (
        toolbarRef.current &&
        event.target instanceof Node &&
        !toolbarRef.current.contains(event.target)
      ) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [openMenu]);

  const executeSlashCommand = (cmd: SlashCommandItem) => {
    if (!editor) return;
    const { $from } = editor.state.selection;
    editor
      .chain()
      .focus()
      .deleteRange({ from: $from.start(), to: $from.pos })
      .run();
    cmd.run(editor, () => setMediaDialogOpen(true));
    setSlashQuery(null);
  };

  const openLinkEditor = () => {
    if (!editor) return;
    const current = editor.getAttributes("link").href;
    setLinkHref(typeof current === "string" && current ? current : "https://");
    setLinkError(null);
    setOpenMenu(null);
    setLinkDialogOpen(true);
  };

  const applyLink = () => {
    if (!editor) return;
    const clean = linkHref.trim();
    if (!clean) {
      editor.chain().focus().unsetLink().run();
      setLinkDialogOpen(false);
      return;
    }
    if (!isSafeArticleLinkHref(clean)) {
      setLinkError("Enter a valid https://, http://, /, #, or mailto: destination.");
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: clean }).run();
    setLinkDialogOpen(false);
  };

  const handleToolbarKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (
      event.key !== "ArrowRight" &&
      event.key !== "ArrowLeft" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return;
    }
    const root = toolbarRef.current;
    if (!root) return;
    const buttons = Array.from(
      root.querySelectorAll<HTMLButtonElement>("[data-toolbar-trigger='true']:not(:disabled)"),
    ).filter((btn) => btn.offsetParent !== null);
    if (buttons.length === 0) return;

    const currentIndex = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (currentIndex === -1) return;

    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? buttons.length - 1
          : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) %
            buttons.length;
    buttons[nextIndex]?.focus();
    event.preventDefault();
  };

  if (!editor) {
    return (
      <div className="py-10 text-sm text-[#545954]">
        Preparing editorial writing canvas…
      </div>
    );
  }

  const structureMeta = editor.isActive("heading", { level: 2 })
    ? { short: "H2", full: "Heading 2" }
    : editor.isActive("heading", { level: 3 })
      ? { short: "H3", full: "Heading 3" }
      : editor.isActive("heading", { level: 4 })
        ? { short: "H4", full: "Heading 4" }
        : { short: "Text", full: "Paragraph" };

  const activeAlignIcon = editor.isActive({ textAlign: "center" }) ? (
    <AlignCenter aria-hidden="true" className="h-4 w-4" />
  ) : editor.isActive({ textAlign: "right" }) ? (
    <AlignRight aria-hidden="true" className="h-4 w-4" />
  ) : (
    <AlignLeft aria-hidden="true" className="h-4 w-4" />
  );

  const currentCodeLang = String(
    editor.getAttributes("codeBlock").language ?? "typescript",
  );
  const wordsCount = editor.storage.characterCount?.words?.() ?? 0;
  const charCount = editor.storage.characterCount?.characters?.() ?? 0;
  const readingMinutes = Math.max(1, Math.ceil(wordsCount / 210));

  const toggleMenu = (id: Exclude<ToolbarMenuId, null>) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  };

  return (
    <div className="studio-tiptap-editor flex flex-col">
      {/* Unified Document Cover + Auto-Expanding Title & Subtitle */}
      {documentHeader ? (
        <div className="px-4 pt-6 sm:px-10 sm:pt-10 md:px-14">{documentHeader}</div>
      ) : null}

      {/* Scrollbar-Free Grouped Formatting Bar (sticks directly under the Editor Action Header) */}
      <div
        className={`sticky z-20 mt-6 border-y border-[#ECEEE9] bg-white/95 px-3 py-1.5 backdrop-blur-xs transition-[top] sm:px-10 md:px-14 ${
          focusMode ? "top-[3.25rem]" : "top-[6.75rem]"
        }`}
        onKeyDown={handleToolbarKeyDown}
        ref={toolbarRef}
      >
        <div
          aria-label="Formatting toolbar"
          className="flex flex-wrap items-center gap-0.5 sm:gap-1"
          role="toolbar"
        >
          {/* 1. History Group */}
          <div className="flex items-center gap-0.5">
            <button
              aria-label="Undo"
              className="inline-flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-[#424742] transition-colors hover:bg-[#EEF1EC] hover:text-[#171A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D] disabled:cursor-not-allowed disabled:opacity-35"
              data-toolbar-trigger="true"
              disabled={!editor.can().undo()}
              onClick={() => editor.chain().focus().undo().run()}
              onMouseDown={(e) => e.preventDefault()}
              tabIndex={0}
              title="Undo (Ctrl+Z)"
              type="button"
            >
              <Undo2 aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              aria-label="Redo"
              className="inline-flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-[#424742] transition-colors hover:bg-[#EEF1EC] hover:text-[#171A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D] disabled:cursor-not-allowed disabled:opacity-35"
              data-toolbar-trigger="true"
              disabled={!editor.can().redo()}
              onClick={() => editor.chain().focus().redo().run()}
              onMouseDown={(e) => e.preventDefault()}
              tabIndex={-1}
              title="Redo (Ctrl+Shift+Z)"
              type="button"
            >
              <Redo2 aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <span aria-hidden="true" className="mx-1 h-4 w-px bg-[#E2E5E0]" />

          {/* 2. Text Structure Dropdown */}
          <div className="relative">
            <button
              aria-expanded={openMenu === "structure"}
              aria-haspopup="menu"
              aria-label={`Text structure: ${structureMeta.full}`}
              className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-medium text-[#171A17] transition-colors hover:bg-[#EEF1EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D]"
              data-toolbar-trigger="true"
              onClick={() => toggleMenu("structure")}
              onMouseDown={(e) => e.preventDefault()}
              tabIndex={-1}
              title="Block text style"
              type="button"
            >
              <span className="sm:hidden">{structureMeta.short}</span>
              <span className="hidden sm:inline">{structureMeta.full}</span>
              <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 text-[#6B706B]" />
            </button>

            {openMenu === "structure" ? (
              <div
                aria-label="Text structure options"
                className="absolute left-0 top-full z-30 mt-1.5 w-48 rounded-lg border border-[#E2E5E0] bg-white p-1.5 shadow-lg"
                role="menu"
              >
                <DropdownMenuRow
                  active={
                    !editor.isActive("heading") && !editor.isActive("codeBlock")
                  }
                  onClick={() => {
                    editor.chain().focus().setParagraph().run();
                    setOpenMenu(null);
                  }}
                >
                  <span>Paragraph</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive("heading", { level: 2 })}
                  shortcut="##"
                  onClick={() => {
                    editor.chain().focus().setHeading({ level: 2 }).run();
                    setOpenMenu(null);
                  }}
                >
                  <span className="font-semibold">Heading 2</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive("heading", { level: 3 })}
                  shortcut="###"
                  onClick={() => {
                    editor.chain().focus().setHeading({ level: 3 }).run();
                    setOpenMenu(null);
                  }}
                >
                  <span className="font-medium">Heading 3</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive("heading", { level: 4 })}
                  shortcut="####"
                  onClick={() => {
                    editor.chain().focus().setHeading({ level: 4 }).run();
                    setOpenMenu(null);
                  }}
                >
                  <span>Heading 4</span>
                </DropdownMenuRow>
              </div>
            ) : null}
          </div>

          <span aria-hidden="true" className="mx-1 h-4 w-px bg-[#E2E5E0]" />

          {/* 3. Inline Text Formatting Group */}
          <div className="flex items-center gap-0.5">
            <ToolbarIconButton
              active={editor.isActive("bold")}
              label="Bold"
              onClick={() => editor.chain().focus().toggleBold().run()}
              shortcut="Ctrl+B"
              tabIndex={-1}
            >
              <Bold aria-hidden="true" className="h-4 w-4" />
            </ToolbarIconButton>

            <ToolbarIconButton
              active={editor.isActive("italic")}
              label="Italic"
              onClick={() => editor.chain().focus().toggleItalic().run()}
              shortcut="Ctrl+I"
              tabIndex={-1}
            >
              <Italic aria-hidden="true" className="h-4 w-4" />
            </ToolbarIconButton>

            <span className="hidden items-center gap-0.5 lg:inline-flex">
              <ToolbarIconButton
                active={editor.isActive("underline")}
                label="Underline"
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                shortcut="Ctrl+U"
                tabIndex={-1}
              >
                <UnderlineIcon aria-hidden="true" className="h-4 w-4" />
              </ToolbarIconButton>

              <ToolbarIconButton
                active={editor.isActive("code")}
                label="Inline code"
                onClick={() => editor.chain().focus().toggleCode().run()}
                shortcut="Ctrl+E"
                tabIndex={-1}
              >
                <Code aria-hidden="true" className="h-4 w-4" />
              </ToolbarIconButton>

              <ToolbarIconButton
                active={editor.isActive("highlight")}
                label="Highlight"
                onClick={() => editor.chain().focus().toggleHighlight().run()}
                tabIndex={-1}
              >
                <Highlighter aria-hidden="true" className="h-4 w-4" />
              </ToolbarIconButton>
            </span>

            <span className="hidden items-center gap-0.5 lg:inline-flex">
              <ToolbarIconButton
                active={editor.isActive("strike")}
                label="Strikethrough"
                onClick={() => editor.chain().focus().toggleStrike().run()}
                tabIndex={-1}
              >
                <Strikethrough aria-hidden="true" className="h-4 w-4" />
              </ToolbarIconButton>
            </span>
          </div>

          {/* 4. Alignment Dropdown (Desktop lg+ directly accessible; also inside More menu on mobile/tablet) */}
          <div className="relative hidden lg:block">
            <button
              aria-expanded={openMenu === "align"}
              aria-haspopup="menu"
              aria-label="Text alignment"
              className="inline-flex h-8 items-center gap-0.5 rounded-md px-1.5 text-xs text-[#424742] transition-colors hover:bg-[#EEF1EC] hover:text-[#171A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D]"
              data-toolbar-trigger="true"
              onClick={() => toggleMenu("align")}
              onMouseDown={(e) => e.preventDefault()}
              tabIndex={-1}
              title="Text alignment"
              type="button"
            >
              {activeAlignIcon}
              <ChevronDown aria-hidden="true" className="h-3 w-3 text-[#6B706B]" />
            </button>

            {openMenu === "align" ? (
              <div
                aria-label="Text alignment options"
                className="absolute left-0 top-full z-30 mt-1.5 w-44 rounded-lg border border-[#E2E5E0] bg-white p-1.5 shadow-lg"
                role="menu"
              >
                <DropdownMenuRow
                  active={editor.isActive({ textAlign: "left" })}
                  onClick={() => {
                    editor.chain().focus().setTextAlign("left").run();
                    setOpenMenu(null);
                  }}
                >
                  <AlignLeft aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Align left</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive({ textAlign: "center" })}
                  onClick={() => {
                    editor.chain().focus().setTextAlign("center").run();
                    setOpenMenu(null);
                  }}
                >
                  <AlignCenter aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Align center</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive({ textAlign: "right" })}
                  onClick={() => {
                    editor.chain().focus().setTextAlign("right").run();
                    setOpenMenu(null);
                  }}
                >
                  <AlignRight aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Align right</span>
                </DropdownMenuRow>
              </div>
            ) : null}
          </div>

          <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-[#E2E5E0] sm:inline-block" />

          {/* 5. Lists Dropdown */}
          <div className="relative">
            <button
              aria-expanded={openMenu === "lists"}
              aria-haspopup="menu"
              aria-label="Lists and checklists"
              className={`inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D] ${
                editor.isActive("bulletList") ||
                editor.isActive("orderedList") ||
                editor.isActive("taskList")
                  ? "bg-[#25372D] text-white"
                  : "text-[#424742] hover:bg-[#EEF1EC] hover:text-[#171A17]"
              }`}
              data-toolbar-trigger="true"
              onClick={() => toggleMenu("lists")}
              onMouseDown={(e) => e.preventDefault()}
              tabIndex={-1}
              title="Lists & checklists"
              type="button"
            >
              <List aria-hidden="true" className="h-4 w-4" />
              <ChevronDown aria-hidden="true" className="h-3 w-3 opacity-75" />
            </button>

            {openMenu === "lists" ? (
              <div
                aria-label="List style options"
                className="absolute right-0 top-full z-30 mt-1.5 w-48 rounded-lg border border-[#E2E5E0] bg-white p-1.5 shadow-lg sm:left-0 sm:right-auto"
                role="menu"
              >
                <DropdownMenuRow
                  active={editor.isActive("bulletList")}
                  shortcut="-"
                  onClick={() => {
                    editor.chain().focus().toggleBulletList().run();
                    setOpenMenu(null);
                  }}
                >
                  <List aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Bullet list</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive("orderedList")}
                  shortcut="1."
                  onClick={() => {
                    editor.chain().focus().toggleOrderedList().run();
                    setOpenMenu(null);
                  }}
                >
                  <ListOrdered aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Numbered list</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive("taskList")}
                  onClick={() => {
                    editor.chain().focus().toggleTaskList().run();
                    setOpenMenu(null);
                  }}
                >
                  <CheckSquare aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Task checklist</span>
                </DropdownMenuRow>
              </div>
            ) : null}
          </div>

          {/* 6. Content Insertion Menu */}
          <div className="relative">
            <button
              aria-expanded={openMenu === "insert"}
              aria-haspopup="menu"
              aria-label="Insert block or media"
              className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E2E5E0] bg-[#FAFBF9] px-2 text-xs font-medium text-[#171A17] transition-colors hover:bg-[#EEF1EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D]"
              data-toolbar-trigger="true"
              onClick={() => toggleMenu("insert")}
              onMouseDown={(e) => e.preventDefault()}
              tabIndex={-1}
              title="Insert blocks, links, or media"
              type="button"
            >
              <Plus aria-hidden="true" className="h-3.5 w-3.5 text-[#25372D]" />
              <span className="hidden sm:inline">Insert</span>
              <ChevronDown aria-hidden="true" className="h-3 w-3 text-[#6B706B]" />
            </button>

            {openMenu === "insert" ? (
              <div
                aria-label="Insert content blocks"
                className="absolute right-0 top-full z-30 mt-1.5 w-60 rounded-lg border border-[#E2E5E0] bg-white p-1.5 shadow-xl sm:left-0 sm:right-auto"
                role="menu"
              >
                <p className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#6B706B]">
                  Media &amp; Links
                </p>
                <DropdownMenuRow
                  onClick={() => {
                    setOpenMenu(null);
                    setMediaDialogOpen(true);
                  }}
                >
                  <ImageIcon aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Image from Media Library</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive("link")}
                  shortcut="Ctrl+K"
                  onClick={openLinkEditor}
                >
                  <Link2 aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{editor.isActive("link") ? "Edit link" : "Insert link"}</span>
                </DropdownMenuRow>
                {editor.isActive("link") ? (
                  <DropdownMenuRow
                    onClick={() => {
                      editor.chain().focus().unsetLink().run();
                      setOpenMenu(null);
                    }}
                  >
                    <Unlink aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Remove link</span>
                  </DropdownMenuRow>
                ) : null}

                <div className="my-1 border-t border-[#ECEEE9]" />
                <p className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#6B706B]">
                  Editorial Blocks
                </p>
                <DropdownMenuRow
                  active={editor.isActive("codeBlock")}
                  shortcut="```"
                  onClick={() => {
                    editor
                      .chain()
                      .focus()
                      .toggleCodeBlock({ language: "typescript" })
                      .run();
                    setOpenMenu(null);
                  }}
                >
                  <FileCode2 aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Code block</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive("blockquote")}
                  shortcut=">"
                  onClick={() => {
                    editor.chain().focus().toggleBlockquote().run();
                    setOpenMenu(null);
                  }}
                >
                  <Quote aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Blockquote</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive("callout")}
                  onClick={() => {
                    editor.chain().focus().toggleCallout("info").run();
                    setOpenMenu(null);
                  }}
                >
                  <Info aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Callout block</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  active={editor.isActive("table")}
                  onClick={() => {
                    editor
                      .chain()
                      .focus()
                      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                      .run();
                    setOpenMenu(null);
                  }}
                >
                  <TableIcon aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Table (3×3)</span>
                </DropdownMenuRow>
                <DropdownMenuRow
                  onClick={() => {
                    editor.chain().focus().setHorizontalRule().run();
                    setOpenMenu(null);
                  }}
                >
                  <Minus aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Horizontal divider</span>
                </DropdownMenuRow>
              </div>
            ) : null}
          </div>

          {/* 7. Additional Formatting Menu (guarantees zero inaccessible commands at any width) */}
          <div className="relative ml-auto">
            <button
              aria-expanded={openMenu === "more"}
              aria-haspopup="menu"
              aria-label="More formatting options"
              className="inline-flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-[#424742] transition-colors hover:bg-[#EEF1EC] hover:text-[#171A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D]"
              data-toolbar-trigger="true"
              onClick={() => toggleMenu("more")}
              onMouseDown={(e) => e.preventDefault()}
              tabIndex={-1}
              title="More formatting & alignment"
              type="button"
            >
              <MoreHorizontal aria-hidden="true" className="h-4 w-4" />
            </button>

            {openMenu === "more" ? (
              <div
                aria-label="Additional formatting options"
                className="absolute right-0 top-full z-30 mt-1.5 w-56 rounded-lg border border-[#E2E5E0] bg-white p-1.5 shadow-xl"
                role="menu"
              >
                <div className="space-y-0.5 lg:hidden">
                  <DropdownMenuRow
                    active={editor.isActive("underline")}
                    shortcut="Ctrl+U"
                    onClick={() => {
                      editor.chain().focus().toggleUnderline().run();
                      setOpenMenu(null);
                    }}
                  >
                    <UnderlineIcon aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Underline</span>
                  </DropdownMenuRow>
                  <DropdownMenuRow
                    active={editor.isActive("highlight")}
                    onClick={() => {
                      editor.chain().focus().toggleHighlight().run();
                      setOpenMenu(null);
                    }}
                  >
                    <Highlighter aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Highlight</span>
                  </DropdownMenuRow>
                  <DropdownMenuRow
                    active={editor.isActive("code")}
                    shortcut="Ctrl+E"
                    onClick={() => {
                      editor.chain().focus().toggleCode().run();
                      setOpenMenu(null);
                    }}
                  >
                    <Code aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Inline code</span>
                  </DropdownMenuRow>
                </div>

                <div className="space-y-0.5 lg:hidden">
                  <DropdownMenuRow
                    active={editor.isActive("strike")}
                    onClick={() => {
                      editor.chain().focus().toggleStrike().run();
                      setOpenMenu(null);
                    }}
                  >
                    <Strikethrough aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Strikethrough</span>
                  </DropdownMenuRow>
                </div>

                <div className="my-1 border-t border-[#ECEEE9] lg:hidden" />

                <div className="space-y-0.5 lg:hidden">
                  <DropdownMenuRow
                    active={editor.isActive({ textAlign: "left" })}
                    onClick={() => {
                      editor.chain().focus().setTextAlign("left").run();
                      setOpenMenu(null);
                    }}
                  >
                    <AlignLeft aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Align left</span>
                  </DropdownMenuRow>
                  <DropdownMenuRow
                    active={editor.isActive({ textAlign: "center" })}
                    onClick={() => {
                      editor.chain().focus().setTextAlign("center").run();
                      setOpenMenu(null);
                    }}
                  >
                    <AlignCenter aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Align center</span>
                  </DropdownMenuRow>
                  <DropdownMenuRow
                    active={editor.isActive({ textAlign: "right" })}
                    onClick={() => {
                      editor.chain().focus().setTextAlign("right").run();
                      setOpenMenu(null);
                    }}
                  >
                    <AlignRight aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Align right</span>
                  </DropdownMenuRow>
                  <div className="my-1 border-t border-[#ECEEE9]" />
                </div>

                <DropdownMenuRow
                  onClick={() => {
                    editor.chain().focus().unsetAllMarks().clearNodes().run();
                    setOpenMenu(null);
                  }}
                >
                  <RemoveFormatting aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Clear formatting</span>
                </DropdownMenuRow>
              </div>
            ) : null}
          </div>
        </div>

        {/* Contextual Controls Bar: Code Block Language / Table Actions / Image Alt+Caption */}
        {editor.isActive("codeBlock") ? (
          <div className="mt-1.5 flex flex-wrap items-center gap-2 border-t border-[#ECEEE9] pt-1.5 text-xs">
            <span className="font-mono text-[11px] font-medium text-[#545954]">
              Code language:
            </span>
            <select
              aria-label="Code block language"
              className="h-7 rounded border border-[#E2E5E0] bg-[#FAFBF9] px-2 text-xs text-[#171A17]"
              onChange={(e) =>
                editor
                  .chain()
                  .focus()
                  .updateAttributes("codeBlock", { language: e.target.value })
                  .run()
              }
              value={currentCodeLang}
            >
              {CODE_BLOCK_LANGUAGES.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        {editor.isActive("table") ? (
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 border-t border-[#ECEEE9] pt-1.5 text-xs">
            <span className="mr-1 font-mono text-[11px] font-medium text-[#545954]">
              Table:
            </span>
            <button
              className="rounded border border-[#E2E5E0] bg-[#FAFBF9] px-2 py-1 text-[11px] font-medium hover:bg-[#EEF1EC]"
              onClick={() => editor.chain().focus().addRowAfter().run()}
              onMouseDown={(e) => e.preventDefault()}
              type="button"
            >
              + Row
            </button>
            <button
              className="rounded border border-[#E2E5E0] bg-[#FAFBF9] px-2 py-1 text-[11px] font-medium hover:bg-[#EEF1EC]"
              onClick={() => editor.chain().focus().deleteRow().run()}
              onMouseDown={(e) => e.preventDefault()}
              type="button"
            >
              - Row
            </button>
            <button
              className="rounded border border-[#E2E5E0] bg-[#FAFBF9] px-2 py-1 text-[11px] font-medium hover:bg-[#EEF1EC]"
              onClick={() => editor.chain().focus().addColumnAfter().run()}
              onMouseDown={(e) => e.preventDefault()}
              type="button"
            >
              + Column
            </button>
            <button
              className="rounded border border-[#E2E5E0] bg-[#FAFBF9] px-2 py-1 text-[11px] font-medium hover:bg-[#EEF1EC]"
              onClick={() => editor.chain().focus().deleteColumn().run()}
              onMouseDown={(e) => e.preventDefault()}
              type="button"
            >
              - Column
            </button>
            <button
              className="ml-auto inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-[11px] font-medium text-red-800 hover:bg-red-100"
              onClick={() => editor.chain().focus().deleteTable().run()}
              onMouseDown={(e) => e.preventDefault()}
              type="button"
            >
              <Trash2 aria-hidden="true" className="h-3 w-3" />
              <span>Delete table</span>
            </button>
          </div>
        ) : null}

        {editor.isActive("image") ? (
          <div className="mt-1.5 flex flex-wrap items-center gap-2 border-t border-[#ECEEE9] pt-1.5 text-xs">
            <span className="font-mono text-[11px] font-medium text-[#545954]">
              Image:
            </span>
            <input
              aria-label="Selected image alt text"
              className="h-7 min-w-[140px] flex-1 rounded border border-[#E2E5E0] bg-[#FAFBF9] px-2 text-xs text-[#171A17]"
              onChange={(e) => {
                const nextAlt = e.target.value;
                setImageAltInput(nextAlt);
                editor.chain().updateAttributes("image", { alt: nextAlt }).run();
              }}
              placeholder="Alt text…"
              type="text"
              value={imageAltInput}
            />
            <input
              aria-label="Selected image caption"
              className="h-7 min-w-[140px] flex-1 rounded border border-[#E2E5E0] bg-[#FAFBF9] px-2 text-xs text-[#171A17]"
              onChange={(e) => {
                const nextTitle = e.target.value;
                setImageCaptionInput(nextTitle);
                editor.chain().updateAttributes("image", { title: nextTitle }).run();
              }}
              placeholder="Caption…"
              type="text"
              value={imageCaptionInput}
            />
            <button
              className="rounded border border-[#E2E5E0] bg-[#FAFBF9] px-2.5 py-1 text-[11px] font-medium text-[#171A17] hover:bg-[#EEF1EC]"
              onClick={() => setMediaDialogOpen(true)}
              type="button"
            >
              Replace
            </button>
          </div>
        ) : null}
      </div>

      {/* Inline Link Editor Popover */}
      {linkDialogOpen ? (
        <div className="flex flex-wrap items-center gap-2 border-b border-[#ECEEE9] bg-[#FAFBF9] px-4 py-2.5 sm:px-10 md:px-14">
          <input
            aria-label="Link URL"
            autoFocus
            className="h-9 min-w-[180px] flex-1 rounded border border-[#E2E5E0] bg-white px-3 text-xs text-[#171A17] outline-none focus:border-[#25372D]"
            onChange={(e) => setLinkHref(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                applyLink();
              }
              if (e.key === "Escape") {
                e.preventDefault();
                setLinkDialogOpen(false);
                editor.commands.focus();
              }
            }}
            placeholder="https://example.com or /work/slug"
            type="url"
            value={linkHref}
          />
          <button
            className="inline-flex h-9 items-center rounded bg-[#25372D] px-3 text-xs font-medium text-white hover:bg-[#1B2921]"
            onClick={applyLink}
            type="button"
          >
            Apply link
          </button>
          <button
            className="inline-flex h-9 items-center rounded border border-[#E2E5E0] bg-white px-3 text-xs font-medium text-[#171A17]"
            onClick={() => setLinkDialogOpen(false)}
            type="button"
          >
            Cancel
          </button>
          {linkError ? (
            <p className="w-full text-xs text-red-700" role="alert">
              {linkError}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Floating Selection BubbleMenu */}
      <BubbleMenu
        className="flex items-center gap-0.5 rounded-lg border border-[#E2E5E0] bg-white p-1 shadow-lg"
        editor={editor}
      >
        <ToolbarIconButton
          active={editor.isActive("bold")}
          label="Bold"
          onClick={() => editor.chain().focus().toggleBold().run()}
          tabIndex={0}
        >
          <Bold aria-hidden="true" className="h-3.5 w-3.5" />
        </ToolbarIconButton>
        <ToolbarIconButton
          active={editor.isActive("italic")}
          label="Italic"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          tabIndex={0}
        >
          <Italic aria-hidden="true" className="h-3.5 w-3.5" />
        </ToolbarIconButton>
        <ToolbarIconButton
          active={editor.isActive("underline")}
          label="Underline"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          tabIndex={0}
        >
          <UnderlineIcon aria-hidden="true" className="h-3.5 w-3.5" />
        </ToolbarIconButton>
        <ToolbarIconButton
          active={editor.isActive("code")}
          label="Inline code"
          onClick={() => editor.chain().focus().toggleCode().run()}
          tabIndex={0}
        >
          <Code aria-hidden="true" className="h-3.5 w-3.5" />
        </ToolbarIconButton>
        <ToolbarIconButton
          active={editor.isActive("highlight")}
          label="Highlight"
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          tabIndex={0}
        >
          <Highlighter aria-hidden="true" className="h-3.5 w-3.5" />
        </ToolbarIconButton>
        <ToolbarIconButton
          active={editor.isActive("link")}
          label="Link"
          onClick={openLinkEditor}
          tabIndex={0}
        >
          <Link2 aria-hidden="true" className="h-3.5 w-3.5" />
        </ToolbarIconButton>
      </BubbleMenu>

      {/* Slash Command Menu ('/') */}
      {slashQuery !== null && filteredSlashCommands.length > 0 ? (
        <div
          aria-label="Insert block command menu"
          className="mx-4 mt-3 max-h-64 w-72 overflow-y-auto rounded-lg border border-[#E2E5E0] bg-white p-1.5 shadow-xl sm:mx-10 md:mx-14"
          role="listbox"
        >
          <p className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#545954]">
            Insert block
          </p>
          {filteredSlashCommands.map((cmd, idx) => (
            <button
              aria-selected={idx === slashIndex}
              className={`flex w-full flex-col rounded-md px-2.5 py-1.5 text-left ${
                idx === slashIndex
                  ? "bg-[#EEF1EC] text-[#171A17]"
                  : "text-[#171A17] hover:bg-[#F7F8F6]"
              }`}
              key={cmd.id}
              onClick={() => executeSlashCommand(cmd)}
              onMouseDown={(e) => e.preventDefault()}
              role="option"
              type="button"
            >
              <span className="text-xs font-semibold">{cmd.label}</span>
              <span className="text-[11px] text-[#545954]">{cmd.description}</span>
            </button>
          ))}
        </div>
      ) : null}

      {/* Unified Borderless Writing Body */}
      <div className="px-4 py-7 sm:px-10 sm:py-9 md:px-14">
        <EditorContent editor={editor} />
      </div>

      {/* Whisper-Clean Bottom Telemetry Line */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ECEEE9] px-4 py-3 font-mono text-[11px] text-[#6B706B] sm:px-10 md:px-14">
        <div className="flex flex-wrap items-center gap-3">
          <span>{wordsCount} words</span>
          <span>{charCount} characters</span>
          <span>~{readingMinutes} min read</span>
        </div>
        <span className="hidden sm:inline">
          Type <kbd className="rounded border border-[#E2E5E0] bg-[#FAFBF9] px-1">/</kbd> for blocks
        </span>
      </div>

      <MediaPickerDialog
        imagesOnly
        onClose={() => setMediaDialogOpen(false)}
        onSelect={(media) => {
          const url = buildPublicMediaUrl(media.key);
          editor
            .chain()
            .focus()
            .setImage({
              src: url,
              alt: media.altText || media.filename,
              title: media.caption || undefined,
            })
            .run();
        }}
        open={mediaDialogOpen}
        title="Insert image into article"
      />
    </div>
  );
}
