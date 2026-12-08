import { mergeAttributes, Node } from "@tiptap/core";

export type CalloutVariant = "info" | "tip" | "warning";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    callout: {
      setCallout: (variant?: CalloutVariant) => ReturnType;
      toggleCallout: (variant?: CalloutVariant) => ReturnType;
    };
  }
}

/**
 * Custom Tiptap Callout block extension supporting info, tip, and warning editorial callouts.
 */
export const CalloutExtension = Node.create({
  name: "callout",
  group: "block",
  content: "block+",
  defining: true,

  addAttributes() {
    return {
      variant: {
        default: "info",
        parseHTML: (element) => {
          const val = element.getAttribute("data-variant");
          return val === "tip" || val === "warning" ? val : "info";
        },
        renderHTML: (attributes) => ({
          "data-variant": attributes.variant ?? "info",
        }),
      },
    };
  },

  parseHTML() {
    return [{ tag: 'aside[data-type="callout"]' }];
  },

  renderHTML({ HTMLAttributes }) {
    const variant = String(HTMLAttributes["data-variant"] ?? "info");
    const variantClass =
      variant === "warning"
        ? "border-amber-300 bg-amber-50/80 text-amber-950"
        : variant === "tip"
          ? "border-emerald-300 bg-emerald-50/80 text-emerald-950"
          : "border-[#D3D8D0] bg-[#F7F8F6] text-[#171A17]";

    return [
      "aside",
      mergeAttributes(HTMLAttributes, {
        "data-type": "callout",
        class: `my-4 rounded-md border px-4 py-3 text-sm ${variantClass}`,
      }),
      0,
    ];
  },

  addCommands() {
    return {
      setCallout:
        (variant: CalloutVariant = "info") =>
        ({ commands }) =>
          commands.wrapIn(this.name, { variant }),
      toggleCallout:
        (variant: CalloutVariant = "info") =>
        ({ commands }) =>
          commands.toggleWrap(this.name, { variant }),
    };
  },
});
