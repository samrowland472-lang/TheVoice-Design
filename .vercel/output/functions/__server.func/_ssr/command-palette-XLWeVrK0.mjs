import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { a as useRouterState, f as Link, h as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Layers, o as SwatchBook } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
// node_modules/.nitro/vite/services/ssr/assets/command-palette-XLWeVrK0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function AppShell({ children }) {
	const inStudio = useRouterState({ select: (s) => s.location.pathname }).startsWith("/studio");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh overflow-hidden bg-ground text-ink",
		children: [!inStudio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "hidden w-[220px] shrink-0 flex-col border-r border-border bg-surface/60 md:flex",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2 px-5 py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-phosphor shadow-[0_0_12px_var(--color-phosphor)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold tracking-[0.18em] uppercase",
						children: "The Voice"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex flex-1 flex-col gap-0.5 px-3",
					"aria-label": "Sections",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, {
						active: !inStudio,
						to: "/",
						icon: Layers,
						label: "Design"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/#brand",
						className: "flex h-11 items-center gap-3 rounded-[12px] px-3 text-sm text-ink-dim transition-colors duration-150 hover:bg-surface-alt hover:text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwatchBook, {
							className: "size-4",
							strokeWidth: 1.75
						}), "Brand"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 py-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-ink-faint uppercase",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-phosphor" }), "Loop live"]
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-h-0 min-w-0 flex-1 flex-col",
			children
		})]
	});
}
function NavItem({ to, icon: Icon, label, active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: cn("flex h-11 items-center gap-3 rounded-[12px] px-3 text-sm transition-colors duration-150", active ? "bg-phosphor/10 text-phosphor" : "text-ink-dim hover:bg-surface-alt hover:text-ink"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "size-4",
			strokeWidth: 1.75
		}), label]
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-phosphor/70", {
	variants: {
		variant: {
			primary: "bg-phosphor text-phosphor-ink hover:bg-phosphor/90",
			secondary: "border border-border bg-glass text-ink hover:border-phosphor hover:bg-surface-alt",
			ghost: "text-ink-dim hover:bg-surface-alt hover:text-ink",
			danger: "border border-alert/40 text-alert hover:bg-alert/10"
		},
		size: {
			sm: "h-8 px-3 text-xs rounded-[8px]",
			md: "h-10 px-4 text-sm rounded-[12px]",
			icon: "size-10 rounded-[12px]",
			"icon-sm": "size-8 rounded-[8px]"
		}
	},
	defaultVariants: {
		variant: "secondary",
		size: "md"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		ref,
		...props
	});
});
Button.displayName = "Button";
var SHORTCUT_GROUPS = [
	{
		group: "Tools",
		items: [
			{
				keys: "V",
				label: "Select"
			},
			{
				keys: "H",
				label: "Hand"
			},
			{
				keys: "R",
				label: "Rectangle"
			},
			{
				keys: "O",
				label: "Ellipse"
			},
			{
				keys: "L",
				label: "Line"
			},
			{
				keys: "G",
				label: "Polygon"
			},
			{
				keys: "S",
				label: "Star"
			},
			{
				keys: "A",
				label: "Arrow"
			},
			{
				keys: "T",
				label: "Text"
			},
			{
				keys: "P",
				label: "Pen"
			},
			{
				keys: "K",
				label: "Knife"
			},
			{
				keys: "B",
				label: "Brush"
			},
			{
				keys: "E",
				label: "Eraser"
			},
			{
				keys: "M",
				label: "Image"
			},
			{
				keys: "I",
				label: "Eyedropper"
			},
			{
				keys: "F",
				label: "Frame"
			}
		]
	},
	{
		group: "Edit",
		items: [
			{
				keys: "Cmd+Z",
				label: "Undo"
			},
			{
				keys: "Cmd+Shift+Z",
				label: "Redo"
			},
			{
				keys: "Cmd+S",
				label: "Save"
			},
			{
				keys: "Cmd+D",
				label: "Duplicate"
			},
			{
				keys: "Cmd+Shift+D",
				label: "Duplicate linked"
			},
			{
				keys: "Cmd+A",
				label: "Select all"
			},
			{
				keys: "Cmd+C",
				label: "Copy"
			},
			{
				keys: "Cmd+X",
				label: "Cut"
			},
			{
				keys: "Cmd+V",
				label: "Paste"
			},
			{
				keys: "Cmd+Shift+C",
				label: "Copy opacity"
			},
			{
				keys: "Cmd+Shift+V",
				label: "Paste opacity"
			},
			{
				keys: "Cmd+Alt+C",
				label: "Copy style"
			},
			{
				keys: "Cmd+Alt+V",
				label: "Paste style"
			},
			{
				keys: "Shift+C",
				label: "Copy selection SVG"
			},
			{
				keys: "Shift+V",
				label: "Copy full SVG"
			},
			{
				keys: "Delete",
				label: "Delete selection"
			}
		]
	},
	{
		group: "View",
		items: [
			{
				keys: "0",
				label: "Fit artboard"
			},
			{
				keys: "Shift+0",
				label: "Fit selection"
			},
			{
				keys: "1",
				label: "Zoom to 100%"
			},
			{
				keys: "2",
				label: "Zoom to 200%"
			},
			{
				keys: "+",
				label: "Zoom in"
			},
			{
				keys: "−",
				label: "Zoom out"
			},
			{
				keys: "Shift+P",
				label: "Present"
			},
			{
				keys: "Cmd+K / ?",
				label: "Command palette"
			}
		]
	},
	{
		group: "Path",
		items: [
			{
				keys: "Enter",
				label: "Finish pen path"
			},
			{
				keys: "Alt",
				label: "Corner pen point (hold)"
			},
			{
				keys: "[",
				label: "Send backward"
			},
			{
				keys: "]",
				label: "Bring forward"
			},
			{
				keys: "Shift+S",
				label: "Smooth path"
			},
			{
				keys: "Shift+L",
				label: "Toggle aspect lock"
			},
			{
				keys: "Shift+R",
				label: "Snap rotation to step"
			},
			{
				keys: "Shift+D",
				label: "Cycle stroke dash"
			},
			{
				keys: "Shift+E",
				label: "Cycle dash offset"
			},
			{
				keys: "Shift+K",
				label: "Cycle line cap"
			},
			{
				keys: "Shift+J",
				label: "Cycle line join"
			},
			{
				keys: "Shift+M",
				label: "Cycle miter limit"
			}
		]
	},
	{
		group: "Type",
		items: [{
			keys: "Shift+B",
			label: "Cycle type baseline"
		}, {
			keys: "Shift+O",
			label: "Toggle type optical auto/locked"
		}]
	},
	{
		group: "Nudge",
		items: [
			{
				keys: "Arrows",
				label: "Nudge 1px"
			},
			{
				keys: "Shift+Arrows",
				label: "Nudge 10px"
			},
			{
				keys: "Alt+Arrows",
				label: "Nudge 0.5px"
			}
		]
	}
];
function CommandPalette({ open, onClose, commands, placeholder = "Search tools, actions, templates…" }) {
	const [q, setQ] = (0, import_react.useState)("");
	const [i, setI] = (0, import_react.useState)(0);
	const [mode, setMode] = (0, import_react.useState)("commands");
	const inputRef = (0, import_react.useRef)(null);
	const filtered = (0, import_react.useMemo)(() => {
		const s = q.trim().toLowerCase();
		if (!s) return commands;
		return commands.filter((c) => `${c.group} ${c.label} ${c.hint ?? ""}`.toLowerCase().includes(s));
	}, [commands, q]);
	const filteredShortcuts = (0, import_react.useMemo)(() => {
		const s = q.trim().toLowerCase();
		if (!s) return SHORTCUT_GROUPS;
		return SHORTCUT_GROUPS.map((g) => ({
			group: g.group,
			items: g.items.filter((item) => `${g.group} ${item.label} ${item.keys}`.toLowerCase().includes(s))
		})).filter((g) => g.items.length > 0);
	}, [q]);
	(0, import_react.useEffect)(() => {
		if (open) {
			setQ("");
			setI(0);
			setMode("commands");
			const t = window.setTimeout(() => inputRef.current?.focus(), 20);
			return () => window.clearTimeout(t);
		}
	}, [open]);
	(0, import_react.useEffect)(() => {
		setI(0);
	}, [q, mode]);
	if (!open) return null;
	const active = filtered[i];
	function run(cmd) {
		if (!cmd) return;
		onClose();
		cmd.run();
	}
	const groups = [...new Set(filtered.map((c) => c.group))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-start justify-center bg-ground/70 px-3 pt-[12vh] backdrop-blur-[2px]",
		onMouseDown: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-label": "Command palette",
			className: "w-full max-w-md overflow-hidden rounded-[12px] border border-border bg-surface shadow-[0_16px_48px_rgba(0,0,0,0.5)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: inputRef,
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: mode === "shortcuts" ? "Filter shortcuts…" : placeholder,
					className: "h-7 w-full border-b border-border bg-transparent px-2.5 text-[10px] text-ink outline-none placeholder:text-ink-faint",
					onKeyDown: (e) => {
						if (e.key === "Escape") {
							e.preventDefault();
							if (mode === "shortcuts") {
								setMode("commands");
								setQ("");
							} else onClose();
						} else if (mode === "commands") {
							if (e.key === "ArrowDown") {
								e.preventDefault();
								setI((n) => Math.min(filtered.length - 1, n + 1));
							} else if (e.key === "ArrowUp") {
								e.preventDefault();
								setI((n) => Math.max(0, n - 1));
							} else if (e.key === "Enter") {
								e.preventDefault();
								run(active);
							}
						}
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-[min(52vh,380px)] overflow-auto py-1 scrollbar-thin",
					children: mode === "commands" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-1.5 pb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-2 py-0.5 font-mono text-[8px] tracking-[0.18em] text-ink-faint uppercase",
							children: g
						}), filtered.filter((c) => c.group === g).map((c) => {
							const idx = filtered.indexOf(c);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onMouseEnter: () => setI(idx),
								onClick: () => run(c),
								className: cn("flex h-6 w-full items-center justify-between rounded-[6px] px-1.5 text-left text-[9px]", idx === i ? "bg-phosphor/10 text-ink" : "text-ink-dim hover:bg-surface-alt hover:text-ink"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.label }), c.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-[8px] text-ink-faint",
									children: c.hint
								})]
							}, c.id);
						})]
					}, g)), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-2 py-2 text-center text-[9px] text-ink-faint",
						children: "Nothing matches."
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [filteredShortcuts.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-1.5 pb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-2 py-0.5 font-mono text-[8px] tracking-[0.18em] text-ink-faint uppercase",
							children: g.group
						}), g.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex h-6 w-full items-center justify-between rounded-[6px] px-1.5 text-[9px] text-ink-dim",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[8px] text-phosphor",
								children: item.keys
							})]
						}, item.keys + item.label))]
					}, g.group)), filteredShortcuts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-2 py-2 text-center text-[9px] text-ink-faint",
						children: "No matching shortcuts."
					})] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-t border-border px-2.5 py-1 font-mono text-[8px] text-ink-faint uppercase",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mode === "commands" ? "↑↓ Move · Enter run" : "Filter above" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-1",
						children: [mode === "commands" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setMode("shortcuts");
								setQ("");
								inputRef.current?.focus();
							},
							className: "text-phosphor hover:text-ink",
							children: "Shortcuts"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setMode("commands");
								setQ("");
								inputRef.current?.focus();
							},
							className: "text-phosphor hover:text-ink",
							children: "Back"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Esc close" })]
					})]
				})
			]
		})
	});
}
export { cn as i, Button as n, CommandPalette as r, AppShell as t };
