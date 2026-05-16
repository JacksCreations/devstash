export type ContentType = "TEXT" | "FILE" | "URL";

export interface ItemType {
  id: string;
  name: string;
  icon: string;
  color: string;
  contentType: ContentType;
  route: string;
  isSystem: boolean;
}

export interface Item {
  id: string;
  title: string;
  contentType: ContentType;
  content?: string;
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  url?: string;
  description?: string;
  isFavorite: boolean;
  isPinned: boolean;
  language?: string;
  tags: string[];
  itemTypeId: string;
  collectionIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Collection {
  id: string;
  name: string;
  description?: string;
  isFavorite: boolean;
  defaultTypeId?: string;
  itemCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string;
  isPro: boolean;
}

export const currentUser: User = {
  id: "user_1",
  email: "john@example.com",
  name: "John Doe",
  isPro: true,
};

export const itemTypes: ItemType[] = [
  {
    id: "type_snippet",
    name: "snippet",
    icon: "Code",
    color: "#3b82f6",
    contentType: "TEXT",
    route: "/items/snippets",
    isSystem: true,
  },
  {
    id: "type_prompt",
    name: "prompt",
    icon: "Sparkles",
    color: "#8b5cf6",
    contentType: "TEXT",
    route: "/items/prompts",
    isSystem: true,
  },
  {
    id: "type_command",
    name: "command",
    icon: "Terminal",
    color: "#f97316",
    contentType: "TEXT",
    route: "/items/commands",
    isSystem: true,
  },
  {
    id: "type_note",
    name: "note",
    icon: "StickyNote",
    color: "#fde047",
    contentType: "TEXT",
    route: "/items/notes",
    isSystem: true,
  },
  {
    id: "type_file",
    name: "file",
    icon: "File",
    color: "#6b7280",
    contentType: "FILE",
    route: "/items/files",
    isSystem: true,
  },
  {
    id: "type_image",
    name: "image",
    icon: "Image",
    color: "#ec4899",
    contentType: "FILE",
    route: "/items/images",
    isSystem: true,
  },
  {
    id: "type_link",
    name: "link",
    icon: "Link",
    color: "#10b981",
    contentType: "URL",
    route: "/items/links",
    isSystem: true,
  },
];

export const collections: Collection[] = [
  {
    id: "col_react_patterns",
    name: "React Patterns",
    description: "Common React patterns and hooks",
    isFavorite: true,
    defaultTypeId: "type_snippet",
    itemCount: 12,
    createdAt: "2026-01-05T10:00:00Z",
    updatedAt: "2026-05-10T10:00:00Z",
  },
  {
    id: "col_python_snippets",
    name: "Python Snippets",
    description: "Useful Python code snippets",
    isFavorite: false,
    defaultTypeId: "type_snippet",
    itemCount: 8,
    createdAt: "2026-01-08T10:00:00Z",
    updatedAt: "2026-05-09T10:00:00Z",
  },
  {
    id: "col_context_files",
    name: "Context Files",
    description: "AI context files for projects",
    isFavorite: true,
    defaultTypeId: "type_file",
    itemCount: 5,
    createdAt: "2026-02-01T10:00:00Z",
    updatedAt: "2026-05-12T10:00:00Z",
  },
  {
    id: "col_interview_prep",
    name: "Interview Prep",
    description: "Technical interview preparation",
    isFavorite: false,
    itemCount: 24,
    createdAt: "2026-02-15T10:00:00Z",
    updatedAt: "2026-05-11T10:00:00Z",
  },
  {
    id: "col_git_commands",
    name: "Git Commands",
    description: "Frequently used git commands",
    isFavorite: true,
    defaultTypeId: "type_command",
    itemCount: 15,
    createdAt: "2026-03-01T10:00:00Z",
    updatedAt: "2026-05-14T10:00:00Z",
  },
  {
    id: "col_ai_prompts",
    name: "AI Prompts",
    description: "Curated AI prompts for coding",
    isFavorite: false,
    defaultTypeId: "type_prompt",
    itemCount: 18,
    createdAt: "2026-03-10T10:00:00Z",
    updatedAt: "2026-05-13T10:00:00Z",
  },
];

export const items: Item[] = [
  {
    id: "item_useauth_hook",
    title: "useAuth Hook",
    contentType: "TEXT",
    content:
      "export function useAuth() {\n  const [user, setUser] = useState(null);\n  // ...\n  return { user, signIn, signOut };\n}",
    description: "Custom authentication hook for React applications",
    isFavorite: true,
    isPinned: true,
    language: "typescript",
    tags: ["react", "auth", "hooks"],
    itemTypeId: "type_snippet",
    collectionIds: ["col_react_patterns"],
    createdAt: "2026-01-15T10:00:00Z",
    updatedAt: "2026-01-15T10:00:00Z",
  },
  {
    id: "item_api_error_handling",
    title: "API Error Handling Pattern",
    contentType: "TEXT",
    content:
      "async function fetchWithRetry(url, options, retries = 3) {\n  // exponential backoff\n}",
    description: "Fetch wrapper with exponential backoff retry logic",
    isFavorite: false,
    isPinned: true,
    language: "typescript",
    tags: ["api", "error-handling", "retry"],
    itemTypeId: "type_snippet",
    collectionIds: ["col_react_patterns"],
    createdAt: "2026-01-12T10:00:00Z",
    updatedAt: "2026-01-12T10:00:00Z",
  },
  {
    id: "item_code_review_prompt",
    title: "Code Review Prompt",
    contentType: "TEXT",
    content:
      "Review the following code for bugs, performance issues, and style violations...",
    description: "Thorough code review prompt for AI assistants",
    isFavorite: false,
    isPinned: false,
    tags: ["ai", "code-review"],
    itemTypeId: "type_prompt",
    collectionIds: ["col_ai_prompts"],
    createdAt: "2026-04-20T10:00:00Z",
    updatedAt: "2026-04-20T10:00:00Z",
  },
  {
    id: "item_git_reset_hard",
    title: "git reset --hard HEAD~1",
    contentType: "TEXT",
    content: "git reset --hard HEAD~1",
    description: "Discard last commit and all changes",
    isFavorite: false,
    isPinned: false,
    language: "bash",
    tags: ["git"],
    itemTypeId: "type_command",
    collectionIds: ["col_git_commands"],
    createdAt: "2026-05-01T10:00:00Z",
    updatedAt: "2026-05-01T10:00:00Z",
  },
  {
    id: "item_python_decorator",
    title: "Retry Decorator",
    contentType: "TEXT",
    content:
      "def retry(max_attempts=3):\n    def decorator(func):\n        ...\n    return decorator",
    description: "Python decorator for retrying failed function calls",
    isFavorite: false,
    isPinned: false,
    language: "python",
    tags: ["python", "decorators"],
    itemTypeId: "type_snippet",
    collectionIds: ["col_python_snippets"],
    createdAt: "2026-04-05T10:00:00Z",
    updatedAt: "2026-04-05T10:00:00Z",
  },
  {
    id: "item_nextjs_context",
    title: "Next.js Project Context",
    contentType: "FILE",
    fileUrl: "https://r2.example.com/nextjs-context.md",
    fileName: "nextjs-context.md",
    fileSize: 4096,
    description: "Project context file for AI pair programming",
    isFavorite: false,
    isPinned: false,
    tags: ["nextjs", "context"],
    itemTypeId: "type_file",
    collectionIds: ["col_context_files"],
    createdAt: "2026-03-15T10:00:00Z",
    updatedAt: "2026-03-15T10:00:00Z",
  },
  {
    id: "item_tailwind_docs",
    title: "Tailwind CSS v4 Docs",
    contentType: "URL",
    url: "https://tailwindcss.com/docs",
    description: "Official Tailwind v4 documentation",
    isFavorite: false,
    isPinned: false,
    tags: ["css", "tailwind", "docs"],
    itemTypeId: "type_link",
    collectionIds: [],
    createdAt: "2026-02-20T10:00:00Z",
    updatedAt: "2026-02-20T10:00:00Z",
  },
];

export const itemCounts: Record<string, number> = {
  type_snippet: 24,
  type_prompt: 18,
  type_command: 15,
  type_note: 12,
  type_file: 5,
  type_image: 3,
  type_link: 8,
};
